/*! For license information please see 4rici8.worldgenWorker.e4b9242b.chunk.js.LICENSE.txt */
(() => {
  var ii = {
      66131: (ii, ui, Ui) => {
        Ui.d(ui, {
          d: () => Pu
        });
        var ei = Ui(66156),
          Ri = Ui(66141),
          Wi = Ui(66245);

        function mi(ii) {
          let ui = 2166136261;
          for (let Ui = 0; Ui < ii.length; Ui++) ui = Math.imul(ui ^ ii.charCodeAt(Ui), 16777619);
          return ui
        }

        function li(ii) {
          return mi(`${ii}Wasteland`)
        }

        function Gi(ii, ui, Ui) {
          let ei = Math.imul(ii, 668265261) ^ Math.imul(ui, 374761393) ^ Ui;
          return ei = Math.imul(ei ^ ei >>> 15, 2246822507), ei = Math.imul(ei ^ ei >>> 13, 3266489909), ei ^= ei >>> 16, (ei >>> 0) / 4294967296
        }

        function Ii(ii, ui, Ui, ei) {
          return Gi(ii, Ui, ei ^ Math.imul(ui, 1540483477))
        }
        const vi = {
          dustFlats: 30,
          scorchedMesa: 18,
          shatteredHighlands: 14,
          ruinFields: 12,
          saltFlats: 7,
          survivorGrove: 5
        };
        const Si = .3,
          Pi = 528734635,
          Di = {
            dustFlats: .75,
            scorchedMesa: Si,
            shatteredHighlands: Si,
            ruinFields: Si,
            saltFlats: Si,
            survivorGrove: 0
          };

        function Zi(ii, ui, Ui) {
          return Gi(ii, ui, Ui ^ Pi)
        }

        function Xi(ii, ui, Ui, ei) {
          return 36 * (1 === ei ? ii : ui) + 2 + Math.floor(32 * Gi(ii, ui, Ui ^ Pi ^ ei))
        }
        var Qi = Ui(66138),
          zi = Ui(66150);
        const Yi = 160,
          di = 10,
          si = 3 * (Math.ceil(50 / 6) + 1) + 2 + di,
          Oi = .9238795325112867,
          ti = .7071067811865476,
          Ti = .3826834323650898,
          qi = [
            [1, 0],
            [Oi, Ti],
            [ti, ti],
            [Ti, Oi]
          ].flatMap((ii => {
            let [ui, Ui] = ii;
            return [
              [ui, Ui],
              [-Ui, ui],
              [-ui, -Ui],
              [Ui, -ui]
            ]
          }));
        let gi = null,
          ri = null,
          ki = 0;

        function ji(ii, ui, Ui) {
          ! function(ii) {
            ii !== gi && (gi = ii, ri = (0, Qi.g)(ii), ki = li(ii))
          }(ii);
          const ei = 625341585 ^ ki,
            Ri = Yi - 2 * si,
            Wi = ui * Yi + si + Math.floor(Gi(ui, Ui, 1 ^ ei) * Ri),
            mi = Ui * Yi + si + Math.floor(Gi(ui, Ui, 2 ^ ei) * Ri),
            Ii = Math.round(-8 + ri.getOctaves(Wi, mi)),
            vi = -46 + Math.floor(7 * Gi(ui, Ui, 3 ^ ei)),
            Si = Ii - vi;
          if (Si < 20 || Si > 50) return null;
          const Pi = Math.ceil(Si / 6);
          return {
            x: Wi,
            z: mi,
            topY: Ii,
            floorY: vi,
            turns: Pi,
            pitch: Si / Pi,
            radius: 3 * (Pi + 1) + 2
          }
        }

        function ni(ii, ui, Ui, ei) {
          const Ri = ji(ii, ui, Ui);
          if (!Ri || "saltFlats" !== ei(Ri.x, Ri.z)) return null;
          const Wi = Ri.radius + di + 2;
          for (const [mi, li] of qi)
            for (const ii of [Wi, Wi / 2])
              if ("saltFlats" !== ei(Math.round(Ri.x + mi * ii), Math.round(Ri.z + li * ii))) return null;
          return Ri
        }

        function Vi(ii, ui, Ui, ei) {
          const Ri = ui - ii.x,
            Wi = Ui - ii.z,
            mi = Math.sqrt(Ri * Ri + Wi * Wi);
          if (mi >= ii.radius + di) return null;
          if (mi >= ii.radius) {
            const ui = mi - ii.radius,
              Ui = Math.floor(ui),
              Ri = Math.min(Math.max(ei, ii.topY - Ui), ii.topY + Ui);
            return Ri + Math.round((ei - Ri) * ui / di)
          }
          const li = function(ii, ui) {
              const Ui = Math.abs(ii),
                ei = Math.abs(ui);
              if (0 === Ui && 0 === ei) return 0;
              const Ri = Math.min(Ui, ei) / Math.max(Ui, ei);
              let Wi = Ri * (Math.PI / 4 + .273 * (1 - Ri)) / (2 * Math.PI);
              return ei > Ui && (Wi = .25 - Wi), ii < 0 && (Wi = .5 - Wi), ui < 0 ? 1 - Wi : Wi
            }(Ri, Wi),
            Gi = (ii.radius - mi) / 3 - li,
            Ii = Math.floor(Gi);
          if (Ii < 0) return ii.topY;
          if (Ii >= ii.turns) return ii.floorY;
          const vi = 3 * (Gi - Ii) >= 2 ? 1 : 0;
          return Math.round(ii.topY - ii.pitch * (Ii + li)) + vi
        }

        function Hi(ii, ui, Ui) {
          const ei = ii.radius + di,
            Ri = ui - ii.x,
            Wi = Ui - ii.z;
          return Ri * Ri + Wi * Wi < ei * ei
        }
        const Ei = ["White Baked Clay", "Clay", "Sand", "Light Gray Baked Clay", "Clay", "White Baked Clay", "Andesite", "Light Gray Baked Clay", "Stone", "Andesite", "Stone"],
          fi = ["Chalk", "Sand", "Clay"],
          Ni = -40,
          yi = -20,
          Ki = .05;
        class ci {
          constructor(ii, ui, Ui, ei) {
            this.seed = ii, this.fine = Ui, this.lookAt = ei, this.salt = void 0, this.cells = new Map, this.lastCellX = NaN, this.lastCellZ = NaN, this.lastHole = null, this.upperBandIds = void 0, this.bandIds = void 0, this.copperId = void 0, this.clayId = void 0, this.gravelId = void 0, this.salt = li(ii);
            const Ri = ii => ui[ii].id;
            this.upperBandIds = fi.map(Ri), this.bandIds = Ei.map(Ri), this.copperId = Ri("Copper Ore"), this.clayId = Ri("Clay"), this.gravelId = Ri("Gravel")
          }
          carveGround(ii, ui, Ui) {
            const ei = this.cellHole(ii, ui);
            return ei ? Vi(ei, ii, ui, Ui) : null
          }
          taking(ii, ui) {
            const Ui = this.cellHole(ii, ui);
            return Ui && Hi(Ui, ii, ui) ? Ui : null
          }
          clearsPrefab(ii, ui, Ui, ei, Ri) {
            const Wi = Ui + si;
            for (let mi = Math.floor((ii - Wi) / Yi); mi <= Math.floor((ii + Wi) / Yi); mi++)
              for (let li = Math.floor((ui - Wi) / Yi); li <= Math.floor((ui + Wi) / Yi); li++) {
                const Wi = this.holeIn(mi, li);
                if (Wi && Ri >= Wi.floorY - zi.f && ei <= Wi.topY + di) {
                  const ei = Wi.radius + di + Ui;
                  if ((Wi.x - ii) ** 2 + (Wi.z - ui) ** 2 < ei * ei) return !1
                }
              }
            return !0
          }
          wallBlock(ii, ui, Ui, ei) {
            const Ri = this.taking(ii, Ui);
            if (!Ri || ei >= Ri.topY) return 0;
            if (ui === ei && ui <= Ri.floorY) return this.fine(ii, Ui) > .2 ? this.clayId : this.gravelId;
            if (ui >= Ni && ui <= yi && Ii(ii, ui, Ui, 1779033703 ^ this.salt) < Ki) return this.copperId;
            const Wi = Math.floor((-10 - ui - Math.round(this.fine(ii, Ui))) / 3);
            return Wi < 0 ? this.upperBandIds[-Wi % this.upperBandIds.length] : this.bandIds[Math.min(Wi, this.bandIds.length - 1)]
          }
          cellHole(ii, ui) {
            return this.holeIn(Math.floor(ii / Yi), Math.floor(ui / Yi))
          }
          holeIn(ii, ui) {
            if (ii === this.lastCellX && ui === this.lastCellZ) return this.lastHole;
            const Ui = 65536 * ii + ui;
            let ei = this.cells.get(Ui);
            return void 0 === ei && (this.cells.size >= 4096 && this.cells.clear(), ei = ni(this.seed, ii, ui, this.lookAt), this.cells.set(Ui, ei)), this.lastCellX = ii, this.lastCellZ = ui, this.lastHole = ei, ei
          }
        }
        var oi = Ui(66190);
        const Fi = new Set(["rock", "rubble", "dryCactus", "bone"]);
        class xi {
          constructor(ii, ui, Ui, ei, Ri, Wi) {
            this.HS = ui, this.chances = Ri, this.mound = Wi, this.order = ["deadBush", "rock", "rubble", "dryCactus", "bone", "grass", "tallGrass"], this.ids = void 0, this.salt = void 0, this.sinkholes = void 0, this.salt = Ui.salt ^ mi(ei), this.sinkholes = Ui.sinkholes;
            const li = ui => ii[ui].id;
            this.ids = {
              deadBush: li("Dead Bush"),
              rock1: li("Andesite"),
              rock2: li("Stone"),
              rock3: li("Messy Stone"),
              rubble1: li("Mossy Messy Stone"),
              rubble2: li("Cracked Stone Bricks"),
              rubble3: li("Messy Stone"),
              dryCactus: li("Dry Fat Cactus"),
              bone: li("Bone Block"),
              grass: li("Grass"),
              tallGrass: li("Tall Grass"),
              tallGrassTop: li("Tall Grass|Top")
            }
          }
          addBiomeFloraToColumn(ii, ui, Ui, ei, Ri, Wi, mi) {
            const li = this.mound(ei, Wi);
            if (li) {
              const Gi = mi + 1 - Ri;
              for (let Ri = 0; Ri < li.height && Gi + Ri < this.HS; Ri++) Gi + Ri >= 0 && ii.set(ei - ui, Gi + Ri, Wi - Ui, li.block);
              return
            }
            const Ii = Gi(ei, Wi, this.salt);
            let vi = 0;
            for (const Pi of this.order) {
              var Si;
              if (vi += null !== (Si = this.chances[Pi]) && void 0 !== Si ? Si : 0, Ii < vi) return void(Fi.has(Pi) && this.sinkholes.taking(ei, Wi) || this.place(ii, ei - ui, mi + 1 - Ri, Wi - Ui, Pi, Gi(ei, Wi, 1540483477 ^ this.salt)))
            }
          }
          place(ii, ui, Ui, ei, Ri, Wi) {
            const mi = (Ri, Wi) => {
                Ui + Ri >= 0 && Ui + Ri < this.HS && ii.set(ui, Ui + Ri, ei, Wi)
              },
              li = this.ids;
            if ("rock" === Ri) {
              const ii = Wi < .5 ? li.rock1 : Wi < .8 ? li.rock2 : li.rock3;
              mi(0, ii), Wi < .3 && mi(1, ii)
            } else "rubble" === Ri ? mi(0, Wi < .55 ? li.rubble1 : Wi < .75 ? li.rubble2 : li.rubble3) : "dryCactus" === Ri ? (mi(0, li.dryCactus), Wi < .5 && mi(1, li.dryCactus)) : "tallGrass" === Ri ? (mi(0, li.tallGrass), mi(1, li.tallGrassTop)) : mi(0, li[Ri])
          }
        }
        class ai extends oi.g {
          constructor(ii, ui, Ui, ei, Ri, Wi) {
            super(ii, ui, Ui, ei, Ri, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null), this.noise = Wi, this.grassChance = 0, this.tallGrassChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = null, this.maxFloraHeight = 3, this.waterKept = .25, this.maxSurfacePrefabRelief = 6, this.floraChances = void 0, this.canyonStrength = 1, this.canyonDepth = 26, this.outcropChance = void 0, this.ids = void 0;
            const mi = {};
            for (const li of ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "Brown Baked Clay", "Red Baked Clay", "Yellow Baked Clay", "Light Gray Baked Clay", "White Baked Clay", "Copper Ore", "Gold Ore", "Coal Ore", "Iron Ore"]) mi[li] = ui[li].id;
            this.ids = mi, this.lowsoilBlockType = mi.Dirt
          }
          init() {
            super.init(), this.floraGenerator = new xi(this.blockMetadata, this.HS, this.noise, this.seed, this.floraChances, ((ii, ui) => this.mound(ii, ui)))
          }
          getHeightmapVal(ii, ui) {
            const Ui = this.getGroundHeight(ii, ui);
            return this.canyonStrength > 0 ? Ui - this.canyonStrength * this.canyonDepth * this.noise.canyonDepth(ii, ui) : Ui
          }
          carveGround(ii, ui, Ui) {
            return this.noise.sinkholes.carveGround(ii, ui, Ui)
          }
          allowsPrefab(ii, ui, Ui, ei, Ri) {
            return this.noise.sinkholes.clearsPrefab(ii, ui, Ui, ei, Ri)
          }
          getTopsoilBlock(ii, ui, Ui) {
            const ei = this.noise.sinkholes.wallBlock(ii, ui, Ui, ui);
            return ei || (this.outcropDistance(ii, Ui) <= 2 ? function(ii, ui, Ui, ei) {
              return Ii(ii, ui, Ui, ei ^ Pi) < .85
            }(ii, ui, Ui, this.noise.salt) ? this.ids["Copper Ore"] : this.ids.Andesite : this.soilTop(ii, ui, Ui))
          }
          soilTop(ii, ui, Ui) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(ii, ui, Ui, ei) {
            const Ri = this.noise.sinkholes.wallBlock(ii, ui, Ui, ei);
            return Ri || (ui >= ei - 2 && this.outcropDistance(ii, Ui) <= 1 ? this.ids["Copper Ore"] : this.soilBelow(ii, ui, Ui, ei))
          }
          soilBelow(ii, ui, Ui, ei) {
            return this.copperSeam(ii, ui, Ui) || this.lowsoilBlockType
          }
          outcropDistance(ii, ui) {
            const Ui = function(ii, ui, Ui, ei) {
              const Ri = Math.floor(ii / 36),
                Wi = Math.floor(ui / 36);
              return Zi(Ri, Wi, Ui) >= ei ? 1 / 0 : Math.abs(ii - Xi(Ri, Wi, Ui, 1)) + Math.abs(ui - Xi(Ri, Wi, Ui, 2))
            }(ii, ui, this.noise.salt, this.outcropChance);
            return Ui <= 2 && this.noise.sinkholes.taking(ii, ui) ? 1 / 0 : Ui
          }
          mound(ii, ui) {
            const Ui = function(ii, ui, Ui, ei) {
              return 0 === ei || 1 === ei && Gi(ii, ui, Ui ^ Pi ^ 3) < .5 ? 2 - ei : 0
            }(ii, ui, this.noise.salt, this.outcropDistance(ii, ui));
            return Ui > 0 ? {
              block: this.ids["Copper Ore"],
              height: Ui
            } : null
          }
          copperSeam(ii, ui, Ui) {
            return function(ii, ui, Ui, ei, Ri) {
              const Wi = 1013904242 ^ ei;
              if ((7 & ui) !== (7 & Wi) || Ii(ii >> 3, ui, Ui >> 3, Wi) >= .5) return !1;
              const mi = Ri(ii, Ui);
              return mi > .05 && mi < .95 && Ii(ii, ui, Ui, Wi) < .75
            }(ii, ui, Ui, this.noise.salt, ((ii, ui) => this.noise.canyonDepth(ii, ui))) ? this.ids["Copper Ore"] : 0
          }
          getDryBedBlock(ii, ui, Ui) {
            const ei = this.noise.patch(ii + 900, Ui);
            return ei > .45 ? this.ids.Sand : ei < -.6 ? this.ids.Clay : this.ids.Gravel
          }
        }

        function Ai(ii) {
          return ii < 0 ? 0 : ii > 1 ? 1 : ii
        }
        class Mi {
          constructor(ii, ui, Ui) {
            this.salt = void 0, this.sinkholes = void 0, this.canyon = void 0, this.canyonWarp = void 0, this.canyonMask = void 0, this.patchNoise = void 0, this.fineNoise = void 0, this.canyonAtX = NaN, this.canyonAtZ = NaN, this.canyonAt = 0, this.salt = li(ii), this.sinkholes = new ci(ii, ui, ((ii, ui) => this.fine(ii, ui)), ((ii, ui) => {
              return ei = Ui(ii, ui), Object.hasOwn(vi, ei.key) ? ei.key : null;
              var ei
            })), this.canyon = new Ri.f([{
              amplitude: 1,
              frequency: 1 / 260
            }], `${ii}WastelandCanyon`), this.canyonWarp = new Ri.f([{
              amplitude: 28,
              frequency: 1 / 90
            }], `${ii}WastelandCanyonWarp`), this.canyonMask = new Ri.f([{
              amplitude: 1,
              frequency: 1 / 650
            }], `${ii}WastelandCanyonMask`), this.patchNoise = new Ri.f([{
              amplitude: 1,
              frequency: 1 / 48
            }, {
              amplitude: .4,
              frequency: 1 / 14
            }], `${ii}WastelandPatch`), this.fineNoise = new Ri.f([{
              amplitude: .75,
              frequency: 1 / 16
            }, {
              amplitude: .25,
              frequency: .2
            }], `${ii}WastelandFine`)
          }
          canyonDepth(ii, ui) {
            if (ii === this.canyonAtX && ui === this.canyonAtZ) return this.canyonAt;
            let Ui = 0;
            const ei = Ai(2.5 * (this.canyonMask.getOctaves(ii, ui) + .15));
            if (ei > 0) {
              const Ri = Math.abs(this.canyon.getOctaves(ii + this.canyonWarp.getOctaves(ii, ui), ui + this.canyonWarp.getOctaves(ii + 311, ui - 173))),
                Wi = .09 * ei;
              if (Ri < Wi) {
                const ii = Ai((Wi - Ri) / (.45 * Wi));
                Ui = ii * ii * (3 - 2 * ii)
              }
            }
            return this.canyonAtX = ii, this.canyonAtZ = ui, this.canyonAt = Ui, Ui
          }
          patch(ii, ui) {
            return this.patchNoise.getOctaves(ii, ui)
          }
          fine(ii, ui) {
            return this.fineNoise.getOctaves(ii, ui)
          }
        }
        var bi = Ui(3999),
          Ji = Ui(458),
          wi = Ui(66177),
          Bi = Ui(66170);
        const Li = "oldWorks";

        function Ci(ii) {
          return Uint8Array.from(atob(ii), (ii => ii.charCodeAt(0)))
        }
        let iu = null;

        function uu() {
          return iu ??= function() {
            const ii = new wi.e;
            return ii.set(0, 0, 0, Ci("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")), ii.set(0, 1, 0, Ci("isgBAAOAAR0AA4ABHQADgAEdAAOAAR0AAYABAlYdAAJWAYABHQADVh4AAYABngYAAYABAX8BgAEdAAGAAQF/AYABHQABgAEBfwGAAR0AAYABAX8BgAEdAAGAAQF/AVYdAAFWAX8BgAEdAAFWAX8eAAFWAX8BVp0GAAOAAR0AA4ABHQADgAEdAAOAAR0AA1YdAAGAAQJWHQADgAEeAAFWlCYA")), new Bi.b(Li, {
              x: 0,
              y: 0,
              z: 0
            }, {
              x: 29,
              y: 40,
              z: 29
            }, ii)
          }(), iu
        }
        const Uu = 3,
          eu = 6,
          Ru = {
            name: Li,
            get schematic() {
              return uu()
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
              qualityDistribution: new bi.h([{
                value: Ji.f.UNCOMMON,
                weight: 1
              }, {
                value: Ji.f.RARE,
                weight: 2
              }, {
                value: Ji.f.EPIC,
                weight: 1
              }])
            }],
            spawnerBlockLocations: [{
              localX: 10,
              localY: 2,
              localZ: 16,
              mobTypeDistribution: new bi.h([{
                value: "Draugr Zombie",
                weight: 1
              }])
            }]
          };

        function Wu(ii, ui, Ui) {
          return (0, oi.db)(ii, [{
            prefab: Ru,
            frequency: Ui
          }, ...oi.e.map((ii => ({
            prefab: ii,
            frequency: ui
          })))])
        }
        class mu extends ai {
          constructor(ii, ui, Ui, Wi, mi, li) {
            super(ii, ui, Ui, `${Wi}DustFlats`, mi, li, Wu(ei.i.MEDIUM, 1.25, Uu)), this.key = "dustFlats", this.floraChances = {
              deadBush: .012,
              rock: .0015,
              bone: 2e-4
            }, this.deadTreeChance = 3, this.fallenLogChance = 1, this.outcropChance = Di.dustFlats, this.height = void 0, this.treeMinDist = 20, this.topsoilBlockType = this.ids["Dry Grass Block"], this.height = new Ri.f([{
              amplitude: 5,
              frequency: 1 / 90
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${Wi}DustFlatsHeight`)
          }
          getGroundHeight(ii, ui) {
            return -2 + this.height.getOctaves(ii, ui)
          }
          soilTop(ii, ui, Ui) {
            const ei = this.noise.patch(ii, Ui);
            if (ei > .45) return this.ids.Gravel;
            if (ei < -.55) return this.ids.Sand;
            const Ri = this.noise.fine(ii, Ui);
            return Ri > .3 ? this.ids["Messy Dirt"] : Ri < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
        }
        class lu extends ai {
          constructor(ii, ui, Ui, ei, Wi, mi) {
            super(ii, ui, Ui, `${ei}ScorchedMesa`, Wi, mi), this.key = "scorchedMesa", this.floraChances = {
              deadBush: .015,
              dryCactus: .0012,
              rock: 8e-4
            }, this.outcropChance = Di.scorchedMesa, this.deadTreeChance = 1, this.strataDepth = 90, this.canyonStrength = 1.3, this.height = void 0, this.bandPalette = void 0, this.treeMinDist = 45, this.topsoilBlockType = this.ids["Red Sand"], this.lowsoilBlockType = this.ids["Orange Baked Clay"], this.height = new Ri.f([{
              amplitude: 40,
              frequency: 1 / 300
            }, {
              amplitude: 12,
              frequency: 1 / 80
            }], `${ei}ScorchedMesaHeight`);
            const li = this.ids;
            this.bandPalette = [li["Orange Baked Clay"], li["Baked Clay"], li["Orange Baked Clay"], li["Brown Baked Clay"], li["Red Baked Clay"], li["Orange Baked Clay"], li["Yellow Baked Clay"], li["Baked Clay"], li["Light Gray Baked Clay"], li["Red Baked Clay"], li["White Baked Clay"], li["Brown Baked Clay"]]
          }
          getGroundHeight(ii, ui) {
            const Ui = this.height.getOctaves(ii, ui) + 8;
            if (Ui <= 6) return .6 * Ui;
            const ei = (Ui - 6) / 9,
              Ri = Math.floor(ei);
            return 3.6 + 9 * (Ri + Ai((ei - Ri - .7) / .3)) * 1.5
          }
          soilTop(ii, ui, Ui) {
            return ui >= 12 ? this.ids["Red Sand"] : this.noise.fine(ii, Ui) > .45 ? this.ids["Messy Dirt"] : this.ids["Red Sand"]
          }
          soilBelow(ii, ui, Ui, ei) {
            return ui >= ei - 1 ? this.ids["Red Sand"] : this.getStrataBlock(ii, ui, Ui, ei) || this.lowsoilBlockType
          }
          getStrataBlock(ii, ui, Ui, ei) {
            if (ui < -8) return 0;
            const Ri = this.noise.patch(.25 * ii, .25 * Ui),
              Wi = Math.floor((ui + 4 * Ri) / 3);
            return function(ii, ui, Ui, ei, Ri, Wi, mi) {
              const li = 1541459225 ^ ei;
              return Ri > .15 && ui >= mi - 16 && Gi(Wi, 1, li) < .25 && Ii(ii, ui, Ui, li) < .06
            }(ii, ui, Ui, this.noise.salt, Ri, Wi, ei) ? this.ids["Gold Ore"] : this.bandPalette[Math.floor(Gi(Wi, 0, this.noise.salt) * this.bandPalette.length)]
          }
          getDryBedBlock(ii, ui, Ui) {
            return this.ids["Red Sand"]
          }
        }
        class Gu extends ai {
          constructor(ii, ui, Ui, ei, Wi, mi) {
            super(ii, ui, Ui, `${ei}ShatteredHighlands`, Wi, mi), this.key = "shatteredHighlands", this.floraChances = {
              deadBush: .006,
              rock: .004
            }, this.outcropChance = Di.shatteredHighlands, this.deadTreeChance = 2, this.fallenLogChance = 1, this.strataDepth = 24, this.canyonStrength = .3, this.ridge1 = void 0, this.ridge2 = void 0, this.bumps = void 0, this.treeMinDist = 30, this.topsoilBlockType = this.ids["Rocky Dirt"], this.ridge1 = new Ri.f([{
              amplitude: 60,
              frequency: 1 / 240
            }], `${ei}HighlandsRidge1`), this.ridge2 = new Ri.f([{
              amplitude: 25,
              frequency: 1 / 110
            }], `${ei}HighlandsRidge2`), this.bumps = new Ri.f([{
              amplitude: 6,
              frequency: .02
            }], `${ei}HighlandsBumps`)
          }
          getGroundHeight(ii, ui) {
            return 1.2 * (85 - Math.abs(this.ridge1.getOctaves(ii, ui)) - Math.abs(this.ridge2.getOctaves(ii, ui))) - 25 + this.bumps.getOctaves(ii, ui)
          }
          soilTop(ii, ui, Ui) {
            const ei = this.noise.fine(ii, Ui);
            return ui > 58 ? ei > .35 ? this.ids.Gravel : ei < -.4 ? this.ids.Andesite : this.ids.Stone : ui > 36 ? ei > .25 ? this.ids.Gravel : ei < -.45 ? this.ids.Stone : this.ids["Rocky Dirt"] : ei > .3 ? this.ids["Messy Dirt"] : ei < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
          soilBelow(ii, ui, Ui, ei) {
            const Ri = this.peakSeam(ii, ui, Ui);
            return 0 !== Ri ? Ri : ui > 50 ? this.ids.Stone : ui > 34 ? this.ids["Rocky Dirt"] : this.ids.Dirt
          }
          getStrataBlock(ii, ui, Ui, ei) {
            return this.peakSeam(ii, ui, Ui)
          }
          peakSeam(ii, ui, Ui) {
            const ei = function(ii, ui, Ui, ei) {
              if (ui <= 40 || ui % 3 !== 0) return null;
              const Ri = 2600822924 ^ ei,
                Wi = Gi(ui, 0, Ri),
                mi = Wi < .4 ? "Coal Ore" : Wi < .7 ? "Iron Ore" : null;
              return null === mi || Ii(ii >> 2, ui, Ui >> 2, Ri) >= .25 ? null : Ii(ii, ui, Ui, Ri) < .65 ? mi : null
            }(ii, ui, Ui, this.noise.salt);
            return ei ? this.ids[ei] : 0
          }
        }
        class Iu extends ai {
          constructor(ii, ui, Ui, Wi, mi, li) {
            super(ii, ui, Ui, `${Wi}RuinFields`, mi, li, Wu(ei.i.HIGH, 2.25, eu)), this.key = "ruinFields", this.floraChances = {
              deadBush: .02,
              rubble: .008,
              rock: .001,
              bone: 3e-4
            }, this.outcropChance = Di.ruinFields, this.deadTreeChance = 3, this.fallenLogChance = 2, this.canyonStrength = .45, this.height = void 0, this.treeMinDist = 12, this.topsoilBlockType = this.ids["Overgrown Dry Grass Block"], this.height = new Ri.f([{
              amplitude: 3,
              frequency: 1 / 80
            }, {
              amplitude: 1.5,
              frequency: .04
            }], `${Wi}RuinFieldsHeight`)
          }
          getGroundHeight(ii, ui) {
            return -3 + this.height.getOctaves(ii, ui)
          }
          soilTop(ii, ui, Ui) {
            const ei = Gi(ii, Ui, 461845907 ^ this.noise.salt);
            return ei < .05 ? this.ids["Mossy Messy Stone"] : ei < .08 ? this.ids["Messy Stone"] : ei < .09 ? this.ids["Cracked Stone Bricks"] : this.noise.fine(ii, Ui) > -.1 ? this.ids["Overgrown Dry Grass Block"] : this.ids["Dry Grass Block"]
          }
        }
        class vu extends ai {
          constructor(ii, ui, Ui, ei, Wi, mi) {
            super(ii, ui, Ui, `${ei}SaltFlats`, Wi, mi), this.key = "saltFlats", this.floraChances = {
              deadBush: .002,
              bone: 6e-4
            }, this.outcropChance = Di.saltFlats, this.canyonStrength = 0, this.strataDepth = 6, this.height = void 0, this.treeMinDist = null, this.topsoilBlockType = this.ids.Chalk, this.lowsoilBlockType = this.ids.Sand, this.height = new Ri.f([{
              amplitude: 1.5,
              frequency: 1 / 120
            }, {
              amplitude: .6,
              frequency: .05
            }], `${ei}SaltFlatsHeight`)
          }
          getGroundHeight(ii, ui) {
            return -8 + this.height.getOctaves(ii, ui)
          }
          soilTop(ii, ui, Ui) {
            const ei = this.noise.patch(ii, Ui);
            return ei > .5 ? this.ids.Sand : ei < -.55 ? this.ids.Clay : this.ids.Chalk
          }
          soilBelow(ii, ui, Ui, ei) {
            return ui >= ei - 2 ? this.ids.Sand : this.ids.Clay
          }
          getStrataBlock(ii, ui, Ui, ei) {
            return this.noise.sinkholes.wallBlock(ii, ui, Ui, ei)
          }
        }
        class Su extends ai {
          constructor(ii, ui, Ui, ei, Wi, mi) {
            super(ii, ui, Ui, `${ei}SurvivorGrove`, Wi, mi), this.key = "survivorGrove", this.floraChances = {
              grass: .12,
              tallGrass: .015,
              deadBush: .004
            }, this.mapleTreeChance = 6, this.deadTreeChance = 1, this.canyonStrength = .3, this.outcropChance = Di.survivorGrove, this.height = void 0, this.treeMinDist = 9, this.topsoilBlockType = this.ids["Grass Block"], this.height = new Ri.f([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${ei}SurvivorGroveHeight`)
          }
          getGroundHeight(ii, ui) {
            return -3 + this.height.getOctaves(ii, ui)
          }
          soilTop(ii, ui, Ui) {
            return this.noise.fine(ii, Ui) < -.6 ? this.ids["Dry Grass Block"] : this.ids["Grass Block"]
          }
          getDryBedBlock(ii, ui, Ui) {
            return this.ids.Dirt
          }
        }
        const Pu = {
          buildBiomes: function(ii) {
            let {
              HS: ui,
              blockMetadata: Ui,
              worldGenerator: ei,
              seed: Ri,
              biomeOpts: mi,
              biomeAt: li
            } = ii;
            const Gi = [ui, Ui, ei, Ri, mi, new Mi(Ri, Ui, li)],
              Ii = {
                dustFlats: new mu(...Gi),
                scorchedMesa: new lu(...Gi),
                shatteredHighlands: new Gu(...Gi),
                ruinFields: new Iu(...Gi),
                saltFlats: new vu(...Gi),
                survivorGrove: new Su(...Gi)
              },
              Si = (0, Wi.g)(Ui);
            return Object.keys(vi).map((ii => ({
              biome: Ii[ii],
              frequency: vi[ii],
              altBiome: null,
              ...Si
            })))
          }
        }
      },
      420: (ii, ui, Ui) => {
        Ui.d(ui, {
          c: () => ei
        });
        class ei {
          constructor(ii, ui) {
            this.keyToValueTable = ii, this.valueToKeyTable = void 0;
            const Ui = {};
            for (const ei in this.keyToValueTable) {
              const ii = this.keyToValueTable[ei];
              if (void 0 !== Ui[ii]) throw new Error(`Duplicate value found in bi-directional table: ${String(ii)}`);
              Ui[ii] = "string" === ui ? ei : Number(ei)
            }
            this.valueToKeyTable = Ui
          }
          get(ii) {
            return this.keyToValueTable[ii]
          }
          reverseGet(ii) {
            return this.valueToKeyTable[ii]
          }
        }
      },
      66170: (ii, ui, Ui) => {
        Ui.d(ui, {
          b: () => Ri
        });
        var ei = Ui(66177);
        class Ri {
          constructor(ii, ui, Ui, Ri) {
            let Wi = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new ei.e,
              mi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {
                x: 0,
                y: 0,
                z: 0
              },
              li = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              Gi = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
            this.name = ii, this.startOffset = ui, this.dimensions = Ui, this.rleChunkStorage = Ri, this.blockData = Wi, this.pasteOffset = mi, this.lobbyCode = li, this.disjoint = Gi
          }
          getRLEChunk(ii, ui, Ui) {
            return this.rleChunkStorage.get(ii, ui, Ui)
          }
          getNumRLEChunks() {
            return this.rleChunkStorage.getNumItems()
          }* getRLECoords() {
            const ii = [0, 0, 0];
            for (const {
                x: ui,
                y: Ui,
                z: ei
              }
              of this.rleChunkStorage) ii[0] = ui, ii[1] = Ui, ii[2] = ei, yield ii
          }
        }
      },
      66177: (ii, ui, Ui) => {
        Ui.d(ui, {
          e: () => ei
        });
        class ei {
          constructor() {
            this.storage = new Map, this.zeroStorage = new Map, this.mutationCountMask = 2147483647, this.mutationCount = 0, this.itemCount = 0, this.hasBoxes = !1
          }
          set(ii, ui, Ui, ei) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const Ri = 1023 & ii | (1023 & ui) << 10 | (1023 & Ui) << 20;
            let Wi = ei;
            if (Gi(ii) && Gi(ui) && Gi(Ui) || (Wi = new Ii(ii, ui, Ui, ei), this.hasBoxes = !0), Math.abs(ii) < 512 && Math.abs(ui) < 512 && Math.abs(Ui) < 512) {
              const ii = this.unbox(this.zeroStorage.get(Ri));
              return this.zeroStorage.has(Ri) || this.itemCount++, this.zeroStorage.set(Ri, Wi), ii
            }
            const mi = ii >> 10 & 1023 | (ui >> 10 & 1023) << 10 | (Ui >> 10 & 1023) << 20;
            let li = this.storage.get(mi);
            li || (li = new Map, this.storage.set(mi, li));
            const vi = this.unbox(li.get(Ri));
            return li.has(Ri) || this.itemCount++, li.set(Ri, Wi), vi
          }
          get(ii, ui, Ui) {
            var ei;
            const Ri = 1023 & ii | (1023 & ui) << 10 | (1023 & Ui) << 20;
            if (Math.abs(ii) < 512 && Math.abs(ui) < 512 && Math.abs(Ui) < 512) return this.unbox(this.zeroStorage.get(Ri));
            const Wi = ii >> 10 & 1023 | (ui >> 10 & 1023) << 10 | (Ui >> 10 & 1023) << 20;
            return this.unbox(null === (ei = this.storage.get(Wi)) || void 0 === ei ? void 0 : ei.get(Ri))
          }
          remove(ii, ui, Ui) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const ei = 1023 & ii | (1023 & ui) << 10 | (1023 & Ui) << 20;
            if (Math.abs(ii) < 512 && Math.abs(ui) < 512 && Math.abs(Ui) < 512) return void(this.zeroStorage.delete(ei) && this.itemCount--);
            const Ri = ii >> 10 & 1023 | (ui >> 10 & 1023) << 10 | (Ui >> 10 & 1023) << 20,
              Wi = this.storage.get(Ri);
            Wi && Wi.delete(ei) && this.itemCount--
          }
          removeBy(ii) {
            for (const {
                x: ui,
                y: Ui,
                z: ei,
                val: Ri
              }
              of this.iterate(!0)) {
              ii(ui, Ui, ei, Ri) && this.remove(ui, Ui, ei)
            }
          }
          unbox(ii) {
            return this.hasBoxes && Si(ii) ? ii.val : ii
          }* iterate(ii) {
            let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Di;
            const Ui = this.mutationCount;
            for (const ei of ui(this.zeroStorage)) {
              if (!this.zeroStorage.has(ei)) continue;
              const ui = this.zeroStorage.get(ei);
              if (this.hasBoxes && Si(ui) ? yield {
                  x: ui.x,
                  y: ui.y,
                  z: ui.z,
                  val: ui.val
                } : yield {
                  x: Ri(ei),
                  y: Wi(ei),
                  z: mi(ei),
                  val: ui
                }, !ii && Ui !== this.mutationCount) throw new Zi
            }
            for (const ei of ui(this.storage)) {
              const Ri = this.storage.get(ei);
              if (Ri)
                for (const Wi of ui(Ri)) {
                  if (!Ri.has(Wi)) continue;
                  const ui = Ri.get(Wi);
                  if (this.hasBoxes && Si(ui) ? yield {
                      x: ui.x,
                      y: ui.y,
                      z: ui.z,
                      val: ui.val
                    } : yield {
                      x: li(ei, Wi, 0),
                      y: li(ei, Wi, 10),
                      z: li(ei, Wi, 20),
                      val: ui
                    }, !ii && Ui !== this.mutationCount) throw new Zi
                }
            }
          }
          entries() {
            return Array.from(this.iterate(!0))
          }
          iterateUnorderedAllowingMutation() {
            return this.iterate(!0, Pi)
          }
          forEachUnordered(ii) {
            this.zeroStorage.forEach(((ui, Ui) => {
              this.hasBoxes && Si(ui) ? ii(ui.x, ui.y, ui.z, ui.val) : ii(Ri(Ui), Wi(Ui), mi(Ui), ui)
            })), this.storage.forEach(((ui, Ui) => {
              ui.forEach(((ui, ei) => {
                this.hasBoxes && Si(ui) ? ii(ui.x, ui.y, ui.z, ui.val) : ii(li(Ui, ei, 0), li(Ui, ei, 10), li(Ui, ei, 20), ui)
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
            let ii = 0;
            for (const ui of this.storage.values()) ii += ui.size;
            return ii += this.zeroStorage.size, ii
          }
        }

        function Ri(ii) {
          return ii << 22 >> 22
        }

        function Wi(ii) {
          return ii << 12 >> 22
        }

        function mi(ii) {
          return ii << 2 >> 22
        }

        function li(ii, ui, Ui) {
          return ((ii >> Ui & 1023) << 10 | ui >> Ui & 1023) << 12 >> 12
        }

        function Gi(ii) {
          return ii << 12 >> 12 === ii && (0 !== ii || 1 / ii > 0)
        }
        class Ii {
          constructor(ii, ui, Ui, ei) {
            this.x = ii, this.y = ui, this.z = Ui, this.val = ei, vi.add(this)
          }
        }
        const vi = new WeakSet;

        function Si(ii) {
          return "object" === typeof ii && null !== ii && vi.has(ii)
        }

        function Pi(ii) {
          return Array.from(ii.keys())
        }

        function Di(ii) {
          return Array.from(ii.keys()).sort(((ii, ui) => ii - ui))
        }
        class Zi extends Error {
          constructor() {
            super(`${ei.name} has been mutated during iteration`)
          }
        }
      },
      66240: (ii, ui, Ui) => {
        Ui.d(ui, {
          e: () => ei,
          g: () => mi
        });
        class ei {
          constructor(ii, ui, Ui) {
            var ei;
            this.name = ii, this.max = ui, this.iK = Ui, this.head = new li(0, null, null), this.size = 0, this.epoch = 0, this.epochStartMs = Date.now(), this.hits = 0, this.misses = 0;
            const Ri = setInterval((() => {
              this.dropIdleEntriesIfDue(Date.now())
            }), Ui);
            null === (ei = Ri.unref) || void 0 === ei || ei.call(Ri)
          }
          setMax(ii) {
            for (this.max = ii; this.size > ii;) this.drop(this.head.prev)
          }
          partition() {
            return new Ri(this)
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
          recordLookup(ii) {
            if (void 0 !== ii) return this.hits++, ii.epoch = this.epoch, this.head.next !== ii && (Gi(ii), this.linkFirst(ii)), ii.value;
            this.misses++
          }
          add(ii) {
            this.dropIdleEntriesIfDue(Date.now()), ii.epoch = this.epoch, this.linkFirst(ii), this.size++, this.size > this.max && this.drop(this.head.prev)
          }
          replace(ii, ui) {
            Gi(ii), this.size--, this.add(ui)
          }
          dropIdleEntriesIfDue(ii) {
            ii - this.epochStartMs >= this.iK && (this.dropEntriesIdleSince(this.epoch - 1), this.epoch++, this.epochStartMs = ii)
          }
          dropEntriesIdleSince(ii) {
            for (; this.size > 0 && this.head.prev.epoch < ii;) this.drop(this.head.prev)
          }
          drop(ii) {
            Gi(ii), ii.entries.delete(ii.key), this.size--
          }
          linkFirst(ii) {
            const ui = this.head.next;
            ii.prev = this.head, ii.next = ui, ui.prev = ii, this.head.next = ii
          }
        }
        class Ri {
          constructor(ii) {
            this.partitioner = ii, this.entries = new Map
          }
          get(ii, ui) {
            return this.partitioner.recordLookup(this.entries.get(mi(ii, ui)))
          }
          set(ii, ui, Ui) {
            const ei = mi(ii, ui),
              Ri = new li(ei, Ui, this.entries),
              Wi = this.entries.get(ei);
            this.entries.set(ei, Ri), void 0 === Wi ? this.partitioner.add(Ri) : this.partitioner.replace(Wi, Ri)
          }
        }
        const Wi = 2 ** 25;

        function mi(ii, ui) {
          return ii > -Wi && ii < Wi && ui > -Wi && ui < Wi ? ii * (2 * Wi) + ui : `${ii}|${ui}`
        }
        class li {
          constructor(ii, ui, Ui) {
            this.key = ii, this.value = ui, this.entries = Ui, this.prev = this, this.next = this, this.epoch = 0
          }
        }

        function Gi(ii) {
          ii.prev.next = ii.next, ii.next.prev = ii.prev
        }
      },
      66185: (ii, ui, Ui) => {
        function ei(ii) {
          const ui = atob(ii),
            Ui = new Uint8Array(ui.length);
          for (let ei = 0; ei < ui.length; ei++) Ui[ei] = ui.charCodeAt(ei);
          return Ui
        }
        Ui.d(ui, {
          d: () => ei
        })
      },
      66190: (ii, ui, Ui) => {
        Ui.d(ui, {
          c: () => xi,
          e: () => gi,
          g: () => ji,
          j: () => bi,
          l: () => Ji,
          m: () => iu,
          p: () => ni,
          q: () => ci,
          u: () => Ci,
          v: () => Li,
          w: () => ai,
          y: () => Vi,
          B: () => yi,
          C: () => Hi,
          E: () => Fi,
          H: () => Ai,
          J: () => fi,
          M: () => oi,
          O: () => Ei,
          S: () => wi,
          T: () => Bi,
          X: () => Mi,
          $: () => Ki,
          cb: () => Ni,
          db: () => ki
        });
        var ei = Ui(66141),
          Ri = Ui(458),
          Wi = Ui(66194),
          mi = Ui(66156),
          li = Ui(66170),
          Gi = Ui(66177),
          Ii = Ui(66185);

        function vi(ii, ui, Ui) {
          const ei = new Gi.e;
          for (const Wi of Ui) {
            const ii = ei.get(Wi.chunkX, Wi.chunkY, Wi.chunkZ);
            if (!(0, Ri.C)(ii)) throw new Error(`Duplicate chunk at ${Wi.chunkX}, ${Wi.chunkY}, ${Wi.chunkZ}`);
            ei.set(Wi.chunkX, Wi.chunkY, Wi.chunkZ, Wi.rle)
          }
          return new li.b(ii, {
            x: 0,
            y: 0,
            z: 0
          }, ui, ei)
        }
        const Si = {
          treeJungleLarge1: vi("treeJungleLarge1", {
            x: 31,
            y: 33,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Ii.d)("gIACAA==")
          }]),
          treeJungleLarge2: vi("treeJungleLarge2", {
            x: 28,
            y: 35,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Ii.d)("gIACAA==")
          }]),
          treeMapleLarge1: vi("treeMapleLarge1", {
            x: 24,
            y: 27,
            z: 24
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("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")
          }]),
          treeMapleLarge2: vi("treeMapleLarge2", {
            x: 32,
            y: 34,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("iB4AAdIBAgAB0gEdAAHSAQEAAdIBHAAB0gGeBwAB0gEeAATSAQIAAdIBGQAB4w8BAALSAQIAAdIBGQAG0gEeAAHSAeoFAAHSAQIAAeMPAQAC0gEaAAHSAQIAAdIBAQAB0gEZAAHSARkAAdIBBAAB4w8B0gEZAAHSAQQAAdIBEQAB0gEDAAHSARwABdIBGQAB0gEBAAXSARoACNIBGQAB0gEBAAHSAQEAAtIBHAAB0gEBAAHSAY0FAALSAR0AAdIBAgAB0gEYAAHSAQEAAdIBAQAE0gEXAAjSARMAAtIBAgAB0gECAAHSAQQAAtIBEgAB0gEBAAHSAQMAA9IBAwAB0gETAAHSAQoAAdIBDAAD0gECAAHSAQEAAdIBGAAD0gEBAATSARkAAtIBAeMPAdIBAQAD0gEWAAHSAQEAAtIBBQAB4w8YAAHjDwHSAQEAAdIBHwAB0gEBAAHSAaoFAAHSAQIAAdIBAQAB0gEOAAHSAQYAAdIBAwAB0gECAALSAQHjDw0AAdIBBAAC0gEEAAHSAQIAA9IBAQAC0gENAAHSAQQAAeMPAQAB0gEBAAfSARQABNIBAQAC0gEBAAPSAQEAAtIBFAAC0gECAAPSAQEAAdIBAQAB0gEMAAHSAQEAAdIBAeMPAdIBAwAB0gEBAAHSAQMAAdIBEQAB0gECAAHSAQHjDwEAAtIBFgAD0gEBAAHSAQMAAtIBFgAB0gECAALSAQEAAdIBGQAB0gEFAALSAQEAAdIBHAAD0gEdAAHSAR8AAdIB3QQAAdIBAQAB0gEGAAHSAQUAAQkDAAHSAQwAA9IBBAAB0gEBAALSAQMAAdIBAQAB0gEBAAHSAQ4AAtIBBAAB0gEBAAHSAQMAAuMPAQAB0gEB4w8B0gEB4w8MAAHSAQUAAdIBAQAB0gECAAHSAQEABdIBFAAB0gEBAAHSAQMABdIBAgAB4w8UAAHSAQIAAtIBAQAD0gEPAAHjDwcAAdIBBAAC0gEQAALSAQEAAtIBAQAB0gEXAAHjDwEABdIBAQAB0gEYAAHSAQHjDwHSAQEAAtIBAQAC0gEWAAXSAQIAAdIBGgAC0gEfAAHSAQIAAdIBAQAB0gEdAAHSAb0DAAHSAQIAAdIBHQAB0gF9AALSAQEAAdIBBgAC0gEBAAHSAQEAAQkBAAHSAQ0AAdIBAgABCQHSAQQAAtIBAQAB0gEBAAHSAQMAAtIBDgAC0gEGAALSAQIAAtIBAgAB0gENAAHSAQEAAdIBAQAB0gECAAEJAtIBAQAB0gECAAHSAQEAAtIBAQAB0gEMAAHSAQcAAdIBAwAG0gEVAAHSAQQAA9IBAQAB4w8B0gEcAAHjDwLSAQ4AAtIBAeMPAQAB0gEBCQIAAtIBFgAE0gEBAAHSAQEAA9IBFwAB0gEBAAPSAQEAAdIBAQAB0gEWAALSAQEABNIBGQAB0gEBAAXSARkAAdIBAQAC0gEBAAPSARsAAdIBAgAB4w+9AwAC0gEdAAPSAQEAAdIBHAAB0gFgAALSAQMAAQkB0gEBAAHSAQIAAgkDAAHSAQsAAdIBAQkB0gEBCQYABtIBAQABCQEAA9IBCQAB0gEBAAXSAQQABNIBAeMPBAAB4w8B0gEMAAHjDwHSAQEAAtIBAgkD0gEDAAHSAQYAAdIBCwAB0gEFAAHSAQEJBAAC0gEBAAHSAQQAAdIBEQAD0gEDAAPSAREAAtIBAQkDAAHSAQEAAdIBBQAC0gENAAHSAQEAAtIBAgABCQHSAQEAAdIBFgAB0gEB4w8G0gEBAAHSAQEAAdIBFQAC0gECAAPSAQEAAdIBFwAC0gEBAATSARkAAtIBAQAG0gEYAAHSAQEABNIBGwAB4w8BAAHSAQEAAdIBvAMAAdIBAQAD0gEbAAPSAR4AAtIBAeMPSQAB0gERAALSAQIJBAABCQMAAgkB4w8DAAHSAQwAAtIBAQkB0gEBAAHSAQEJBAAB0gEDAALSAQIAAeMPAdIBDgAD0gEBCQMAAdIBAwAC0gECAAHSAQEAAtIBCgAB0gEBAATSAQIAA9IBAgAC0gEB4w8BAAHSAQEABNIBCwAB0gELAAHSAQIAAdIBAgAB4w8C0gERAAHjDwLSAQMAAdIBAgAB0gEBAALSAQ0AAdIBAQkBAAHjDwIAAdIBAeMPAwAB4w8B0gEQAALSAQEABdIBAeMPAQAB0gEVAALSAQMABdIBGgAC0gEB4w8B0gECAAHSARUAAdIBAwAB0gEBAALSARkAAeMPAdIBAeMPAdIBAQAB0gEcAAXSARsABNIBHgAB4w+eAwAB0gEBCQHSAR0AAdIBAQAC0gEbAALSAQEAAdIBHQAB0gEFAAEJHwADCQQAAdIBEQAB0gEBAAEJBwABCQEAAdIBAQAB0gEQAAPSAQEAAdIBAQkHAAHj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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Ii.d)("gIACAA==")
          }]),
          treePalmLarge1: vi("treePalmLarge1", {
            x: 11,
            y: 14,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("xQoAAeYP/gcAA/ADnQgAA/AD2wcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AOdBQAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMbAAHmDwHwAwIAAfYDAgAB8AMB5g8ZAAXwAx0AAfADvAcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AP8BwAD8APdBwAD8AP+BwAB5g+6tQEA")
          }]),
          treePalmLarge2: vi("treePalmLarge2", {
            x: 13,
            y: 16,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("hgsAAeYP/gcAA/ADnQgAA/AD/QcAA/AD2gcAAfADBwAB8AMYAALwAwEAAfADAQAC8APcBAAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDGgAB5g8B8AMDAAH2AwMAAfADAeYPFwAH8AMcAAHwA7sHAAHwAwcAAfADGAAC8AMBAAHwAwEAAvAD+wcAA/AD/QcAA/AD3QcAA/AD/gcAAeYP+aQBAA==")
          }]),
          treePineLarge1: vi("treePineLarge1", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Ii.d)("zUgAA9AB/AcAAdABAagNBNABGwAD0AGdBwAB0AEgAALQARsAAeQPBtABGgAD0AEBCgHQAR0AAtABHgAC0AEfAAHkD7wGAALQAQIKHQAB0AECCgHQARsAAtABAgoC0AEBqA0ZAAHQAQMKAtABGwAC0AEBCgHQAR0AAdABAQoB0AEdAAPQAR4AAeQPnQYAAdABAgoB0AEbAAHQAQHkDwIKAtABGQAD0AECCgPQARkAAtABAwoB0AEcAAPQAR4AAtABHgAB0AEfAAHQAb0GAAHQAQEAAagNAdABGgAD0AEB5A8E0AEaAAHQAQEKA9ABHAAD0AG7BwAG0AEcAAHQAQEAAdABj4cBAA==")
          }]),
          treePineLarge2: vi("treePineLarge2", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Ii.d)("y1AAA9ABvAcAAtABAagNPAABqA0F0AEbAAHkDwLQAZwHAAPQAQHkDx4AAtABGwAG0AEbAAHQAQHkDwHQAQEKAdABHAAD0AH7BgAD0AECCh0AAdABAgoB0AEaAAHkDwLQAQIKAtABGgAB0AEDCgLQARoAAtABAgoB0AEcAAPQAR4AAdABHwAB0AGcBgAB0AEB5A8B0AECCgHQAQGoDRsAAdABAgoB0AEaAAPQAQIKA9ABGQAC0AEDCgHQARoAAdABAwoB0AEcAAHQAQEKAdABHQAB0AEB5A8B0AEdAALQAZwGAAfQARwAAdABHAAC0AEB5A8F0AEZAALQAQEKAdABAeQPAtABGgAB0AEB5A8BCgHQAR0AAtAB2wYAB9ABOgAC0AEB5A8C0AEdAAHQAQHkDwLQAR0AAdAB/QYAA9ABAeQP8ncA")
          }]),
          treeSpectralLarge1: vi("treeSpectralLarge1", {
            x: 37,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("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AuAMAv8MAwAD/wwTAAH/DAEAA+AMBQAC4AwB/wwTAAH/DAEAA+AMBAAF/wwHAAL/DAkAAv8MAuAMAf8MAQAB/wwCAAH/DAHgDAEAAeAMCAAD/wwDAAHgDAQAAf8MAgAB4AwFAAT/DAgABP8MAQAD4AwDAAH/DAEAAf8MAQAB/wwEAAHdDALgDAH/DAcABv8MA+AMAwAB/wwBAAHgDAH/DAEAAeAMBwAB/wwFAALgDAP/DAMAAuAMCAAB/wwLAAH/DAEAAf8MAuAMBQAB/wwXAAHgDAL/DBsAAf8MAgAB/wwB4AwB/wwGAATgDAQAAf8MDgAB4AwBAAH/DAYABOAMBAAB/wwSAAPgDAMABv8MAQAB/wwNAAH/DAHgDAIAA+AMAf8MAgAH/wwBAAH/DMcDAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAC/wwB4AwB/wwUAALgDAH/DAUAAf8MAuAMAv8MEgAE4AwFAAb/DBEAA+AMAQAB/wwFAAHgDAb/DAMAAv8MCAAB/wwD4AwD/wwDAAHgDAMAAf8MAwAC4AwCAAP/DAMAAuAMAgAD4AwBAAHgDAH/DAHgDAQAAf8MBgAC/wwC4AwD/wwB4AwCAATgDAEAAf8MAwAB/wwLAAP/DAEAAuAMBQAD4AwCAAH/DAMAAf8MDgAB4AwD/wwFAAHgDBcAAf8MAeAMAf8MBgAB4AwUAAH/DAHgDAH/DAcAA+AMDAAB/wwIAAHgDAQAAeAMAf8MAQAB3QwD4AwCAAH/DAgAAf8MAwAB/wwIAAPgDAIAAd0MA/8MAQAB/wwIAAH/DAMAAf8MAwAB/wwB4AwB/wwCAALgDAL/DAEABv8MiQUAAuAMFAAC4AwGAAL/DAPgDAEAAf8MDwAD4AwIAAT/DALgDA4AB+AMBAAB/wwBAAL/DAEAAv8MAuAMAf8MAQAC4AwBAAHgDAMABuAMAv8MAQAB/wwBAAH/DAQAAf8MAeAMAwAC4AwBAAbgDAEABuAMAQAB/wwOAAL/DAEAA+AMAQAH4AwDAAH/DBEAAf8MAuAMAf8MBQAB4AwFAAP/DAEAAf8MDQAB/wwGAAPgDAQAA/8MAQAB/wwMAAL/DAUABOAMBAAD/wwBAAH/DAwAAf8MAwAB/wwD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/wwCAAL/DAHgDAH/DAkAAv8MAgAB/wwDAAL/DAEAAf8MAuAMAQAB/wwBAAHgDAEAAeAMAf8MAeAMAf8MCQAD/wwFAAHgDAEAAv8MAQAC4AwB/wwB4AwB/wwCAAHgDAL/DAwAAv8MBAAB/wwB4AwD/wwBAAL/DAEAAf8MAQAD/wwJAAL/DAHdDAYAAf8MAQAB3QwBAALgDAL/DAEAA/8MVgAH4AwaAAXgDPgDAAHgDB8AAuAMIAAB4AwyAAH/DAEAAf8MHwAB4AwdAAH/DAEAAv8MAQAB/wwbAAP/DAHgDAoAAuAMEAAB4AwBAAH/DAgAAv8MBOAMBQAB/wwUAAH/DAEAAf8MBuAMAf8MAgAB/wwSAAn/DAHgDAEAA+AMEgAB/wwBAAL/DAHgDAEAAf8MAeAMAQAC/wwB3QwUAAH/DAMAAd0MAf8MAd0MAf8MAQAB3QwB/wxYAAXgDJAEAAH/DB8AAf8MEgAB/wwMAAH/DBIAAf8MDAAB/wwKAAH/DAcAAf8MCwAB/wwB4AwKAAH/DAcAAf8MCwAB4AwB/wwBAAH/DAgAAf8MBwAB/wwLAAL/DAoAAf8MBwAB/wwOAAH/DAgAAf8MAeAMBgAB/wwNAAH/DAcAAf8MAQAG4AwB/wwB4AwB/wwYAAH/DAfgDBcAAeAMAv8MA+AMAv8MAQAC/wwVAAHgDAH/DAEAA/8MAQAD/wwYAAL/DAHdDAH/DAHgDJkGAAH/DBMAAf8MAQAB4AwJAAH/DBMAAeAMCwAB/wwfAAL/DAMAA+AMAf8MFAAC4AwBAAP/DAbgDAH/DBMAAv8MAQAC4AwD/wwD4AwC/wwUAAv/DBkAA/8MAd0MAf8MAeAMAf8M2gUAAf8MHwAB/wwCAAH/DBMAAf8MCAAB/wwCAAH/DAIAAf8MEAAB/wwIAAH/DAIAAf8MAgAB/wwQAAH/DAcAAf8MAeAMAgAB/wwCAAH/DBAAAf8MAQAD/wwHAAH/DAEAAv8MDwAB/wwC4AwD/wwB4AwBAAH/DAEAAf8MAQAD4AwBAAH/DA8ABv8MAuAMAgAB/wwB4AwB/wwC4AwC/wwRAAH/DAEAAv8MAeAMAf8MAeAMBP8MAeAMAQAB4AwB/wwRAAHdDAL/DAHdDAIAAd0MAf8MAt0MAQAD/wyvBgAB/wwfAAH/DAMAA/8MAwAB/wwVAAH/DAIABf8MAgAB/wwEAAH/DBAAAf8MAQAB4AwF/wwB4AwBAAH/DAIAAf8MAgAB/wwQAAf/DALgDAH/DAHgDAX/DBEAAf8MAQAD/wwC4AwD/wwCAAHdDAH/DAHdDBIABf8MAgAB3QzZBQAB/wwfAAH/DB8AAf8MCwAB/wwTAAH/DAsAAf8MEgAB4AwD/wwJAAH/DBEABv8MCAAB4AwQAAH/DAHgDAX/DALgDAQAAv8MAeAMEAAH/wwF4AwBAAHgDAH/DBEAAd0MBv8MA+AMAf8MBAAB/wwRAAHdDAH/DALdDAL/DAHdDAL/DEgA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Ii.d)("w18AAf8M3wcAAf8MPAAB/wzBBgAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MHQAB4AwBAAH/DL0HAAH/DAHgDAEAAf8MHQAD4AwB/wwbAAX/DPsFAAH/DB8AAf8MYAAB/ww/AAPgDAH/DBsABeAMHAAD4AycBwAB/wwfAALgDAP/DBsABOAMHAAC4AwD/wybBgAB/wwfAAH/DCIAAf8MHAAB/wwB4AwBAAH/DBwAAf8MAQAC/wwcAAHgDAIAAf8MHAAD4AwB/wwcAAHgDAP/DJwFAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MXwAB/wwfAAHgDAH/DB4AAf8MHwAC/wwBAAHgDBwABP8MnAYAAf8MfwAB/wwfAAH/DB8AAf8MAeAMAf8MHQAB/wygDwAB/wwfAAH/DB8AAf8MHwAB/wzeDgAB/ww/AAH/DL8IAAH/DB8AAf8M3wYAAf8MHwAB/wwfAAHgDP8wAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Ii.d)("EgAB/wwfAAH/DN8HAALgDAH/DB0AAeAMAd0M3QcAAf8MA+AMAf8MHAAB/wwB4AwC3QwcAAH/DAHgDB4AAd0MngcAAf8MA+AMAf8MGwAC/wwB4AwB/wwcAAH/DALgDAL/DBsAAf8MnQcAAeAMAQAE4AwB/wwEAAL/DBQAAv8MAuAMBQAB4AwXAAH/DAHgDAL/DAUAAd0MAf8MFQAD/wwB3QwdAAH/DP0GAAH/DAPgDAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAC/wwB4AwBAAHgDAQAAd0MAuAMEwAB4AwD/wwB4AwB/wwFAAL/DBUAAf8MAQAB3QwB/wwGAAH/DBQAAf8MAd0M/QYAAf8MAeAMA/8MAwAD/wwC4AwB/wwB4AwQAAH/DAEABP8MBAAC/wwB4AwC/wwRAAb/DAQABP8MFAAC/wwJAAHdDBQAAv8M/QYAAeAMBf8MBAAC4AwTAAf/DAMAAuAMA/8MEQAH/wwDAAHdDAIAAf8MEwAE/wwB3QwcAAHdDPwGAAH/DALgDAX/DAEAAeAMBP8MAQAC4AwPAAL/DAHgDAX/DAIAAv8MAt0MAf8MEQAB/wwB4AwG/wwKAAH/DA8AAf8MAd0MA/8MCwAB/wwPAAH/DA8AAf8M5gYAAv8MBgAC4AwF/wwB4AwBAAX/DAsAAf8MBQAB/wwBAAHgDAX/DAMAAv8MAd0MDAAB3QwFAAHgDAEABv8MEAAB/wwIAAH/DAHdDAEAAf8MAd0MAf8MGgAB/wz2BgAB/wwHAAH/DALgDAEAA/8MAQAH/wwDAAH/DAQAAv8MAuAMBAAC/wwB4AwB/wwBAAP/DAEAAv8MAd0MA/8MBAAB/wwEAAH/DAHgDAHdDAL/DAIAA/8MAuAMAQAD/wwLAAH/DAQAAv8MBwAB4AwB/wwB3QwBAAH/DAwAAv8MHwAB/wzmBgAB4AwBAAL/DAMAAf8MAuAMAf8MAeAMAgAI/wwJAAL/DALgDAQABP8MAwAH/wwKAAP/DAQAAv8MAeAMAf8MBQAB3QwC/wwEAAL/DALgDAYAAf8MBQAC4AwD/wwMAAPgDA0AAd0MEAAC3QzpBgAC4AwB/wwBAAH/DAEAAeAMAf8MAwAH/wwBAAH/DAsAAeAMAf8MAQAB/wwBAAL/DAHgDAH/DAMABf8MAwAB/wwB4AwB/wwIAAP/DAMAAf8MAd0MAv8MBAAD/wwB3QwB/wwCAALgDAEAAf8MBwAC/wwDAAH/DAIAAt0MCAAB/wwDAAH/DAEAAf8MHwAB/wziBgAB/wwDAAH/DAEAAf8MAQAD/wwDAAH/DAHdDAH/DAEABv8MAQAB4AwGAAL/DAIAAv8MAQAE/wwB4AwB/wwB4AwB/wwDAAb/DAIAAuAMBAAC/wwCAAf/DAHdDAP/DAQACP8MBgAB/wwBAAL/DAkAAf8MCAAB3QwC/wwIAAP/DBMAAv8MCQAB/wwB3QwUAAH/DAHdDMwGAAX/DAEAAv8MAeAMAwAE/wwE4AwBAAH/DAMAAf8MAeAMAf8MBOAMBf8MAuAMAf8MBAAE/wwCAALgDAQAAf8MAQAB/wwC4AwI/wwBAAHdDAH/DAUAAd0MAv8MAQAC4AwB/wwB4AwEAAb/DAIAA/8MCgAD/wwB4AwC/wwGAAX/DBEAAf8MAd0MAeAMAQAC/wwEAAHdDAEAA/8MEwAB3QwIAAL/DBYAAf8MpgYAAf8MAQAE4AwF/wwBAAH/DAEAAf8MBgAF4AwBAAL/DAIAAeAMAf8MBOAMBv8MAQAC4AwGAAH/DAEABeAMBQAE4AwH/wwJAAH/DAEAAf8MAQAE4AwCAAHgDAH/DAPgDAL/DAHdDAH/DAHdDAL/DAoAAf8MAgAC/wwBAAHgDAH/DAMAAv8MAQAB/wwBAAH/DBAAAv8MAQAC/wwB4AwBAAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAF/wwEAAHdDAH/DBUAAv8MAd0MqAYAA+AMBf8MCQAB/wwE4AwBAAH/DAEAAf8MAwAB/wwBAATgDAX/DAkAAeAMBP8MA+AMAf8MAgAC/wwC4AwBAAf/DAkAAd0MBP8MA+AMAgAB/wwCAAH/DAHgDAL/DAHgDAHdDAL/DAHdDAsAAf8MAeAMA/8MA+AMAQAB3QwBAAT/DAHgDAH/DBAAAd0MAQAB/wwBAAP/DAIAAv8MAwAC/wwRAAH/DAHdDAIAAf8MAeAMBAAB/wwC3QwVAAL/DKgGAAH/DAPgDAf/DAcACP8MBgAH/wwBAAP/DAYABv8MAQAC4AwEAAL/DAMABP8MCwAC/wwB3QwB/wwE4AwDAAb/DBIAAf8MBOAMBAAB4AwB/wwBAAHgDAL/DBEAAeAMAf8MAuAMAf8MBAAB/wwB3QwC/wwB3QwSAAL/DAHgDAH/DAcAAd0MFQAC/wwB3QwB/wypBgAB/wwB3QwB/wwBAAX/DAcABP8MAQAB4AwB/wwGAAL/DAUABf8MBgAB/wwB3QwB/wwB4AwCAAHgDAgAAv8MBQAB/wwB3QwB/wwKAAL/DAPgDAYAA/8MEgAC/wwD4AwGAAHgDAH/DBMAAf8MAeAMA/8MBgAC/wwTAAHdDAP/DB4AAv8MqgYAAd0MAgAG/wwIAAHgDAEAAeAMAf8MAeAMAf8MDQAD/wwB3QwB/wwIAAP/DAEAAuAMDgAC/wwLAAL/DAPgDBwAAf8MA+AMHAAD/wweAAHdDAH/DAHdDMwGAAb/DAcAAv8MAgAB/wwQAAL/DAoAAd0MAv8MAQAB/wwB4AwOAAHdDA0AAv8MAuAMHQAC/wwB4AwcAAH/DAHdDAH/DAHgDB4AAv8MzgYAAv8MAd0MCQAB/wwBAAH/DCIAAeAMHgAC4AwdAAL/DAHgDBwAAf8MAQAC/wweAAHdDP8GAAL/DB8AAeAMHQAC/wwB4AwfAAHgDP4GAAH/DB8AAf8MHwAB4AwgAAH/DB4AAv8M3wcAAf8MgD8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Ii.d)("oDgAAf8MHwAB/wwfAAHgDB8AAv8M3gcAAeAMAf8MHgAB4AwB3QyfBwAB/wwfAAH/DB4AAeAMAf8MHgAB/wwB4Ay+BwAB4AwfAAHgDAH/DJ4PAAH/DP8HAAH/DAIAAv8MHAAB/wwB3QzdBwAC/wwBAAH/DAHgDBwAAd0MAeAMAd0M3AcAA+AMAv8MGwAB3QwB/wwB3QwC/wzbBwAE/wwB4AwbAAHdDAL/DAHgDNwHAAL/DAHgDAH/DBwAAf8MAd0MAf8MAd0MHAAB/wwfAAH/DD8AAf8M3wYAAf8MAeAMAv8MHAAB4AwC/wxdAAH/DP8GAAH/DAIAAf8MHAAD/wwdAAHgDAH/DAHdDB0AAeAMHwAB/wwfAAHdDOAGAAH/DB4AAv8MHgAB4AwB/wwfAAH/DB4AAf8MHwAB/wzgBgAB/wweAAL/DB4AAeAMAv8MHQAC/wwfAAH/DB4AAd0MgAcAAf8MPgAC/wweAAH/DL8HAAH/DB8AAf8MAQAB/wweAAH/DP4GAAH/DB8AAf8MHwAB/wwgAAH/DB4AAf8M/z4A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("zgQAAf8MHwAB/wwfAAH/DB8AAeAMHQAC/wwB4AwFAAH/DBcAAv8MAQAB/wwEAAH/DBcAA/8MAgAE/wwYAALgDAEABf8MGQAH/wwBAALgDAEAAf8MAgAC/wwRAAb/DALgDAEAAf8MAeAMFgAB3QwE/wwBAAHgDB0AAd0MAeAMAf8MAeAM9QUAA/8MHQAC4AwB/wwdAAT/DBsAAf8MAeAMAQAB4AwcAAT/DAEAA/8MGQAB4AwB3QwB/wwBAAP/DBwABP8MAgAB4AwdAAH/DAEAAf8MAeAMHgAB3QwB/wzYBAAB/wwcAAH/DAIAAf8MHAAB/wwCAAH/DBwAAf8MAgAB/wwcAAH/DAIAAf8MHAAC/wwB4AwB/wwcAAH/DALgDAL/DBsABv8MGgAB/wwB4AwG/wwXAAHgDAH/DAHdDAEAAf8MAwAC4AwXAAH/DAYAAv8MAeAMHAAD/wwB3QwB4AwfAAH/DB8AAf8MlwYAAuAMHAAC/wwD4AwBAAH/DBoABP8MAuAMGgAB3QwC/wwBAAL/DALgDAH/DBgAAf8MAeAMAwAC4AwB/wwdAAHdDAH/DAHdDAHgDB8AAf8MvgUAAf8MFgAB/wwIAAH/DBYAAf8MCAAB/wwWAAH/DAgAAf8MFgAB/wwBAAHgDAL/DAQAAf8MFgAB/wwB4AwB/wwBAAL/DAMAAf8MFwAB/wwC4AwB/wwB4AwC/wwBAAH/DBgAAf8MAeAMAf8MAQAB4AwD/wwZAAHdDAIAAd0MAf8MAd0MqtkBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Ii.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Ii.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Ii.d)("gIACAA==")
          }]),
          treeSpectralLarge2: vi("treeSpectralLarge2", {
            x: 34,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("rgUAAv8MHgAD/wwdAAL/DAHgDJkBAAH/DB8AAf8MHAAC/wwBAAH/DBwAAuAMBP8MwQQAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DAHgDAH/DB0AAuAMAf8MHQAB4AwC/wwdAAH/DKABAAH/DBcAAf8MAeAMAf8MAgAB4AwCAAH/DMoFAAH/DBIAA/8MCgAB/wwTAAHgDAH/DAoAAf8MEgAB/wwB4AwB/wwKAAH/DBIAAf8MDAAB/wwNAAH/DBAAAf8MAeAMAf8MDAAB/wwQAAL/DA0AAf8MEAAB/wwB3QwNAAH/DBAAAd0MDgAB4AwB/wwfAAHgDAH/DAEAAuAMgQUAAf8MGAAB/wwGAAH/DBgAAf8MBgAB/wwYAAH/DAUAAeAMAf8MGAAB/wwB4AwDAAP/DB0AA/8MHQAC4AwB/wwFAAH/DBcAA/8MAwAB/wwBAAH/DAQAAeAMAf8MEgAB4AwGAAL/DAIAAf8MAuAMEgAB/wwDAAH/DAcAAeAMEwAB/wwJAAL/DAHgDA0AAf8MBQAB/wwaAAHgDAH/DAEAAuAMAf8MnQUAAf8MHwAB/wwFAAH/DBYAAf8MAgAB/wwFAAH/DBQAAuAMAwAB/wwFAAH/DAUAAf8MDgAC/wwDAAHgDAEAAf8MAwAB/wwFAAH/DA8AAv8MAwAB/wwB4AwDAAL/DAQAAf8MAQAB/wwRAAH/DAPgDAIAAuAMBAAB/wwCAAH/DBMAAf8MAwAB4AwC/wwCAAH/DALgDAH/DBQAAf8MAQAB4AwC/wwDAAH/DAHgDAH/DBYAAf8MAwAB/wwCAAH/DAHgDA8AAv8MAQAB/wwMAAHdDAHgDA4AAeAMAv8MAQAC4Ay4BAAB/wwfAAH/DB8AAf8MHwAB/wwNAAH/DBEAAf8MDQAB/wwRAAH/DA0AAf8MEQAC4AwMAAH/DBAABP8MCwAB/wwFAAH/DAsAAv8MAeAMAQAB/wwBAAH/DAMAAv8MAeAMAv8MBQAB/wwPAAH/DAMAAeAMAgAD4AwC/wwEAAH/DA8AAf8MBgAB/wwB4AwB/wwB4AwFAAH/DA8AAf8MAwAE/wwB4AwCAAH/DAMAAf8MEAAB4AwEAAH/DAEAA/8MAwAB/wwB4AwB/wwQAAL/DALgDAMAA/8MBAAB3QwB/wwOAAH/DAbgDAIAA/8MlAUAAf8MHwAB/wwcAAH/DAIAAf8MGwAF/wwcAAH/DALgDAH/DAkAAf8MEgAD/wwHAAH/DAEAAf8MAeAMEgAB/wwIAAHgDAEABOAMAf8MGQAD4AwB/wwB4AwB/wwBAAH/DBcACv8MEgAB/wwEAAn/DBEAAf8MAwAC4AwCAAf/DALgDBEAAf8MBOAMAQAF/wwCAAL/DIoFAAH/DB8AAf8MAgAB/wwbAAH/DCEAAv8MAQAB/wwdAAH/DAHgDAH/DAgAAv8MAQAB/wwBAAH/DA8AAf8MAeAMCAAB/wwCAAHgDBIAA/8MAgAD/wwCAAH/DAEAA+AMAf8MAQAB/wwOAAH/DAHdDAH/DAIABP8MAQAB4AwBAAPgDAP/DBMAA/8MAgAB4AwBAAf/DBEAA/8MBAAI/wwB4AwB/wwPAAP/DAHgDAMACP8MAeAMAf8MDwAD/wwC4AwCAAr/DKgFAAH/DAHgDAH/DB0AAv8MAeAMHgAD/wweAAL/DCAAAeAMAwAD/wwFAAHgDBMAAf8MAeAMAQAF/wwDAAH/DAHgDAL/DAUAAf8MCgAB/wwB4AwCAAX/DAMAA+AMA/8MAwAB/wwKAAH/DAHdDAIABf8MAQAB4AwBAAj/DAEAAeAMDQAF/wwDAAj/DAEAAeAMDgAF/wwB4AwCAAr/DA4ABf8MAeAMAf8MAQAL/wzKBAAB/wwfAAH/DB4AAv8MGgAB/wwBAAH/DAEAAf8MAeAMGgAB/wwBAAHgDAL/DAEAAf8MAgAC/wwVAAH/DAEAAf8MAQAD4AwCAAP/DBUABP8MBAAD/wwHAAL/DA0AA/8MBQAD/wwDAAH/DAEAAf8MDgAB/wwBAAHdDAL/DAEAAeAMAQAF/wwCAAH/DAEAAeAMEQAC3QwBAAH/DAEABf8MAwAD4AwD/wwOAAHdDAH/DAIABf8MAQAB4AwBAAH/DAHgDAX/DA4AAd0MAQAF/wwB4AwDAAj/DAHgDAH/DAEAAf8MCwAF/wwC4AwCAAn/DAIAAf8MCwAH/wwCAAr/DAEAAf8MhAQAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wweAAHgDAH/DAMAAeAMAwAC/wwVAAH/DAbgDAEAA/8MFQAD/wwF4AwE/wwUAAP/DAXgDAX/DAsAAf8MBwAC/wwBAAH/DAUABP8MCAAB/wwCAAH/DAkABP8MAgAB4AwF/wwGAAH/DAMAAf8MCQAC/wwBAAH/DAEAAuAMBf8MAgAB/wwBAAPgDAMAAf8MCwAC/wwBAAf/DAIAAf8MAQAC4AwD/wwBAAH/DAHgDAwAAf8MAeAMBf8MAuAMAQAB/wwBAAX/DAIAAeAMDAAC3QwF/wwD4AwK/wwOAAb/DALgDAv/DO8EAAH/DB8AAf8MFgAE4AwEAAP/DBMAAf8MBuAMAgAE/wwTAAL/DAfgDAT/DBMAAeAMAv8MAQAB/wwB4AwB/wwC4AwF/wwUAAP/DAMAAuAMA/8MFQAB/wwCAAL/DAEAAf8MAuAMA/8MBgAB/wwPAAH/DAEAAv8MAeAMAf8MAQAD/wwGAAPgDBAAB/8MBQAE4AwC/wwBAALgDAkAAf8MAd0MBv8MBgAD/wwBAAH/DAHgDAH/DAEAAeAMCwAH/wwD4AwBAAf/DAEAAeAMDQAH/wwD4AwJ/wymBQAB/wwBAAL/DAEAAf8MAwAD/wwTAAH/DAXgDAMABf8MEgAF/wwB4AwCAAHgDAX/DBMABP8MAwAB4AwF/wwTAAL/DAEAAf8MAQAB4AwBAALgDAP/DBYABP8MAQAB/wwD4AwHAAL/DAEAAeAMDAAB/wwDAAT/DAoAA+AMAQAB/wwMAAf/DAcABOAMAQAC4AwKAAn/DAYAAv8MAeAMAv8MBQAB4AwB/wwGAAf/DAQAAuAMBf8MAQAB/wwEAAH/DAgAB/8MAQAE4AwJ/wzoBAAB/wwfAAH/DB8AAf8MGwAB/wwB4AwBAAL/DAEAAf8MAwAD/wwUAAL/DAUAAeAMAQAD/wwUAAH/DAEAAf8MAgAB/wwCAAHgDAP/DBEAAf8MAwAB/wwBAAHgDAH/DAMAA+AMBAAB/wwNAAL/DAMAAv8MAQAD/wwE4AwDAAH/DAQAAf8MBAAB/wwDAAL/DAcAA/8MAuAMAf8MAwAB/wwBAAH/DAIAAf8MAuAMAgAB/wwDAAL/DAYAB/8MAwAB/wwEAAH/DATgDAH/DAMAAv8MBgAH/wwDAAH/DAEAAeAMAgAC/wwB4AwGAAH/DAcAB/8MAwAB/wwD4AwBAAL/DAEAAf8MBgAB/wwHAAH/DAHdDAT/DAMAAf8MAuAMAwAB3QwE/wwDAAL/DIcFAAH/DB8AAf8MBAAB/wwZAAL/DAQAAf8MFwAD/wwC4AwDAAH/DAYAAf8MBQAC/wwKAAH/DAEAAf8MBAAB/wwGAAH/DAUAA/8MAwAB/wwKAALgDAH/DAYAAf8MBQAD/wwCAAL/DAoAA+AMBgAB/wwKAAL/DAcABP8MA+AMBQAB4AwBAAH/DAEAAeAMAf8MBAAD/wwGAAb/DAEAAuAMBwAD4AwEAAP/DAYACP8MBAAC4AwBAAL/DAHgDAL/DAUAAf8MBgAB3QwF/wwFAATgDAL/DAUAA/8MCAAF/wwGAALgDAHdDAcAA/8MowUAAeAMIAAB/wwBAAH/DALgDBoAAeAMAQAD/wwB4AwB/wwPAAH/DAsABf8MDwAB/wwBAAL/DAMAAf8MBQAC4AwEAAH/DAHgDAsABf8MAQAC/wwIAAHgDAEAAf8MA+AMCwAH/wwKAAH/DATgDAgAAeAMAwAF/wwHAAP/DAIABOAMBgAD4AwDAAHgDAH/DAHgDAH/DAcAA/8MAQAB/wwBAAXgDAEABeAMBAAD/wwB4AwHAAP/DAEAAeAMAgAB/wwBAAbgDAEAAv8MAgAF/wwOAAH/DALgDALdDALgDAHdDAIAAf8MAgAF/wzCBAAB/wwfAAH/DB0AAf8MAQAB/wwdAAP/DAPgDBoAAf8MAQAB/wwCAAHgDAH/DBIAAf8MBgAJ/wwPAAP/DAUAAf8MAQAE/wwB4AwB/wwQAAX/DAIAAf8MBAAB3QwB4AwSAAX/DAEAAv8MCQAB/wwBAAH/DA0ABP8MAQAC/wwJAAH/DAIAAuAMCwAB4AwC/wwBAAHgDAL/DA0ABeAMAwAD4AwB/wwB4AwD/wwC4AwB/wwOAAXgDAEABOAMAf8MAwAD/wwB4AwPAAjgDAQABf8MDgAE4AwC3QwB4AwC3QwE4AwF/wzLBAAB/wwfAAH/DBcAAf8MBwAB/wwOAAH/DAcAAeAMBAAD/wwBAAH/DA4AAf8MBgAD/wwB4AwB/wwBAAP/DAEAAf8MDgAB/wwFAAL/DAHgDAP/DAEAA/8MAQAB/wwMAAH/DAEAAv8MBAAC/wwB3QwB/wwBAAH/DAHgDAQAAf8MDAAB/wwBAAL/DAQAAf8MAwAC/wwSAAX/DAIAAf8MGQAE/wwB4AwBAAH/DBgAAv8MAgAD4AwB/wwRAAXgDAEAAf8MAgAB/wwBAAH/DAPgDA8ACOAMAf8MAwAF/wwQAAvgDAX/DAwAA/8MA+AMAd0MAQAB4AwBAAXgDAX/DAsAA+AM+wMAAf8MHwAB/wwfAAH/DB8AAf8MHQAD/wwYAAL/DAIABf8MFwAC/wwCAAX/DBUABf8MAQAG/wwNAAP/DAQAAuAMAt0MAv8MAQAD/wwC4AwB/wwMAAP/DAgAAf8MBQAB4AwB/wwNAAP/DAMAAf8MDQAB/wwMAAH/DAEAAuAMAf8MDQAB/wwFAAPgDAYABOAMAf8MEgAD4AwEAAH/DAEAAf8MAuAMAf8MDQAB/wwEAAfgDAL/DAEABP8MDgAC/wwCAAjgDAb/DA0AA/8MAgAB3QwDAAHdDATgDAb/DAkABuAMHQAD4AyDBAAB4AwSAAH/DAsAAuAMEgAB/wwKAAPgDBIAAf8MAQAD/wwGAALgDBMABv8MBQAC4AwQAAH/DAEAB/8MDgAB/wwGAAbgDAX/DA4AAf8MBgAB4AwB/wwBAAP/DAEAA/8MAeAMAv8MDAAB/wwGAAH/DAEAA/8MBgAC4AwMAAH/DAMAA/8MAQAB/wwIAAL/DAHgDAUAA+AMAwAC/wwBAALgDAEAAuAMCwAB/wwGAAPgDAMABuAMAf8MDwAI4AwCAAH/DAEAAf8MAuAMAgAB/wwIAAP/DAIAAeAMAv8MAQAG4AwC/wwB4AwG/wwIAAP/DAcABuAMB/8MCQAD/wwBAAP/DAMAAd0MA+AMAQAB4AwBAAX/DAoACOAMGQAH4AwcAAPgDKMDAALgDB0AA+AMHAAE4AwbAAXgDBYAAf8MBAAF4AwTAAT/DAQABOAMEgAB4AwF/wwEAAPgDBMAAeAMBf8MBAAB4AwOAAH/DAIAAf8MAgAB4AwBAAX/DBMAAf8MAgAB/wwC4AwC/wwBAAP/DBQAAf8MAgAC/wwC3QwB4AwEAAH/DAcAA+AMCQAB/wwNAAHgDAUAA+AMAwAD4AwDAAH/DAHgDAwAAeAMAQAP4AwLAAP/DAEACuAMAgAD4AwBAAHgDAL/DAgAB/8MCeAMBv8MAQAB/wwIAAf/DAEAAf8MAgAE4AwB/wwCAAf/DAcAB/8MAeAMAwAD4AwB3QwBAAH/DAEABv8MCQAJ4AwXAAjgDBkABuAM4wIAAuAMHQAE4AwcAAXgDBsABOAMGwAF4AwaAAbgDBkABuAMFQAB/wwEAAXgDBIAAf8MAeAMA/8MBAAE4AwTAALgDAT/DAMABOAMEgAG/wwHAAHgDAoAAf8MBQAB/wwBAAP/DAoAA+AMCAAB/wwFAAX/DAoABOAMBwAB/wwUAAjgDAMAAf8MDwAD4AwCAArgDAEAAf8MCwAD/wwO4AwDAAH/DAoABf8MA+AMAwAG4AwCAAP/DAoABv8MAeAMAf8MBAAE4AwBAAHgDAX/DAkABv8MBQAC4AwDAAf/DAoACeAMFwAI4AwZAAbgDB0AAeAMAQAB4AzCAgAD4AwdAAXgDBoABeAMHAAE4AwbAAXgDBMAAf8MBgAG4AwTAAH/DAYABeAMFAAB/wwBAAH/DAMABeAMEAAB/wwEAAH/DAHgDAH/DAIABuAMEAAB/wwCAAPgDAL/DAMABeAMEAAB/wwLAAXgDA8AAf8MAgAB/wwJAATgDBEAAf8MCgAF4AwOAAH/DAwABeAMFAAD4AwFAAjgDAwABv8MBOAMAwAF4AwB/wwNAAv/DAQABeAMDAAL/wwGAATgDAT/DAkACP8MAwAC4AwCAAL/DALgDAP/DAsACeAMFwAI4AwZAAfgDBsABOAMogIAA+AMHAAG4AwaAAbgDBoABeAMHAAE4AwcAATgDBsAA+AMHQAC4AwcAATgDBwABeAMFwAB/wwDAAbgDBMAAeAMBwAF4AwPAALgDAsABeAMGwAG4AwNAAL/DAQAAeAMBwAF4AwHAAH/DAQAAf8MAQAE/wwD4AwGAATgDAgAAf8MBgAF/wwD4AwB/wwGAALgDAgAAf8MBgAJ/wwBAAH/DAcAA+AMAf8MAwAB/wwGAAf/DAEAAf8MAuAMAwAB4AwDAAbgDAEAAf8MBwAJ/wwDAAPgDAMABuAMAf8MCgAJ4AwYAAfgDBsABeAMGwAG4AwbAAXgDB4AAuAM3wEABuAMGgAF4AwcAATgDBwABOAMGQAB/wwCAATgDBkAAf8MAgAC4AwZAAH/DAEAAf8MAgAB4AwZAAP/DAHgDB0AAf8MAQAB4AwfAAXgDBsABeAMEAAC4AwCAAHgDAcABeAMDgAF4AwJAATgDAEAAeAMDAAB/wwC4AwMAAbgDAsAA/8MBAAB4AwHAAbgDAoAB/8MA+AMBAAB/wwDAAPgDA0ABv8MAeAMAf8MBAAB/wwTAAHdDAj/DAEAAf8MAQAB/wwIAAH/DAsACf8MAeAMAQAB/wwCAAHgDAQAAuAMAwAB/wwIAAH/DAHdDAb/DAHgDAEAAf8MAQAD4AwDAAL/DATgDA4ABeAMGwAF4AwbAAXgDBsABuAMGwAF4AwbAAbgDB0AA+AMHgAC4AweAAHgDF8AA+AMHAAG4AwbAAXgDBwABOAMFgAB/wwFAATgDBYAAf8MHwAB/wwfAAH/DCAAAuAMCgAB/wwSAAH/DAEAAf8MAeAMAf8MCAAB/wwUAAL/DALgDAcAAf8MFgAE4AwCAAH/DAIAAf8MCQAB/wwBAAPgDAgABOAMAwAB/wwBAAHgDAgAAv8MBeAMCAAD4AwBAAH/DALgDAH/DAHgDAgAA/8MBuAMCAAB4AwBAATgDAkABf8MAgAD4AwJAAPgDAoAB/8MA+AMCQAB/wwC3QwLAALdDAX/DAHgDAwAAeAMDQAG/wwBAAH/DBgACP8MBwAB/wwRAAHdDAP/DAHgDAL/DAUAAuAMAf8MAgAB/wwGAAH/DA4ABOAMHAAD4AwdAATgDBwABeAMGwAF4AwbAAbgDBsABeAMHAAF4AwcAATgDB0AAuAMHQAE4AwcAAXgDBsABuAMGgAF4AwcAATgDFkAAf8MHgAC/wwdAAH/DAEAAf8MFAAB/wwJAAT/DBIAAf8MCwAC4AwSAAH/DAoAAeAMBwAB/wwMAAH/DA4AAeAMAgAC4AwB/wwLAAL/DAXgDAsAA+AMCwAD/wwF4AwKAAH/DALgDAEAAf8MBQAB/wwCAAL/DALgDAH/DAXgDAgAAv8MAeAMAQAB/wwBAAH/DAQAAf8MAgAD/wwB3QwB/wwBAAH/DAEAAeAMCgAB/wwB3QwB4AwCAAH/DAQAAf8MBQAE/wwBAAH/DAkAAf8MAgAB/wwB4AwBAAH/DAQAAf8MBgAD/wwBAAH/DAsAAf8MAwAB/wwEAAH/DAYABf8MAeAMDgAB/wwBAAHgDAH/DAEAAf8MCAAB3QwB4AwC/wwGAAHgDAgAAf8MAgAC/wwOAALgDF4AA+AMHQAE4AwcAAXgDBsABeAMGwAG4AwaAAbgDBwABOAMHAAF4AwbAAbgDBsABOAMHAAE4AwdAALgDNwBAAHgDB4AAf8MBQAB4AwC/wwNAAH/DA4AA+AMAf8MDQAB/wwDAAHgDAoAAf8MA+AMAQAB/wwLAAH/DAEABOAMCQAC/wwB4AwD/wwKAAT/DAEAAuAMBgAB4AwCAAHgDAT/DAMAAf8MCAAF/wwLAAHdDAP/DAMAAf8MCAAC/wwBAAP/DAwAAf8MBAAB/wwJAAL/DAIAAf8MCwAC/wwEAAH/DAkAAv8MAeAMAv8MEQAB/wwNAAH/DAEAAf8MDwAB/wyyAQAD4AwdAATgDBwABeAMGgAG4AwbAAbgDBsABeAMHAAE4AwcAATgDB0AA+AMHgAB4AzbAQAB/wwB4AwGAAH/DBAAAf8MBgAC/wwBAATgDAEAAf8MEAAB/wwGAAL/DAEAAf8MBeAMEAAB/wwIAAH/DAEAAf8MA+AMAf8MEAAB/wwB4AwGAAT/DAEAAv8MAeAMDwAC/wwHAAH/DAIABP8MAQAB/wwOAAH/DAHgDAwAA/8MAeAMDgAC/wwLAAH/DAIAAv8MDgAB/wwLAAH/DAMAAf8MEAAB/wwKAAH/DB8AAf8M/AEAA+AMHQAD4AwcAAXgDBsABeAMHQAD4AweAALgDB8AAeAMuQEAAf8MCAAB/wwWAAL/DAcAAf8MFgAB/wwBAAL/DAEAAuAMAgAB/wwXAAL/DAXgDAEAAf8MFgAE/wwBAATgDAH/DBcAAeAMAQAC/wwCAAP/DBkABf8MGQAB/wwBAAH/DAEAAuAMBP8MEQAB/wwKAAX/DBsABP8MEAAB/wyIAwAC4AwdAAPgDB4AAuAMWQAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DAYAAf8MGAAB/wwB4AwFAAH/DBgAAf8MAuAMAQAB/wwCAAH/DBoABeAMAv8MFwAC/wwBAAXgDBkAA/8MA+AMA/8MGQAB/wwB4AwE/wwBAAH/DBYAAf8MAQAB/wwBAAH/DAEAAf8MAeAMAf8MGQAC/wwBAAH/DAMAAf8MHAAB/wwBAAP/DB0AAf8MAd0MAeAMWAAB/wzcBAAB4AwB/wwcAAH/DAPgDBwAAf8MBOAMAQAB/wwaAAH/DATgDB0ABeAMAf8MGAAD4AwC/wwBAAH/DBkAAf8MAeAMAQAB/wwB3QwC/wwaAAL/DAMAAv8MAeAMGQAB/wwCAAH/DAEAAv8MeAAB/wwfAAH/DBMA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Ii.d)("4EcAAf8MwR4AAf8MHwAB/wwfAAH/DB8AAf8MHQAB/wwBAAH/DP0GAAL/DB4AAv8MHgAC/wweAALgDAH/DB0AAf8MHwAB4AwBAAH/DB0AAf8MAQAB/wyABgAB/wwcAAL/DAEAAf8MHAAE/wwcAAT/DBwABP8MHAAC/wwB4AwB/wwcAAPgDAH/DBwAA/8MHQAC/wyeBgAC/wweAAP/DB0AA/8MHQAD/wwdAAL/DB4AAeAMAv8MHQAB/wwCAAH/DBwAAf8MwAUAAf8MHwAB/wwfAAH/DB4AAv8MHgAD/wwdAAP/DB0AA/8MHQAC/wweAAP/DB0AAv8MHgAD/wz/BQAB/wwfAAL/DBwABP8MHAAC/wwB3QwdAAL/DB4AAv8MHgAB/wwfAAHgDAH/DB4AAv8MoAYAAuAMHAAD/wwdAAL/DB4AAf8MAd0MHgAB/wwfAAH/DB8AAf8MHwAB/wyBBgAB/wwfAAL/DBwAA+AMHgAB4AweAAH/DL8HAAH/DAEAAf8MHQAC/wy+WQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Ii.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Ii.d)("gEAAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DL8HAAHgDB8AAeAMHwAB4AwfAAH/DP8GAAHgDB8AAuAMHgAB4AwfAAL/DB4AAf8M4AYAAf8MHwAB/wweAAHgDAH/DB4AAv8MHgAB/wwB3QzeBwAB/wwfAAH/DN8WAAL/DP4HAAHdDAH/DP4HAAH/DP93AA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("7wMAAf8MHwAB/wwfAAH/DB8AAf8MHAAB4AwCAAH/DBsAAf8MAuAMAv8MHAAB/wwC4AwcAAT/DAHgDBsABP8MHQAD3QydBgAB/wwfAAH/DB8AAf8MHwAB/wwgAAH/DEAAAf8MHQAD/wzx8QEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Ii.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Ii.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Ii.d)("gIACAA==")
          }])
        };

        function Pi(ii, ui, Ui) {
          const ei = new Gi.e;
          for (const Wi of Ui) {
            const ii = ei.get(Wi.chunkX, Wi.chunkY, Wi.chunkZ);
            if (!(0, Ri.C)(ii)) throw new Error(`Duplicate chunk at ${Wi.chunkX}, ${Wi.chunkY}, ${Wi.chunkZ}`);
            ei.set(Wi.chunkX, Wi.chunkY, Wi.chunkZ, Wi.rle)
          }
          return new li.b(ii, {
            x: 0,
            y: 0,
            z: 0
          }, ui, ei)
        }
        const Di = {
          rockJungleLarge1: Pi("rockJungleLarge1", {
            x: 30,
            y: 19,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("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")
          }]),
          rockJungleLarge2: Pi("rockJungleLarge2", {
            x: 29,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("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")
          }]),
          rockJungleLarge3: Pi("rockJungleLarge3", {
            x: 29,
            y: 22,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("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")
          }]),
          rockJungleLarge4: Pi("rockJungleLarge4", {
            x: 29,
            y: 24,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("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")
          }]),
          rockJungleLarge5: Pi("rockJungleLarge5", {
            x: 32,
            y: 25,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Ii.d)("gIACAA==")
          }]),
          rockJungleLarge6: Pi("rockJungleLarge6", {
            x: 30,
            y: 28,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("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")
          }]),
          rockSnowLarge1: Pi("rockSnowLarge1", {
            x: 36,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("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AR0LHBQAAR0KHAEdFAAB3QwBHQkcAdUMFQACHQHVDAccAd0MFQAB3QwDHQYcFwAC3QwBHQYcGQAB3QwFHAEdGgABHQQcAdUMGgACHQIcAdUMAd0MGgAB3QwBHQEcAdUMAR0SABMcBh0GHAEAExwE3QwCHQYcAQATHAQAAt0MBhwBAAEdERwBHQYABhwBAAEdERwBHQYABhwBAAHdDBEcAd0MBgAGHAIAERwHAAYcAgARHAcABhwCABEcBwABHQUcAgABHQ8cAdUMBwABHQUcAgABHQ8cAR0HAAHdDAUcAgAB3QwPHAHdDAgABRwDAA8cCQAFHAMADxwJAAUcAwAPHAkAAR0EHAMAAdUMDRwBHQkAAdUMBBwDAAEdDRwBHQkAAd0MBBwDAAHdDA0cAd0MCgADHAHVDAQADRwLAAIcAh0EAA0cCwACHAEdAd0MBAABHQwcCwABHAEdAd0MBQABHQwcCwACHQYAAd0MDBwLAAEdAd0MBwAMHAsAAd0MCAABHQocAR0UAAEdChwBHRQAAd0MAR0JHAHdDBUAAdUMCRwWAAHdDAEdBxwBHRcAAh0GHAEdFwAB3QwBHQYcAd0MGAAB3QwB1QwEHAEdEgATHAMdAdUMAh0GHAEAExwF3QwB1QwGHAEAExwFAAHdDAYcAQATHAYABhwBAAEdERwBHQYABhwBAAHVDBEcAR0GAAYcAQAB3QwRHAHdDAYABhwCABEcBwABHQUcAgARHAcAAR0FHAIAERwHAAHdDAUcAgARHAgABRwCAAEdDxwB1QwIAAUcAgAB1QwPHAEdCAAFHAIAAd0MDxwB3QwIAAUcAwAPHAkAAdUMAxwBHQMADxwJAAEdAxwBHQMAAR0NHAHVDAkAAd0MAxwB3QwDAAEdDRwB1QwKAAMcBAAB3QwNHAHdDAoAAdUMARwB1QwFAA0cCwABHQHVDAEdBQANHAsAAd0MAR0B3QwFAAEdDBwMAAHdDAYAAR0MHBMAAd0MDBwUAAscAR0UAAEdChwBHRQAAR0KHAHdDBQAAd0MAR0JHBYAAR0IHAHVDBYAAd0MAdUMBxwBHRcAAdUMBhwBHQHdDBcAAd0MBhwBHRIAExwB3QwBHQLVDAIdBhwBABMcAQAE3QwBHQYcAQATHAUAAd0MAR0FHAEAExwGAAEdBRwBABMcBgAB3QwFHAEAAR0RHAEdBwAFHAEAAR0RHAEdBwAFHAEAAd0MERwB3QwHAAUcAgARHAgABRwCABEcCAAFHAIAAR0QHAgAAR0DHAEdAgABHQ8cAR0IAAEdAxwBHQIAAd0MDxwBHQgAAd0MAxwB3QwDAA8cAd0MCQADHAQADxwKAAHVDAEcAR0EAA8cCgABHQEcAdUMBAAPHAoAAd0MAdUMAd0MBAABHQ0cAR0LAAEdBQABHQ0cAR0LAAHdDAUAAd0MDRwB3QwSAA0cEwANHBMAAR0LHAEdEwABHQscAR0TAAHdDAEdChwB3QwUAAEdChwVAAHdDAocFgABHQkcFgABHQgcAR0WAAHdDAgcAR0XAAccAR0B3QwXAAHVDAYcAR0SABMcAR0B3QwCHQHVDAEdBhwBABMcAd0MAQAE3QwBHQUcAQATHAYAAh0DHAEdAQATHAYAAd0MAR0DHAEdAQABHREcAR0HAAHdDAMcAd0MAQAB1QwRHAEdCAADHAIAAd0MERwB3QwIAAMcAwARHAkAAR0BHAEdAwARHAkAAx0DAAEdEBwJAAHdDAEdAd0MAwABHRAcCgAB3QwEAAHdDA8cAR0QAA8cAR0QAA8cAd0MEAAPHBEADxwRAAEdDRwB1QwRAAEdDRwB1QwRAAHdDA0cAd0MEgABHQwcEwABHQwcEwAB3QwLHAEdFAALHAEdFAAB1QwKHAHdDBQAAdUMChwVAAHdDAEdCBwBHRYAAR0IHAHVDBYAAd0MCBwB3QwXAAgcGAAHHAEdGAABHQYcAR0YAAEdBRwBHQHdDBIAAR0SHAcdBRwBAAHdDBIcAh0E3QwFHQEcAgASHALdDAQAAd0MAx0B1QwBHQIAERwB1QwHAATdDAEdAgARHAEdCwAB3QwCABEcAd0MDgARHA8AERwPAAEdEBwPAAEdDxwBHQ8AAd0MDxwBHRAADxwB3QwQAAEdDhwRAAEdDhwRAAHdDA4cEgANHAEdEgANHAEdEgAB1QwMHAHdDBIAAR0MHBMAAd0MDBwUAAscAR0UAAscAR0UAAIdCRwB3QwUAAIdCRwVAALdDAgcAR0XAAgcAR0XAAEdBxwB3QwXAAEdBxwYAAHdDAYcAR0ZAAYcAR0ZAAUcAR0B3QwZAAEdBBwBHRMAAd0MFBwFHQHVDAQcAgAUHAXdDAEdBBwCABIcAR0B1QwFAAHdDAEdAxwCABIcAR0B1QwGAAEdAxwCABIcAt0MBgAB3QwDHAIAAR0RHAkAAxwCAAHVDBEcCQADHAIAAd0MERwJAAMcAwAPHAHVDAEcCQABHQIcAwABHQ4cAdUMARwJAAEdAhwDAAEdDhwB3QwBHAkAAd0MAh0DAAHdDA4cAQABHQoAAh0EAA4cAQAB1QwKAALdDAQADRwB1QwBAAHdDBAAAR0MHAEdEgABHQwcAd0MEgAB3QwMHBQADBwUAAscAR0UAAMdCBwBHRQAAx0IHAHdDBQAA90MCBwYAAccAR0YAAccAR0YAAEdBhwB3QwYAAEdBhwZAAHdDAUcAR0aAAUcAR0aAAQcAdUMAd0MGgAEHAHVDBsAAR0CHAEdAd0MGwABHQEcAh0VABQcAdUMBR0EHAIAFBwBHQXdDAQcAgAUHAHdDAUABBwCAAEdEhwBHQYABBwCAAEdEhwB1QwGAAQcAgAB3QwBHQ4cAR0CHAHdDAYABBwDAAEdDhwBHQIcBwABHQMcAwAB3QwOHAHdDAIcBwABHQMcBAAOHAEAAhwHAAHdDAMcBAABHQ0cAQACHAgAAxwEAAIdDBwBAAEcAR0IAAEdARwBHQQAAd0MAdUMCxwBHQEAARwBHQgAAR0BHAHVDAUAAd0MCxwBHQEAARwB3QwIAAHdDAHVDAHdDAYACxwB3QwBAAEcCgABHQcACxwCAAEcCgAB3QwHAAscAgABHBIAChwBHQIAAdUMEgABHQkcAdUMAgABHRIAAh0IHAHdDAIAAd0MEgAB3QwB1QwBHQccFwAB3QwBHQYcAdUMGAAB3QwBHQUcAR0ZAAEdBRwB3QwZAAHdDAQcAR0bAAQcAR0bAAMcAR0B3QwbAAEdAhwB1QwcAAEdARwBHQHdDBwAAd0MARwBHR4AAR0B3QweAAEdHwAB3QwWAAHVDBQcBB0B1QwEHAIAAR0THAIdBN0MBBwCAAHdDBMcAR0B3QwEAAQcAwATHAHdDAUABBwDAAEdEhwGAAQcAwABHRIcBgAEHAMAAd0MEhwGAAQcBAAB1QwMHAEdAxwB1QwGAAEdAxwEAAEdDBwB1QwDHAHVDAYAAR0DHAQAAd0MAR0LHAHdDAMcAd0MBgAB3QwDHAUAAR0LHAEAAxwIAAMcBQAB3QwLHAEAAxwIAAMcBgABHQkcAR0BAAMcCAABHQEcAdUMBgACHQgcAR0BAAMcCAABHQEcAR0GAAHdDAHVDAgcAd0MAQACHAEdCAAB3QwBHQHdDAcAAd0MCBwCAAIcAR0JAAEdCQAHHAEdAgACHAHdDAkAAd0MCQABHQYcAR0CAAIcFAAB1QwBHQUcAd0MAgACHBQAAd0MAh0EHAMAARwBHRUAAd0MAR0DHAEdAwABHAEdFgAB3QwDHAEdAwABHAHdDBcAAx0B3QwDAAEcGAABHQLVDAQAAR0YAAPdDAQAAR0fAAHdDM8BAAHdDBUcAdUMAx0EHAMAAR0SHAEdAdUMAR0C3QwBHQQcAwABHRIcAh0B3QwCAAHdDAQcAwAB3QwNHAEdBBwC3QwEAAQcBAABHQwcAR0EHAYABBwEAAHVDAwcAd0MBBwGAAEdAxwEAAHdDAwcAQAEHAYAAR0DHAUAAR0LHAEABBwGAAHdDAMcBQABHQocAR0BAAMcAR0HAAMcBQAB3QwKHAEdAQADHAEdBwADHAYAAR0JHAHdDAEAAxwB3QwHAAHVDAEcAR0GAAHVDAkcAgADHAgAAR0BHAEdBgAB3QwBHQccAR0CAAMcCAAB3QwBHQHdDAcAAR0HHAEdAgADHAkAAR0IAAHdDAccAd0MAgADHAkAAd0MCQABHQYcAwADHBMAAR0FHAHVDAMAAhwB1QwTAAHdDAHVDAQcAR0DAAIcAdUMFAABHQHVDAIcAR0B3QwDAAIcAd0MFAAB3QwB1QwCHAEdBAACHBYAAd0MAh0B3QwEAAEcAR0XAAIdBQABHAEdFwAC3QwFAAEcAd0MHgABHR8AAR0fAAHdDNABAAHdDBUcBB0DHAQAAR0SHAIdAt0MAh0DHAQAAR0RHAMdAgAC3QwDHAQAAd0MCxwB1QwFHAEdAt0MBAADHAUAAR0KHAEdBRwB3QwGAAMcBQABHQocAd0MBRwHAAEdAhwFAAHdDAocAQAFHAcAAR0BHAEdBgAJHAIdBRwHAAHdDAIdBgABHQgcAh0EHAEdCAABHQHdDAYAAR0IHALdDAQcAR0IAAHdDAcAAd0MAR0HHAIABBwB3QwRAAEdBhwBHQIABBwSAAHdDAEdBRwBHQIABBwTAAEdBBwB1QwB3QwCAAQcEwAB3QwB1QwDHAEdAwADHAEdFAABHQIcAR0B3QwDAAMcAR0UAAHdDAMdBAADHAHdDBUAAh0B3QwEAAMcFgAC3QwFAAMcHQACHAEdHQABHQHVDAEdHQACHQHdDB0AAt0MsgIAFxwCAAIcBQAXHAIAAR0BHAUAAR0WHAIAAh0FAAEdFRwBHQIAAd0MAR0FAAHdDBUcAR0DAAHdDAYAAdUMFBwB3QwKAAEdDxwB1QwDHAEdCwAB3QwBHQYcAh0FHAHVDAEdAhwCHQwAAR0FHAEdAdUMAR0FHAEdAd0MAtUMAR0B3QwMAAHdDAEdAxwC1QwC3QwFHAHdDAEAAh0B3QwOAAEdAxwBHQHdDAIABBwBHQIAAt0MDwAB3QwB1QwCHQHdDAMAAR0DHAEdFAADHQQAAR0DHAHdDBQAA90MBAAB3QwDHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MswMAAR0OHAEABxwB1QwCHAYAAd0MFhwB3QwCHAcAAR0VHAEAAhwHAAHVDAEdExwBHQEAAh0HAAHdDAIdARwEHQ0cAR0BAAIdCAAB3QwDHQLVDAIdDBwB3QwBAALdDAkAAd0MAR0E3QwBHQwcDgAB3QwEAAHdDAEdBBwB1QwGHBQAAR0C1QwEHQUcFAAB3QwBHQLVDAEdAd0MAdUMBRwVAATdDAEAAd0MBRwbAAUcGwAB1QwEHBsAAR0EHBsAAd0MBBwcAAQcHAAEHBwAAR0CHAEdHAABHQIcAR0cAAHdDAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AARwfAAEcHwABHR8AAR0fAAHdDKsBAAEdGRwGAAEdGRwGAAHdDAHVDBgcBwADHRMcAR0CHAcAAd0MAx0B1QwCHQ8cAdUMAhwIAALdDAEdAtUMAR0B1QwOHAHdDAIcCgAE3QwBHQHVDAwcAR0BAAIcDgAB3QwB1QwMHAEdAQABHQEcDwAB3QwEHAIdAdUMBRwB3QwBAAEdARwQAAEdAxwDHQUcAgAB3QwBHRAAAR0DHAPdDAUcAwAB1QwQAAHdDAMcAwAFHAMAAd0MEQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwBHQHdDAMABRwWAAEdBAAFHBYAAd0MBAAFHBsAAR0EHBsAAdUMBBwbAAHdDAQcHAAEHBwABBwcAAEdAhwB1QwcAAEdAhwBHRwAAd0MAR0BHAHdDB0AAR0BHB4AAd0MARwfAAEdHwABHR8AAd0MSAAB3QwcHAQAHBwEAAQcAR0XHAQABBwCHRYcBAADHAEdAd0MAdUMAR0VHAQAAR0BHALVDAEAAd0MAdUMEhwBHQIcBAABHQEcAR0B3QwCAAHdDAMcAdUMAR0NHAEdAhwEAAHdDAEdAd0MBAABHQEcAdUMAh0FHAEdBhwBHQHdDAIcBQAB1QwFAAEdARwB1QwC3QwFHAEdBhwBHQEAAhwFAAHdDAUAAd0MAR0B3QwCAAUcAd0MBhwB3QwBAAHVDAEcDAABHQMABRwBAAEdBRwCAALVDAwAAd0MAwAFHAEAAR0FHAIAAd0MAR0QAAEdAxwBHQEAAd0MBRwDAAHdDBAAAR0DHAEdAgAFHBQAAd0MAxwB3QwCAAUcFQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwB1QwB3QwDAAUcFgABHQQABRwWAAHdDAQAAR0DHAHVDBsAAdUMAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MiQEAHRwDAB0cAwAFHAIdFhwDAAUcAdUMAR0THAHVDAIcAwAFHALdDAEdEhwB1QwCHAMAAR0DHAEdAgABHRIcAd0MAhwDAAEdAxwBHQIAAd0MAxwCHQUcAR0GHAHVDAEAAhwDAAHdDAMcAd0MAwADHALVDAUcAR0GHAHVDAEAAR0BHAQAAxwEAAMcAt0MBRwB3QwBHQUcAd0MAQABHQEcBAADHAQAAR0BHAEdAgAFHAEAAR0FHAIAAd0MAdUMBAAB1QwBHAEdBAADHQIABRwBAAHdDAUcAwABHQQAAR0BHAEdBAAB3QwBHQHdDAIABRwCAAUcAwAB3QwEAAHdDAEdAd0MBQAB3QwDAAUcAgAFHAkAAR0KAAEdAxwB1QwCAAUcCQAB3QwKAAEdAxwBHQIABRwUAAHdDAMcAd0MAgAFHBUAAxwDAAUcFQABHQEcAdUMAwABHQMcAR0VAAMdAwAB1QwDHAHVDBUAAd0MAR0B3QwDAAHdDAMcAd0MFgAB3QwFAAMcHQADHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MqQEAHRwDAB0cAwAFHAEdAdUMFhwDAAUcAdUMAR0THAIdARwDAAUcAt0MAR0DHAEdDRwEHQMABRwCAAEdAxwBHQYcAh0FHAEdAt0MAdUMAwAFHAIAAd0MAxwB3QwBHQUcAh0FHAHdDAIAAd0MAwABHQMcAR0DAAMcAQABHQUcAt0MBRwHAAHVDAMcAdUMAwABHQEcAR0BAAHdDAUcAgAFHAcAAd0MAxwB3QwDAAMdAgAFHAIABRwIAAMcBAAB3QwB1QwB3QwCAAUcAgAFHAgAAxwFAAHdDAMABRwCAAQcAR0IAAEdAhwJAAEdAxwB1QwCAAEdAxwB1QwIAAHVDAIcCQAB1QwDHAHVDAIAAR0DHAHdDAgAAd0MARwBHQkAAd0MAxwB3QwCAAHdDAMcCgABHAHVDAoAAdUMARwBHQQAAxwKAAEdAd0MCgABHQEcAR0EAAMcCgAB1QwLAAHdDAEdAd0MBAABHQEcAR0KAAHdDAwAAR0FAAEdARwBHRcAAd0MBQAB3QwBHQHdDB4AAR0fAAHdDMkCAB0cAwAdHAMABhwBHRQcAR0B1QwDAAUcAx0DHAHVDAEdDBwB1QwDHQMABRwBHQHdDAHVDAEdAdUMAx0FHAEdAdUMBBwB1QwCHQLdDAMAAR0DHAEdAd0MAQAB3QwC1QwBHQLdDAUcAx0DHAEdAt0MBQABHQMcAR0DAAPdDAIABRwC3QwBHQMcAd0MBwAB3QwDHAHdDAgABRwCAAHdDAMcCQADHAkAAR0DHAEdAwAB1QwBHAEdCQADHAkAAR0DHAEdAwABHQEcAdUMCQAC1QwBHAkAAd0MAxwB3QwDAAHdDAEdAd0MCQAC1QwBHAoAAxwFAAEdCgAC3QwBHQoAAdUMARwBHQUAAd0MDAAB1QwKAAHVDAIdEgAB3QwKAAHdDAEdAd0MHgAB3QyQBAAB3QwGHAIAFBwEAAYcAR0BAAEdCxwBHQccBAAFHAIdAdUMAx0B1QwHHAEdAtUMBhwEAAQcAh0D3QwE1QwEHAMdAd0MAdUMBRwBHQQABBwB1QwB3QwDAAPdDAEdBBwCHQHdDAEAAd0MAh0DHAEdBAAB1QwDHAHdDAcAAd0MAR0BHAIdAt0MAwAB1QwBHQIcAdUMAd0MBAAB1QwCHAHVDAkABB0FAALdDAEdARwBHQUAAd0MAdUMARwBHQkAAd0MAdUMAt0MBwACHQHdDAYAAR0BHAHdDAoAAd0MCQAB3QwBHQcAAd0MARwWAAHdDAgAAR0fAAEdHwAB3Qz+BAAFHAEdDRwBHQccBQAFHAHdDAUcAR0B1QwBHQUcAR0HHAUABRwBAAQcAR0B1QwCHQHVDAIcAh0B3QwHHAUABBwBHQEAAxwB1QwBHQPdDAIdAdUMAh0BAAEdBhwFAAEdAxwBHQEAAxwBHQHdDAMAAd0MAdUMAR0C3QwBAAEdBhwFAAEdAxwB3QwBAAMcAd0MBQAC3QwDAAHdDAYcBQAB3QwDHAIAAdUMARwBHQwABhwGAAHVDAEcAR0CAAMdDAAB1QwFHAYAAR0BHAEdAgAB3QwB1QwB3QwMAAHVDAUcBgAB3QwB1QwB3QwDAAHdDA0AAd0MBRwHAAEdEwAFHAcAAd0MEwAFHBsAAR0DHAEdGwABHQMcAdUMGwAB3QwBHQEcAR0B3QwcAAMdHQAB3QwBHQHdDB4AAd0MxwMACxwCHQ4cBQAKHAEdAdUMAx0MHAUAChwB1QwC3QwB1QwBHQwcBQAKHAHdDAIAAt0MAR0LHAUAAR0DHAEdBRwFAAEdCxwFAAEdAxwB1QwFHAUAAd0MAR0KHAUAAd0MAxwB3QwB1QwDHAEdBgABHQocBgADHAEAAR0DHAHVDAYAAd0MAR0CHAEdBhwGAAMcAQAB3QwDHAHdDAcAAh0BHAEdBhwGAAEdARwBHQIAAxwIAAHdDAHVDAEdAd0MBhwGAAMdAgABHQEcAR0JAAHdDAEdAQAGHAYAAd0MAR0B3QwCAAEdARwBHQoAAd0MAQAGHAcAAd0MAwAB3QwBHQHdDAwABhwMAAEdDQABHQUcDAAB3QwNAAHVDAUcGgAB3QwFHBsABRwbAAUcGwABHQMcAR0bAAHVDAMcAdUMGwAB3QwBHQEcAR0B3QwcAAEdAdUMAR0dAAHdDAHVDAHdDB4AAd0MhwIACxwDHQ0cBQAKHAEdAdUMAh0B1QwMHAUAChwBHQPdDAEdDBwFAAEdCRwB3QwDAAHdDAwcBQAB1QwDHAHVDAUcBQAB1QwLHAUAAd0MAxwB1QwFHAUAAR0LHAYAAxwB3QwFHAUAAd0MCxwGAAEdARwBHQEAAdUMAxwBHQYACxwGAAMdAQABHQMcAR0GAAscBgAB3QwB1QwB3QwBAAHdDAMcAd0MBgALHAcAAd0MAwADHAcAAdUMChwLAAEdAhwHAAEdChwLAAEdARwBHQcAAd0MAhwCHQYcCwAB3QwCHQgAAhwB1QwBHQYcDAABHQHdDAgAAR0BHALdDAYcDAAB3QwJAAEdARwCAAYcFgAB3QwBHQIABhwXAAEdAgAGHBcAAd0MAgABHQUcGgABHQUcGgAB3QwEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAR0BHAEdHQACHQHVDB0AAd0MAR0B3QweAAHdDGYAAd0MAdUMChwCHQHVDAEdDBwFAAHdDAMcAR0FHAIdAdUMAd0MAdUMDBwGAAMcAR0FHAEdAt0MAQAB3QwMHAYAAR0BHAEdAd0MBRwB3QwEAAwcBgADHQEABRwFAAwcBgAB3QwBHQHdDAEAAR0DHAEdBQAMHAcAAd0MAgABHQMcAdUMBQAEHAEdBxwKAAHdDAMcAd0MBQABHQMcAR0HHAsAAxwGAAEdAxwB3QwHHAsAAR0CHAYAAd0MAxwBAAccCwABHQEcAR0HAAscCwAB3QwCHQcACxwMAAHVDAHdDAcACxwMAAHdDAgAAxwBHQccFQAB1QwCHAIdBhwVAAEdAhwB3QwBHQYcFQAB3QwCHAEAAd0MBhwWAAIcAgAGHBYAAhwCAAYcFgABHQEcAgAGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwB1QwbAAHVDAMcAd0MGwAB3QwBHQEcAR0dAALVDAEdHQAB3QwBHQHdDB4AAd0MJgAC3QwBAAPdDAEdBxwBHQHVDAwcCgABHQYcAR0C3QwMHAoAAd0MBhwBHQIADBwLAAYcAd0MAgAMHAsABhwDAAwcCwABHQEcAR0CHAEdAwAMHAsAAR0BHAHVDAIcAR0DAAwcCwAB3QwBHQHdDAIdAd0MAwAMHAwAAR0BAAIdBAABHQscDAAB3QwBAALdDAQAAR0LHBQAAd0MCxwVAAMcAR0HHBUAAxwBHQccFQADHAHdDAccFQADHAEABxwVAAMcAQABHQYcFQABHQIcAQABHQYcFQABHQIcAQAB3QwGHBUAAd0MAhwCAAYcFgACHAIABhwWAAEdARwCAAYcFgAB1QwBHAIAAdUMBRwWAAHdDAEcAgABHQUcFwABHQIAAd0MBRwXAAHVDAMABRwXAAHdDAMABBwBHRsAAR0DHAHVDBsAAR0DHAHdDBsAAd0MAR0BHAEdHQADHR0AAd0MAR0B3QweAAHdDAMAAt0MAR0DHAEdAwABHQYcAt0MDBwDAAHdDAMcAd0MAwAB3QwGHAIADBwEAAMcBQABHQUcAgAMHAQAAxwFAAEdBRwCAAwcBAADHAUAAd0MBRwCAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAAB3QwB1QwB3QwGAAHdDAMcAd0MAgABHQscBQABHQgAAxwDAAEdCxwFAAHdDAgAAxwDAAHdDAscDgABHQEcAR0EAAMcAR0HHA4AAR0BHAEdBAADHAEdBxwOAAHdDAEdAd0MBAADHAHdDAccDwABHQUAAxwBAAccDwAB3QwFAAEdAhwBAAccFQAB1QwCHAEABxwVAAHdDAIcAQAHHBYAAhwBAAEdBhwWAAIcAQABHQYcFgABHQEcAQAB3QwGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwBHRsAAR0DHAHdDBsAAd0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MIgAC3QwB1QwFHAMAAR0GHALdDAwcAgAB3QwFHAMAAdUMBhwCAAwcAwAFHAMAAd0MAR0FHAIAAR0LHAMABRwEAAHVDAUcAgABHQscAwAFHAQAAd0MBRwCAAHdDAMcAR0HHAMAAdUMAxwBHQUABRwDAAMcAdUMBxwDAAEdAxwBHQUABRwDAAMcAd0MBxwDAAHdDAMcAd0MBQAEHAEdAwADHAEABxwEAAMcBgAEHAHVDAMAAxwBAAccBAADHAYABBwB3QwDAAMcAQAHHAQAAdUMARwBHQYAAR0DHAQAAR0CHAEABxwEAAEdARwBHQYAAR0DHAQAAR0CHAEABxwEAAHdDAEcAd0MBgAB3QwBHQEcAR0EAAHdDAIcAQAHHAUAAR0IAAEdARwBHQUAAhwBAAccBQABHQgAAd0MAR0B3QwFAAEdARwBAAccBQAB3QwJAAEdBgABHQEcAQAHHA8AAd0MBgAB3QwBHQEAAR0GHBcAAR0BAAEdBhwXAAHdDAEAAd0MAR0FHBoAAR0EHAEdGgAB3QwEHAHVDBsABBwB3QwbAAEdAxwcAAEdAxwcAAHdDAIcAR0dAAMdHQACHQHdDB0AAt0MggEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Ii.d)("gCgAARwfAAEcHwAB1QwfAAEdHwAB3Qz/BgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8FAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB3QzfBQABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAR0dAAEcAdUMAR0dAAEdAdUMAd0MHQABHQHdDB4AAd0M/wYAAhwBHQHdDBwAAhwB1QwdAAHVDAEdAd0MHQACHR4AAt0M/gYAAhwBHQHdDBwAARwBHQHVDB0AAh0B3QwdAAEdAd0MHgAB3Qz/BgABHAEdAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8EAAEcAdUMAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/BAACHAEdAd0MHAABHAIdHQABHAEdAd0MHQABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MvwUAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAEdAd0MHgAB3QzfBgACHAEdAd0MHAABHAIdHQAB1QwBHQHdDB0AAdUMAd0MHgAB3Qz/BgACHAHdDB0AARwBHR4AAR0B1QweAAEdAd0MHgAB3Qz/BgABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M3wUAAhwB3QwdAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MnwUAARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8GAAEdHwAB1QwfAAHdDL8HAAEcAd0MHgAB1QwfAAEdHwAB3QyfBwABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAdUMHwAB3Qz/BQACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwAB1QwfAAHdDJ8EAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3QyfAwADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDP8CAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAHVDB0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwB1QweAAEcAd0MHgABHB8AAR0fAAEdHwAB3QzfAgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAHVDB0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwAB1QwfAAEdHwAB3QyfAgADHB0AAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3Qz/AQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Ii.d)("jigAAd0M/AcAAd0MAR0B1QwB3QwdAAEdAd0MHgAB3Qy8BwAB1QwBHAEdAhwBHRoAAd0MBB0B3QwbAAEdAd0MAh0cAAHdDAEAAt0MmgcAAR0FHAHdDBkAAh0BHAEdAdUMAR0aAAHdDAEdAdUMAx0bAAHdDAHVDAPdDBwAAd0M/AYAAR0B1QwFHAHdDBgAAd0MAh0DHAEdGgAB3QwBHQMcAR0bAAHdDAIcAR0B3QwcAAEcAh0dAAHVDAEdAd0MHQABHQHdDB4AAd0MnAYAAd0MAdUMBBwBHRoAAh0CHAEdAd0MGgAB3QwCHQEcAR0cAAHdDALVDAHdDB0AAd0MAR0fAAHdDNwGAAMdARwBHQHdDBoAAd0MAx0B1QwcAALdDAEdAd0MHgAB3QydBwAB3QwCHQHdDB0AAR0B3QweAAHdDLWfAQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Ii.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("AQAB3QwBHQUcAgAB3QwBHQYcAwALHAIAAd0MBRwDAAEdBhwDAAscAwAFHAMAAd0MAR0FHAMAAdUMChwDAAUcBAABHQUcAwABHQocAwAFHAQAAd0MBRwDAAHdDAocAwAFHAUABBwBHQQAChwDAAUcBQAEHAEdBAAKHAMABBwBHQUABBwB3QwEAAEdAhwBHQYcAwAEHAEdBQAEHAUAAh0BHAHVDAYcAwAEHAHdDAUAAR0DHAUAAd0MAR0B1QwB3QwGHAMAAdUMAxwGAAHVDAEdAhwGAAHdDAEdAQAGHAMAAdUMAxwGAAHdDAEdARwBHQcAAd0MAQAGHAMAAd0MAR0BHAEdBwAB3QwCHQkABhwEAAEdARwBHQgAAR0B3QwJAAYcBAAB3QwBHQHdDAgAAd0MCgAGHAUAAdUMFAAGHAUAAd0MFAAGHBoABhwaAAIdBBwaAAEdAdUMBBwaAALdDAEdARwBHQEcHAADHQEcHAAB3QwBHQHdDAHVDB0AAd0MAQAB1QwfAAHdDOIBAAHdDAUcAd0MAQAB3QwB1QwGHAcAAR0GHAMABRwDAAIdBRwHAAHVDAYcAwAFHAMAAd0MAR0EHAEdBwAB3QwGHAMABRwEAAHdDAQcAR0IAAYcAwAFHAUAAdUMAxwB3QwIAAYcAwAEHAEdBQABHQMcCQAGHAMABBwB1QwFAAHdDAMcCQAGHAMABBwB3QwGAAMcCQABHQUcAwAEHAcAAxwJAAEdBRwDAAEdAxwHAAIcAR0JAAHdDAUcAwABHQIcAR0HAAHVDAIdCgAFHAMAAd0MAhwBHQcAAh0B3QwKAAUcBAABHAEdAd0MBwAC3QwLAAUcBAABHAEdFQAFHAQAARwB3QwVAAUcBAABHRYABRwEAAHVDBYAAdUMBBwEAAHdDBYAAR0BHAHVDAIcGwAB3QwCHQIcHAABHQHdDAIcHAAB3QwBAAEdARweAAHVDAEdHgAB3QwBHR8AAd0MggIAAd0MBRwB3QwBAALdDAMdAd0MCgAB3QwFHAMAAR0DHAEdBAADHQwABRwDAAEdAxwBHQQAA90MDAAFHAMAAd0MAxwB3QwTAAUcBAADHBQAAR0EHAQAAxwUAAHVDAQcBAADHBQAAd0MBBwEAAMcFQABHQMcBAACHAEdFQABHQMcBAACHAEdFQAB3QwDHQQAAhwB3QwWAAMdBAABHAEdFwAD3QwEAAIdHgABHQHdDB4AAd0MvgQAAt0MAR0B1QwBHQMAA90MFwAB3QwC1QweAALdDLjnAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Ii.d)("AxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AARwB1QweAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M/wEAAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwAB1QwfAAHVDB8AAd0MnwUAARwfAAEdHwAB1QwfAAHdDJ/vAQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Ii.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Ii.d)("gIACAA==")
          }]),
          rockSnowLarge2: Pi("rockSnowLarge2", {
            x: 36,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("BgACHAHVDAHdDBwAAR0BHAEdHQABHQHVDAHdDB0AAd0MAR0fAAH6Cf4GAAUcAR0GAATdDAcAAR0CHAYABRwB3QwRAAHdDAIcBgAFHBMAAhwGAAUcEwACHAYAAR0EHBMAAdUMARwGAAIdAhwBHRMAAdUMARwGAAHdDAHVDAIcAR0TAAHdDAEdBwAB3QwBHQEcAd0MFAAB1QwIAAHVDAEcFQAB3QwIAAHdDAEdHwAB1QwfAAHdDJwFAAEdBRwEAAccAd0MBAAB3QwDHAYAAR0FHAQAAR0GHAYAAxwGAAHdDAUcBAABHQYcBgADHAcABRwEAAHdDAUcAR0GAAMcBwAEHAEdBQADHAEdARwB1QwGAAHVDAIcBwAEHAEdBQABHQEcAh0BHAHdDAYAAdUMAhwHAAQcAd0MBQADHQHdDAEdBwAB3QwCHAcAAR0DHAYAAfoJAR0B3QwBAAEdCAACHAcAAR0DHAcAAd0MAgAB+gkIAAIcBwAB+gkBHQEcAR0TAAEdARwIAAMdEwAB1QwBHQgAAd0MAR0B3QwTAAHdDAEdCQAB3QwVAAHdDOYEAAHdDAUcAwAIHAHdDAQAAd0MAxwHAAUcAwAB1QwHHAYAAxwHAAUcAwABHQccBgADHAcABRwDAAHdDAccBgADHAcABRwEAAccBgADHAcABRwEAAccBgADHAcAAdUMAxwBHQQABhwBHQYAAR0CHAcAAR0DHAHVDAQAAR0DHAMdBgABHQIcBwAB3QwDHAHdDAQAAR0DHAIdAd0MBgAB3QwCHAgAAxwFAAHdDAMcAt0MCAACHAgAAdUMARwBHQYAAxwKAAEdARwIAAEdARwBHQYAAxwKAAEdARwIAAHdDAEdAd0MBgADHAoAAd0MAR0JAAHVDAcAAxwLAAEdCQAB+gkHAAMcCwAB3QwRAAMcCwAB3gwRAAMcCwAB3gwRAAIcAR0LAAHeDBEAARwCHR0AARwBHQH6CR0AAR0B3QweAAEdHwAB+gmvAgAB3QwFAAUcAwAIHAHdDAUAAxwHAAUcAwAIHAYAAxwHAAUcAwAIHAYAAxwHAAUcAwAHHAEdBgADHAcAAR0DHAEdAwAHHAEdBgABHQIcBwABHQMcAR0DAAHVDAUcAR0B3QwGAAEdAhwHAAHdDAMcAd0MAwABHQUcAR0HAAHdDAIcCAADHAQAAd0MBRwB3QwIAAIcCAADHAUABRwJAAIcCAABHQEcAR0FAAUcCQABHQEcCAACHQHVDAUABRwJAAIdCAAB3QwBHQHdDAUAAR0BHAEtAhwJAAHdDAEdCQAB3QwGAAEdARwBLQIcCgAB3QwQAAHdDAEcAS0CHBwAAxwBHRwAAxwBHRwAARwBHQHVDAHdDBwAAx0dAAHVDALdDB0AAd0MjgMAAR0BHAEdAd0MAwABHQMcAR0BAALdDAccAd0MBgABHQIcAdUMARwB1QwEAAHdDAMcAd0MAwAHHAcAAd0MAhwB3QwBHQHdDAUAAxwEAAccCAACHAEAAR0GAAMcBAAHHAgAAhwBAAH6CQYAAdUMARwBHQQABxwIAAEdARwIAAEdARwBHQQABxwIAAEdARwIAAHdDAEdAd0MBAABHQUcAR0IAAHdDAHVDAkAAR0FAAEdBRwBHQkAAR0JAAHdDAUAAd0MBRwB3QwJAAHdDBAABRwbAAUcGwAFHBsAAR0DHAHVDBsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAHVDAEcAdUMHQAC1QwBHR0AAd0MAR0B3QweAAHdDI0DAAUcAR0DAAHdDAEAAd0MAR0BHAEdBxwCAAH6CQEAAd0MBAAB+gkFHAHdDAYAAh0B1QwHHAoAAR0EHAcAAd0MAdUMAd0MBxwKAAEdBBwIAAHdDAEABxwKAAHdDAEcAR0BHAEdCgAHHAsAAh0BHAHVDAoAAR0FHAHVDAsAAR0B3QwBHQH6CQoAAR0FHAHVDAsAAd0MAQAB1QwLAAHdDAUcAd0MDQAB3QwMAAUcGwAFHBsABRwbAAHVDAMcAR0bAAEdAxwB1QwbAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAR0B+gkeAAHdDK0DAAEdBRwDAA0cAgAB3QwB1QwBHAEdBAABHQUcAwAFHAIdBRwBHQMAAdUMARwB1QwEAAH6CQUcAwAFHAIdBRwB1QwDAAHdDAEdAd0MBQAFHAMAAR0DHAEdAt0MBRwB3QwEAAEdBgABHQMcAR0DAAEdAxwBHQIABRwFAAHdDAYAAdUMAxwB1QwDAAHdDAMcAd0MAgAFHAwAAd0MAxwB3QwEAAMcAwAFHA0AAxwFAAMcAwAB1QwDHAEdDQADHAUAAxwDAAEdAxwBHQ0AAR0BHAEdBQADHAMAAd0MAxwB3QwNAAEdARwBHQUAAR0CHAQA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GgABHQUcGgAB3QwB1QwDHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAdUMAd0MHgAB3QxyAAHdDAEdAd0MAwAB+gkMHAHdDAEAAfoJAd0MBAABHAUAAR0FAAEdCxwIAAEcBQAB3QwFAAEdCxwIAAEcCwAB3QwLHAgAARwMAAscCAABHAwAAR0JHAEdCAABHAwAAdUMCRwB1QwIAAEcDAAB3QwJHAHdDAgAARwNAAkcCQABHA0ACRwJAAEdDQAJHAkAAR0NAAkcCQAB3QwNAAkcFwAJHBcAAR0HHAHVDBcAAdUMBxwBHRcAAd0MBxwB3QwYAAccGQAHHBkABxwZAAccGQABHQUcAdUMGQAB1QwFHAHVDBkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAEdBBwbAAIdAxwbAAHdDAEdAdUMAhwbAAHeDAHdDAMdHQAB3QwCHRAABRwCAAHdDAwcAR0GAAEcBAAB1QwDHAEdAwAMHAEdBgABHAQAAdUMAxwBHQMACxwBHQHdDAYAARwEAAHdDAMcAd0MAwALHAEdBwABHAUAAxwEAAscAd0MBwABHAUAAR0BHAEdBAALHAgAARwFAAMdBAALHAgAARwFAAHdDAHVDAHdDAQACxwIAAEcBgAB3QwFAAEdCRwBHQgAARwMAAEdCRwBHQgAARwMAAHdDAkcAd0MCAABHQ0ACRwJAAEdDQAJHAkAAd0MDQAJHBcACRwXAAkcFwAJHBcAAR0HHAEdFwABHQccAR0XAAHdDAccAd0MGAAHHBkABxwZAAccGQAHHBkABxwZAAEdBhwZAAEdBhwZAAHdDAYcGgAGHBoABhwaAAEdAxwBHQEcGgAB1QwDHAEdAdUMDgAHHAEAAd0MDRwB3QwDAAH6CQHdDAEcAwABHQUcAR0CAA0cBgABHAMAAR0FHAEdAgAMHAHVDAYAARwDAAHdDAUcAd0MAgAMHAHVDAYAARwEAAUcAwALHAEdAd0MBgABHAQABRwDAAscAdUMBwABHAQABRwDAAscAd0MBwABHAQAAR0DHAHVDAMACxwIAAEcBAAB1QwDHAEdAwALHAgAARwEAAHdDAMcAd0MAwABHQkcAR0IAAEdBQADHAQAAR0JHAEdCAAB1QwFAAEdARwBHQQAAd0MCRwB3QwIAAHdDAUAAR0B1QwBHQUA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AR0EAAEdBRwQAAUcAR0EAAHdDAEdBBwQAAEdBBwB3QwFAAEdBBwQAAHVDAMcAR0GAAHdDAQcEAAB3QwDHAHVDAcABBwRAAMcAd0MBwAEHBEAAhwBHQgAAR0CHAEdEQADHQgAAR0CHAEdEQAB1QwBHQH6CQgAAd0MARwB1QwB3QwRAAHdDAH6CQoAAdUMAR0eAAEdAd0MHgAB3Qz7AgABHQccBQAB3QwB1QwB3QwGAAccAgABHAHdDAccBgAB3QwHAAHVDAUcAR0CAAEdAQAHHA4AAR0FHAEdAgABHQEABxwOAAHdDAUcAfoJAgAB3QwBAAccDwAFHAUABxwPAAUcBQAHHA8ABRwFAAccDwABHQQcBQAHHA8AAdUMBBwFAAHVDAUcAR0PAAHdDAQcBQABHQUcAR0QAAEdAxwFAAHdDAUcAd0MEAACHQHVDAEcBgAFHBEAAd0MAh0BHAYABRwSAALdDAHVDAYABRwUAAEdBgAB1QwEHBQAAd0MBgABHQQcGwAB3QwEHBwAAxwB1QwcAAMcAR0cAAMcAd0MHAAB1QwCHB0AAdUMAhwdAAHdDAEcAR0eAAIdHgABHQHdDB4AAd0MuwEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Ii.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Ii.d)("kYABAAHeDAHdDAH6CfsHAAHdDAIcAR0B3QwBHRsAAR0BHAEdAQAB3QwbAAEdARwB3QwBAAHeDBsAAfoJAR0CAAHeDBwAAR0CAAHeDBwAAd0MHwAB3gy9BgABHQEcAfoJARwB1QwBHRoAAd0MARwBLQEcAt0MGwAB1QwBLQEdHQABHQEtAR0dAAHdDAEtAd0MHgABLR8AAR0fAAHdDJ0GAAHdDAIcAdUMAd0MHAAB1QwBHAH6CQHeDBwAAR0BHB4AAd0MARwfAAHVDB8AAR0fAAH6Cb0GAAEcAd0MAR0B3QwcAAEdAQAB3QwdAAEdAQAB3gwdAAHdDB8AAd4MHwAB3gwfAAHeDLBeAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Ii.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("AR0HHA8ABRwB3QwDAAEdBxwPAAEdAxwBHQQAAd0MBxwPAAHVDAMcAR0FAAccDwAB+gkDHAHdDAUABxwQAAMcBgAHHBAAAR0CHAYABxwQAALVDAEcBgAHHBAAAd0MAR0BHAYABxwRAAHdDAEdBgABHQYcEgABHQYAAR0FHAEdEgAB3QwGAAHdDAUcAdUMGgAFHAHdDBoABRwbAAUcGwAFHBsABRwbAAEdBBwbAAEdAxwBHRsAAd0MAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAEdAhwdAAEdARwBHR0AAd0MARwBHR4AAR0B3QweAAEdAd4MHgAB3QwB3gwfAAHeDDoAAR0HHBgAAd0MBxwZAAccGQAHHBkABxwZAAccGQAHHBkABxwZAAccGQABHQUcAR0ZAAEdBRwB1QwZAAHdDAUcAd0MGgAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAMcHQADHB0AAdUMARwBHR0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDJsBAAHdDAccGQAHHBkABxwZAAEdBRwBHRkAAR0FHAEdGQAB3QwFHAHdDBoABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAEdARwBHR0AAx0dAAHdDAHVDAHdDB4AAd0M/QIABRwB3QwaAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAMcHQADHB0AAdUMAhwdAAEdAhwdAAHdDAIcHgACHB4AAhweAAHVDAEdHgAB1QwBHR4AAt0M2uMBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Ii.d)("AhwBHQHdDBwAAhwB1QwdAAIcAd0MHQACHB4AAhweAAIdHgAC1QweAAHdDAH6CZ8GAALdDP33AQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Ii.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Ii.d)("gIACAA==")
          }]),
          rockSnowLarge3: Pi("rockSnowLarge3", {
            x: 38,
            y: 40,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("AQAB1QwBHQgcFgAB3QwB1QwDHQHVDAQcFwAB3QwCHQHVDAEdBBwYAATdDAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAAEHBwAAxwBHRwAAR0CHAEdHAABHQIcAd0MHAAB3QwCHB4AAhweAAIcHgACHB4AAhweAAIcHgABHQEcHgABHQEcHgAB3QwB1QwfAAHVDB8AAd0MlwEAAh0JHBUAAd0MAx0B1QwGHBYAAd0MAR0B1QwCHQUcFwAD3QwBHQQcAR0aAAHdDAQcAdUMGwAEHAHdDBsABBwcAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAEdAxwcAAEdAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAR0BHAHdDB0AAR0BHB4AAd0MAR0fAAEdHwAB3Qy3AQABHQHVDAkcAd0MFAAB3QwB1QwJHBYAAd0MAdUMAx0FHBcABB0FHBcABN0MAR0EHBsAAR0DHAEdGwAB3QwDHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAR0BHAHdDB0AAdUMARweAAHdDAEdHwAB1QwfAAHdDNgDAAEdBxwBHQHdDAHVDAQAAx0B3QwNAAEdBRwEHQHdDAQAAd0MAdUMAd0MDgAB3QwFHAIdAd0MAR0GAAHdDBAAAR0EHALdDAEAAd0MFwABHQMcAR0bAAHdDAMcAR0cAAMcAd0MHAADHB0AAdUMAhwdAAEdAhwdAAHdDAIcHgACHB4AAdUMARweAAIdHgAB3QwB1QwfAAHdDJsEAAEdChwB3QwBAAHdDAHVDAQcAd0MDAABHQocAwAB3QwEHA0AAd0MCRwBHQQAAR0DHA4ACRwBHQQAAR0DHA4ACRwB3QwEAAHdDAMcDgAIHAEdBgABHQEcAR0OAAUcAR0BHAIdBgAB1QwCHQ4ABRwBHQHVDAEdAd0MBgAB3QwBHQHdDA4ABRwB3QwBHQHdDAgAAd0MDwAFHAEAAd0MGQAFHBsAAR0EHBsAAdUMBBwbAAHdDAMcAdUMHAADHAHVDBwAAxwB3QwcAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AAdUMHwABHR8AAd0MPQAB1QwLHALdDAYcAd0MCwAB1QwEHAEdBhwCAAYcDAAB3QwEHAEdBhwCAAHVDAUcDQAEHAHdDAUcAR0CAAHVDAUcDQAEHAEABRwB1QwCAAHdDAUcDQAEHAEABRwB3QwDAAQcAR0NAAocBAABHQMcAR0NAAocBAABHQMcAd0MDQAJHAEdBAAB3QwCHAEdDgAJHAHVDAUAAhwBHQ4ACRwB3QwFAAEdARwB3QwOAAQcAR0DHAHVDAYAAh0PAAQcAR0DHAEdBgAB3QwBHQ8ABBwB3QwBHQLVDAHdDAcAAd0MDwABHQMcAQAC1QwBHRgAAR0DHAEAA90MGAAB3QwDHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAdUMHQABHQEcAd0MHQACHR4AAd0MAR0fAAHdDFwAAR0MHAEdBhwBHQsAAd0MDBwBHQYcAR0MAAscAR0B3QwGHAHdDAwACxwB1QwBAAEdBRwNAAscAd0MAQABHQUcDQALHAIAAd0MBRwNAAscAwAFHA0ACxwCAAHdDAQcAR0NAAocAR0DAAQcAR0NAAocAR0CAAEdAdUMAxwB3QwNAAocAd0MAgAB1QwBHQMcDgAKHAMAAt0MAR0BHAEdDgABHQgcAR0FAALVDAEdDgABHQgcAR0FAAHdDAHVDAHdDA4AAd0MCBwB3QwGAAHdDBAAAxwBHQMcAR0YAAMcAR0DHAHVDBgAAxwB3QwB1QwCHQHdDBgAAxwBAAEdAtUMGQADHAEAA90MGQADHB0AAxwdAAEdARwBHR0AAdUMARwBHR0AAd0MARwB3QweAAEdHwABHR8AAd0MnAEAAd0MFBwMAAwcAh0FHAEdDAAMHAIdBRwBHQwAAR0CHAHdDAgcAt0MBRwB3QwMAAEdAhwBAAgcAgAFHA0AAd0MAhwBAAccAR0CAAUcDgACHAEABxwBHQIABBwBHQ4AChwB3QwCAAQcAR0OAAocAwABHQMcAd0MDgAKHAMAAdUMAxwPAAocAwAB3QwB1QwBHAEdDwAJHAEdBAADHQ8AAdUMCBwBHQQAAd0MAR0B3QwPAAHVDAgcAd0MBQAB3QwQAAHdDAgcGAACHQUcAR0YAAEdAdUMBRwBHRgAAt0MBRwB3QwaAAEdAxwB1QwbAAEdAxwBHRsAAd0MAR0BHAEdAd0MHAACHQHdDB0AAt0MuQIAAd0MExwNAAHVDAocAh0GHA0AAR0KHAIdBRwBHQ0AAd0MChwC3QwFHAEdDgAKHAIABBwBHQHdDA4AChwCAAQcAR0PAAocAgABHQIcAR0B3QwPAAkcAdUMAgAB1QwCHAEdEAAJHAHVDAIAAd0MAdUMARwB3QwQAAkcAd0MAwACHREACRwEAAHdDAEdEQAJHAUAAd0MEQAJHBcAAR0HHAEdFwABHQccAR0XAAHdDAccAd0MGAAHHBkAAR0FHAHVDBkAAR0FHAEdGQAB3QwBHQQcAd0MGgAB1QwDHAEdGwAB3QwDHAHdDBwAAh0B3QwdAAIdHgAC3Qz5AQAB1QwTHAwAAd0MCxwCHQYcDQALHAIdBBwBHQHVDA0ACxwC3QwDHAMdDQALHAIAAxwBHQLdDA0AAR0KHAIAAx0B3QwPAAEdChwCAAMdEAAB3QwKHAIAA90MEQAJHAEdFgAJHAEdFgAJHAHdDBYACRwXAAkcFwABHQccAR0XAAHVDAccAR0XAAHdDAEdBhwB3QwYAAEdBhwZAAHdDAUcAdUMGgAFHAEdGgAFHAHdDBoAAdUMBBwbAAEdAxwBHRsAAd0MAR0BHAEdAd0MHAAB3QwB1QwBHR4AAR0B3QweAAHdDNkBAAEdDhwCHQMcBR0B3QwGAAEdCxwD1QwDHQIcAh0D3QwHAAHdDAscAx0C3QwCHQHVDALdDAsACxwD3QwCAAHdDAIdDQALHAYAAt0MDQALHBUACxwVAAEdCRwBHRUAAR0JHAEdFQAB3QwJHAHdDBYAAR0IHBcAAR0IHBcAAd0MCBwYAAHVDAYcAR0YAAEdBhwBHRgAAd0MBhwB3QwZAAYcGgAFHAEdGgABHQQcAR0aAAEdBBwB3QwaAAHdDAMcAR0cAAEdAhwBHRwAAd0MAdUMAR0B3QwdAAIdHgAC3Qz4AQAB3QwNHAEdAtUMCRwBHQHdDAUACxwDHQHVDAIdBxwCHQYACxwCHQPdDAIdBhwBHQHdDAYAAR0KHALdDAMAAd0MAh0B1QwEHAHdDAcAAR0KHAYAAd0MAh0EHAgAAd0MChwHAALdDAMcAR0JAAkcAR0JAAMcAR0JAAkcAR0JAAIcAR0B3QwJAAkcAd0MCQACHAHVDAoACRwKAAHVDAEcAd0MCgABHQgcCgABHQHVDAsAAR0HHAEdCgAB3QwBHQsAAd0MAh0FHAEdCwAB3QwMAAIdBRwB3QwYAALdDAUcGwAEHAEdGwABHQMcAR0bAAEdAhwB1QwB3QwbAAHdDAEcAh0dAAEcAR0B3QwdAAEdAd0MHgABHR8AAd0MugIADBwB1QwDHQscAR0EAAscAR0B1QwCHQHVDAEdCRwBHQHdDAQAAR0KHAHVDATdDAEdCRwBHQUAAR0KHAHdDAQAAd0MAdUMBxwBHQHdDAUAAd0MChwGAAEdBxwBHQcACRwBHQYAAd0MBxwB3QwHAAkcAR0HAAYcAR0IAAEdCBwB3QwHAAYcAR0IAAEdBxwBHQgAAR0FHAHdDAgAAd0MBxwBHQgAAR0FHAoAAh0FHAHdDAgAAd0MBRwKAAMdBBwKAAUcCgAC3QwBHQMcAR0KAAUcDAAB3QwDHAEdCgABHQMcAR0NAAMcAd0MCgABHQIcAh0NAAHVDAEdAdUMCwAB3QwDHQHdDA0AAx0MAAIdAd0MDgAD3QwMAALdDMoDAAHdDAscAR0B1QwCHQwcBQAKHAIdAt0MAR0LHAHVDAUAChwBHQHdDAIAAd0MAdUMChwBHQUAAR0JHAHdDAQAAR0JHAEdAd0MBQABHQgcAR0FAAHdDAkcAR0GAAHdDAccAh0GAAkcAd0MBwAHHAHVDAHdDAYAAdUMBxwBHQgAAR0GHAHdDAcAAR0HHAEdCAABHQUcAdUMCAAB3QwHHAHdDAgAAd0MAR0EHAEdCQAHHAoAAdUMAR0DHAHdDAkABxwKAAHdDAIdARwBHQoABhwBHQsAAd0MAR0BHAEdCgAGHAEdDAAB3QwBHQHdDAoAAR0FHAHdDA0AAR0LAAEdBRwOAAHdDAsAAd0MBRwbAAUcGwAEHAEdGwAB1QwDHAEdGwACHQIcAd0MGwAB3QwDHR0AAd0MAh0eAALdDKoCAAHdDAwcAtUMDBwGAAEdCBwDHQHdDAEdDBwGAAEdBxwBHQHVDAIdAQAB3QwMHAYAAd0MBhwCHQPdDAIADBwHAAUcAh0B3QwFAAEdChwBHQcAAR0EHAEdAd0MBgABHQocAR0HAAEdAxwB1QwB3QwHAAHdDAocAd0MBwAB3QwBHQEcAh0JAAocCQADHQHdDAkACRwBHQkAAd0MAR0B3QwKAAgcAdUMAR0KAAHdDAsAAR0HHAEdAd0MFgAB1QwHHAHdDBcAAd0MBxwZAAccGQAHHBkABxwZAAccGQABHQYcGQABHQUcAR0ZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAh0DHBsAAh0DHBsAAt0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MjAEAAd0MChwBHQHVDAwcCAABHQHVDAEdBBwCHQHVDAIdDBwIAAMdAdUMARwEHQHVDALdDAwcCAAD3QwBHQHVDAIdA90MAgAMHAsAAd0MAR0C3QwFAAscAdUMDAAB3QwHAAEdChwBHRQAAdUMChwB3QwUAAHdDAocFgAKHBYACRwBHRYACRwBHRYACRwB3QwWAAHVDAgcFwABHQgcFwAB3QwIHBgACBwYAAccAdUMGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAdUMBBwB1QwaAAEdBBwB1QwaAAHdDAEdAxwB3QwbAAEdAxwcAAHdDAIcAdUMHQABHQEcAR0dAAEdAdUMAd0MHQAB3QwBHQ8AAR0HHAIdDBwKAAHVDAEdBhwCHQwcCgAB3QwBHQYcAt0MDBwLAAHdDAUcAR0CAAwcDAAEHAIdAgAMHAwAAhwBHQHVDAEdAd0MAgABHQscDAAEHQHdDAMAAR0KHAEdDAABHQHVDALdDAQAAd0MChwBHQwAAt0MBwAKHAHdDBUACRwBHRYACRwBHRYACRwB3QwWAAkcFwABHQgcFwABHQgcFwAB3QwIHBgACBwYAAgcGAAHHAEdGAAHHAHVDBgAAR0GHAHdDBgAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAR0EHAEdGgABHQQcAR0aAAHdDAQcAd0MGwABHQMcHAABHQMcHAAB3QwCHAEdHQABHQEcAR0OAAEdBxwCHQwcCgAB3QwHHALdDAwcCwAHHAIADBwLAAccAgAMHAsAAR0FHAEdAgAMHAsAAR0EHAIdAgAB1QwLHAsAAd0MAdUMAR0BHAIdAd0MAgAB1QwKHAHVDAwABB0B3QwDAAHdDAocAR0MAALdDAEdAd0MBQAKHAHdDA4AAd0MBgAKHBYAChwWAAkcAR0WAAEdCBwBHRYAAR0IHAHdDBYAAd0MCBwYAAgcGAAIHBgACBwYAAgcGAABHQccGAABHQYcAR0YAAHdDAYcAdUMGQAGHAHdDBkAAR0FHBoAAR0EHAEdGgAB3QwEHAEdGwAEHAHdDBsAAR0DHBwAAR0DHBwAAd0MAR0BHAHVDB0AAR0BHAHVDB0AAd0MAR0B3QwNAAIdBxwCHQwcCQAB3QwBHQccAt0MDBwKAAHdDAccAgAMHAsABxwCAAEdCxwLAAEdBhwCAAHVDAscCwABHQUcAR0CAAHdDAscCwAB3QwB1QwDHALVDAMAChwBHQwAAh0CHAEdAd0MAwAKHAEdDAAB3QwBHQEcAR0B3QwEAAocAd0MDQAB3QwBHAEdBQAKHA8AARwB3QwFAAEdCBwBHQ8AAdUMBgABHQgcAR0PAAEdBgAB3QwIHAHdDA8AAd0MBwAIHBgACBwYAAHVDAccGAABHQccGAAB3QwHHBkABhwBHRkABhwB1QwZAAYcAd0MGQABHQUcGgAB1QwEHAEdGgAB3QwBHQMcAR0bAAEdAxwB3QwbAAHdDAMcHQABHQEcAR0dAAEdARwBHR0AAd0MAR0B3QweAAHVDB8AAd0MLQACHQgcAR0B1QwMHAgAAd0MAh0HHALdDAwcCQAB3QwBHQccAgAB1QwLHAoAAd0MBxwCAAEdCxwLAAccAgAB3QwKHAEdCwABHQUcAdUMAwAKHAEdCwABHQUcAR0DAAHVDAkcAd0MCwAB3QwB1QwDHAEdAd0MAwAB1QwJHA0AAR0DHAEdBAAB3QwJHA0AAd0MAxwB3QwFAAgcAdUMDgADHAYACBwBHQ4AAdUMARwBHQYAAR0HHAHdDA4AAh0B1QwGAAEdBxwPAAHdDAEdAd0MBgAB3QwHHBAAAd0MCAAHHBkABxwZAAEdBhwZAAEdBRwB1QwZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAR0EHBsAAh0CHAEdGwAB3QwB1QwCHAEdHAAB3QwCHQHdDB0AAh0eAALdDKcBAAHVDA4cAh0LHAHVDAMAAd0MDhwC3QwLHAHdDAQABRwC1QwGHAHVDAIAAdUMChwFAAEdBBwBHQHVDAYcAR0CAAHVDAEdCRwFAAHVDAMcAR0C3QwGHAHdDAIAAd0MAdUMCRwFAAHdDAEdAhwB1QwCAAYcBAAB3QwJHAYAAdUMAR0B1QwB3QwCAAEdBBwBHQUACBwBHQYAAd0MAdUMAR0DAAEdBBwBHQUACBwBHQcAAt0MAwAB3QwBHQMcAd0MBQABHQccAd0MDQABHQMcBgAB1QwGHAEdDgAB3QwBHQEcAR0GAAHdDAYcAdUMDwAC1QwBHQcAAdUMBRwB3QwPAAHdDAEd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CxwB3QwMAAEdAxwBHQMACxwNAAHdDAEdARwB1QwB3QwDAAscDgAB1QwCHQQACxwOAAHdDAHVDAHdDAQACxwPAAHdDAUACxwVAAscFQABHQkcAR0VAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwAJHBcAAdUMCBwXAAEdCBwXAAHdDAgcGAAHHAEdGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBRwBHRoABRwBHRoAAR0EHAHdDBYADRwBAAccAx0GHAEdAQANHAEAAR0GHAPdDAYcAR0BAA0cAQAB1QwBHQQcAR0DAAYcAd0MAQANHAEAAd0MAdUMBBwB1QwDAAYcAgANHAIAAd0MBBwB3QwDAAYcAgANHAMABBwEAAEdBRwCAAEdCxwBHQMAAxwBHQQAAR0FHAIAAR0LHAEdAwADHAEdBAAB3QwFHAIAAd0MCxwB3QwDAAEdARwBHQHdDAUABRwDAAscBAADHQYAAR0DHAEdAwALHAQAAd0MAR0B3QwGAAHVDAMcAR0DAAscBQAB3QwHAAHdDAEdARwBHQHdDAMACxwOAAHVDAIdBAALHA4AAd0MAR0B3QwEAAscDwAB3QwFAAEdCRwB1QwVAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwABHQgcFwABHQccAdUMFwAB3QwHHAEdGAABHQYcAd0MGAACHQUcGQAB3QwBHQUcGgAB3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwXAA0cAQAHHAMdBhwBHQEADBwB1QwBAAEdBhwD3QwGHAHdDAEADBwBHQEAAR0GHAMABhwCAAEdCxwB3QwBAAHdDAUcAR0DAAYcAgABHQscAwAFHAEdAwABHQUcAgAB3QwLHAMABRwB3QwDAAEdBRwDAAscAwAFHAQAAd0MBRwDAAscAwAFHAUABRwDAAscAwABHQIcAh0FAAEdAxwB1QwDAAscAwABHQIcAdUMAR0FAAEdAxwB1QwDAAscAwAB3QwBHQHVDALdDAUAAd0MAR0BHAHVDAHdDAMAChwBHQQAAR0B1QwIAAMdBAAKHAEdBAAC3QwIAAHdDAEdAd0MBAAB1QwJHAHdDA8AAd0MBQABHQkcFgAB3QwJHBcACRwXAAkcFwABHQccAR0XAAHVDAccAdUMFwAB3QwHHAHdDBgABhwBHRkAAx0DHAEdGQADHQMcAd0MGQAD3QwDHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAR0BHB4AAh0YAAEdCxwDHQYcAR0B3QwBAAYcAgAB3QwLHALdDAEdBhwB3QwBAAHdDAYcAwALHAIAAd0MBhwDAAEdBRwDAAscAwAGHAMAAdUMBRwDAAscAwAFHAEdAwAB3QwFHAMAAR0KHAMABRwBHQQABBwBHQMAAR0KHAMABRwB3QwEAAEdAxwBHQMAAd0MChwDAAQcAR0FAAEdAxwB3QwEAAocAwAEHAEdBQAB3QwBHQEcAdUMBQAJHAEdAwABHQIcAR0B3QwGAAMdBQAJHAHVDAMAAR0B1QwBHAHVDAcAAd0MAR0B3QwFAAkcAd0MAwAB3QwBHQEcAd0MCAAB3QwGAAgcAR0FAAHdDAHVDBAACBwB1QwGAAEdEAAIHAHdDAYAAd0MEAAIHBgAAdUMBxwYAAEdBxwYAAHdDAYcAR0ZAAEdBRwB1QwZAAMdAxwB3QwZAAHdDAIdAhwBHRsAAt0MAhwBHR0AAdUMAR0B3QwdAAIdHgAC3QzZAQALHAEAAd0MAR0HHAMABBwEAAEdCRwBHQIAAd0MBxwDAAQcBAABHQkcAR0DAAEdBhwDAAEdAxwEAAHdDAkcAd0MAwABHQQcAR0BHAMAAR0DHAUACRwEAAHdDAQcAR0B3QwDAAIdARwBHQUACRwFAAQcAd0MBAAEHQUACRwFAAQcBQABHQHdDAHVDAHdDAUAAR0IHAUAAxwBHQUAAd0MAQAB3QwGAAEdCBwFAAIcAh0OAAHdDAgcBQACHAHVDAHdDA8ABxwBHQUAAhwB3QwQAAccAdUMBQABHAEdEQAB1QwFHAEdAd0MBQABHAEdEQABHQUcAR0GAAEdAd0MEQAB3QwFHAHdDAYAAR0TAAUcBwAB3QwTAAUcGwAFHBsAAh0CHAEdGwACHQIcAR0bAALdDAIcAd0MHQABHQEcHgAB1QwBHR4AAd0MAdUMHwAB3Qz6AQAB1QwIHAMAAd0MAR0JHAEAAx0FAAEdCBwEAAEdCRwBAAPdDAUAAd0MCBwEAAHdDAHVDAIcAR0B3QwEHAoABxwBHQUAAR0CHAHdDAEABBwKAAccAdUMBQAB3QwCHAIABBwKAAccAd0MBgACHAIABBwKAAccBwACHAIABBwKAAccBwAB1QwBHQIABBwKAAccBwAB1QwBHQIABBwKAAEdBRwBHQcAAt0MAgAEHAoAAR0FHAEdCwABHQMcCgAB3QwCHQMcAd0MCwABHQMcCwAB1QwBHQMcDAAB3QwDHAsAAt0MAhwBHQ0AAxwNAAIcAdUMDQADHA0AARwBHQHdDA0AAxwNAAIdDgADHA0AAR0B3QwOAAMcDQAB3QwPAAMcHQACHAEdHQABHQEcAR0dAALVDAHdDB0AAd0MAR0fAAHdDIgCAA==")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Ii.d)("gHAAARwfAAHVDB8AAR0fAAHdDJ8HAAEcHwABHB8AAdUMHwABHR8AAd0M/wYAARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wYAARwfAAEcHwABHR8AAdUMHwAB3Qz/BgABHR8AAR0fAAHdDL9vAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Ii.d)("mngAAd0M/gcAAh0B3QwdAAHdDAEdHwAB3Qy/BwAB1QwfAAHdDMo3AAMcAd0MHAABHQEcAR0dAAHVDAIdHQAB3QwBHQHdDB4AAd0M/QYAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAABHQEcAR0dAAIdAdUMHQAB3QwBHQHdDB4AAd0MvQYAAR0EHBsAAd0MAxwBHRwAAxwBHRwAAxwB3QwcAAHVDAEcAR0dAAMdHQAB3QwBHQHdDB4AAd0MngYAAxwB1QwcAAEdAhwBHRwAAR0CHAHdDBwAAd0MARwBHR4AAh0eAAEdAd0MHgAB3Qy/BgAB3QwB1QwfAAHdDNgfAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Ii.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("AwABHQUcAR0EAAHdDAIdAdUMAx0EHAoAAd0MBRwB3QwFAALdDAQdBBwLAAHVDAQcCAAE3QwEHAsAAR0DHAHVDAwABBwLAAHdDAQdDAAEHAwAAdUMAh0B3QwMAAQcDAAD3QwNAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwB1QwdAAHVDAEcAd0MHQACHR4AAd0MAR0fAAHdDLYBAAHdDAUcAR0EHBYABRwB1QwEHBYAAR0DHAEdAd0MBBwWAAEdAxwBHQEABBwWAAHdDAMcAd0MAQAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAhwBHQIAAR0DHBcAAR0BHAHVDAIAAR0DHBcAAdUMARwB3QwCAAHdDAMcFwAB3QwBHQQAAxwYAAEdBAADHBgAAd0MBAADHB0AAhwB1QwdAAIcAR0dAAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AAR0fAAEdHwAB3Qz2AQABHQUcAR0EHBUAAd0MBRwB3QwEHBYABRwBAAQcFgAFHAEAAR0DHBYABRwBAAEdAxwWAAUcAQAB3QwDHBYABRwCAAMcFgAFHAIAAxwWAAUcAgACHAEdFgAEHAHVDAIAAhwBHRYABBwBHQIAARwBHQHdDBYABBwB3QwCAAIdFwAEHAMAAR0B3QwXAAQcAwAB3QwYAAEdAxwcAAHVDAMcHAAB3QwDHB0AAxwdAAMcHQADHB0AAR0CHB0AAR0BHAEdHQAB3QwBHAEdHgABHQHdDB4AAR0fAAHdDNsBAAHdDAEdBRwEHQEcFQAB3QwFHATdDBcABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwcAAQcHAAEHBwABBwcAAEdAxwcAAEdAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAR0BHAHVDB0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDHsAAd0MAR0FHAMdAd0MFgAB3QwFHAPdDBgABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsABBwcAAQcHAAEHBwABBwcAAQcHAAB1QwDHBwAAR0DHBwAAd0MAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHQABHQEcAdUMHQAB3QwBHAEdHgAB1QwB3QweAAEdHwAB3QybAQAC3QwFHAHVDAHdDBkABRwB3QwaAAEdAxwB1QwbAAEdAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAR0BHAHVDB0AAR0B1QwB3QwdAAHdDAEdHwAB3Qyu1AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Ii.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Ii.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Ii.d)("gIACAA==")
          }])
        };

        function Zi(ii, ui, Ui) {
          const ei = new Gi.e;
          for (const Wi of Ui) {
            const ii = ei.get(Wi.chunkX, Wi.chunkY, Wi.chunkZ);
            if (!(0, Ri.C)(ii)) throw new Error(`Duplicate chunk at ${Wi.chunkX}, ${Wi.chunkY}, ${Wi.chunkZ}`);
            ei.set(Wi.chunkX, Wi.chunkY, Wi.chunkZ, Wi.rle)
          }
          return new li.b(ii, {
            x: 0,
            y: 0,
            z: 0
          }, ui, ei)
        }
        const Xi = {
          ruinSnowLarge1: Zi("ruinSnowLarge1", {
            x: 37,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Ii.d)("gBAAAd0M/wcAAR0B3QweAAEdHwAB+gm/BwABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAdUMAd0MHAACHAEdHQAB1QwBHQHdDB0AAh0eAALdDP4GAAMcAR0cAAIcAh0cAAIcAR0B3QwcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0M/wQAASIfAAEiHwABIh8AASIfAAEiHwABIh8ABBwBHRsABBwB3QwbAAMcAR0cAAIcAh0cAAIcAR0B+gkcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0MnwQAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIeAAQcAR0bAAQcAdUMGwAEHAHdDBsAAxwBHRwAAhwCHRwAAhwB1QwB3QwcAAEcAR0B3QwdAAIdHgABHQHdDB4AAd0MvwMAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4ABRwB3QwaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAhwCHRwAAhwBHQHVDBwAAtUMAt0MHAACHR4AAt0M/gIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAyIeAAIiHgACIh4AASIB3QweAAEiHgAFHAEdGgAFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAAEHRwAAR0B1QwBHQHdDBwAA90M/QIAASIfAAIiHgACIh4AAiIeAAMiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAGHBoABhwaAAUcAR0aAAUcAR0aAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAABHAMdHAABHAEdAdUMAd0MHAAB1QwC3QwdAAEdHwAB3QyfAQABIh8AASIfAAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIfAAEiHwABIh8AASIeAAIiHQAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAEHAEdAd0MGgAEHAEdGwADHAEdAd0MGwADHAEdHAABHAHVDAEdAd0MHAABHAIdHQABHQLdDB0AAR0fAAHdDH8AASIfAAIiHgACIh4AAiIeAAIiHgADIh4AAiIeAAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAEHAHVDAH6CRoABBwBHRsAAxwBHQHdDBsAAhwC1QwcAAEcAh0B3QwcAAIdAd0MHQABHQHdDB4AAd0MfwABIh8AAiIeAAIiHgACIh4AAyIdAAHdDAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwB1QwaAAUcAfoJGgAEHAEdGwADHAIdGwADHAEdAfoJGwACHAEdAd0MHAABHAIdHQABHAHVDAHdDB0AAR0B3QweAAEdHwAB3QxfAAIiHgADIh0AAyIdAAMiHQAB3QwCIh4AAd0MAiIeAAIiHgACIh4AAiIeAAIiHgACIh8AASIfAAHdDDwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAFHAHdDBoABBwBHRsABBwBHRsAAxwBHQH6CRsAAxwBHRwAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAHVDAHdDB4AAd0MPwACIh4AAyIdAAMiHQADIh0AAd0MAyIdAAHdDAIiHgACIh4AAd0MASIfAAEiHwABIh8AAd0MfAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAACHAHVDAHdDBwAAhwBHR0AASIBHAHdDB0AASIBHB4AAiIeAAIiHgADIh0AAyIdAAEiAd0MAiIcAALdDAIiHgACIh4AAiIeAAHdDAEiHwABIh8AASIfAAHdDJwBAAYcGgAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAFHAHdDBoABRwbAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAASIBHAHVDAHdDBwAAiIBHR0AAiIB3QwdAAIiHgACIh4AAyIdAAQiHAAEIhwAAt0MAiIeAAIiHgAB3QwBIh8AASIfAAEiHwABIh8AAd0MnAEABhwaAAYcGgAGHBoABhwaAAUcAdUMGgAFHAEdGgAFHAHdDBoABBwBHRsABBwBHRsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAABIgEcAR0dAAIiAR0dAAIiAd0MHQABHAEiHgABHAIiHQABHAIiHQABHQMiHAABHQMiHAAB3QwDIh0AAt0MASIfAAEiHwABIh8AASIfAAIiHgAC3QybAQAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAH6CRwAAhwBHR0AASIBHAHVDB0AAiIB3QwdAAIiHgADIh0AAyIdAAMiHQAEIhwAAd0MAyIdAALdDAEiHwABIh8AASIfAAEiHwACIh4AAiIeAAEiAd0MHgAB3QxcAAYcGgAGHBoABRwBHRoABRwBHRoABRwB+gkaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAAxwB3QwcAAIcAR0dAAIcAR0dAAEiARwB3QwdAAIiHgACIh4AAiIeAAMiHQADIh0AAyIdAAQiHAAC3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AASIB3QweAAHdDDwABhwaAAUcAR0aAAUcAR0aAAUcAd0MGgAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAADHAEdHAADHAHVDBwAAxwB3QwcAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAEiARweAAIiHgACIh4AAiIeAAMiHQADIh0ABCIcAAHdDAMiHQAB3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AAiIeAAEiAd0MGwAFHAEdGgAFHAHVDBoABRwB3QwaAAQcAdUMGwAEHAHVDBsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAADHB0AAxwdAAIcAR0dAAIcAR0dAAEcAR0B+gkdAAEcAR0eAAEcAd0MHgABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQAEIhwABCIdAAMiHgACIh4AAiIfAAEiHwABIh8AAiIeAAEiAd0MHgABIhwABRwBHRoABRwB1QwaAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAADHAHdDBwAAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AARwBHR4AARwBHR4AARwB3QweAAEiHwABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQADIh0AASIBAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAR0cAAMcAd0MHAACHAHVDB0AAhwB1QwdAAIcAd0MHQACHB4AAhweAAEcAR0eAAEcAR0eAAHVDAHdDB4AAR0fAAHdDD8AASIfAAEiHwACIh4AAyIdAAMiHQADIh0AAyIeAAIiHwACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAEHAEdGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAHdDBwAAhwB1QwdAAIcAR0dAAIcAfoJHQABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHR8AAdUMHwAB3Qx/AAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAEHAEdGwAEHAH6CRsAAxwB1QwcAAMcAR0cAAIcAR0B3QwcAAIcAR0dAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0M3wEAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIfAAEiHwACIh4AAiIeAAIiHQADIh0ABBwBHRsAAxwBHQHdDBsAAhwCHRwAAhwB1QwB3QwcAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgADHAEdHAACHAIdHAACHAEdAd0MHAABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDL8DAAEiHwABIh8AASIfAAEiHwABIh8AASIfAAEiHwABIh8AAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AARwBHR4AARwB3QweAAEdHwABHR8AAd0MnwYAAhwB3QwdAAEcAR0eAAEcAR0eAAEdAd0MHgAB1QwfAAHdDN8GAAEcAd0MHgAB1QwfAAEdHwAB+gmfBwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Ii.d)("DgAC3QwJIgLdDBUACd0M0wcAAd0MDyIB3QwQAA8iEQAC3QwLIgLdDBMAC90MoAcABCIPABAiAd0MDwAPIgHdDBAAA90MCSID3QwUAAciAt0MFwAH3QzRBgACIhIAAyIJAAHdDAIiEAADIgHdDAoAAd0MAyILAAUiAd0MDAAB3QwRIgHdDA4AAt0MBiID3QwEIgLdDBEADd0MzQYAAd0MAiITAAIiCQADIhEAAyIJAAHdDAMiDwADIgHdDAoAAd0MBiICAAsiAd0MDAAC3QwBIgPdDAIiB90MAiIC3QwPAAXdDAEiCd0MEwAL3QyuBgACIhUAAiIHAAMiEwADIgcAAd0MAyIRAAMiAd0MCAAB3QwHIgcAByIB3QwKAAHdDAIiBN0MByIF3QwBIgHdDAwAB90MASIL3QwPAA/dDKsGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAHdDAYiCwAGIgHdDAgAAd0MAyIC3QwLIgTdDAEiAd0MCgAC3QwBIgXdDAEiDN0MDQAR3QwVAAXdDI8GAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwCIhUAAiIHAAQiEAAFIgcAAd0MByIJAAMiAt0MAiIB3QwIAALdDAIiA90MCSIH3QwLABPdDBEAC90MjAYAAiIeAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwDIhIABCIHAAHdDAYiCwADIgHdDAIiAd0MCAAB3QwCIgPdDAsiBN0MASIB3QwKABXdDA8ADd0MiwYAAiIeAAIiHgAB3QwCIhcAASIGAAUiEgADIgYAAd0MASID3QwBIg8ABSIHAAXdDAMiCQADIgLdDAEiAt0MCQAG3QwJIgbdDA4AD90MiQYAAiIeAAHdDAIiHgADIhcAASIFAAHdDAQiEwADIgYABN0MAiIPAAIiAt0MASIHAAXdDAIiCwACIgXdDAgABt0MCyIG3QwMABHdDIgGAAIiHgADIh0AAd0MAiIeAAQiFQACIgUAAd0MASIC3QwCIhEAAiIC3QwGAAXdDAIiDQACIgTdDAcABt0MBCIFAAQiBt0MCwAG3QwFAAbdDIcGAAMiHQAB3QwCIh4AAyIdAAHdDAQiFQACIgUAAd0MASIC3QwBIhMAASIC3QwGAATdDAIiDwACIgPdDAcABd0MBCIHAAQiBd0MCAAI3QwHAAXdDIcGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGAABIgUAAd0MBCITAAIiAd0MBgAE3QwCIg8AAiID3QwHAAXdDAMiCQADIgXdDAgAB90MCQAF3QyGBgACIh4AAiIeAAHdDAIiHgADIhgAASIEAAHdDAUiEwADIgUAAd0MAyIB3QwCIg8AAiID3QwGAALdDAEiA90MAiILAAIiBd0MCAAG3QwLAAXdDIUGAAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAEiHwACIh4AAyIdAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAHdDAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MBCIVAAIiBQAB3QwCIgHdDAIiEQACIgLdDAYABd0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAIiHgACIh4AAyIdAAHdDAIiGQABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAIiEQACIgLdDAYABd0MAyILAAMiBN0MBwAH3QwLAAXdDIUGAAIiHgACIh4AAd0MAiIeAAMiGAABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAMiDwADIgLdDAYABt0MAiILAAIiBd0MBwAH3QwLAAXdDIUGAAIiHgAB3QwCIh4AAiIeAAMiGAABIgQAAd0MBSITAAIiAd0MBQAB3QwBIgPdDAIiDwACIgPdDAYABt0MAyIJAAMiBd0MCgAF3QwJAAXdDIcGAAIiHgACIh4AAyIdAAHdDAMiFgACIgUAAd0MBSIRAAIiAt0MBgAB3QwBIgPdDAIiDQACIgTdDAcABt0MDSIG3QwKABPdDIcGAAHdDAIiHgACIh4AAyIXAAEiBQAB3QwCIhUAAyIGAAHdDAUiDwACIgLdDAEiBwAB3QwBIgPdDAMiCQADIgXdDAgAB90MCSIH3QwMABHdDIkGAAMiFwABIgUAAyIXAAEiBQAB3QwDIhUAAiIGAAHdDAIiEwAEIgcAByIMAAIiA90MASIHAAHdDAEiBd0MDCIG3QwIABfdDKcGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAQiDwAGIgcAAd0MCyICAAUiBt0MCAAB3QwBIgndDAIiA90MAiIF3QwKABXdDKkGAAMiEwADIgcABCIRAAQiBwAB3QwEIg8ABCIB3QwIAAoiAwAKIgkAAt0MAiIF3QwKIgTdDAsAAd0MASIF3QwJIgPdDA4AEd0MrAYABiILAAYiCQAB3QwIIgUACCIB3QwKABUiCwAB3QwTIgHdDAwAAt0MASID3QwLIgLdDA8AD90M0AYAESIB3QwOABEiDwAC3QwNIgLdDBEAAd0MCyIB3QwUAAvdDOcGAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Ii.d)("gDAAASIfAAHdDN8HAAEiAd0MHgABIh8AAd0MvwcAAiIeAAEiAd0MHgABIh8AAd0MnwcAAiIeAAIiHgABIgHdDB4AASIfAAHdDIAHAAIiHQACIgHdDB0AAiIeAAEiAd0MHgAB3QyABwACIh0AAyIdAAIiAd0MHQACIh4AASIB3QweAAHdDOAGAAIiAd0MHQACIh0AAyIdAAIiAd0MHQABIgHdDB4AAd0M4QYAASIB3QwdAAIiHgACIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh8AASIeAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh4AAiIdAAMiHQACIgHdDB0AAt0MHgAB3QyABwACIh0AAyIdAAHdDAEiAd0MHQAC3QweAAHdDIAHAAIiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAASIfAAEiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAAiIeAAEiAd0MHAADIh0AA90MHQAC3QweAAHdDOEGAAIiHgACIhwAAyIB3QwcAAPdDB0AAt0MHgAB3QzCBgABIh4AAiIeAAIiHAADIgHdDBwAA90MHQAC3QweAAHdDMEGAAIiHgACIh0AAyIcAAMiAd0MHAAB3QwBIgHdDB0AAt0MHgAB3QzBBgACIh4AAiIdAAIiAd0MHAADIh0AAiIB3QwdAAEiAd0MHgAB3QzBBgACIh0AAiIB3QwdAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzABgACIh4AAiIdAAMiHQACIgHdDB0AASIB3QweAAHdDN8GAAIiAd0MHQACIh4AAiIeAAEiAd0MHgAB3Qz/BgACIh4AAiIeAAEiAd0MHgAB3QyfBwABIh8AAd0M3x8A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("BwACHRYcAR0HAAHdDAEdFRwCHQgAAd0MFRwB1QwB3QwJAAEdExwBHQHdDAoAAdUMAR0B1QwRHAHVDAsAAd0MAx0PHAEdAd0MDAAC3QwBHQHVDA0cAh0PAAHdDAIdCxwBHQHVDAHdDBAAAd0MAdUMChwBHQHVDAHdDBIAAd0MAh0GHAMdAfoJFAADHQHVDAMcAh0B1QwB+gkVAALdDAMdAhwBHQLdDBgAAt0MAx0B3QwcAAHdDAIdHgAC3QyaAQAHIhYADSITAA4iEgAPIhEAAyIB3QwBAAPdDAciEQABIgLdDAUAAd0MByIQAAHdDAkAAd0MBSIZAAciFwAIIgHdDBYACSIWAAoiFAAMIhEADiIB3QwLAAH6CQEdFRwB1QwB3QwIAAHdDAEdExwCHQoAAR0B1QwBHRAcAdUMAR0B3QwKAAHdDAHVDAIdDxwBHQHdDAwAAt0MAh0NHAEdAfoJDwAB+gkCHQkcBB0RAAHdDAIdAdUMBxwCHQHVDAHdDBIAAd0MAx0FHAEdA90MFAAC3QwFHQHVDAEdGQAB3QwEHQHVDAHdDBoABd0MugIABSIaAAciGQAJIhcACiIWAAPdDAciGQAB3QwGIhoAAd0MBSIaAAUiAd0MGQAEIgLdDBoABCIcAAMiAd0MHAAB3QwBIgHdDBMAAh0RHAIdAfoJCgAC3QwCHQ4cAdUMAR0B3QwNAAEdAdUMAh0KHAMdAd0MDgAC3QwC1QwBHQgcAx0B3QwRAALdDAIdBhwBHQHVDALdDBQAAd0MAdUMBRwCHQHdDBcAAd0MAx0BHAHVDAEdAd0MGQABHQHVDAIdAdUMAd0MGgAB+gkC3QwB1QwB3QweAAHdDNYFAALVDAIdCxwCHQ8AA90MAh0IHAMdAd0MEgAB3QwCHQUcBB0B3QwUAAHdDAIdAdUMAhwDHQLdDBYAAd0MBR0C3QwZAALdDAIdAd0MHQAC3Qy4BgAB3QwDHQHVDAMcBB0B3QwUAAH6CQHdDAgdAd0MFwAC3QwDHQPdDBoAAvoJAd0Mi98BAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Ii.d)("Ad0M/wcAAfoJ//cBAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Ii.d)("DQANIgHdDBIAAd0MCyIB3QwUAAsiFQAL3QybBwAB3Qzr9wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Ii.d)("gIACAA==")
          }]),
          ruinSnowLarge2: Zi("ruinSnowLarge2", {
            x: 37,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Ii.d)("gEgAARwfAAHVDB8AAR0fAAHdDJ8HAAIcHgACHB4AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BAACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wMAAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAH6CR4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8DAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDN8DAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8EAAIcHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQABHB8AAR0fAAEdHwAB+gmfBwAB+gn/BwABHAEdAfoJHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDJ8GAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDP8DAAQcHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8CAAQcHAAEHBwABBwcAAQcHAAEHBwAAxwBHRwAAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAEcAdUMHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDL8CAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAMcAR0cAAMcAR0cAAMcAfoJHAADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgABHAHVDB4AARwB1QweAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MPwAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAEcAR0eAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAHVDB8AAR0fAAHdDD8ABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAH6CR0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AAR0fAAEdHwAB3QxfAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgAB1QwB3QweAAEdHwAB3Qz/AQADHAEdHAADHAEdHAACHAEdAd0MHAACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAAhwBHQH6CRwAAhwBHR0AARwB1QwB3QwdAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/AwABHAEdAfoJHQABHAHdDB4AAR0fAAEdHwAB3Qz/FgA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Ii.d)("hBAAAR0fAAHVDB8AAd0MvgcAAR0BHAEdHQAB+gkBHAEdHgABHQHdDB4AAR0fAAH6Cf8GAAHdDIQwAAYiAd0MGQAC3QwEIhwABN0MtwcABiIDAAEiAt0MFAAC3QwHIgHdDBgAAt0MBSIbAAXdDJYHAAMiCQAC3QwSAAUiGwAB3QwKIhYAAt0MCCIYAAjdDPMGAAQiCwACIg8AAd0MBCIKAALdDBAACCIYAALdDAoiFgAC3QwIIhgACN0M0gYAAd0MAyINAAEiAd0MDgAEIgEtCwAB3QwPAAkiFwAC3QwMIhQAAt0MCSIB3QwWAAndDNIGAAMiDgACIg0ABCICAAEtCgABIgHdDA0AAd0MBiIBLQkAAd0MDwAB3QwJIgQAASISAALdDAwiFAAC3QwHIgPdDBYAB90MswYAAiIPAAIiDQADIg4AASIB3QwNAAHdDAUiAS0KAAHdDA8AAd0MBiIaAALdDAwiFAAC3QwJIgHdDBYACd0MsQYAASIRAAEiAd0MDAACIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAEiAd0MEAAC3QwNIhMAAd0MCiIC3QwUAArdDLAGAAHdDAEiEQABIgHdDAwAAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCQACIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QyvBgAB3QwBIhEAASIB3QwMAAIiDwACIg0AAd0MBCIMAAEiAd0MDgAB3QwFIgkAAiIQAALdDA0iAd0MEgAB3QwLIgHdDBQAC90MrwYAAiIRAAEiAd0MCwAB3QwCIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAIiEAAC3QwNIgHdDBIAAd0MCyIB3QwUAAvdDK8GAAIiEQABIgHdDAsAAd0MAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCAADIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QywBgACIg8AAiIJAAHdDAMAAiIPAAIiDQAB3QwEIgsAAiIB3QwOAAHdDAUiBQAGIhAAAt0MDSIB3QwSAAHdDAoiAt0MFAAK3QyxBgACIg8AAiIHAAHdDAMdAgAB3QwCIg4AASIB3QwIAAMdAwAEIgsAAiIJAAH6CQLdDAMAAd0MByIBAAciAd0MEAAC3QwNIhMABN0MByIC3QwXAAfdDLEGAAHdDAIiDgABIgHdDAcAAd0MAhwB3QwDAAIiDQACIgkAAR0BHAQAAd0MAyIJAAQiCQACHQUAAt0MDSIB3QwJAAHdDAHVDAcAAd0MCyIB3QwLAAHdDAgAC90M0QYAAd0MASIB3QwMAAIiCQAB1QwBHQUAAd0MDQACIgkAAR0B3QwRAAMiAd0MCQAB3QwLAAkiAd0MFgAC3QwGIgHdDBkABt0M1AYAAt0MCgACIh0AAyIXAAgiAd0MFwAHIgHdDBgAB90M9gYAAt0MAyIDAAQiFgAC3QwHIgHdDBgABiIB3QwZAAbdDJgHAAgiGAAC3QwFIgHdDBoABd0MsB8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Ii.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("BQABHQccAd0MAfoJAQALHAHdDAkAAd0MBxwDAAHVDAkcAR0LAAccAwABHQkcAdUMCwAHHAMAAd0MCRwB3QwLAAccBAAJHAwABxwEAAgcAR0MAAccBAAIHAHVDAwABxwEAAgcAd0MDAAHHAQAAR0HHA0ABxwEAAHVDAccDQAB1QwGHAQAAd0MBxwNAAEdBRwBHQUABxwNAAHdDAUcAR0FAAccDgAFHAHdDAUABhwBHQ4ABRwGAAHVDAUcAdUMDgAFHAYAAR0EHAEdAd0MDgAFHAYAAd0MAxwCHQ8ABRwHAAIdARwBHQHdDA8ABRwHAAHVDAIdAfoJEAAFHAcAAt0MAR0RAAEdBBwJAAHdDBEAAR0EHBsAAd0MBBwcAAMcAR0cAAMcAR0cAAMcAd0MHAABHQIcHQABHQIcHQAB3QwCHB4AAh0eAAEdAdUMHgAB+gkB3QwaAAHdDAccAfoJAgAJHALVDAH6CQoABxwDAAHVDAgcAR0B3QwLAAccAwACHQccAd0MDAAHHAMAAd0MAR0HHA0ABxwEAAHdDAYcAR0NAAccBQAGHAEdDQAHHAUABhwB3QwNAAccBQAGHA4ABxwFAAEdBRwOAAccBQABHQUcDgAHHAUAAfoJBRwOAAccBgAEHAEdDgAHHAYABBwBHQ4AAR0FHAEdBgAEHAHdDA4AAR0FHAHVDAYAAh0BHAEdDwAB3QwFHAHdDAYAAx0B1QwQAAUcBwAC3QwBHQHdDBAABRwJAAHdDBEABRwbAAUcGwAFHBsABRwbAAUcGwABHQQcGwABHQMcAR0bAAHdDAMcAR0cAAMcAd0MHAADHB0AAdUMAhwdAAEdAhwdAAHdDAEdARweAAHVDAEcGgAB+gkHHAQAAdUMBhwCHQwABxwEAAH6CQYcAR0B3QwMAAccBQABHQUcAfoJDQAHHAUAAdUMBRwOAAccBQAB3QwEHAHVDA4ABxwGAAMcAh0OAAccBgADHAEdAd0MDgAHHAYAAxwB3QwPAAccBgABHQIcEAAHHAYAAx0QAAccBgAB3QwB1QwBHRAAAR0FHAEdBwAB+gkB3QwQAAEdBRwBHRkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAh0CHAEdGwAB+gkBHQIcAd0MHAAB3QwCHB4AAhweAAIcHgACHR4AAh0eAAHdDAH6CRsABxwFAAHdDAHVDAMcAR0B3QwB+gkMAAccBgABHQIcAR0B3QwOAAccBgAB3QwCHAEdDwAHHAcAAhwB3QwPAAEdBRwBHQcAAh0QAAEdBRwB1QwHAAIdEAAB3QwFHAHdDAcAAt0MEQAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAxwdAAMcHQABHQEcAdUMHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MnAEABhwaAAEdBRwaAAEdBRwaAAHdDAUcGwAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAEdARwBHR0AAdUMARwBHR0AAd0MAR0B3QweAAEdHwAB3QyW3AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Ii.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Ii.d)("iQgAAd0MAR0fAAEdHwAB3Qy19wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Ii.d)("gIACAA==")
          }]),
          ruinSnowMedium1: Zi("ruinSnowMedium1", {
            x: 13,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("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")
          }]),
          ruinSnowMedium2: Zi("ruinSnowMedium2", {
            x: 34,
            y: 21,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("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")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("gIACAA==")
          }]),
          ruinSnowSmall1: Zi("ruinSnowSmall1", {
            x: 12,
            y: 7,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("gQgAASIBhgEGAAEiGAAB3gzeBwABjAUBIgEABd0MAQABIgGMBRUAASMJAAEjFQABgQEJAAGBAR8AAYYBHwAB3gz2BgABIgXdDAECAd0MGgAF3QwdAAHfDLsHAAPdDAECAd0MAwIB3QwYAALdDAGMBQHdDAGMBQLdDBwAAdAFugcAAd0MAgIBzgEC3QwEAgHdDBYAAt0MAYwFAt0MAowFAt0MGgABzwUBjAUBzQUBAAHfDBwAAdEFmgcAAd0MAwIC3QwEAgHdDBYAAt0MAQIB3QwBzwEBAgPdDBcAAd8MAgABzwUB0QwBzQUeAAHRBZoHAAHdDAUCAd0MAwIB3QwWAAPdDAKMBQLdDAECAd0MGQAB3wwBzwUBjAUBzQUeAAHRBZsHAAHdDAICAd0MAQIB3QwCAgHdDBgAA90MAYwFAd0MAQIB3QwcAAHOBQIAAd8MtwcAAiIH3QwaAAXdDBwAAd8MuwcAAYwFAQABIgXdDAIAAYwFFQABIwkAASMVAAGBAQkAAYEBFQABhgEfAAHeDIAHAAEiBgACIvWnAQA=")
          }]),
          ruinSnowSmall2: Zi("ruinSnowSmall2", {
            x: 14,
            y: 19,
            z: 14
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("gQgABd0MAx0F3QwYAAHdDAHVDAH6CR4AAd0MuQcAAt0MAx0FHAPdDBUACB0CAAHfDBUAAfoJAt0MAdUMAx0B1QwbAAEdA90MAR0bAAGIAQEAAdEMAd8MAYEBGwABgQEDAAGIARsAAYEBAwABiAEbAAGIAQMAAYEBGwABiAEDAAGBARsAAoEBAQACgQEcAAKIAQGBAbcFAAHdDAEdCRwC3QwUAAHdDAMdBBwCHRcAAx0C1QwEHRcAA90MAR0C1QwBHQLdDJUHAAHdDAEdCRwBHQHdDBQAAR0B1QwHHAEdAfoJFQAB3QwFHQHVDAMdFwAB3QwBHQHVDAQdAdUMAd0MGAAB+gkC3QwDHAHdDAHfDPUGAAHdDAEdCRwBHQHdDBQAAh0HHAIdFQAB3QwCHQHVDAIdAdUMAx0B3QwVAAHfDAHdDAcdAd0MGAAD3QwDHAHdDBsAAd8MAxwB3wwdAAHPAbgGAAEdAdUMCRwB1QwB3QwTAAHdDAHVDAkcAR0VAAHdDAHVDAgdAd0MFgAEHQLVDAMdFwAD3QwEHAHVDAH6CRgAAd8MAQAEHAHdDBsAARwB3gwBHAHeDBwAAhwB3gwBHRwAAR0B3gwBHAHeDBwAAR0BHAHeDAHVDBwAAd0MAd4MAdUMAR0dAAIdAd0MHQABHQHdDB4AAd0M2QQAAh0JHAEdAd0MEwAB3QwBHQkcAR0VAAHdDAQdAdUMBB0B3QwWAALVDAUdAtUMAd8MFgAD3QwFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwACHAHMAQEcHAACHAIdHAACHAIdHAABHAEdAt0MHAACHR4AAR0B+gkeAAHdDJoEAAEdAdUMCRwBHQHdDBMAAd0MAR0JHAEdFQAB3QwFHQHVDAMdAd0MFgAC1QwCHQHVDAQdFwAB+gkC3QwFHAHdDBkAAd8MBRwbAAUcGwAEHAEdGwAEHAHVDBsABBwB3QwbAAEcAR0BHAEdHAABHAMdHAABHQHdDAEdAd0MHAABHQEAAd0MHQAB3Qy6BAABHQHVDAkcAR0B3QwTAAHdDAEdAdUMBxwCHQHfDBQAAd0MAR0B1QwBHQHVDAUdAd0MFQAB3wwB3QwDHQPVDAEdAd0MGAAC3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAABHQEcAh0cAAEdARwBHQHdDBwAAfoJAR0B3QweAAEdHwAB3Qy5BAAB1QwBHQkcAdUMAd0MEwAB+gkBHQHVDAccAtUMFQAB3QwJHQH6CRYAAd0MBx0B3QwYAALdDAHVDAMcAR0B3wwYAAHfDAEAAdUMAxwB3QwbAAHdDAEdARwBHR0AAh0B1QwdAAHdDAHVDAHdDB4AAfoJ2AUAAd0MAdUMCRwBHQHdDBQAAd0MAh0EHAQdFgADHQLVDAQdAd0MFgAB+gkB3QwEHQPdDBkAAt0MAvoJAQAB3wz2BgAC3QwBHQccAh0B3QwVAAcdAdUMAR0B3QwWAAHdDAMdAtUMAh0B+gkYAAHdDAH6CQXdDBwAAd8M+QYAA90MCB0C3QwWAAHdDAIdBd0MGQAC3Qy5lwEA")
          }]),
          ruinSnowSmall3: Zi("ruinSnowSmall3", {
            x: 13,
            y: 14,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("BAAC3Qz7BwAD3QwB1QwDHQLVDBoAAfoJBd0M1gcAAt0MAdUMBR0C1QwBHQHdDBYAAh0B1QwBHQXdDBcAAfoJA90MugcAAt0MAdUMAR0DAgHVDAEdAdUMAh0WAAEdAdUMAwIDHQLdDBYAAt0MAR0BLgHVDAHdDAH6CQHdDBsAAYEBHwABiAEfAAGBAR8AAYYBHgABgQECiAEeAAGIAfoFAAHdDAHVDAMCAdUMAwIB1QwBHQHVDBUAAd0MAwIBHQMCAh0B3QwWAAEdAdUMAR0B3QwBgQEBHQECAt0MFwABiAEBzQEEAAGIARkAAYEBBQABiAEZAAGBAQUAAYgBGQABhgEFAAGGARkAAYgBAYEBAwABgQEBiAEZAAGBAQUAAYgB9wUAAd0MAdUMAQIB1QwDAgEdAQIBHQHVDAEdFQAB1QwBAgEdAwIBHQECAh0B3QwVAAHdDAEdAd0MA+MHAd0MAR0B3QwB+gmXAQABiAEFAAGBAZcGAAHdDAcCAdUMAQICHRUAAR0GAgEdAQIBHQHdDBUAAR0B1QwF4wcB3QwBHQHdDBYAAYEBfwABiAEHAAGBAZYGAAHdDAcCAR0BAgEdAd0MFQABHQYCAdUMAQIBHRYAAR0B1QwC4wcB0QwC4wcB3QwBAgHdDBYAAYgBBwABgQEXAAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGIAQcAAYEBFwABiAEHAAGBAfYFAAHdDAECAR0HAgEdAd0MFQACHQcCAd0MFgAB1QwB3QwF4wcCHZcBAAGIAQcAAYEBlgYAAd0MAdUMBwICHRYAAd0MBwIB3QwB+gkXAAIdA+MHAdUMAR2ZAQABgQEFAAGBAZcGAAHdDAIdAQIBHQECAdUMAgIB3QwXAAH6CQHdDAECAR0BAgEdAQIBHRkAAh0B3QwBHQHdDAHVDAEdGQABiAEFAAGBARkAAYgBBQABgQEZAAGIAQUAAYEBGQABhgECAAGBAQIAAYYBGQACgQEBAAHPAQEAAYEBAYgBGQABgQEFAAGIAfgFAAMdAdUMAR0B1QwBHQHdDBgAAt0MBB0B3QwbAAHdDAMdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGIAQKBAR4AAYgB/QUAAd0MAx0B3QwcAAHVDAH6CQHdDB0AAfoJu58BAA==")
          }]),
          ruinSnowSmall4: Zi("ruinSnowSmall4", {
            x: 11,
            y: 9,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("AwAH3Qz5BwABHAPdDAEdARwC3QwYAAEcAwAB3QwBHRoAARwEAAEdGgABHAQAAd0MGgABHP4GAAUdAxwBHQHdDBYAASID3QwCHQHVDAIdFwABIgMAAd0MAx0B3QwXAAEiBAAD3QwYAAEiBgABHfcGAAEiAdUMBB0CHAEdARwB3QwVAAEiAtUMBx0WAAEiBd0MAR0B1QwB3QwBHRYAASICAAHQBQIAAt0MAQIB3QwdAAEdAYwFAdUMHwAB0wXVBgAB3QwBHQHVDAMdAdUMAhwBHQEcAR0VAAHVDAIdAd0MAtUMAR0B1QwCHQHVDBUAA90MAYwFAt0MAdUMAR0BjAUBHQHdDBcAAc8FAYwFAc0FAd8MAt0MAYwFAd0MGQAB0QUDAAHVDAGMBQHVDB8AAdMF1QYAAd0MBB0B1QwBHQIcAdUMARwBHRUAAd0MAh0B3QwFHQHVDAEdFgAC3QwBzQEC3QwCHQHdDAEdAd0MFwABzwUB0QwBzQUBAALdDAECAd0MGQAB0QUDAAEdAYwFAR0fAAHTBdUGAAHdDAYdBBwB1QwVAAHdDAHVDAEdAd0MBx0VAAHfDALdDAGMBQLdDAHVDAEdAdUMAR0B3QwXAAHPBQGMBQHNBQEABN0MAd8MGAAB0QUEAAEd9wYABB0B1QwBHQQcAdUMFQAB3QwBHQHVDAYdAdUMAR0WAAXdDAQdAd0MGAABzgUBAAHfDATdDB0AAd8M+QYAAR0B1QwIHRYAAt0MBB0B1QwCHQHdDBgAB90MuAcAAdUMAR0C1QwEHQEiFwAI3QwBIhgAAd8MAgAB3wwDAAEcHwABHJkHAAXdDAEiHwABIh8AASK1rwEA")
          }]),
          ruinStoneLarge1: Zi("ruinStoneLarge1", {
            x: 26,
            y: 33,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Ii.d)("gIACAA==")
          }]),
          ruinStoneLarge2: Zi("ruinStoneLarge2", {
            x: 38,
            y: 31,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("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AAEjBgABHQGBAQEAAdwBAQABgQEGAgGBAQESAhgCEgGBAQYAAdwBBwABHQGBAQHcAQEAAYEBBgIBgQEFAAGBAQ8AAR0B3AEBAAGBAQYCAYEBBQABgQEQAAEdAoEBBgIBgQEFAAGBAREAAR0BiAEFEgECAYEBAQABGAISAQABgQETAAHdAQMAAaAIAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQGBAQEAAYgBA4EBAhICGAESAYEBGQABgQEFAAGBARkAAYEBBQABgQEZAAGIAQUAAYEBGQABgQEBAAESAQABEgEAAYcBGQABhwEFAAGHARkAAYEBBQABhwEZAAGIAQUAAYEBGQABhwECEgEAAhIBgQEZAAGBAQEwAgABiAEBAAGBARkAAYEBAogBAwABiAHGAQABAgEAAQIBAAYCAQAKAgIAAQIIAAGzBwuBAQEjAwIBgQECAgEjBIEBAbMHASMGAAEcBQIBgQEFAgEjARwDgQECHAEjAYEBAwABgQEBIwYAAR0FAgGBAQUdASMCgQEBHAOBAQEjAYEBAwABgQEBIwYAAYcBBQIBHAQAAdwBAbMHAYEBAYgBAoEBAYgBAYEBASMCgQEBAAGBAQGHAQEjBgABgQEFAgEdBAAB3AEBHQKIAQGBAQGIAQKBAQEjAYcBAYEBASMCgQEBIwYAA4EBAQABiAECgQEEAAHcAQGIAQaBAQEjA4cBAoEBASMGAAEjBgABHQMAAdwBAYEBBgIBgQEChwEDgQEBIwYAAYEBBwABHQIAAdwBARwGAgWBAQGIAQEjDwABHQEAAdwBAYEBBgICgQECiAECgQEBIxEAAdwBAYEBBgIGgQEBIxEAAR0BgQEDEgEYARIBAgaBAQEjEQAB3gEB3QEFAAOBAQGIAQGABAGIAQGBAQEjEgAB3QEFAAGBAQGIAQKBAQGIBAGIAQGBAQEjEgAB3QEFAAGIAQOBAQEjAoEBASMSAAHdAQOBAQEAAoEBASMFgQEBIxIAAd4BBgABIwGzBwMAAYcBASMZAAEjAYcBAwABhwEBIxkAASMBhwEBgQEBAAKBAQEjGQABIwGBAQGIAQEjAoEBASMZAAEjAoEBAYgBAYcBAYEBASMZAAEjA4EBAYcBAYEBASMZAAEjAYEBAYgBAYcBAogBASMZAAEjAYcBBIEBASMZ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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Ii.d)("gJUBAAGBAR8AAR0fAAEjHwABiAGfAgACAh4AA7MHAYEBHAABHQGzBwGHAR0AAh0BswcdAAGBAQEdAYcBHQABhwEBHR4AAocBHgABhwEBgQEeAAKBAR4AAoEBHgACgQEeAAKIAR4AAYgBHwABgQEfAAGHAR8AAYEBHwABIx8AAYgBHwABhwEBAAJkHAABgQEBAAJkHAADgQEBZBwAA4EBHgACIx8AAYEBnQIAAQIBAAICHAABgQEBswcBgQEBhwEcAAKBAQKHARwAAYEBAocBAR0cAAKBAQGzBx0AA4EBHQABhwECgQEdAAOBAR0AA4EBHQABgQEBiAEBgQEdAAOBAR0AAYEBAocBHQABgQEBhwEBgQEdAAKIAQGBAR0AAYcBAYEBAYgBHQABhwEBgQEBiAEdAAGHAQIjHgAChwEeAAGBAQGIAR4AAYgBAYEBHgACgQEBZBwAAYcBAYgBAoEBHwABI74CAAECHQAEgQEcAAOBAQGHARwAA4EBAYcBHAAEgQEcAAOBAQGzBxwABIEBHAADgQEBiAEcAAOBAQGIARwABIEBHAADgQEBiAEcAASBARwABIEBHAADgQEBhwEcAAGBAQKIAQGHARwAAYcBAYgBAYEBAYcBHAABiAEBgQEBAAEjHwABgQEfAAGHAR8AAYgBHwABgQEcAAGIAQGHAQGIAQGBAd4CAAICHAAEgQEcAASBARwAA4EBAYcBHAAEgQEcAASBARwABIEBHAAEgQEcAAOBAQGIARwABIEBHAADgQEdAASBARwAA4EBAYgBHAAEgQEcAAGBAQKIAQGBARwAARwBiAEeAAGHAQGIAZ4BAAGBAQGIAd4CAAECAQACAhwABIEBHAAEgQEcAAOBAR0AA4EBHQADgQEdAAKBAQGIAR0AA4EBHQAEgQEcAASBARwABIEBHAAEgQEcAAKBAQISHAABgQEBiAEeAAGHAQGIAR4AAYgBAYEBvgEAAYgB4QIAAQIdAAOBAQECHAACgQEBAgEdHAADgQEdAAKBAR4AAoEBHgACgQEeAAOBAR0ABIEBHAADgQEdAASBARwAA4EBAYgBHAACEgEYARIcAAGBAQGIAR4AARwBgQHeAQABiAHfAgABAgEAAgIcAAKBAQECAbMHHAABgQECAh0AAoEBAQIdAAKBAR4AAoEBHgACgQEeAAOBAR0AA4EBHQADgQEBiAEcAASBARwABIEBHAACEgEYARIcAAKBAf4BAAGBAd8CAAECAQACAhwAAYEBAgIBswccAAGBAQECAR0dAAGBAQGzBx4AAQIfAAGBAR8AAoEBHgABgQEBiAEBgQEdAAOBAQGIARwABIEBHAAEgQEcAASBARwAARIBGAISHAADnQjeBAACAh0AAYEBAQIBswcdAAGBAQGzBx4AAQIfAAEdPwABgQEfAAGBAR8AAYEBAYgBHgABiAEDgQEcAAOBAQGIARwAA4EBAYgBHAACEgEYARIcAAGdCN8EAAICHgACAgGzBx0AAQIBswceAAEdXwABgQG/AQABGAIS/QQAAwIdAAICAbMHHQACswe+AgABEv8EAAICHgACswfeDwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("CAACAgIABQIIAAMCCwABZAGzBwEjA7MHAoEBASMBHQYAAWQDgQEBswcMAAEdASMDswcCgQEBIwGzBwYAAWQDgQEBswcMAAEcASMBHQGzBwKIAQGBAQEjCAABiAEEgQELAAHdAQEjAYcBAYgBARwCgQEBIwcAAogBA4EBAYgBCwAB3QEBIwGBAQMcAYEBASMHAAGHAQWBAQsAAd0BASMCgQEBHAGIAQGHAQEjBgABHAaBAQsAAd0BASMCgQEBhwEBHAGHAQEjAWQFAAKHAQSBAQGIAQsAAd0BASMBgQEBhwEBiAEChwEBIwYAAYcBBoEBCwAB3QEBIwSBAQGIAQEjBgABHQaBAQsAAd0BASMFgQEBIwcAAYEBAYgBAYcBAoEBAYgBCwAB3QEBIwEABIEBASMIAAKHAQOBAQwAASMCAAQjCAABhwECEgEYAQACEgoAASMDAAGBAQEAASMIAAGIARAAASMFAAEjCAABiAEVAAIfCAABgQEeAAFkASMeAAFkAYEBHgABZAGHAR4AAWQBgQEfAAKBAR4AAoEBAogB0wIAAQIJAAMCDgAB3AEBAAHcAQEAAYcBAR0IAAFkAYEBArMHDgAB3AEBAALcAQGBAQGHAQcAAWQDgQEBswcNAALcAQEAAdwBCgABswcDgQEOAALcAQEAAdwBAWQJAAKzBwKBAQ4AAtwBAQAB3AEKAAGzBwGBAQGIAQGBAQ4AAtwBAQAB3AEKAAKHAQOBAQGIAQwAAtwBAQAB3AEKAAGHAQGBAQGHAQOBAQwAAtwBAQAC3AEBAAFkBwABhwEFgQEMAALcAQEAAtwBCgAEgQEBiAEMAALcAQEAAtwBCgAEhwEBgQEMAAHcAQIAAtwBCwABhwEDgQEPAALcAQsAAYcBAhIBGAESGgABZAGBAR4AAWQBhwEfAAGHAR8AASMeAAFkAYEBHwABgQEfAAGIAR4AAoEBgAMAAwIaAAJkAQABgQEBswcBgQERAAFkCQACZAKBAR4AAYEBAYcBHAABZAEAAocBHgABgQEBiAEdAAFkAoEBHgABHQGBAQGIAR0AAogBAYEBGwABhwEDgQEdAAFkAocBHgACgQEeAAKBAQESHQABhwEBgQEeAAGBAQGHAR4AAoEBHgACIx4AAocBHgABiAEBhwEeAAKIAbIDAAFkCAABZAQAAYcBGwABZAEAAWQBAAGzBx8AAbMHHwABgQEfAAEcHgABgQEfAAGBAT4AAWQfAAFkQQABhwEfAAGBAR8AAYcBHwABgQEfAAEjHwABhwEfAAGBAaPjAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Ii.d)("gIACAA==")
          }]),
          ruinStoneLarge3: Zi("ruinStoneLarge3", {
            x: 38,
            y: 39,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("kBAAAgIBAAECAgABAhkAAYcBAbMHAQABHAEAAbMHARwBswcBhwEXAAGHAR8AAbMHHwABhwEfAAGHAR8AAYcBHwABgQEfAAGBAR8AAYEBHwABgQEFAAHeAQHdAQGIARcAAYEBBQAC3gEBiAEXAAGIAQQAA94BAYgBFwABgQEBFAMAAt4BARQBgQEXAAGBAQFYARoBAAHeAQHdAQEUAVgBgQEXAAEjARoBUAEaAQABFAFQARQBIxkAARoBWAEaAVgBFBwAARoBUAEUHgAB5Ae6AwABAgUAAQIBAAECFwAEHAaHARYAAxwChwEbAASzBxwAARwBhwEBgQEBcAYAAdsBFQACHAGHAQFvAeUHAe4HBAAB2wEVAAEcAYcBARwBbwHlBwHuBwQAAdsBFQABhwECgQEBbwHlBwHuBwQAAdsBFQACgQEBHAFvAeUHAe4HBAAB2wEVAAOBAQFvAeUHAe4HBAABiAEVAAOBAQFvAeUHAe4HAgABiAEBAAEcFQABiAECHwFwAeUHAe4HAgABHwEAAYgBFQADgQEBhgEBcAHuBwEAAYYBAYEBAQABiAEVAAGIAQOBAQEfAe4HAR8CgQEBAAGBARUABYEBAYYBA4EBAR8BgQEVAAEjAbMHARoFgQEBFAGzBwEjFgAB5AcBAAEaA4EBARQBAAHkBxoAARoBgQEBFB4AAbMHHwAB5AeaAwABAgIAAgICAAECGAABswcBHAMZBBMCHBYAARwEEBsAAbMHBJIIGwABhwEfAAGHAR8AAYcBHwABgQEfAAGBAR8AAYEBHwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQcAAYEBFwABgQEHAAGBARcAAYEBARQFEgEUAYEBFwABswcBGgEUAQABzQEBAAIUAbMHGQABGgEUAQACFBwAARQBgQEBFB4AAbMHHwAB5AeaAwABAgIAAQIEAAECFwABswcBhwEEGQITARkBHBYAAZYBARwCEB0AAbMHAZIIAZ0IHQAB4AcfAAHsBx8AAeMHHwAB4AcfAAHsBx8AAeMHHwAB4AcfAAHsBx8AAR8HAAEfFwABiAEHAAGBARcAAYEBARoFAAEUAYEBFwABswcCGgMAAhQBswcZAAEaARQBAAIUHAABFAGBAQEUHgABswcfAAHkB50DAAMCAgADAhUAAbMHAYcBAxkCEwEAARkCHBYAAYcBARAGAAGHARcAAbMHAZIIHgAB4wcfAAHgBx8AAewHHwAB4wcfAAHgBx8AAewHHwAB4wcfAAHgBx8AAewHHwABhgEHAAGGARcAAYgBARoFAAEUAYEBFwABswcCGgMAAhQBswcXAAGzBwEAARoBFAEAAhQBAAGzBxoAARoBgQEBFB4AAbMHHwAB5AecAwABAgMAAgIBAAECFgABHAGHAQETARkCEwMZAYcBARwVAAHdAQGHAQEQBQAB3QEBhwEWAAHdAQGzBwGSCAYAAbMHFwAB7AcHAAHuBxcAAeMHHwAB4AcfAAHsBwcAAeMHFwAB4wcHAAHjBxcAAeAHHwAB7AcfAAHjBx8AAR8HAAEfFwABgQEHAAGBARcAAYEBARoFAAEUAYEBFwABswcCGgMAAhQBswcZAAIaAQACFBwAARoBgQEBFB4AAbMHHwAB5AebAwABAgUAAQIBAAECAQABAhQAAd0BAYcBARkEEwIZAYcBARwBswcEAAGzBw8AAd0BAYcBBgAB3QECHBUAAd0BAbMHBwACswcVAAHdAQGBAQcAAYcBFgAB3QEBgQEHAAHeARYAAd0BAYEBBwAC3gEVAAHdAQGBAQcAARwXAAGBAQcAARwXAAGBAQcAAYEBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQcAAYEBFwABgQEHAAGBARcAAYEBARQFAAEUAYEBFwABswcBGgEUAwACFAGzBxkAAhoBAAIUHAABGgGBAQEaHgABswcfAAHkB5UDAAICBAACAgEAAQIJAAMCBwABlgEBAAGHAQIcAbMHAQAB3QEChwECGQITAxkChwEEswcBHAGHAQkAAYcBBAAB3QEChwEGAAHdAQGHAQEcAbMHBAABhwEJAAGzBwUAArMHBgAB3QECswcFAAGzBwkAAYcBBQACgQEGAAHdAQKHAQUAAYcBCQABhwEFAAKBAQYAAd0BAocBBQABHAkAAYcBBQACgQEGAAHdAQGBAQGHAQUAARwJAAGHAQUAAoEBBwABgQEBiAEFAAEcCQABgQEFAAKBAQcAAogBBQABhwEJAAGBAQUAAoEBBwABgQEBHAUAAYcBCQABgQEFAAEcAYEBBwACgQEFAAGBAQkAAYEBBQACgQEHAAEfAYEBBQABHAkAAYEBBQABHAGBAQcAAoEBBQABgQEJAAGIAQUAARwBgQEHAAKBAQUAAYEBCQABgQEFAAKBAQEaBQABFAEAAYEBBQABgQEJAAEjBQABIwGzBwIaAwACFAGzBwEjBQABIwkAAeQHBQAB5AcBswcBZwIaAQACFAEAAbMHAeQHBQAB5AcTAAEaAYEBARQeAAGzBx8AAeQHkgMAAQIDAAICAgABAgEAAQIBAAICEgABswcChwECgQEDHAKHAQEZAQAFGQKHAQQcAYcBCQADhwECgQEBHAOHAQcAAYcBAhwBgQEBHAKHAQkACbMHBgAB3QEIswcIAAOHAQNuA4EBBgAB3QEDhwEB5wcB4QcBbAGHAQEcCAADhwEDbgOBAQcAA4cBAeEHAWwB5wcChwEIAAOHAQNuA4EBBwADgQEBbAHnBwHhBwGHAQEcCAAChwEBgQEDbAEcAoEBBwADgQEB5wcB4QcBbAKHAQgAAYcBAoEBA2wBAAKBAQcAAYEBAYgBAYEBAeEHAWwB5wcChwEIAAGIAQKBAQNsARwCgQEHAAOBAQFsAecHAeEHAYEBAYcBCAADgQEDcgOBAQcAA4EBAecHAeEHAWwCgQEIAAGGAQEfAYYBA3IBhgECgQEHAAIfAYYBAeEHAWwB5wcBhgEBgQEHAAHeAQOBAQEfAXIBHwOBAQcAA4EBAR8B5wcBHwGBAQEcCAACgQEBiAEBgQEBhgEEgQEHAASBAQGGAQOBAQgAAYgBAYEBAYgBAYEBAYgBAYEBAYgBAoEBARoFAAEUAQAHgQEIAAmzBwIaAwACFAizBwkAAbMHAgABswcCAAGzBwEAAWUBGgEUAQACFAIAAbMHAgABswcCAAGzBxMAARoBgQEBFB4AAbMHHwAB5AeTAwACAgEAAwIBAAECBgABAgEAAQIEAAECAQABAgUAAd4BAQABHAGHAQYZAYcBAxkCEwMZARMBhwECEwMZAYcBBgAB3gECHAEKBQABHwQAAg8DAAGBAQwAAd4BArMHBgABswcFAAEPAwABswcMAAHdAQFqAYEBBgABgQEJAAGHAQUAAYcBBgAB3QEBagGHAQYAAYEBCQABgQEFAAGHAQYAAd0BAWoBhwEGAAGBAQkAAYEBBQABhwEGAAHdAQFqAYcBBgABgQEJAAGBAQUAAYcBBgAB3QEBagGBAQYAAYEBCQABgQEFAAGHAQYAAd0BAWoBgQEGAAGBAQkAAYEBBQABhwEGAAHdAQFqAYEBBgABgQEIAAHcBAGBAQUAAYEBBgAB3QEBagEfBgABHwgAAYYCAR8FAAGBAQYAAd0BAR8BgQEGAAGBAQkAAYEBBQABgQEHAAGIAQGBAQYAAR8JAAEfBQABgQEHAAGIAQGBAQIABRQCGgUAAhQBHwUUAVgNAAMUAxoDAAIUAxoCFAMaEQABZQEaARQBAAIUHAABFAGBAQEUHgABswcfAAHkB5ADAAICBwABAgMABAIBAAECAwABAgIAAQIGAAGzBwEcAxMGGQETARkEEwEZBBMEGQGHAQUAAd0BARwCGgEKBQAEDwEAAg8BAAIPAQACDwkAAd0BAbMHCAAEDwIAAQ8CAAEPAgABDwkAAd0BAWoeAAHdAQFqGAABhwEFAAHdAQFqGAABhwEFAAHdAQFqGAABgQEFAAHdAR8AAd0BAWoYAAHiBwUAAd0BAWoYAAHgBwUAAd0BAWoYAAHiBwUAAd0BAWoYAAGBAQ8AARQJAAEUBQABgQEPAAEUCQABGgUAAYEBDgADFAEaARQDAAIUARoBHwEaAhQCGgFQDQACFAMaAhQBAAIUCRoQAAFlAgABFAGBAQEUHgABswcfAAHkB5ADAAICAwABAgIAAQICAAECBgABAgMAAQIBAAECBQAB3QEBswcBgQEFEwEEAhkBAAITAQIKEwMZAYEBBAAB3QEBHAIaBwAEDwEAARQCAAIPAQACDwgAAd0BAbMHEgABDwIAAQ8JAAFqHwABah8AAWoZAAGIAQUAAWoZAAGIAQUAAWo/AAFqGQAB4gcFAAFqGQAB4AcfAAHiBx8AAYEBDwABEgkAARIFAAGBAQ8AARQJAAEaBQABgQEOAAEUAxoCFAEAAxQBGgEfARoCFAIaAVgNAAEUBRoBFAGBAQMUAxoBFAQaDwABZQEAAd4BHwAB3gGTAwADAgIAAQIEAAICAQABAgEAAgIEAAECAQABAgEAAgIDAAEcAYcBAYEBAhMCAAETAgQBGQETAwQEEwEZBhMBGQETAYEBBAABhwEBHAEaBQABmwEEAAGbAQEAAxQBAAIPAQABDwkAArMHDQAB2wEEAAEPAgABDwgAAocBDQAB2wELAAHbAQQAAYcBAYEBDQAB2wELAAHbAQQAAYcBAYEBDQAB2wELAAHbAQQAAYcBAYEBDQAB2wELAAGBAQQAAYcBAYEBDQAB2wELAAGBAQQAAYgBAYEBDQAB2wELAAGBAQQAAYcBAYEBDQAB2wELAAGBAQQAAYYBAR8NAAHbAQsAAYEBEwAB2wELAAGBARMAAdsBCwABgQEPAAESAwAB2wEFAAEYBQABgQETAAHbAQUAARQFAAGBAQ8AARoDAAHbAQUAARoFAAGBAQ4AARQDGgEUAdsBAQAEFAEfAxQCGgFQDQACFAMaARQCAAgUAxoPAAJmAewDAdsBkAMAAwIEAAECAQACAgMAAQICAAICAgABAgMAAQIGAAKHAQYTBwQBGQITAxkBEwIABBMBgQEDAAIcAhQBGgEUAwABlwEBAAGaAQEAAZcBAQADFAEaBAABDwgAArMHAQodAAEcAYcBAQoMAAHbAQIAAdwBDQAChwEBCgwAAdsBAgAB3AENAAKHAQEKDAAB2wECAAHcAQ0AAocBAQoMAAHbAQIAAdwBDQAChwEBCgHaBAsAAdsBAgAB3AEJAAGBAQMAAocBAQoBhQILAAHbAQIAAdwBCQABgQEDAAKHAQEKDAAB2wECAAHcAQkAAYEBAwABiAEBHw0AAdsBAgAB3AEJAAEfEgAB2wECAAHcAQkAAYEBEgAB2wECAAHcAQkAAYEBDwABEgIAAdsBAgAB3AEDAAEYBQABgQESAAHbAQIAAdwBCQABgQESAAHbAQIAAdwBAwABFAUAARQPAAEUAgAB2wECAAHcAQMAARQFAAEUDgAEFAHbAQMAAxQBHwUUAR8OAAQUAdsBBAABFAMaARQBHAKIAQGBARwAAYEBAhwBgQEcAAEcAogBARwcAAOIAQGBARwAAogBAoEBHAABgQEDChwAAYEBHwABiAEfAAGBAR8AAYEBHwABiAEBhgEeAAGIAQGBAQEfHQAB5AcCgQEBhgEDAAMCAgABAgUAAQIBAAECAgABAgIAAQIEAAUCAwABswcBHAYTBgQBGQEABhkBEwEAAxMCGQMAAbMHARwEFAEKBQABlwEEAAEaARQBvQcNAAKzBx4AAYcBAZIIHgABhwEfAAGHAR8AAYcBHwABhwEfAAGHAR8AAYcBDAAB3AESAAGGAQEKCwAB3AESAAGHAQwAAdwBHwAB3AEdAAESAQAB3AEHAAEYFwAB3AEfAAHcAR8AAdwBBwABFBUAARQBAAHcAQcAARoXAAHcAQYAARoBHwEaAhQbAAQaAYEBHgABFAGBAR4AARQBiAEfAAGBAQMZHAABCgIAAc0BnAEAAYYBHwABgQEfAAGBAQcAAQIFAAICAQABAgIAAgIBAAQCAQABAgIAAgIFAAHdAQEcAYcBBhMHBAEZAhMDGQYTAhkEAAEcBBQBCgEAAZoBAZcBAdEMAZcBAgABlwECAAidCAgAA7MHAgABFhoAAeAHApIIAgABnQgaAAHgBx8AAeAHHwAB4AcfAAHgBx8AAeAHHwAB4AcfAAHgBx8AAR8BCh4AAYgBHwABiAEKAAESCQABGAUAARJ5AAEUHwABGh4AARoBHwEaAhQbAAMaARQBgQEeAAEUAYEBHgABFAGBAQIZARMcAAEKYgABYx8AAWMfAAFjHAABHwIAAWMcAAGBAQYAAQIBAAMCBAABAgEAAQIBAAICAgACAgQAAQIDAAICAgAB3QEBswcBhwEFEwEZBwQEEwHMAQETAb0HBBMDGQQAAYcBAxQBGgEKBAABzAEBAAGaAQIACp0IAQAB0QwFAAGzBwEwAb0HAgABFhoAAeAHApIIAgABnQgaAAHgBx8AAeAHHwAB4AcfAAHgBx8AAeAHHwAB4AcfAAHgBx8AAeAHHwABhgEBCgsAAYUCEgABiAEFEgYYAhIDAAYYARIEGAQAAbMHCgAB0QwJAAHRDAMAAb0HAQAB2QEfAAHZAR8AAdkBHwAB2QEfAAHZATgABYEBGgAFswcBgQEaAATkBwEUAYEBARkBEwHuBBwAAQphAAFjHwABYx8AAWMfAAFjATAcAAGGAQIAAWMGAAMCAgABAgEAAQIEAAICAQABAgUAAwIFAAHcAQGHAQQTAhkGBAYTAxkEEwIZBAABgQECFAIaAQoCAAGbAQEAAZsBAgAB3AEGnQgBAAGdCAEAAp0IBwADswcCAAEWBwAB3AESAAHgBwKSCAIAAZ0IBwAB3AESAAHgBwwAAdwBEgAB4AcMAAHcARIAAeAHDAAB3AESAAHgBwwAAdwBEgAB4AcJAAHcAQIAAdwBEgAB4AcJAAHcAQIAAdwBEgAB4AcJAAHcAQIAAdwBEgABHwEKCAAB3AECAAHcARIAAYEBAcwBBwAC3AECAAHcARIAAYEBCAAC3AEBGAEAAdwBBwABGAUAARIEAAGzB3QAARQfAAEUHwABHwMUHAADFAGBAR4AARQBgQEeAAEUAYEBAhMBGRwAAQpiAAFjHwABYx8AAWMcAAEfAgABYxwAAYEBBwACAgIAAgIDAAICAQABAgEAAQIBAAECAQABAgcAAgIDAAGzBwGHAQMTBBkFBAITARkCEwEZBAABEwEAAhMBGQQAAYcBARQDGgEKAwABlwECAAGXAQ4AAd4BBAACswcZAAHeAQQAAYcBAZIIGQAB3gEEAAGHARoAAd4BBAABhwEaAAHeAQQAAYcBGgAB3gEEAAGHAR8AAYEBHwABgQEfAAGGAQEKHgABgQEfAAGBAR8AAYEBCgABGAkAARIKAAGzB1QAARQfAAEaHAADFAEfAxocAAMaAYEBHgABFAGBAR4AARQBgQEfAAGBAQETAhkcAAEKAgAB0QycAQABhgEfAAGBAR8AAYEBBwABAgIAAwIDAAICAwABAgIAAQIEAAICAQACAgQAARwBhwEEEwIZBQQCEwMZAhMDAAEZBBMBgQEDAAIcAhQCGgEKAgABmgEBAAGXAQgAAQ8LAAKzBwEKHQABhwEBHAEKHQAChwEBCh0AAocBAQodAAKHAQEKGQABgQEDAAEcAYEBAQoB2gQYAAGBAQMAARwBgQEBCgGFAhgAAYEBAwABHAGBAQEKGQABgQEDAAGBAQEfGgABHwMAARwBgQEaAAGBAQMAAoEBGgABgQEDAAKBAQoAARgJAAESBQABgQEDAAEjAbMHGgABgQEDAAHkBwGzBxQAARQFAAEUDwABFAkAARQFAAEUDQACFAcAAxQBHwQaARQBHxQABBQEGgGBAQGIAQKBARwAA4gBAYEBHAABgQEBiAEBgQEBHBwAA4gBAYEBHAABgQEBiAECgQEcAAGBAQMKHAABgQEfAAGIAR8AAYgBHwABiAEfAAGBAQGGAR4AAoEBAR8dAAHkBwKIAQGGAQUAAgIDAAQCBAADAgUAAQIBAAQCBAAChwEEEwEZAhMEBAUZARMBGQIAAhMBGQITAYEBBAABhwEBHAIUARoBCgQAAZcBAQABmgEGAAIPCwACswcSAAEPCwABHAGBAR4AARwBgQEeAAGHAQGBARkAAYgBBAACgQEZAAGBAQQAAoEBGQABgQEEAAKBARkAAYEBBAACgQEZAAGBAQQAAYYBAR8ZAAGBAQQAAoEBGQABgQEEAAKBARkAAYEBBAACgQEJAAEYCQABEgUAAYEBBAABswcUAAEUBQABgQEPAAEaCQABFAUAAYEBCgABGgIUAxoCFAIABRQBHwMUAhoBUAsAAhQDGgEUAwAFFAcaGwAD7AMBZoUDAAICBgABAgQAAQIBAAECAgACAgEAAQICAAICAQABAgQAAbMHARwFEwEAARMBGQEEARkBBAETAxkDEwEAAhMDGQETAYcBBQABHAIaARQBCgQAAZsBAwABvQcBAAIPAQACDwYAAdsBBQABswcPAAEPAgABDwYAAdsBHwAB2wEFAAFqGQAB2wEFAAFqGQABiAEFAAFqGQABiAEFAAFqGQAB4gcFAAFqGQAB4AcFAAFqGQAB4gcFAAFqGQAB4AcFAAEfGQAB4gcFAAGBARkAAYEBBQABgQEJAAESCQABEgUAAYEBBQABswcBFAgAARQJAAEUBQABgQEKAAEaAhQDGgQUAQAEFAEfAxQCGgFYCgAHGgMUAYEBBxQEGhQAAbMHBwACZxYAAeQHkQMAAQIBAAYCAQABAgIAAQIBAAECBQABAgEAAgIIAAGBAQUTBRkCDwEZAxMBGQITBRkBhwEGAAGBAQEaARQBCgcAAg8BAAIPAQACDwEAAQ8BAAEPAgAB3gEGAAGzBwoAAg8CAAEPAgABDw0AAWo4AAGIAQYAAWoYAAGIAQYAAWoYAAGBAQYAAWoYAAHgBwYAAWoYAAHiBwYAAWoYAAHgBwYAAWoYAAHiBwYAAWoYAAGIAQYAAYYBCAABFAkAARQFAAGBAQYAAYEBCAABFAkAARQFAAGBAQYAAbMHDBQDAAMUAR8FFAFQBgABswcBFAMaAhQDGgQUAQAIFAMaEwABFAGBAQEUBwABZxYAAbMHHwAB5AeTAwAEAgMAAgIBAAECAQABAgIAAQICAAECAgADAgcAAoEBBBMCGQGBAQETAQABDwITARkBAAIZAYEBARMDGQETAYcBBwACgQEBCgUAAYgBAgABDwEAAg8DAAGHAQMPAgABhwEHAAKzBwkAAQ8CAAEPAwABswcCDwwAAYcBEAABgQEFAAGHAQcAAWoBhwEQAAGBAQUAAYcBBwABagGBARAAAYEBBQABhwEHAAFqAYEBEAABgQEFAAGBAQcAAWoBgQEQAAGBAQUAAYgBBwABagGBARAAAYEBBQABiAEHAAFqAYEBDwAB4AQBhwEFAAGIAQcAAWoBHw8AAYgCAR8FAAGIAQcAAR8BgQEGAAGBAQkAAYEBBQABiAEHAAKBAQYAAR8JAAEfBQABiAEHAAKBAQcUBwACFAEfBRQBWAcAAbMHChQEAAoUEgACFAEAAhQGAALrAxQAARQBgQEBFB4AAbMHHwAB5AeUAwADAgEAAQIBAAECAQABAgMAAgIBAAECAwACAgoAAocBARwEhwEBiAEBgQEBEwEAARMEGQiHAQgAAYcBAxwChwEDiAEDAAIPAgAIhwEIAAWzBwgAAQ8CAAizBwgAA4cBAm4LAAOBAQHnBwHhBwFsAYEBARwIAAKHAQGBAQJuCwADgQEB4QcBbAHnBwKHAQgAAYcBAoEBAW4MAAOBAQFsAecHAeEHAYEBAYcBCAABHAKBAQJsCwADgQEB5wcB4QcBbAKBAQgAA4EBAQABbAsAA4EBAeEHAWwB5wcBgQEBiAEIAAEcAoEBAWwMAAOHAQFsAecHAeEHAYEBAYgBCAADgQEBcgwAA4cBAecHAeEHAWwCgQEIAAGGAQEfAYYBAXICAAGGAQkAAh8BhgEB4QcBbAHnBwGGAQGBAQgAA4EBAR8BcgEfAYEBCQADgQEBHwHnBwEfAYEBAYgBCAAEgQEBhgEDgQEIAASBAQGGAQOBAQgAB4EBCAABFAiBAQgAB7MHAgABFAQAAhQIswcJAAGzBwIAAbMHBQABFAIAAhQCAAGzBwIAAbMHAQAB6wMBswcTAAEUAYEBARQeAAGzBx8AAeQHlAMAAgIFAAECAQABAgkAAQIBAAICCAABswcBHAGzBwEcAQABswcBAAKBAQITBRkChwEBswcBAAOzBwGHAQkAARwBswcFAAGBAQcAAhwFAAGHAQkAAbMHDgACswcFAAGzBwkAAYcBDgABgQEBHAUAARwJAAGHAQ4AAoEBBQABHAkAAYEBDgACgQEFAAGHAQkAAYEBDgACgQEFAAGBAQkAAYEBDgABgQEBhwEFAAGBAQkAAYEBDgAChwEFAAGBAQkAARwOAAKHAQUAAYEBCQABHA4AAR8BhwEFAAGBAQkAAYEBDgABgQEBhwEFAAGBAQkAAYEBDgACgQEFAAGBAQkAAYEBDQABFAKBAQUAAYEBCQABIwwAAhQBswcBIwUAASMJAAHkBwsAAhQBAAGzBwHkBwUAAeQHEwABFAGBAQEUHgABswcfAAHkB5QDAAECBQAEAgEABAIRAAGzBwUAAoEBARMBGQETBBkBHAUAArMHEAABhwEHAAEcHwABswcfAAGBAR8AAYEBHwABgQEfAAGBAQFkHgABgQEfAAGHAR8AAYcBHwABhgEfAAGBAR8AAYEBHgABFAGBAR0AAhQBswccAAIUHQABgQEBFB4AAbMHHwAB5AebAwABAgQABQIWAAGHAQIZAQABEwEZAhMBhwEBswcWAAGHAQEQBQABEAEcFwABswcBkggFAAGSCAGzBxcAAeMHBwAB7AcfAAHjBx8AAeAHHwAB7AcfAAHjBx8AAeAHHwAB7AcfAAHjBx8AAR8fAAGBAR4AARQBgQEdAAIUAbMHHAACFB0AAYEBARQeAAGzBx8AAeQHngMAAQICAAECAQABAgEAAQIVAAGHAQQZAxMBhwEBAAGzBxUAARwBEAUAARABHBcAAbMHAZIIBQABkggBswcXAAHsBwcAAeMHFwAB4wcHAAHgBxcAAeAHBwAB7AcfAAHjBxcAAeMHBwAB4AcfAAHsBx8AAeMHHwAB4AcfAAHsBx8AAYYBHgABFAGBAR0AAhQBswccAAEUARoBAAGzBxsAAYEBARQeAAGzBx8AAeQHmgMAAQIBAAECAQABAgQAAQIWAAGzBwEcAxkEEwEcAbMHARwVAAEcARAEAAIQARwXAAGzBwGSCAQAAZ0IAZIIAbMHFwAB4AcHAAHgBxcAAewHBwAB7AcXAAHjBwcAAeMHFwAB4AcHAAHgBxcAAewHBwAB7AcXAAHjBwcAAeMHHwAB4AcXAAHsBwcAAewHFwABHwcAAR8fAAGBAR4AARQBgQEdAAIaAbMHHAACGh0AAYEBARoeAAGzBx8AAeQHiwMA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Ii.d)("gFEAARwfAAEcHwABhwEfAAGHAR8AAYcBHwABhwEfAAGHAb8NAAECHwABhwF/AAHbAR8AAdsBHwAB2wGhBgABAh0AAYcBArMHXQAB2wEfAAHbAR8AAdsBHwAB2wGgBgACAh0AAoEBAhwfAAEcngEAAYgBHwABHB8AARwfAAEcHwABiAEfAAGIAR8AAYgBHwABiAEfAAGIAR8AASP9AwABAgIAAQIcAAOHAQEcHQABHAKHAR0AA4cBHgABhwEfAAGHAR4AAocBHQACgQEBhwEdAAKBAQGIAQGBARwABIEBHAACgQEBiAEBgQEcAAKBAQEfAYEBHAAEgQEcAAKBAQGIAQGBARwAAoEBAYgBARwcAAOBAQEcHAABiAECgQEBIxwAAogBARwdAAGIAQGBAQEcHQADgQEdAAKBAQGIAR0AAYEBAogBHQACiAEBHB0AAYEBAYgBARwdAAIKARwfAAGIAR8AAYEBHwABiAEfAAGIAR4AAYYBAYgBHQABHwKIAR0AAYEBAYgBAeQHHgACAh0AARkBHAGHAR4AARwfAAEcHwABhwEfAAGHAR8AAYcBHwABgQEgAAGIAR8AARwfAAGBAR8AAYEBHwABiAEfAAGIAR8AAYgBHwABgQEfAAEcHwABgQEfAAFtHwABgQEfAAGBAR8AAYgBHwABgQEdAAITARwfAAEKnwEAAYYBHwABgQEfAAGBAR0AAQIfAAEZAocBXgABhwEfAAGHAR8AAYEBQAABiAEfAAGIAR8AARwfAAGBAR8AAYEBAWQeAAGIAR0AAhIBgQEfAAGBAR8AAYEBHwABbR8AAeIHHwABbR8AAYEBHwABgQEfAAEcHQACEwGBAR8AAQq/AQABHx8AAYEBHQABAgGsAR4AARkChwEeAAGHAQHbAR4AAYcBAdsBHgABhwEB2wEeAAGIAQHbAX8AAYgBHwABiAEfAAHiBx8AAeIHIAABZBwAARgBEgGBAQFkHAABgQEBLwEcHQABgQEBAAFtHQABgQEBAAHiBx0AAYEBAQAB4gcdAAGBAQEAAeIHHQABgQEBAAFtHQABgQEBAAGIAR0AAYEBAQABgQEdAAEZARMBgQEfAAEKXQABYx8AAWMfAAFjHwABYyEAAYYBHwABAh0AARkChwFeAAEcAdsBnwEAAYgBHwABgQEfAAGBAR8AAYEBHwABgQEdAAISAYEBHwABgQEfAAGBAR8AAW0fAAHiBx8AAW0fAAGIAR8AAYgBHwABiAEdAAIZAYEBHwABCr8BAAEfHwABgQEfAAECHQABEwGBAQGHAR4AAYcBAdsBHgABgQEB2wEeAAGIAQHbAR4AAYEBAdsBXwABHB8AAYgBHwABiAEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAW0fAAGIAR8AAYgBHwABiAEfAAGBAR0AAhkBgQEfAAEKnwEAAYYBHwABgQEfAAGBAR8AAgIcAAKBAQIcHQAChwEBHB0AA4cBHgABhwEfAAGBAR0AAdsBAQABgQEdAAHbAQEAAYEBAYgBHAACgQECiAEcAAKBAQKIARwAA4EBAYgBHAACgQEBHwGBARwABIEBHAAEgQEcAASBARwABIEBHAABiAECgQEBIxwAA4gBHQADiAEdAAKBAQGIAR0AAoEBAYgBHQABgQEBHAGBAR0AARwBgQEBHB0AAoEBARwdAAIKAYEBHwABgQEfAAGBAR8AAYEBHwABHB4AAYYBARwdAAEfAoEBHQACgQEB5Ac9AAOHAQEcfAAB2wEfAAHbAR8AAdsBIQABiAEfAAEcHwABgQEfAAGBAR8AARwfAAEcHwABHB8AARwfAAEjnQQAAYcBARwBswfdBwABAh8AAYcB/wcAAYcBHwAB3gEfAAHeAZ8HAAECHwABhwEB2wEeAAEcAdsBHgABswcfAAEcHwABhwEfAAGHAR8AAYcBHwABiAEfAAGIAR8AAYEB3wUAAbMHAdsB3icA")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Ii.d)("nXgAAuQHART8BwAB5AcDFB0AARQBAAEUHQAB5Ae+BwAB5AcBFAGzBx8AARoBswceAAEUARoeAAHkB50HAAEUARofAAEaAbMHHwABGgHWAx8AARQfAAHkBx8AAeQH3AYAAeQHARoBswcfAAEaAbMHHgACGh4AAeQHnQcAAeQHAxodAAEaAQABFB0AAeQHvwcAAuQHARTgVwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Ii.d)("gHgAAuQH/gcAAhQB5AceAAEUHwAB5Ae+BwABswcBFAHkBx0AARQfAAEUHwAB5AegBwACFB0AAbMHARQeAAEavwcAAbMHARQB5AcdAAEaHwABFB8AAeQHnwcAAhQB5AceAAEUHwAB5Ae+BwAC5Af+VwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("EgAFAgEAAQIWAAGzBwEcARMBGQUTAYcBAbMHAWQUAAGzBwEcAS8BAAQQAc4BARwXAAGzBwGSCAEABZIIAbMHFwABgQEHAAGHARcAAYEBBwABhwEXAAGHAQcAAYcBFwABgQEHAAGHARcAAYEBBwABgQEXAAGBAQcAAYEBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQcAAYEBHwABgQEeAAEUAYEBHQACGgGzBxwAAhodAAGBAQEaHgABswcfAAHkB5wDAAMCAQACAgEAAgIVAAeHAQEcAYEBAYcBARwVAAGHAQEcAoEBAocBARwBgQEDHBUAC7MHFQADgQECcAHuBwJwAYcBAhwVAAOHAQFvAeUHAe4HAeUHAW8BgQEBhwEBHBUAA4cBAW8B5QcB7gcB5QcBbwOHARUAA4cBAW8B5QcB7gcB5QcBbwGBAQKHARUAA4EBAW8B5QcB7gcB5QcBbwKBAQGHARUAARwCgQEBbwHlBwHuBwHlBwFvA4EBFQABHAKBAQFvAeUHAe4HAeUHAW8DhwEVAAGBAQIfAXAB5QcB7gcB5QcBcAIfAYcBFQADgQEBhgEBcAHuBwFwAYYBA4cBFwACgQEBHwHuBwEfBIEBGAACgQEBhgEFgQEZAASBAQEaAbMHASMaAAKBAQEaAQAB5AcbAAGBAQEaHgABswcfAAHkB5sDAAICAQABAgEAAQIBAAECFwABswcBhwECswcBHAKzBwEcAbMHARwWAAHdAQGHAQcAARwB2wEWAAGzBwcAAbMHAdsBFQAB3QEBhwEHAAGHAQHbARUAAd0BAYcBBwABhwEXAAGHAQHcAQYAAYcBFwABhwEB3AEEAALcAQGHARcAAYcBAdwBBAAC3AEBgQEXAAGBAQLcAQMAAtwBAYcBFwABgQEC3AECAAPcAQGHARcAAYEBAtwBAgAD3AEBhwEXAAGBAQPcAQEAA9wBAYcBGAABFAXcAQEUAYcBGQABFAPcAQEUAVgBgQEaAAEUAdwBARQBUAEUASMaAAFYARQBWAEaHQABUAEUHgAB5AfbAwAC3AEFAALcARcAAdwBBwAB3AEXAAHcAQcAAdwBFwAB3AEHAAHcARcAAdwBHwAB3AEfAAHcAQIAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AFfAAHcAR8AAdwBjOQBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Ii.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Ii.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Ii.d)("gIACAA==")
          }]),
          ruinStoneMedium1: Zi("ruinStoneMedium1", {
            x: 11,
            y: 16,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("BAABAgEAAgIBAAECAgABAhcAA7MHAYgBAQACswcBiAECswcBAAGHARUAArMHAYgBAwABiAEBHQGzBwEAAYcBFwABiAEDAAGBAQEAAR0BAAGIARcAAYEBAwABiAEDAAGHARcAAYcBAwABgQEDAAGBARcAAYEBBwABiAEXAAGHAQcAAYgBFwABhwH7BQAFAgEAAQICAAMCFAABiAEEIgGzBwUiArMHEwABhwEBHAMiAbMHAR0BswcDIgGzBxQAAYgBArMHARwCIgKzBwEiARwBIgEcFAABgQECHAGzBwEiARwBswcBHAEiAbMHARwBswcUAAGBAQEiARwCIgGzBwIcASIBswcCHBQAAYEBBSIBHAIiAhwVAAGIAQMAARwCIgGzBwMiHgACIvcFAAciAQICAAICEQABHQwiArMHEQABswcLIgEcAR0TAAEdCiIBHBQACyIBHBQADCIUAAEiARwBIgEECCIYAAEcASICBAQiHAABHAEEASL1BQAJIhYAAbMHBSIDswcEIgGzBxIAAR0FIgOzBwQiAR0SAAGzBwUiArMHARwEIgEdEgABHAUiARwBswcBHAMiAR0TAAIiAQQDIgIcAbMHAyIBHBYAAiIBswcBIgEcBSIZAAciHAABHAEEAiLyBQALIgEAAwIRAAGHAQQiAbMHAYgBA7MHAYEBAyIBiAERAAGHAQQiAbMHAYgBArMHAQABiAEDIgGIAREAAR0EIgGzBwGIAQMAAYgBAyIBiAERAAGBAQUiAYEBAwABgQEDIgGIAREAAYgBAiICBAGzBwGBAQMAAYgBAyIBiAERAAGIAQUAAYEBAwABgQEDIgGBAREAAYEBBQABiAEDAAGBAQMiAYEBFwABiAEDAAGHAQMiAYgBGwABhwECHAEiAYcBGwABiAEDAAGHARsAAYEBAwABhwEbAAGIAQMAAYcBHwABhwHSBAABAgIAAgICAAMiFQABswcDIgGBAQGzBwQAArMHAiIBHREAAR0DIgYAA7MHASIBswcRAAEdAyIBiAEGAAEcAiIBHREAASIBBAGzBwEiAYcBBgABswcBIgEcFgABhwEGAAEcASIBswcWAAGIAQYAAiIBHB0AAiIBHB0AAyIcAAGHAQEiAbMHASIBhwEbAAGHAQMAAYcBOwABgQEjAAGHAdAEAAICAgABAgEAAQICAAMiAQITAAGzBwUiAYgBBAACswcCIgGzBxEAAR0DIgHPAQGIAQQAArMHAiIBHREAAbMHBCIBgQEFAAGzBwIiAbMHEQAEIgEAAYcBBQABHAEiAR0dAAEcASIBHB0AARwCIh0AAyIdAAMiHQABIgHRDAEiHAABhwEDAAGBAbAFAAICAQACAgEAAgIBAAMiBAIQAAEdBiIBswcDAAWzBxAAArMHBiIEAAOzBwEdEQABHQEiAQQBswcBHAYAAbMHARwBswcSAAEiARwKAAEcAR0eAAGzBwEcHgACHB0AASIBHAEiHQADIhwAAYEBAyIBgQEbAAGBAQEAAc8BAQABgQGxBQABAgIAAQICAAICAyIBAgIAAS8RAAKzBwQiAYEBAiIBAAGIAQOzBwGIARIAAbMHAiIBswcBIgEcAwABhwEBAAKzBwGIARIAASIBBAEiBgABhwEDAAGIAR8AAYcBHwABhwEfAAGBAR8AAYEBGwABgQEDAAGBARsAAoEBAQABhwEBgQEbAAKBAQOHAR8AAYcBHgABgQEBiAEeAAGBAdQEAAQCAQABAgIAAbMHFwABiAEEswcCIhkAAYgBAbMHAiIcAAGHAR8AAYcBgwcAAQIfAAEiARzXrwEA")
          }]),
          ruinStoneMedium10: Zi("ruinStoneMedium10", {
            x: 13,
            y: 30,
            z: 28
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("SwAE3gEcAAHeAQEAAd4BHQAD3gEdAAPeAR0AA94BHQAC3gEeAALeAR4AAt4BHgAC3gEeAALeAR4AAd4B+QQAAgICAAMCAQABAgIAAQICAAICDgAC3gEBHAizBwEcAbMHAhwDswcBHAwAA94BARwBiAEBgQEBHAGzBwGBAQGIAQKzBwGBAQEcArMHAogBArMHDQAB3gEBAAEcAwABiAEB7QcBeAHtBwGBAQIAAeoHAYgBARwBgQEBHAGIAQ8AAYgBAwABiAEB7QcBeAHtBwGIAQHqBwHvBwEAAbMHARwBgQEBiAEBHA8AAYgBAe8HAQAB7wcBgQEB7QcBdQHtBwGIAQHvBwHqBwHvBwGBAQGIAQKBAQEcEgAB6gcBiAEB7QcBdQHtBwGBAQPqBwSBAQEcEQAB6gcB7wcBAAHtBwF6Ae0HAYEBAe8HAeoHAe8HBYEBFAABgQEBegOBAQHvBwOBAQEAAYEBFQADgQEB4gcDgQEB4gcBgQECAAHeARQAAYEBAWoCgQEBiAEBagKBARgAA4EBAQABgQEBiAEBgQEaAAGBAQHbAQIAAYEB8gQABAIBAAICAQAEAgMAAQIDAAECDAACswcBHAETBhkCEwMZAhMCGQGzBwwAAYcBArMHAgACDwEAAg8CAAEPAQACDwMAAYcBAt4BCgAB3QECgQECAAHdAQEPAgABDwkAAbMHAt4BDAABgQECAAHdAQ0AAYEBAt4BDwAB3QENAAEcAt4BDwAB3QENAAGBAQLeAQ8AAd0BDQABgQEC3gEPAAHdAQ0AAYEBAt4BDwAB3QENAAGBAQLeAQ8AAd0BBQABGBkAAd0BARQBGgcUGgAB3AH1BAABAgIAAgIFAAICAgACAgEAAgICAAECAQACAgYAArMHAxkBBAETARkBBAIZBBMBGQITARkBEwIZArMHARwBswcJAAEUARoBlwEBAAEPAZsBAQACDwEAAg8BAAIPBAABswcBhwEBswcBhwERAAEPAgABDwIAAQ8EAAEcA4cBHAADhwEdAAKBAQGHAR0AAYEBAQABhwEdAAKBAQGHAR0AAYgBAYEBAYcBHQADgQEUAAEYCAABgQECiAEeAAEcAoEBDgAFFAIaAxQEAAOBAQEcGwACgQEDiAEbAAGIAQSBARsAAYEBAwoBiAEbAAGBAQMAAYgBGwABgQEDAAGBARsAAYEBAwABgQEbAAKBAQEAAoEBGwAFgQEbAAUUGwABFAEAARQBAAEUGwAB5AcDAAHkB4YCAAICAgAEAgEAAwIDAAECAQABAgMAAQICAAECBwABswcCEwEZARMEBAQTARkDEwMZARMEGQGzBwYAAYcBAQACFAEaAZoBAZsBAZcBBQABDwgAAb0HAYgBAd0BAYcBBgABiAEWAAGIAQHdAQGHAQYAAYEBFwAB3QEBhwEGAAGIARcAAd0BAYcBBgABiAE4AAGBAR8AAYgBHwABgQETAAEYCAABEgIAAYEBHwABgQEfAAGBARMAAxQBGgQUAQAEgQEbAAGBAQMTAYEBGwABCgEAAdEMAQABCl0AAWMdAAGBAQEAAWMBAAGIARsAAYEBAxQBgQEbAAUUHAADFB0AARQBAAEUHQAB5AcBAAHkB+cBAAECAgACAgEAAQIBAAECAwABAgEAAQIDAAICAgABAgIAAQIGAAGzBwMTARkEBAETAb0HARMDGQMTARkCEwQZAbMHBgABswcDFAEwAcwBAgABmgEBAAmdCAEAAdEMAgAB2QEBCwGzBwYAAYEBAQAB0QwBAAEPEgAB2QEBCwGHAQYAAYgBAwABnggTAAELAYEBBgABgQEXAAELAYEBBgABgQEHAAHdAQ4AAdkBAQsBgQEGAAGBAQcAAd0BHwAB3QEPAAELAYEBDgAB3QEEAAGHAgoAAb0HAYEBDgAB3QEBGAESARgBEgEYBRIDGAESAdkBAQABiAETAAHMAQkAAdkBAQsBgQEdAAHZAQELAYEBHAABgQEBAAELAYEBFQABFAIaAhQBGgGBAQETAe4EARMBgQEbAAEKAwABClwAAWMB5QcBYx0AAWMBzwEBYxwAAYEBAxQBgQEbAAEUAwABFBsABRQdAAEUHwABFB8AAeQHHwAB5AepAQABAgIAAgIBAAECAQADAgEAAQICAAQCAgADAgcAARwBEwEZAhMBGQMEARMBGQITARkDEwEZAhMEGQETAbMHBgABHAMUARoBAAGXAQGbAQGXAQIAAhQLAAEvAbMHBgABgQEWAAGIAQEAAbMHBgABgQEYAAEcBgABgQEYAAGBAQYAARwJAAHcAQ4AAYEBBgABgQEJAAHcAQ4AAYEBEAAB3AEOAAGBARAAAdwBDgABgQEPAALcAQIAARgIAAEYAgABiAEfAAGBAR8AAYEBFwAEFAEABIEBGwABgQEDEwGBARsAAQoBAAHPAQEAAQpdAAFjHQABgQEBAAFjAQABgQEbAAGBAQMUAYEBGwACFAEAAhQcAAMUHQABFAEAARQdAAHkBwEAAeQH6AEAAwICAAECAgABAgEAAQIBAAECAQABAgEAAQIBAAUCCAABHAGzBwIZARMDBAETAxkBEwEZAhMEGQETARkDswcBHAYAArMHAhQBGgEAAZoBAZcBAQ8BAAMUAg8BAAIPBQABiAECswcHAAGBAQwAAQ8CAAEPBwABHAcAARwWAAGBAQGzBwcAAYgBFAAEgQEHAAGBARQAAoEBAhwHAAGIAQkAAd4BCgAEgQEHAAGBAQkAAt4BCQAEgQERAALeAQkAA4EBAYgBEQAC3gEBGAgAAYEBARwCgQERAALeAQkAARwBgQEBiAEBHBQABRQCGgSBAQGIARsAA4EBAogBGwABgQEBiAEBgQEBiAEBHBsAAYgBAwoBgQEbAAGBAQMAAYEBGwABgQEDAAGBARsAAYgBAwABgQEbAAGBAQGIAQEAAoEBGwAEgQEBiAEbAAUUGwABFAEAARQBAAEUGwAB5AcDAAHkB4kCAAQCAQACAgUAAQIBAAECAgACAgwAA7MHAQQCGQITARkBLwMZAhMFGQwAAbMHAhwCAAIPAQABDwIAAg8BAAIPBAAB3AELAAOIAQMAAQ8BAAEaAwABDwIAAQ8EAAHcAQsAAbMHAYcBAYgBEQAC3AEKAAEcAeIHAYEBEAABgQEC3AEKAAGBAQFtAYgBEAABgQEC3AEKAAGIAQHiBwGBARAAAYgBAtwBCgABiAEBbREAAYEBAtwBCgABgQESAAGBAQPcARQAARgHAAGBAQPcAREABRQCGgQUkQUAAgIDAAECAgADAgEAAwIQAA2zBwETARkBExAAAYcBAbMHAYEBAbMHARwBiAEBswcBiAECswcBHAGIAQGHARMAAYgBAgAB6gcBiAEB7QcBeAHtBwGHAQIAAeoHAYcBEwABiAEBAAHvBwHqBwGIAQHtBwF4Ae0HAbMHAQAB7wcB6gcBhwETAAGBAQHvBwHqBwHvBwGBAQHtBwF1Ae0HAYcBAe8HAeoHAe8HAYcBEwABgQEBAALqBwGIAQHtBwF1Ae0HARwD6gcCgQEDAAHbAQ4AAYgBAe8HAeoHAe8HAYEBAe0HAXoB7QcBgQEB7wcB6gcB7wcFgQEB2wELAAGIAQQAAe8HA4EBAXoBAAKBAQHvBwSBAQKIAQHbAQsAAYEBBgAB4gcDgQEB4gcBiAEBgQEBHAHiBwOBAQHcARQAAYgBAWoBHAKBAQFqAYgBAoEBAWoBgQEBiAEVAAKBAQEAA4EBAQABiAECgQEaAAGBAQMAAYEBnQUABbMHGwABswcCAAGBAQGIARsAAoEBAQABgQEcAAOBAR0AAoEBAeIHHQADgQEeAAOBAZwGAAUCGwACswcDHBsAAYcBAdwBAgABswcB2wEaAAGHAQHcAR4AAYcBAdwBHgABgQEB3AEeAAEUAYEBHwADFIumAQA=")
          }]),
          ruinStoneMedium11: Zi("ruinStoneMedium11", {
            x: 11,
            y: 20,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("KQAB3gECAAHeAQMAAd4BATAXAALeAQEAAd4BAwAC3gEBAAHeARQAA94BAQAC3gECAALeAQEAAd4BFAAD3gEBAALeAQIAAt4BAQAB3gEUAAPeAQIAAd4BBQAB3gEVAALeAQIAAd4BBQAB3gGzBgABAgIAAQIBAAECAQABAgEAAwIBAAICAgABAgEAAgIFAAKBAQIcAQABHAEdAhwDHQIcAR0CHAEdARwCHQIcAR0BAAIdBgABgQECAAEdARwBgQEBHAGBAQEdAhwBHQGBAQEcAR0BHAKBAQEdARwBHQGIAQEdARwBHQcAAYEBAxwCgQEBHQEcAQABHAKBAQIdAgABgQEBHQEcAh0BgQEBHAIdCAACgQEBHQIcAYEBAR0DgQEBHAGBAQEcAYEBAxwBgQEBHAGIAQEcAR0BAAHbAQoAAYEBAR0DgQECHQEAAYEBARwBgQEBHAGBAQEAAR0BHAEAARwBgQECAAHbAQkAAYEBARwBiAEBHAHeAQGBAQEcAYEBAR0BgQECHAGBAQIdAYEBAR0BHAEdARwCAAHbAQsAAYEBARwBgQECAAEdAYEBAQABiAEBgQEBiAEBHQGBAQEAAYgBAYEBAYgBAoEBARwB2wEMAAEcBIEBAYgBAoEBARwFgQEBHAGIAQEcAYEBAYgBCwAEiAEBHAiBAQEcA4gBAoEBAYgBCwABiAEBgQEBHAKBAQGIAQiBAQKIAQEcAYEBAogBAYEBCwADgQEBiAEDgQEBiAEDgQEBiAEHgQEBiAECgQEKAAGBAQGIAQaBAQEAAYEBAYgBAoEBAYgBAoEBAYgBA4EBAQABgQEKAAiBAQGIAQEABIEBAYgBBIEBAcwBDAABiAEBgQEBiAECgQEBiAECgQEBAAmBARAAB4EBAQACgQECAAaBAQ8AAYEBAogBAoEBBgADgQEBiAEEgQENAAGIAQEAAYEBAQABgQEGAAGBAQEAAYgBAQABgQEBAAGBAcwDAAECAgABAgwAAgINAAJCAQACQgwAAkIBAAJCCgABQgE/AUIBOwFCAQAC3AECAAEzBgABQgE7AUIBPwFCCwABQgE7AkIBAALcAQEAAVQCMwUAAkIBOwFCCwABQgE7AUIBOwEzAUIC3AECVAIzAVQDAAFCATMBOwFCATsBQgsAAkIDMwFCAdwBAlQCMwJUAQABQgMzAUIB3AEBQg0AAUIDMwFCAlQCMwJUAUIDMwFCAQAC3AEKAAQMAUICMwFCAlQCMwJUAUIBMwEvAUICDALcAQoAAoMBAQACgwEDQgJUAjMBvQcB3AEDQgWDAQoABwwBGgJUATMBvQcBAAHcAQEaBwwKAAaBAQEaAQwCVAIzAQAB3AEBDAEaA4EBA4gBCgAGVAEMARQCVAHNAQEzAVQB3AEBFAEMBFQBAAFUDAAGFAJUAjMCVAYUDwAFVAYfBVQXAAKBARwAAYEBAVQCFAFUAYEBGQABgQEGAAGIAfIDAAEUBAACFAEAARQBAAQUAQACFBoAAtwBBgAB3AENAAHcAQkAAtwBBgAC3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBFAAB3AEJAALcARQAAdwBCQAC3AEyAAGBAUEAAYgBIAABiAEgAAGIASAAAYEBBAACgQEaAAOBAQFUAhQBVAKBAQGIARcAAYgBAwAB0QwBAAHdAQGBAfEDAAEcAQABHAcAARwBAAIcAQACHAEAAhwWAAHRDJYCAAGIASAAAYgBIAABgQEgAAGBASAAAYgBBAACgQEEAAGIARUAAoEBAYgBAVQCFAEAAYgBAYEBAYgBFwABgQEFAAHdAQGBAfUDAAECAgABAgYAAQIVAAFUAgABgwEBvQcDAAGDAQEAAYMBAb0HAYMBAVQB2wERAAGBAQgAARwBAAGBAQEAARwB2wEQAAHdAQGBAQgAAdwBAwABgQEB2wEQAAHdAQEcCAAB3AEDAAGIAQHbARAAAd0BARwIAAHcAQMAARwB2wEQAAHdAQEcCAAB3AEVAAHdAQGIAQgAAdwBAwABiAERAAHdAQGIAQgAAdwBAwABiAEOAAGBAQIAAd0BAYgBCAAB3AEDAAGBAQ4AASMBgQEBAAHdAQGBAQgAAdwBAwABgQEPAAEjAYEBAd0BAYEBCAAB3AEDAAGBARAAASMCgQEIAAHcAQMAAoEBEAABIwGBAQgAAdwBAwABgQEBIxEAASMBgQEEAAKBAQEAAdwBAgABgQEBIxMAASMCgQEBiAEBVAEvARQBVAHcAQKBAQEjFQABIwGIAQUAAd0BAYEBASOfBAAB3AEfAALcAR8AAdwBEAAB3AEOAAHcARAAAdwBDgAB3AEQAALcAQ0AAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEQAB3AEBAAHcAQsAAdwBHwAB3AEfAAHcARkAAoEBBAAB3AEWAAGBAQGIAQFUAc8BARQBVAGIAQGBAR4AAd0BAYEBmwUAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBAYEBHAABgQEBAAIUAVQBiAEBgQEfAAGBAbsHAAKBAR0AAVQCFAFUAoEBHwABgQG7BwACgQEgAAFUj7QBAA==")
          }]),
          ruinStoneMedium2: Zi("ruinStoneMedium2", {
            x: 19,
            y: 15,
            z: 19
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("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")
          }]),
          ruinStoneMedium3: Zi("ruinStoneMedium3", {
            x: 16,
            y: 18,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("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")
          }]),
          ruinStoneMedium4: Zi("ruinStoneMedium4", {
            x: 20,
            y: 15,
            z: 23
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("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")
          }]),
          ruinStoneMedium5: Zi("ruinStoneMedium5", {
            x: 16,
            y: 24,
            z: 18
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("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")
          }]),
          ruinStoneMedium6: Zi("ruinStoneMedium6", {
            x: 21,
            y: 15,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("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")
          }]),
          ruinStoneMedium7: Zi("ruinStoneMedium7", {
            x: 16,
            y: 23,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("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")
          }]),
          ruinStoneMedium8: Zi("ruinStoneMedium8", {
            x: 14,
            y: 18,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("JAACZN4HAAMCHQABIgGBAQEiHwABgQG7BwABAgEAAwIaAAGBAQUiAYEBHAABIgEEASIeAAGWAZsHAAQCAQABAhkAAWQHIhkAAYgBASIBBAEiAgQBgQEbAAGWAQHRDF0AAbMHHwABswcBAAIcHAABswcBAAIcHAABswcBAAKzBxwAAbMHAQACHRwAAbMHAQACHR4AAh38BAACAgEAAwIZAAGHAQUiAYcBGgABBAIiAQQBIhsAAZYBAQAB3gEB1QgeAAHeAQHWCBwAAbMHAQAB3gEdAAGzBwEAAd4BHQABHQEAAhwcAAEdAQACHBwAAR0BAAKzBxwAAR0BAAIdHAABswcBAAIdHgACHfsEAAcCGAABZAciGQABgQEFIgGBARsAAd0BAhwcAAGzBwEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABswcBAAIdHAABHQEAAh0cAAGzBwEAAh0eAAIdHQAEHBwAAxwdAAIcnAQAAQICAAMCGgABhwEFIgGHARoABSIbAAGzBwEAAhwcAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwBzAEBAAEcugQAAQICAAMCGgAGIhoAAYgBAc4BAyIBBBsAAbMHAcwBAgABlgEbAAEdAdsBHgABHQHbAR4AAR0B2wEeAAGzBwEvArMHHAABHQHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwCAAEcugQAAQIBAAECAQABAhsAAYgBBSIbAAECAyIBBBsAAbMHAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHNoEAAICAQABAgEAAQIaAAYiGgABgQEFIhwAAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAEdAd0BArMHHAABHQHdAQKzBxwAAR0B3QECswccAAGzBwHdAQIdHAABHQHdAQIdHAABswcB3QECHR4AAh0dAAQcHgACHL0EAAICGgABZAGBAQUiAYcBGgABBAEiAQQBIgEEGwAB3AEfAAHcAR8AAbMHHwABswcfAAEdAQACHBwAAR0BAAIcHAABHQEAArMHHAABHQEAAh0cAAGzBwEAAh0eAAId/QQABQIZAAciGQABgQEBIgIEASIBBAGIARoAAdwBAQAB0QwBAAGWARsAAdwBHwAB3AEfAAGzBx8AAbMHAQACHBwAAbMHAQACHBwAAbMHAQACswccAAGzBwEAAh0cAAGzBwEAAh0eAAId+wQAAgIBAAMCGgABiAEFIgGIARoAASIBBAMiHAABlgGgBwACAhwAASIBgQEBIgGBAQEiGwABiAEBAAGBAQEAAYEBuZcBAA==")
          }]),
          ruinStoneMedium9: Zi("ruinStoneMedium9", {
            x: 14,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("AgACAh4AA7MHHQABswcBHQGBAR0AARwB4gceAAEdHwACgQEeAAGIAQGBAQGIAR0AAoEBAYgBHQABgQEB4gf+BQACAh0AAbMHARkBEwEAAYEBGwABgQEDAAEcGwABHAMAAYgBGwABiAEDAAGBARsAAR0DAAGBARsAAYEBAhMBAAGBARsAAYEBAcwBHgABiAH/BQACAh0AAbMHARkCEwEAARMBswcZAAGzBwG9BwQAARwZAAGIAQUAAR0ZAAGBAQUAAYgBHwABgQHcBgABAgIAAQIZAAGzBwETARkDEwGBARkAAYEBAgAB0QwCAAGIARkAAeIHBQABgQEfAAGBAfoGAAICAQACAgEAAgIBAAICFAABgQEBGQQTAQACgQEDHAGBARMAARwGAAOBARYAAYEBBgABiAGZBwABzQEKAAECFAABgQECAAETARkGAAGzBxQAAYEBHwABiAEfAAGIAR8AAYEBHwABgQHABgADAh0AAbMHAYEBARMHAAGBARUAAYEBARwIAAEcFQABHAGHAR4AAoEBHgABiAEBgQEfAAGBAcAGAAECBQABAgEAAQIXAAGHAQUAARMBGQGzBxYAAWQBgQEHAAGHARYAAZYBARwfAAGBAf8GAAMCAwADAhcAAYEBARkBEwEAAxMBGQGzBxcAAR0HAAGIARcAAYEBnwcABAICAAMCFwABswcFEwEZARMBswcXAAEdBAAB0QwCAAEcHwABgQGaBwAFAhgAAYcBAgAFEwGHAR4AAaAIARwfAAGBAR8AAYgB9wYAAQICAAICAgACAhcAAYcBAgACEwEZAhMBswccAAGkAQEAAc4BAYEBHwABgQEfAAGBAfcGAAQCAQACAgEAAQIXAAGzBwGHAQOzBwEdAbMHAh0ZAAGBAQMdAocBAR0ZAAGBAQGIAQGBAQLiBwEdARwbAAGBAQGIAQOBAR0AAoEBAYgB+wYAAmQfAAGWAbaXAQA=")
          }]),
          ruinStoneSmall1: Zi("ruinStoneSmall1", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("ghAAAQICAAGzBwEuAR0aAAGHAQMAAYgBHwABiAEfAAGBAR8AAYYBHgAChwEBgQEeAAGHAbsGAAICAbMHAYEBARwCHRkAAocBBQABiAEZAAGHAQUAAYcBHwABhwEfAAGGAR4AAYEBAYgBHwABgQG5BgABswcBzAED6AcBHAGzBxoAAYcB3QcAAR0BHAXoBwEdAQIXAAFkBwABgQF3AAGBAQcAAYcB2AYAARwF6AcBswcBAhYAAWQBiAEDAAHRDAMAAYgBFgABZAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQYAAWQBhwEXAAGBAQcAAYcBtwYAAbMHAR0F6AcBHAGzBxUAAmRIAAFkHwABZBcAAYEBBgABZAGHAR8AAWS4BgACHQPoBwEdAbMHmQEAAYcBBQABgQEBZB4AAWS5BgABAgGzBwEAAR0BHAEdGgABiAECAAHPAQIAAYgBGQABgQEFAAGIARkAAYEBBQABiAEZAAGGAQUAAYYBGQAChwEDAAKBARkAAYcBBQABgQG7BgABswcBAgEdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGHAQGBAdmuAQA=")
          }]),
          ruinStoneSmall2: Zi("ruinStoneSmall2", {
            x: 11,
            y: 8,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("AgACAgGzBwEdAgACAhcAAYgBAbMHAR0DAAGzBwEdAYgBAbMHFgABiAECIgMAARwBIgGIAQGzBxYAAocBBQABIgGBARcAAYYBBwABhgEfAAGBAdYGAAECBgABHQIAAbMHAS4UAAGzBwEcCQABhwEUAAEiAcwBCQABhwEUAAEiCgABgQGUBwABAgEAAR0IAAECFAABHQGzBwkAAYcBFAABswe/BwABswcEAAEd/gcAAbMHAQACHfsHAAMCAc8BAgIBswcZAAGzBwMdAbMHAYgBAmQZAAGzBwEcAiIBiAEdAAEingcAArMHAQACAhkAAbMHAYgBAdEMAgABHQGIAQFkGAABswcBiAEDAAGzBwGBAQFkGQABgQEDAAEiAYcBGgABhgEEAAGHARoAAYcB3wYAArMHAgABswcBAhgAAWQBswcBzQEEAAEiAmQXAAEcBQABswe5BwABAgIAAbMHGgACZAEdBQABswcYAAFkAbMHBQABHBkAASKfBwABswcBAh4AAWQCswceAAGzBwEcurcBAA==")
          }]),
          ruinStoneSmall3: Zi("ruinStoneSmall3", {
            x: 12,
            y: 9,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("BgADAh0AArMHAYgBHQABIgEAAYEBuAcAAQIBAAECAQABAgEdAQABswcYAAGHAQEAArMHAYcBAc0BGgABgQEBAAIiAYgBHQABIgEAAYEBnAcAAQICAAEdAbMHAR0aAAGHAQEcHgABiAEfAAGBAR8AAYYB/wYAAQIBswcCAAGzBxoAAWQBswcfAAEiwAcAAgIEAAECFgACZAKzBwEcBAABhwEBiAEXAAGzBwEiBQABhwG6BwABAgEdAwACAhcAAWQCswcEAAGHAQGzBxcAAWQBIgGzBwUAAbMHGQABIgUAASKYBwABAgHNAQGzBwEdAgABswcXAAJkAYEBARwFAAGzBxgAAYEBBgABIhgAAYgBBgABIhgAAYYBBgABIhgAAocBHwABhwHABgABswcCAAGzBwEdAQIXAAFkAbMHAdEMBQACHRcAASIHAAEiFwABIgcAASKZBwACAgIAAbMHAQIYAAFkArMHARwDAAEcAbMHGAABHAEiBQABswcfAAEimAcAAwIDAAGzBwECGAAChwEBgQEEAAGHARkAAocBBAABiAEfAAGBAR8AAYYB/wYAAS4eAAGIAQGHAV8AAYcB9K4BAA==")
          }]),
          ruinStoneSmall4: Zi("ruinStoneSmall4", {
            x: 9,
            y: 10,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("AgACAh4AASIBHR4AArMHHgABIp4HAAECHwABHQEcHgABIgHRDB4AASKeBwABAgHMAR4AARwBHR8AAbMHRAABZB4AAWQeAAJkuwYAAQIfAAGIAQMAAYgBGwABiAEDAAGIARsAAYEBAwABiAEBZBoAAYEBAwABgQEBZBoAAYYBAYcBAQABgQEBhgEbAAOHAQGBAQGIAR0AAmSgBgABAh8AAR0CZB0AAR0BZB4AASI8AAFkHwACZOAGAAEcAbMHAWQdAAHOAQEiHwABIpwHAAEuAQACAhwAAbMHAh0BHBwAARwBAAGzBx8AASKbzwEA")
          }]),
          ruinStoneSmall5: Zi("ruinStoneSmall5", {
            x: 13,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("JwABZBsAAd4BAwABlgEbAAHeAQYAAWQfAAFkIAABZNcGAAUCAQADAhUAAbMHAYEBAbMHAYEBA7MHAR0DswcVAAGBAQEdAoEBBB0BgQECHBUAAR0BgQEBHQGBAQEdAoEBA4gBARwBZBMAAd0BAYEBAYgBAQADgQEBiAECgQEBiAEBHRQAAd0BAYgBAwABiAEGgQEaAASBAQKIARoAAogBA4EBAYgBGwABgQEBAAGBAQEAAYEB9QUAAgIBAAMCAQAEAhUAAbMHAhUDDwMVAQ8BswcUAAHdAQEdAwABDwMAAc0BAQABHRQAAd0BAYEBBAABFQQAAR0UAAHdAQGBAQUAARUDAAGIARQAAd0BAYgBBgABDwIAAYEBHQACDwGIAR8AAYEBlQYAAQIBAAQCAQACAgEAAQIUAAFkARwCFQMPAhUBDwEVARwVAAGBAQMAARUFAAGBARUAAeIHBAABDwQAAeIHFQABiAEFAAEPAwABiAEcAAEPAgABgQEcAAG9BwEVAQ8BgQEfAAGBAR8AAYEB9QUAAgIBAAICAwABAhcAAR0BDwEVBA8CFQEPAR0VAAEdCQABHRUAAeIHCQAB4gcVAAGBAQkAAR0fAAGBARsABBUBgQEfAAGIAZUGAAcCAQABAhcAAbMHAw8BFQHMAQEPARUBDwEVAbMHFQABgQEBpAEBAAHeAQEAAQkEAAEdFQAB4gcCAAHeAQEAAQkEAAHiBxUAAYEBAgAB3gEBAAEJBAABgQEYAAHeAQEAAQkEAAGBARgAAd4BAQ8CFQEPARUBDwGIAR8AAYEBHwABgQH2BQACAgEAAwIBAAECAQABAhUAAbMHAQ8BFQMPARUBAAEVAQ8BswcVAAEdAQAB3QECAAGgCAQAAYEBFQABgQEBAAHdAQIAAaAIBAABgQEVAAGBAQEAAd0BBwABiAEXAAHdAQcAAYgBFwAB3QEBDwEVBA8BAAGBARkAAdEMAQABzwEDAAGBAZUGAAMCAgAFAhYAAbMHAQ8DFQEPBBUBHBUAAYEBBAABoAgEAAGzBxUAAYEBCQABHRcAAd0BBwABiAEXAAHdAQcAAYEBFwAB3QEBDwIVAg8CAAGIAR8AAYEBHwABgQH1BQABAgIABAICAAECFgABiAEDFQIPARUBAAEVAQ8BHRUAAR0JAAGIARUAAR0JAAGzBx8AAR0YAAHcAQYAAYEBGAAB3AEGAAGIAR8AAYgBlgYAAwIBAAECAwACAhYAAw8BAAEJAwABFQGzBxoAAQkEAAGzBxoAAQkEAAEdHwABHR8AAYEBHwABgQEfAAGBAR8AAYEB9gUAAQIfAAEVBwABFQGzBx8AAR0fAAGIAR8AAYEBHwABgQEfAAGBAb8GAAECHwABgQEfAAGIAR8AAYEBnwcAAQIfAAEdHwABgQG0nwEA")
          }]),
          ruinStoneSmall6: Zi("ruinStoneSmall6", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Ii.d)("JQAB3gEfAAHeAb4HAAECAQABAhwAAWQBswcBhwEBHRwAAZYBAYEBAYgBAYEBHQABgQEB4gcBiAEdAAGBAQHiBwGBAR4AAYgBAYEBHgABgQG9BgABAgMAAQIZAAHdAQGHAQGBAQEAAhQCswceAAGBAQEdHgABgQEBhgEeAAKBARwAARIBGAGBAQGIAR4AAYEBvQYAAgIBAAECGQABgQEBAAEUAhoBFAGBARgAAd4BBgABhwEYAAHeAQYAAYEBHwABgQEcAAEYAhIBgQEeAAHOAQGHAbcGAAICAgABAgEAAQIBAAICFgABswcBhwECAAEaAxQBGgEdFwABhwEB2wEEAAGgCAEAAYcBFwABgQEB2wEGAAGIAR0AAb0HAQABgQEXAAGBAQIAARIBGAESARgBEgGHAdcGAAECAgADAgEAAgIWAAGzBwGIAQEAARoDFAHOAQEUAbMHHAAB2QEBCwHPAQGIARwAAdkBAQsBAAGGARcAAYEBBQABCwEAAYEBFwABiAECAAISAd4EAhIBhwEfAAGHAbYGAAoCFgABswcBhwEDFAEaAxQBswcBZBYAAYcBBQABoAgBAAGBARcAAYcBBwABgQEXAAGBAQcAAYEBFwABgQECAAEYAxIBGAGHAdgGAAcCGQABhwEBGgIUARoBFAGBAR8AAYEBHwABgQEfAAGBARkAAYcBAQABGAESAhgBgQEZAAGHAQIAAdEMAgABgQG6BgACAgEAAQIbAAGHAQGzBwEaARQBGgKzBx4AAYEBAYgBHgABgQEBhgEeAAKBARoAAYcBAhIBGAGBAQGIARoAAYcBAwABgQG9BgACAhwAAWQBswcBhwEBswcBAAFkHQABgQEeAAHiBwGIAR0AAYEBAeIHAYEBHQABgQEBiAEBgQH+BgAC3AEeAALcAR0AA9wBHQAD3AEdAAPcAdmuAQA=")
          }])
        };
        var Qi = Ui(3999);

        function zi(ii, ui, Ui) {
          const ei = new Gi.e;
          for (const Wi of Ui) {
            const ii = ei.get(Wi.chunkX, Wi.chunkY, Wi.chunkZ);
            if (!(0, Ri.C)(ii)) throw new Error(`Duplicate chunk at ${Wi.chunkX}, ${Wi.chunkY}, ${Wi.chunkZ}`);
            ei.set(Wi.chunkX, Wi.chunkY, Wi.chunkZ, Wi.rle)
          }
          return new li.b(ii, {
            x: 0,
            y: 0,
            z: 0
          }, ui, ei)
        }
        const Yi = {
            dungeonDraugrLarge1: zi("dungeonDraugrLarge1", {
              x: 21,
              y: 14,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Ii.d)("JAAcHAEAGBwDHQ0cAh0HHAMdBRwDHQIcAR0GAAIdAsICBQACwgIDHQMAAh0BAAUdAcICBAADHQLCAgIdAgABHQIAAsICAx0CAAkdBAACHQMABR0CAAYdAgADHQEAAR0CwgIBHQQAAR0FAAMdAgAGHQLCAgQdAgABHQLCAoYGABocAgAMHAyBARQcDIEBFBwMHwYcBAABHQEfB38BHwx/AR8DfwHNAQF/BAABHQGBAQd/AYEBDH8BgQEFfwQAAR0BgQEBvQcGfwGBAQx/AYEBBX8EAAEdAR8CvQcFfwEfDH8BgQEFfwUAGx/jBQAdHAEAEBwGfxkcCH8XHAp/BxwEAAEdG38EAAEdG38EAAEdG38EAAEdAr0HGX8FAAEfBAADHAEfAX8LAAEfAwACHOIFAB4cAQAQHAZ/GRwIfxccCn8HHAUAG38EAAEdG38EAAEdG38EAAEdG38FAAEfARwEAAIcAR8EAAIcBQABHAEfBAABHOIFAC8cBn8ZHAh/ChwCHQscCn8HHAQdAQAbfwIdAQABHQEAG38CHQIAAcICG38CHQIAAR0bfwUAAR8CHAUAAR8DAAQcAwACHAEfARwIAAIdAcICAx0EAAIdBAACwgIEHQMAAR0CwgIEAAcdBAACHQIAAsICBB0EAAIdAcICBAABHQIAAx0CwgICHQIABx0CwgIDAAQdBAABHQMABR0DAAcdAcICAwACwgICHQUAAh0CAAUdAgAJHQMABR3CBAArHASBAQZ/BIEBEhwDgQEIfwKIAQGBAQUcAR0MHAKIAQp/AoEBBRwBHQEfA38BHxp/AR0BgQEDfwGBARp/AR0BgQEDfwGBARp/AR0BHwN/AR8afwEABh8DHAUfAhwDHwEcAh8CHAQfARwCHwQAAR0BHwd/AR8MfwEfBX8EAAEdAYEBB38BgQEMfwGBAQV/BAABHQGBAQd/AYEBAb0HC38BgQEFfwUAAR8HfwEfAr0HCn8BHwV/BQADHwIcBx8BHAIfAxwFHwIcAh/BBAAsHAGIAQx/AYEBEhwBgQEMfwGIAQUcAR0MHAGIAQx/AYEBBRwBAB9/AR0ffwEdH38BAB9/AQABHwMcAR8afwQAAR0bfwQAAR0bfwUAG38FABt/BQABHwEcAwADHAEfBRwFAAIcAR8DAAIcwQQALBwBiAEMfwGBARIcAYEBDH8BgQESHAGBAQx/AYEBBRwBAB9/AQAffwEdH38BAAV/AbsTGX8BAAEfBBwBxxMZfwQAAR0bfwQAAR0bfwUAG38FABt/BQABHwUAAhwBHwQcBwABHAEfBAABHMEEACwcAYEBDH8BiAESHAGBAQx/AYEBEhwBgQEMfwGBAQUcAQAffwEAH38BHR9/AR0ffwEAAR8BAAIcAR8afwQAAR0bfwQAAcICG38FABt/BQAbfwUAARwFAAIcAR8EHAgAARwEAAEcwQQALBwBgQEFfwIcBX8BiAESHAGBAQV/Ah8FfwGBAQ0cAx8CHAGBAQx/AYEBAhwDHwEdH38BAB9/AcICH38BHR9/AQABHwMAAR8afwQAAR0bfwQAAcICG38EAAHCAht/BQAbfwUAARwGAAEcAR8DHAkAAR8EAAEcwQQALBwBgQEFfwIcBX8BgQESHAGBAQV/Ah8FfwGBAQ0cAx8CHAGBAQx/AYEBAhwDHwEdAcwBB38B0QwUfwHRDAF/AR0ffwHCAh9/AR0ffwEAAR8DAAEcGn8EAAEdG38EAAEdG38EAAHCAht/BAABHRt/BAABHQEfBwACHAsAAR/GBAAsHAGBAQV/AhwFfwGBARIcAYEBBX8CHwV/AYEBDRwDHwIcAYgBDH8BgQECHAMfAR0ffwEdH38BHR9/AR0ffwEAAR8DAAEcGn8FABt/BAABHRt/BAABHRt/BAABHRt/BAABHQEfARwGAAEcCwACHMYEACwcAYEBDH8BgQESHAGIAQx/AYgBEhwBiAEMfwGBAQUcAR0ffwEdH38BHR9/AQAffwEAAR8DAAEfGn8FABt/BQAbfwQAAR0bfwQAAR0bfwUABBwEAAEfCgAEHMUEACwcAYEBDH8BgQESHAGBAQx/AYgBEhwBiAEMfwGIAQUcAcICH38BHR9/AQAffwEABX8BuxMZfwEAAR8CHAEAAR8BxxMZfwQAAR0bfwUAG38EAAEdG38FABt/BQABHwQcAwABHwIcCAACHAEfAhzEBAAsHAGBAQx/AYEBEhwBgQEMfwGBAQUcAR0MHAGBAQx/AYgBBRwBwgIffwHCAh9/AQAffwEAH38BAAEfAxwBHxp/BAABHRt/BAABHRt/BAABHRt/BQACvQcZfwQAAR0BHwQcAgABHAEfAxwGAAMcAR8CHMUEACscBIEBBn8CiAECgQESHAGBAQKIAQh/A4EBBRwBHQwcAoEBCn8CgQEFHAEdAR8DfwEfGn8BHQGBAQN/AYEBGn8BHQGBAQN/AYEBGn8BAAEfA38BHxp/AQAHHwEcCB8CHAQfARwEHwIcAR8BHAQAAR0BHwd/AR8MfwEfBX8EAAEdAYEBB38BgQEMfwGBAQV/BAABHQGBAQG9BwZ/AYEBDH8BgQEFfwQAAR0BHwK9BwV/AR8MfwEfBX8EAAEdBB8CHAYfARwCHwMcBx8CHMIEAC8cBn8ZHAh/CBwBHQ4cCn8HHAMdAgAbfwQdAQAbfwIdAQACHRt/BAABHRt/BQABHwIcBAABHAEfBBwIAAEfDgABHQLCAgQAAh0CwgICHQMABx0JAAIdAsICAR0BAAgdAwABHQLCAgMdBAABHQMAAx0CAAQdAgADHQLCAgMdAcICAgACHQQABh0DAAMdBQACHQLCAgIdBAABHQQABh0EAAIdBQAGHQQAAR3CBAAeHAEAEBwGfxkcCH8XHAp/BxwFABt/BAABwgIbfwQAAcICG38EAAEdG38FAAEfAxwEAAEfAhwIAAIcAR/oBQAdHAEAEBwGfxkcCH8XHAp/BxwEAAEdG38EAAEdG38EAAHCAht/BQAbfwUAAR8DHAQAAR8JAAMcAR8DAAIc5gUAGhwCAAwcDIEBFBwMgQEUHAwfBhwEAAEdAR8DfwHPAQN/AR8MfwEfBX8EAAEdAYEBB38BgQEMfwGBAQV/BQABgQEHfwGBAQx/AYEBBX8FAAEfB38BHwx/AR8FfwUAGx+EBgAcHAEAJxwGHQEcAh0LHAMdARwEAAIdAcICBAADHQLCAgIdBAAEHQQAAh0EAAQdAgAEHQHCAgQdAgAEHQQAAx0FAAQdAsICBAADHQLCAgQdAwAFHQYAAh0CwgIGAAgdAgABHQHCAgQdCQACHQQAAx0HAAId5V0A")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Ii.d)("IAAEHBwABxwZAAEdBxwbAAEdHgACHRwAAR0BAAIdHAAEHZwGAAIcHgAGHBoACBwYAAgcGAACfwEfAR0cAAJ/AYEBAR0cAAJ/AYEBAR0cAAJ/AR8dAAMf/QUABRwbAAccGQAIHBgAAxwBHQQcGAADfwEdHAADfwEdHAADfx0AA38dAAIcAR/9BQAGHBoABxwZAAgcGAADHAEdBBwYAAN/AR0cAAN/AR0cAAN/AR0cAAN/HQACHAEf/QUABhwaAAgcGAAIHBgABBwCHQIcGAADfwIAAx0YAAN/AQAEHRgAA38CwgIDHRgAA38FHRkAARwBHx0ABB0cAAHCAgMdHgACHR8AAR0fAAEd3AQABhwaAAgcGAAIHBgACBwYAAJ/AR8DfwEfAR0YAAJ/AYEBA38BgQEBHRgAAn8BgQEDfwGBAQEdGAACfwEfA38BHwEdGAAHHxkAAn8BHwEdHAACfwGBAQEdHAACfwGBAQEdHAABfwG9BwEfAR0cAAMfAR3cBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/GQAHfwEdGAAHfwEdGAACfwEfAxwBHxkAA38BHRwAA38BHRwAAn8BvQcBHRwAAX8CvQcBHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/GQAHfxkAB38BHRgAAX8BvRMFfwEdGAABfwHJEwEfAQACHAEfAR0YAAN/AR0cAAN/AR0cAAN/AR0cAAJ/Ab0HAR0cAAIcAR8BHdwEAAccGQAIHBgACBwYAAccAR0YAAd/GQAHfwEdGAAHfwHCAhgAB38BHRgAAn8BHAMAAR8BHRgAA38dAAN/AR0cAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAHHAEdGAAHfwEdGAAHfwHCAhgAB38BwgIYAAd/GQACfwEcAwABHwEdGAADfx0AA38dAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAIHBgABn8BzgEBHRgAB38BwgIYAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfx0AA38BHRwAA38BHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfwEdHAADfwEdHAADfwEdHgABHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/AR0YAAd/GQACfwEfAQACHAEfGQADfwEdHAADfwEdHAADfwEdHAADfx8AAR/dBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/AR0YAAd/AR0YAAF/Ab0TBX8BwgIYAAF/AckTAR8DHAEfGQADfwHCAhwAA38BHRwAA38dAAN/HwABH90EAAccGQAIHBgACBwYAAgcGAAHfxkAB38ZAAd/AR0YAAd/AcICGAACfwEfAxwBHxkAA38BwgIcAAN/AcICHAADfx0AA38eAAEcAR/dBAAGHBoACBwYAAgcGAAIHBgAAn8BHwN/AR8ZAAJ/AYEBA38BgQEZAAJ/AYEBA38BgQEBHRgAAn8BHwN/AR8BHRgABx8ZAAJ/AR8BHRwAAn8BgQEBHRwAAn8BgQEBHRwAAn8BHx0AAx/dBAAGHBoACBwYAAgcGAAIHBgAA38BAALCAgEdGQADfwEAAR0BwgICHRgAA38FHRgAA38CHRwAARwBHz0AAR0CAAEdHAAEHRwAAR0BwgICHRwABB3cBAAGHBoABxwZAAgcGAAIHBgAA38dAAN/AR0cAAN/AR0cAAN/AR0cAAIcAR/9BQAFHBsABxwZAAgcGAAIHBgAA38BHRwAA38BHRwAA38BwgIcAAN/AcICHAACHAEf/QUAAhweAAYcGgAIHBgACBwYAAJ/AR8BHRwAAn8BgQEBHRwAAX8BvQcBgQEBHRwAAr0HAR8BHRwAAx+dBgAEHBwABxwZAAEcAx0EHBgAAsICAh0cAAEdAcICAh0cAAEdAgABHbxeAA==")
            }]),
            dungeonDraugrMedium1: zi("dungeonDraugrMedium1", {
              x: 27,
              y: 14,
              z: 27
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Ii.d)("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")
            }]),
            dungeonDraugrSmall1: zi("dungeonDraugrSmall1", {
              x: 11,
              y: 7,
              z: 11
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Ii.d)("AgAGHBoAAsICBgABHRYAAh0CwgICAAIdAQABHRUABR0BAAMdFwADHQMAAh0BwgIBHRYAAR0FAAEdAsICAR0dAAMdtwYACRwXAAEfB38BHwEdFQABHQGBAQd/AYEBAR0VAAEdAYEBB38BgQEBHRUAAR0BgQEHfwGBAQEdFQABHQGBAQd/AYEBFgABHQUfAhwCHwEdtgYACRwBHRYACX8BHRUAAR0JfwEdFQABHQG9Bwh/AcICFQABHQG9Bwh/AR0VAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYAChwBHRYACX8BHRUAAcICCX8BHRUAAcICCX8BwgIVAAEdAb0HCH8BwgIVAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYABBwDHwMcAR0WAAl/AR0WAAl/FgABwgIJfxYAAR0JfwHCAhYACX8BHRYAAR8BHAYAAR8BHbUGAAQcAx8EHBYABH8B0QwEfxcACX8XAAl/FwAJfxcACX8XAAEfBwABHLYGAAQcAx8EHBUAAR0JfwEdFQABHQl/AR0WAAl/FwAJfxcACX8XAAEfBgACHLYGAAEdCRwBHRUAAR0BzAEIfwHCAhUAAR0JfwEdFQABHQl/FwAJfwEdFgAJfwEdFgABHAQAAxwBHwEdtgYACRwBHRUAAcICCX8BwgIVAAEdCX8WAAEdCX8XAAh/Ab0HAR0WAAl/AR0WAAEfAwAEHAEfAR22BgAJHBYAAR0BHwd/AR8WAAEdAYEBB38BgQEXAAGBAQd/AYEBFwABgQEHfwGBARYAAR0BgQEHfwGBAQEdFQABHQYfARwCHwEdtwYAAx0DHBgABR0FAAEdFQADHQLCAgIAAh0ZAALCAgIABB0cAAIdAcICAR0WAAEdBQABHQLCAhcAAh0FAAMdtq4BAA==")
            }]),
            dungeonMagmaLarge1: zi("dungeonMagmaLarge1", {
              x: 40,
              y: 23,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Ii.d)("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AdMLAtcDAdMLBdcDAhwFABl/BAAdfwMAHX8CAB9/AQAffwIAHn8CAB5/AgAefwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwYAGn8KABR/xQIAChwG1wMDHATXAwYcAQAJHAHXAwEAAdEDBtMLA9cDBNMLAdcDAQAC1wMLHAHXAxTTCwHXAwocAdcDFNMLAdcDChwB1wMU0wsB1wMLHAbXAwPTCwLXAwHTCwjXAwIcAwAJfwHRDA5/AdEMAn8EABx/BAAcfwQAHn8CAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BgAafwoAB38FAAh/xQIADBwC1wMPHAEAChwB1wMCAAHXAwLTCwzXAw0cAdcDEtMLAdcDCxwB1wMT0wsB1wMLHAHXAxTTCwHXAwscFNcDAhwDABt/BAAcfwQAHH8EAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BQAbfwYAGn8KAAV/CQAGf8UCAB0cAQALHAbXAwUcBdcDDxwB1wMG0wsF1wMF0wsB1wMNHALXAwfTCwPXAwfTCwHXAwwcAdcDEtMLAdcDDRwS1wMDHAMAGn8GABp/BgAafwUAHn8CAB5/AwAdfwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwQAHH8FABt/BgALfwMADH8LAAN/CwAFf8UCAB0cAQANHALXAxwcAtcDAtMLAtcDBRwF1wMQHAHXAwTTCwLXAwMcAtcDA9MLAtcDDhwC1wME0wsG1wME0wsC1wMQHATXAwYcBNcDBRwEAA9/BAAEfwkAEH8CAAV/CAAZfwcAHX8DAB1/AwAdfwMAHX8EABx/BAAcfwQAHH8EABx/BAAcfwUADn8CAAt/BQANfwQACn8GAAp/CAAIfxoAA3/GAgAdHAEALRwC1wMdHATXAwccA9cDEhwF1wMFHATXAyUcBQANfxIADn8SAA9/EQAcfwQAHH8EABx/BAAcfwQAHH8EAA9/AgALfwQAD38DAAp/BQANfwQACn8FAA1/BAAKfwUADH8GAAl/BQAMfwYACX8HAAl/CQAHf+ACAA==")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Ii.d)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Ii.d)("AwAdHAEAnwEcBQAJfwQABBwPAA1/BBwPAA1/BBwPAA1/BBwKfwQAD38DHAp/BAAPfwMcCn8EAA9/AhwBAAp/BQANfwQACn8FAA1/BAAKfwUADX8EAAp/BQANfwQACn8GAAt/BgAJfwYAC38GAAl/BgAKfwcACX8JAAZ/CgAHf+QCABwcAQCfARwGAAF/Ac8BBX8FAAQcDwANfwQcDwANfwQcDwANfwQcCn8FAA1/BBwKfwUADX8EHAp/BQANfwEAAhwBAAp/BQANfwQACn8FAA1/BAAKfwYADH8EAAp/BgALfwUACn8GAAt/BgAJfwcACn8GAAl/CAAIfwcACX8LAAN/DAAEf+YCABwcAgCeARwIAAN/BwAEHBEAC38EHBAADH8EHBAADH8EHAp/BgAMfwQcCn8GAAx/AxwLfwYADH8BAAIcC38HAAt/AwALfwcAC38EAAp/BwALfwQACn8IAAl/BQAKfwgACX8FAAp/CQAHfwcACX8KAAZ/CAAIf4UDABscAgAeHAEAfxwSAAQcEwAHfwIABBwTAAl/BBwSAAp/AxwLfwgACn8DHAt/CAALfwIcC38IAAt/AgALfwgAC38CAAt/CQAKfwIAC38JAAl/AwALfwkACX8DAAt/CgAHfwUACn8LAAN/CQAIfxsAA3+KAwAZHAIAHhwCAH4cLAADfxwACX8XABN/DAAUfwwAFH8MABV/CwAVfwwAFH8MABN/DgAHfwIACX8PAAN/BgAHfxsABH/HAwAdHAIAfhwuAAF/HwAFfxoADn8SAA9/EQAPfxEAD38SAA1/EwANfxQAC38XAAJ/AgADf40EABscAgAeHAIAHhwBAD8cTwAEfxwACX8XAAl/FwAIfxkAB38bAAR/kAUAGhwDAB0cAQAfHAEAHxzAxgEA")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Ii.d)("BRwbAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AA38dAAN/HQADfx0AA38dAAN/HQACfx4AAn8eAAJ/ngMABBwcAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/ngMABBwcAAccGQAHHBkACBwYAAgcGAAIHHgAAX8fAAF/HwACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgABfx8AAX+/AwADHB0ABhwaAAccGQAIHBgACBwYAAgceAABfx8AAX8fAAF/HwABfx8AAX8fAAF/HwABf58EAAEcHwAGHBoABxwZAAgcGAAIHBgACBz4BgAFHBsABxwZAAccGQAIHBgACBz4BgACHB4ABBwcAAYcGgAIHBgACByYBwADHB0ABhwaAAYcGgAHHNnGAQA=")
            }])
          },
          di = {
            treeMapleLarge1: {
              schematic: Si.treeMapleLarge1,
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
              schematic: Si.treeMapleLarge2,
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
              schematic: Si.treeSpectralLarge1,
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
              schematic: Si.treeSpectralLarge2,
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
              schematic: Si.treePineLarge1,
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
              schematic: Si.treePineLarge2,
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
              schematic: Si.treeJungleLarge1,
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
              schematic: Si.treeJungleLarge2,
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
              schematic: Si.treePalmLarge1,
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
              schematic: Si.treePalmLarge2,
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
              schematic: Di.rockSnowLarge1,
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
              schematic: Di.rockSnowLarge2,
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
              schematic: Di.rockSnowLarge3,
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
              schematic: Di.rockJungleLarge1,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 2
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 4,
                localZ: 13,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 2
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 16,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 2
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 22,
                localY: 4,
                localZ: 9,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 2
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge2: {
              schematic: Di.rockJungleLarge2,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge3: {
              schematic: Di.rockJungleLarge3,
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
              schematic: Di.rockJungleLarge4,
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
              schematic: Di.rockJungleLarge5,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge6: {
              schematic: Di.rockJungleLarge6,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            ruinSnowSmall1: {
              schematic: Xi.ruinSnowSmall1,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 6,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 2
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 2,
                localZ: 6,
                mobTypeDistribution: new Qi.h([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall2: {
              schematic: Xi.ruinSnowSmall2,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 2
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 9,
                localZ: 8,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 2
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 2,
                localY: 4,
                localZ: 8,
                mobTypeDistribution: new Qi.h([{
                  value: "Frost Golem",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall3: {
              schematic: Xi.ruinSnowSmall3,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 10,
                localY: 7,
                localZ: 5,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 2
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 2,
                localZ: 5,
                mobTypeDistribution: new Qi.h([{
                  value: "Frost Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall4: {
              schematic: Xi.ruinSnowSmall4,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 2
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new Qi.h([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium1: {
              schematic: Xi.ruinSnowMedium1,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 2
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 4,
                localZ: 21,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 2
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 6,
                localZ: 8,
                mobTypeDistribution: new Qi.h([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium2: {
              schematic: Xi.ruinSnowMedium2,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 6,
                localZ: 3,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 6,
                localZ: 13,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 15,
                localY: 2,
                localZ: 8,
                mobTypeDistribution: new Qi.h([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge1: {
              schematic: Xi.ruinSnowLarge1,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 21,
                localY: 20,
                localZ: 27,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 21,
                localY: 20,
                localZ: 14,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge2: {
              schematic: Xi.ruinSnowLarge2,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 27,
                localZ: 2,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 16,
                localY: 25,
                localZ: 9,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall1: {
              schematic: Xi.ruinStoneSmall1,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 0,
                localZ: 4,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 2
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 6,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall2: {
              schematic: Xi.ruinStoneSmall2,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 1,
                localZ: 4,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 6,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 2
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall3: {
              schematic: Xi.ruinStoneSmall3,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 0,
                localZ: 4,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 2
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 1,
                localZ: 4,
                mobTypeDistribution: new Qi.h([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall4: {
              schematic: Xi.ruinStoneSmall4,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 0,
                localZ: 1,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 2
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 1,
                localY: 2,
                localZ: 2,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall5: {
              schematic: Xi.ruinStoneSmall5,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 7,
                localZ: 7,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 2
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 6,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 7,
                localZ: 5,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall6: {
              schematic: Xi.ruinStoneSmall6,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 2
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 8,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 2
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 7,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium1: {
              schematic: Xi.ruinStoneMedium1,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 2,
                localZ: 5,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 9,
                localZ: 13,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium2: {
              schematic: Xi.ruinStoneMedium2,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 16,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 0,
                localZ: 9,
                mobTypeDistribution: new Qi.h([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 7,
                localZ: 10,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium3: {
              schematic: Xi.ruinStoneMedium3,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 5,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 6,
                localZ: 25,
                mobTypeDistribution: new Qi.h([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium4: {
              schematic: Xi.ruinStoneMedium4,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }])
              }, {
                localX: 3,
                localY: 1,
                localZ: 10,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 6,
                localZ: 19,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium5: {
              schematic: Xi.ruinStoneMedium5,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 4,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium6: {
              schematic: Xi.ruinStoneMedium6,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 3,
                localZ: 20,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 12,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 9,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 16,
                mobTypeDistribution: new Qi.h([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium7: {
              schematic: Xi.ruinStoneMedium7,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 18,
                localZ: 9,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 5,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium8: {
              schematic: Xi.ruinStoneMedium8,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 6,
                localY: 14,
                localZ: 4,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 2,
                localZ: 2,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.RARE,
                  weight: 1
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new Qi.h([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium9: {
              schematic: Xi.ruinStoneMedium9,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 2,
                localZ: 11,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 1,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 2,
                localZ: 3,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 2,
                localZ: 9,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium10: {
              schematic: Xi.ruinStoneMedium10,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 11,
                localZ: 13,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 23,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 19,
                localZ: 23,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.RARE,
                  weight: 1
                }, {
                  value: Ri.f.EPIC,
                  weight: 2
                }, {
                  value: Ri.f.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 15,
                localZ: 23,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 20,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 3,
                localZ: 2,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium11: {
              schematic: Xi.ruinStoneMedium11,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 11,
                localZ: 14,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 14,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 16,
                localZ: 15,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 1,
                localZ: 14,
                mobTypeDistribution: new Qi.h([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge1: {
              schematic: Xi.ruinStoneLarge1,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 2
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 13,
                localZ: 11,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 22,
                localZ: 19,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.RARE,
                  weight: 1
                }, {
                  value: Ri.f.EPIC,
                  weight: 2
                }, {
                  value: Ri.f.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 18,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.RARE,
                  weight: 1
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 22,
                localZ: 17,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 14,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 16,
                localZ: 14,
                mobTypeDistribution: new Qi.h([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge2: {
              schematic: Xi.ruinStoneLarge2,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 2
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 13,
                localZ: 21,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 2
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 22,
                localZ: 22,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 23,
                localZ: 30,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 20,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.EPIC,
                  weight: 1
                }, {
                  value: Ri.f.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 11,
                localZ: 26,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.RARE,
                  weight: 1
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 25,
                localZ: 26,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 16,
                localZ: 24,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 2,
                localZ: 26,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 7,
                localZ: 8,
                mobTypeDistribution: new Qi.h([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge3: {
              schematic: Xi.ruinStoneLarge3,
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
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 24,
                localZ: 31,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.EPIC,
                  weight: 1
                }, {
                  value: Ri.f.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 13,
                localZ: 5,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 15,
                localZ: 20,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 1,
                localZ: 22,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 32,
                localY: 2,
                localZ: 23,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 17,
                localY: 2,
                localZ: 13,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 30,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 15,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 25,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 24,
                localZ: 31,
                mobTypeDistribution: new Qi.h([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            dungeonDraugrSmall1: {
              schematic: Yi.dungeonDraugrSmall1,
              groundingPoints: "centre",
              groundingRadius: 4,
              clearingRadiusSquared: 0,
              undergroundYInterval: {
                uu: -15,
                iu: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 7,
                localY: 1,
                localZ: 1,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.COMMON,
                  weight: 1
                }, {
                  value: Ri.f.UNCOMMON,
                  weight: 2
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new Qi.h([{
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
              schematic: Yi.dungeonDraugrMedium1,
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
                uu: -40,
                iu: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 1,
                localZ: 8,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 1,
                localZ: 18,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 13,
                localY: 1,
                localZ: 13,
                mobTypeDistribution: new Qi.h([{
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
              schematic: Yi.dungeonDraugrLarge1,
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
                uu: -60,
                iu: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 1,
                localY: 4,
                localZ: 30,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }, {
                  value: Ri.f.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 1,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }, {
                  value: Ri.f.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 4,
                localZ: 9,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 38,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 2
                }, {
                  value: Ri.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 10,
                localY: 4,
                localZ: 9,
                mobTypeDistribution: new Qi.h([{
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
                mobTypeDistribution: new Qi.h([{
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
              schematic: Yi.dungeonMagmaLarge1,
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
                uu: -70,
                iu: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 6,
                localZ: 32,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 33,
                localY: 6,
                localZ: 7,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.UNCOMMON,
                  weight: 1
                }, {
                  value: Ri.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 6,
                localZ: 20,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.EPIC,
                  weight: 2
                }, {
                  value: Ri.f.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 6,
                localZ: 18,
                qualityDistribution: new Qi.h([{
                  value: Ri.f.EPIC,
                  weight: 2
                }, {
                  value: Ri.f.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 12,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new Qi.h([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new Qi.h([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new Qi.h([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new Qi.h([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }]
            }
          },
          si = [{
            wi: "ruinStoneSmall1",
            frequency: .15
          }, {
            wi: "ruinStoneSmall2",
            frequency: .15
          }, {
            wi: "ruinStoneSmall3",
            frequency: .15
          }, {
            wi: "ruinStoneSmall4",
            frequency: .15
          }, {
            wi: "ruinStoneMedium1",
            frequency: .15
          }, {
            wi: "ruinStoneSmall5",
            frequency: .15
          }, {
            wi: "ruinStoneSmall6",
            frequency: .15
          }, {
            wi: "ruinStoneMedium2",
            frequency: .15
          }, {
            wi: "ruinStoneMedium3",
            frequency: .15
          }, {
            wi: "ruinStoneMedium4",
            frequency: .15
          }, {
            wi: "ruinStoneMedium5",
            frequency: .15
          }, {
            wi: "ruinStoneMedium6",
            frequency: .15
          }, {
            wi: "ruinStoneMedium7",
            frequency: .15
          }, {
            wi: "ruinStoneMedium8",
            frequency: .15
          }, {
            wi: "ruinStoneMedium9",
            frequency: .15
          }, {
            wi: "ruinStoneMedium10",
            frequency: .15
          }, {
            wi: "ruinStoneMedium11",
            frequency: .15
          }, {
            wi: "ruinStoneLarge1",
            frequency: .15
          }, {
            wi: "ruinStoneLarge2",
            frequency: .15
          }, {
            wi: "ruinStoneLarge3",
            frequency: .15
          }],
          Oi = [{
            wi: "treeMapleLarge1",
            frequency: 1
          }, {
            wi: "treeMapleLarge2",
            frequency: 1.5
          }],
          ti = {
            ruins: [{
              wi: "ruinStoneSmall1",
              frequency: .3
            }, {
              wi: "ruinStoneSmall2",
              frequency: .3
            }, {
              wi: "ruinStoneSmall3",
              frequency: .3
            }, {
              wi: "ruinStoneSmall4",
              frequency: .3
            }, {
              wi: "ruinStoneMedium1",
              frequency: .3
            }, {
              wi: "ruinStoneSmall5",
              frequency: .3
            }, {
              wi: "ruinStoneSmall6",
              frequency: .3
            }, {
              wi: "ruinStoneMedium2",
              frequency: .3
            }, {
              wi: "ruinStoneMedium3",
              frequency: .3
            }, {
              wi: "ruinStoneMedium4",
              frequency: .3
            }, {
              wi: "ruinStoneMedium5",
              frequency: .3
            }, {
              wi: "ruinStoneMedium6",
              frequency: .3
            }, {
              wi: "ruinStoneMedium7",
              frequency: .3
            }, {
              wi: "ruinStoneMedium8",
              frequency: .3
            }, {
              wi: "ruinStoneMedium9",
              frequency: .3
            }, {
              wi: "ruinStoneMedium10",
              frequency: .3
            }, {
              wi: "ruinStoneMedium11",
              frequency: .3
            }, {
              wi: "ruinStoneLarge1",
              frequency: .3
            }, {
              wi: "ruinStoneLarge2",
              frequency: .3
            }, {
              wi: "ruinStoneLarge3",
              frequency: .3
            }],
            trees: [{
              wi: "treeMapleLarge1",
              frequency: 2
            }, {
              wi: "treeMapleLarge2",
              frequency: 3
            }]
          },
          Ti = {
            ruins: ti.ruins,
            trees: [{
              wi: "treePineLarge1",
              frequency: 5
            }, {
              wi: "treePineLarge2",
              frequency: 5
            }]
          },
          qi = [{
            wi: "dungeonDraugrSmall1",
            frequency: 45
          }, {
            wi: "dungeonDraugrMedium1",
            frequency: 10
          }, {
            wi: "dungeonDraugrLarge1",
            frequency: 10
          }, {
            wi: "dungeonMagmaLarge1",
            frequency: 25
          }],
          gi = si.map((ii => {
            let {
              wi: ui
            } = ii;
            return ui
          }));

        function ri(ii) {
          for (var ui = arguments.length, Ui = new Array(ui > 1 ? ui - 1 : 0), ei = 1; ei < ui; ei++) Ui[ei - 1] = arguments[ei];
          return ki(ii, Ui.flat().map((ii => {
            let {
              wi: ui,
              frequency: Ui
            } = ii;
            return {
              prefab: ui,
              frequency: Ui
            }
          })))
        }

        function ki(ii, ui) {
          let Ui = 0;
          for (const ei of ui) Ui += ei.frequency;
          if (Ui > 100) throw new Error(`Total frequency of prefabs exceeds 100: ${Ui}`);
          return {
            density: ii,
            frequencyParams: {
              noPrefabFrequency: 100 - Ui,
              prefabFrequencies: ui
            }
          }
        }
        class ji {
          constructor(ii, ui, Ui, ei, Ri) {
            let {
              oreGenerator: Wi
            } = Ri, li = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
            this.minDistanceFromOrigin = 0, this.offsettedHeight = -5, this.topsoilBlockType = void 0, this.lowsoilBlockType = void 0, this.topwaterBlockType = void 0, this.blockMetadata = void 0, this.HS = void 0, this.treeMinDist = 5, this.hasScatteredLakes = !1, this._heightmapSimplex = void 0, this.worldGenerator = void 0, this.oreGenerator = void 0, this.floraGenerator = void 0, this.maxCactusHeight = 4, this.grassChance = .0225, this.tallGrassChance = .0025, this.cornChance = 0, this.spectralGrassChance = 0, this.pineGrassChance = 0, this.pineFernChance = 0, this.jungleTallGrassChance = 0, this.catnipChance = 0, this.autumnFernChance = 0, this.maxFloraHeight = this.maxCactusHeight, this.flowerPatchDistApart = 35, this.defaultFlowerInsidePatchSpawnChance = .5, this.defaultFlowerPatchRadius = 3, this.poppyChance = 100, this.daisyChance = 100, this.pinkTulipChance = 100, this.cactusChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.bluebellChance = 0, this.alliumChance = 0, this.fallenMapleLeavesChance = 0, this.fallenCherryLeavesChance = 0, this.melonChance = 0, this.watermelonChance = 0, this.pumpkinChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cottonChance = 0, this.chiliPepperChance = 0, this.lavaChiliPepperChance = 0, this.shadowRoseChance = 0, this.fallenPineConeChance = 0, this.mapleTreeChance = 1, this.pineTreeChance = 0, this.plumTreeChance = 0, this.cedarTreeChance = 0, this.aspenTreeChance = 0, this.jungleTreeChance = 0, this.palmTreeChance = 0, this.autumnMapleTreeChance = 0, this.pearTreeChance = 0, this.cherryTreeChance = 0, this.spectralTreeChance = 0, this.mangoTreeChance = 0, this.autumnAspenTreeChance = 0, this.deadTreeChance = 0, this.fallenLogChance = 0, this.waterKept = 1, this.strataDepth = 0, this.maxSurfacePrefabRelief = null, this.key = "base", this.seed = void 0, this.tags = [], this.totalTreeChance = void 0, this.treeChances = void 0, this.prefabDataPerType = void 0, this.HS = ii, this.blockMetadata = ui, this.seed = ei, this.topsoilBlockType = ui["Grass Block"].id, this.lowsoilBlockType = ui.Dirt.id, this.topwaterBlockType = ui.Water.id, this.worldGenerator = Ui, this.oreGenerator = Wi;
            const Gi = Math.ceil(Ui.prefabSize / 2),
              Ii = {
                [mi.k.SURFACE]: li,
                [mi.k.UNDERGROUND]: ri(mi.i.MEDIUM, qi)
              };
            this.prefabDataPerType = Object.fromEntries(Object.values(mi.k).filter((ii => Number.isInteger(ii))).map((ii => Number(ii))).map((ii => {
              const ui = Ii[ii];
              if (!ui || 0 === ui.frequencyParams.prefabFrequencies.length) return [ii, null];
              const {
                density: ei,
                frequencyParams: Ri
              } = ui;
              return [ii, {
                density: ei,
                distribution: new Qi.h([...Ri.noPrefabFrequency > 0 ? [{
                  weight: Ri.noPrefabFrequency,
                  value: null
                }] : [], ...Ri.prefabFrequencies.map((ii => {
                  let {
                    prefab: ui,
                    frequency: ei
                  } = ii;
                  const Ri = "string" === typeof ui ? {
                      ...di[ui],
                      name: ui
                    } : ui,
                    Wi = Ri.name;
                  if ("string" !== typeof ui && Object.hasOwn(di, Wi)) throw new Error(`Prefab definition "${Wi}" has a built-in prefab's name`);
                  const mi = Math.floor(Math.sqrt(Ri.clearingRadiusSquared));
                  if (mi > Gi) throw new Error(`Prefab ${Wi} has clearing radius ${mi} which is greater than the world generator's prefab radius ${Gi}`);
                  if (Ri.groundingRadius > Ui.maxPrefabGroundingRadius) throw new Error(`Prefab ${Wi} has grounding radius ${Ri.groundingRadius} which is greater than the world generator's max prefab grounding radius of ${Ui.maxPrefabGroundingRadius}`);
                  if ("centre" !== Ri.groundingPoints && 0 === Ri.groundingPoints.length) throw new Error(`Prefab ${Wi} has no grounding points`);
                  const li = Ri.schematic.dimensions;
                  if (li.x > Ui.prefabSize || li.y > Ui.prefabSize || li.z > Ui.prefabSize) throw new Error(`Prefab ${Wi} has dimensions ${JSON.stringify(li)} which are too large for the world generator's prefab size of ${Ui.prefabSize}`);
                  return {
                    weight: ei,
                    value: {
                      ...Ri,
                      dimensionX: li.x,
                      dimensionY: li.y,
                      dimensionZ: li.z
                    }
                  }
                }))])
              }]
            })))
          }
          init() {
            this.floraGenerator = new Wi.b(this.blockMetadata, this.HS, `${this.seed}flora`, this.grassChance, this.tallGrassChance, this.cornChance, this.spectralGrassChance, this.pineGrassChance, this.pineFernChance, this.jungleTallGrassChance, this.catnipChance, this.autumnFernChance, {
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
              treeType: Ri.s.Maple,
              chance: this.mapleTreeChance
            }, {
              treeType: Ri.s.Pine,
              chance: this.pineTreeChance
            }, {
              treeType: Ri.s.Plum,
              chance: this.plumTreeChance
            }, {
              treeType: Ri.s.Cedar,
              chance: this.cedarTreeChance
            }, {
              treeType: Ri.s.Aspen,
              chance: this.aspenTreeChance
            }, {
              treeType: Ri.s.Jungle,
              chance: this.jungleTreeChance
            }, {
              treeType: Ri.s.Palm,
              chance: this.palmTreeChance
            }, {
              treeType: Ri.s.AutumnMaple,
              chance: this.autumnMapleTreeChance
            }, {
              treeType: Ri.s.Pear,
              chance: this.pearTreeChance
            }, {
              treeType: Ri.s.Cherry,
              chance: this.cherryTreeChance
            }, {
              treeType: Ri.s.Spectral,
              chance: this.spectralTreeChance
            }, {
              treeType: Ri.s.Mango,
              chance: this.mangoTreeChance
            }, {
              treeType: Ri.s.AutumnAspen,
              chance: this.autumnAspenTreeChance
            }, {
              treeType: Ri.s.Dead,
              chance: this.deadTreeChance
            }, {
              treeType: Ri.s.FallenLog,
              chance: this.fallenLogChance
            }], this.totalTreeChance = 0;
            for (const {
                chance: ii
              }
              of this.treeChances) this.totalTreeChance += ii
          }
          xzId(ii, ui) {
            return `${ii}|${ui}`
          }
          getHeightmapVal(ii, ui) {
            return this.offsettedHeight + this._heightmapSimplex.getOctaves(ii, ui)
          }
          carveGround(ii, ui, Ui) {
            return null
          }
          getTopsoilBlock(ii, ui, Ui) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(ii, ui, Ui, ei) {
            return this.lowsoilBlockType
          }
          getStrataBlock(ii, ui, Ui, ei) {
            return 0
          }
          getDryBedBlock(ii, ui, Ui) {
            return this.getTopsoilBlock(ii, ui, Ui)
          }
          getTotalTreeChance() {
            return this.totalTreeChance
          }
          hasPrefabs(ii, ui) {
            const Ui = this.prefabDataPerType[ii];
            return null !== Ui && Ui.density === ui
          }
          canPlaceSurfacePrefab(ii, ui) {
            return !0
          }
          allowsPrefab(ii, ui, Ui, ei, Ri) {
            return !0
          }
          getRandomPrefab(ii, ui, Ui) {
            const ei = this.prefabDataPerType[ui];
            return null === ei || ei.density !== Ui ? null : ei.distribution.sample(ii)
          }
        }
        class ni extends ji {
          constructor(ii, ui, Ui, Ri, Wi) {
            super(ii, ui, Ui, `${Ri}Desert`, Wi, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null), this.key = "desert", this.grassChance = 0, this.tallGrassChance = 0, this.cactusChance = 6e-4, this.flowerPatchDistApart = 200, this.chiliPepperChance = 30, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.treeMinDist = null, this.topsoilBlockType = ui.Sand.id, this.lowsoilBlockType = ui.Sand.id, this._heightmapSimplex = new ei.f([{
              amplitude: 2,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${Ri}DesertBiomeHeightMap`)
          }
        }
        class Vi extends ni {
          constructor() {
            super(...arguments), this.key = "manyCactusDesert", this.cactusChance = .05
          }
        }
        class Hi extends ni {
          constructor(ii, ui, Ui, Wi, li) {
            super(ii, ui, Ui, Wi, li, ri(mi.i.VERY_HIGH, [{
              wi: "treePalmLarge1",
              frequency: 45
            }, {
              wi: "treePalmLarge2",
              frequency: 45
            }])), this.key = "oasis", this.hasScatteredLakes = !0, this.maxPrefabDistFromLakeEdge = 18, this.tags.push(Ri.c.OASIS), this._heightmapSimplex = new ei.f([{
              amplitude: 1,
              frequency: 1 / 90
            }, {
              amplitude: .5,
              frequency: 1 / 35
            }], `${Wi}OasisBiomeHeightMap`)
          }
          canPlaceSurfacePrefab(ii, ui) {
            return !(this.worldGenerator.getDistToLakeEdge(ii, ui, this.maxPrefabDistFromLakeEdge) > this.maxPrefabDistFromLakeEdge)
          }
        }
        class Ei extends ni {
          constructor(ii, ui, Ui, ei, Ri) {
            super(ii, ui, Ui, `${ei}RedDesert`, Ri), this.key = "redDesert", this.chiliPepperChance = 30, this.lavaChiliPepperChance = 30, this.topsoilBlockType = ui["Red Sand"].id, this.lowsoilBlockType = ui["Red Sand"].id
          }
        }
        class fi extends ji {
          constructor(ii, ui, Ui, Wi, li) {
            super(ii, ui, Ui, `${Wi}Plains`, li, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ri(mi.i.MEDIUM, si, Oi)), this.key = "plains", this.grassChance = .162, this.tallGrassChance = .016, this.flowerPatchDistApart = 20, this.forgetMeNotChance = 100, this.whiteTulipChance = 100, this.orangeTulipChance = 100, this.redTulipChance = 100, this.dandelionChance = 100, this.alliumChance = 100, this.watermelonChance = 20, this.cottonChance = 30, this.tags.push(Ri.c.PLAINS), this.topsoilBlockType = ui["Grass Block"].id, this.lowsoilBlockType = ui.Dirt.id, this.treeMinDist = 75, this._heightmapSimplex = new ei.f([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${Wi}PlainsBiomeHeightMap`)
          }
        }
        class Ni extends fi {
          constructor() {
            super(...arguments), this.key = "tallGrassPlains", this.grassChance = .06, this.tallGrassChance = .12
          }
        }
        class yi extends fi {
          constructor(ii, ui, Ui, ei, Ri) {
            super(ii, ui, Ui, ei, Ri, ri(mi.i.MEDIUM, [{
              wi: "treeMapleLarge1",
              frequency: 6
            }, {
              wi: "treeMapleLarge2",
              frequency: 9
            }])), this.key = "meadowPlains", this.grassChance = .12, this.tallGrassChance = .24, this.cornChance = 25e-5, this.flowerPatchDistApart = 5
          }
        }
        class Ki extends fi {
          constructor(ii, ui, Ui, ei, Ri) {
            super(ii, ui, Ui, ei, Ri, ri(mi.i.MEDIUM, Oi)), this.key = "snowyPlains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 9e-4, this.tallGrassChance = 1e-4, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 10, this.cottonChance = 0, this.topsoilBlockType = ui.Snow.id, this.topwaterBlockType = ui.Ice.id
          }
        }
        class ci extends ji {
          constructor(ii, ui, Ui, Ri, Wi) {
            super(ii, ui, Ui, `${Ri}Forest`, Wi, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ri(mi.i.MEDIUM, ti.ruins, ti.trees)), this.key = "forest", this.mapleTreeChance = 15, this.aspenTreeChance = 1, this.flowerPatchDistApart = 28, this.redMushroomChance = 8, this.brownMushroomChance = 8, this.fatRedMushroomChance = 8, this.fatBrownMushroomChance = 8, this.melonChance = 30, this.topsoilBlockType = ui["Grass Block"].id, this.lowsoilBlockType = ui.Dirt.id, this.treeMinDist = 6, this._heightmapSimplex = new ei.f([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${Ri}ForestBiomeHeightMap`)
          }
        }
        class oi extends ci {
          constructor() {
            super(...arguments), this.key = "plumForest", this.pumpkinChance = 30, this.melonChance = 0, this.aspenTreeChance = 0, this.plumTreeChance = 1
          }
        }
        class Fi extends ci {
          constructor() {
            super(...arguments), this.key = "pearForest", this.melonChance = 30, this.aspenTreeChance = 0, this.pearTreeChance = 1
          }
        }
        class xi extends ci {
          constructor(ii, ui, Ui, ei, Wi) {
            super(ii, ui, Ui, ei, Wi, ri(mi.i.MEDIUM, ti.ruins)), this.key = "autumnForest", this.flowerPatchDistApart = 13, this.fallenMapleLeavesChance = 800, this.pumpkinChance = 30, this.melonChance = 0, this.autumnFernChance = .01, this.autumnMapleTreeChance = 15, this.autumnAspenTreeChance = 1, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.tags.push(Ri.c.AUTUMN)
          }
        }
        class ai extends ci {
          constructor(ii, ui, Ui, ei, Ri) {
            super(ii, ui, Ui, ei, Ri, ri(mi.i.HIGH, [{
              wi: "treeJungleLarge1",
              frequency: 20
            }, {
              wi: "treeJungleLarge2",
              frequency: 20
            }, {
              wi: "rockJungleLarge1",
              frequency: 8
            }, {
              wi: "rockJungleLarge2",
              frequency: 8
            }, {
              wi: "rockJungleLarge3",
              frequency: 8
            }, {
              wi: "rockJungleLarge4",
              frequency: 8
            }, {
              wi: "rockJungleLarge5",
              frequency: 8
            }, {
              wi: "rockJungleLarge6",
              frequency: 8
            }])), this.key = "jungleForest", this.minDistanceFromOrigin = 200, this.grassChance = .01, this.tallGrassChance = .02, this.jungleTallGrassChance = .04, this.catnipChance = .02, this.flowerPatchDistApart = 12, this.melonChance = 0, this.fatRedMushroomChance = 12, this.fatBrownMushroomChance = 12, this.aspenTreeChance = 0, this.mapleTreeChance = 0, this.jungleTreeChance = 10, this.palmTreeChance = 2, this.mangoTreeChance = 2, this.topsoilBlockType = ui["Jungle Grass Block"].id
          }
        }
        class Ai extends ci {
          constructor(ii, ui, Ui, ei, Ri) {
            super(ii, ui, Ui, ei, Ri, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ri(mi.i.MEDIUM, Ti.ruins, Ti.trees)), this.key = "pineForest", this.minDistanceFromOrigin = 200, this.grassChance = 0, this.tallGrassChance = 0, this.pineGrassChance = .02, this.pineFernChance = .01, this.flowerPatchDistApart = 15, this.melonChance = 0, this.fallenPineConeChance = 250, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.pineTreeChance = 15, this.cedarTreeChance = 1, this.cranberryChance = 1, this.topsoilBlockType = ui["Pine Grass Block"].id
          }
        }
        class Mi extends Ai {
          constructor(ii, ui, Ui, ei, Ri) {
            super(ii, ui, Ui, ei, Ri), this.key = "snowyPineForest", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cranberryChance = 10, this.fallenPineConeChance = 5, this.pineGrassChance = .004, this.pineFernChance = .001, this.topsoilBlockType = ui.Snow.id, this.topwaterBlockType = ui.Ice.id
          }
        }
        class bi extends ci {
          constructor(ii, ui, Ui, ei, Ri) {
            super(ii, ui, Ui, `${ei}Blue`, Ri), this.key = "bluebellForest", this.bluebellChance = 10, this.melonChance = 0, this.flowerPatchDistApart = 12, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class Ji extends ci {
          constructor(ii, ui, Ui, ei, Ri) {
            super(ii, ui, Ui, ei, Ri, ri(mi.i.MEDIUM, ti.trees)), this.key = "cherryForest", this.mapleTreeChance = 1, this.aspenTreeChance = 1, this.cherryTreeChance = 15, this.flowerPatchDistApart = 12, this.defaultFlowerInsidePatchSpawnChance = .4, this.defaultFlowerPatchRadius = 10, this.fallenCherryLeavesChance = 500, this.melonChance = 0, this.poppyChance = 0, this.daisyChance = 50, this.pinkTulipChance = 150, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class wi extends ji {
          constructor(ii, ui, Ui, Ri, Wi) {
            super(ii, ui, Ui, `${Ri}RollingHills`, Wi), this.key = "rollingHills", this.riceChance = 30, this.topsoilBlockType = ui["Grass Block"].id, this.treeMinDist = 25, this.offsettedHeight = 20, this._heightmapSimplex = new ei.f([{
              amplitude: 20,
              frequency: .005
            }, {
              amplitude: 4,
              frequency: 1 / 70
            }], `${Ri}RollingHillsBiomeHeightMap`)
          }
        }
        class Bi extends ji {
          constructor(ii, ui, Ui, Ri, Wi) {
            super(ii, ui, Ui, `${Ri}SnowyMountains`, Wi), this.key = "snowyMountains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.ridgedNoiseAmplitude = void 0, this.ridgedNoiseOctave1 = void 0, this.ridgedNoiseOctave2 = void 0, this.nonRidgedNoise = void 0, this.treeMinDist = 50, this.offsettedHeight = 0, this.ridgedNoiseOctave1 = new ei.f([{
              amplitude: 80,
              frequency: .005
            }], `${Ri}SnowyMountainsBiomeRidgedNoise`), this.ridgedNoiseOctave2 = new ei.f([{
              amplitude: 20,
              frequency: 1 / 120
            }], `${Ri}SnowyMountainsBiomeRidgedNoiseOctave2`), this.nonRidgedNoise = new ei.f([{
              amplitude: 8,
              frequency: 1 / 120
            }], `${Ri}SnowyMountainsBiomeNonRidgedNoise`), this.ridgedNoiseAmplitude = (0, ei.t)(this.ridgedNoiseOctave1) + (0, ei.t)(this.ridgedNoiseOctave2)
          }
          getHeightmapVal(ii, ui) {
            const Ui = this.ridgedNoiseAmplitude - Math.abs(this.ridgedNoiseOctave1.getOctaves(ii, ui)) - Math.abs(this.ridgedNoiseOctave2.getOctaves(ii, ui));
            return this.offsettedHeight + Ui + this.nonRidgedNoise.getOctaves(ii, ui)
          }
          getTopsoilBlock(ii, ui, Ui) {
            return ui > 80 ? this.blockMetadata.Snow.id : ui > 60 ? this.blockMetadata.Stone.id : this.blockMetadata["Grass Block"].id
          }
          getLowsoilBlockType(ii, ui, Ui, ei) {
            return ui > 85 && ui >= ei - 2 ? this.blockMetadata.Snow.id : ui > 57 ? this.blockMetadata.Stone.id : ui > 53 ? this.blockMetadata["Rocky Dirt"].id : this.blockMetadata.Dirt.id
          }
        }
        class Li extends fi {
          constructor(ii, ui, Ui, Ri, Wi) {
            super(ii, ui, Ui, Ri, Wi, ri(mi.i.HIGH, [{
              wi: "treeSpectralLarge1",
              frequency: 4
            }, {
              wi: "treeSpectralLarge2",
              frequency: 4
            }, {
              wi: "rockSnowLarge1",
              frequency: 18
            }, {
              wi: "rockSnowLarge2",
              frequency: 18
            }, {
              wi: "rockSnowLarge3",
              frequency: 18
            }, {
              wi: "ruinSnowSmall1",
              frequency: 4
            }, {
              wi: "ruinSnowSmall2",
              frequency: 4
            }, {
              wi: "ruinSnowSmall3",
              frequency: 4
            }, {
              wi: "ruinSnowSmall4",
              frequency: 4
            }, {
              wi: "ruinSnowMedium1",
              frequency: 4
            }, {
              wi: "ruinSnowMedium2",
              frequency: 4
            }, {
              wi: "ruinSnowLarge1",
              frequency: 3
            }, {
              wi: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsPlains", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .02, this.spectralTreeChance = 1, this.shadowRoseChance = 8, this.topsoilBlockType = ui["Packed Snow"].id, this.lowsoilBlockType = ui.Snow.id, this.topwaterBlockType = ui.Ice.id, this._heightmapSimplex = new ei.f([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${Ri}FrozenBadlandsPlainsHeightMap`)
          }
        }
        class Ci extends ci {
          constructor(ii, ui, Ui, Ri, Wi) {
            super(ii, ui, Ui, Ri, Wi, ri(mi.i.HIGH, [{
              wi: "treeSpectralLarge1",
              frequency: 8
            }, {
              wi: "treeSpectralLarge2",
              frequency: 8
            }, {
              wi: "rockSnowLarge1",
              frequency: 4
            }, {
              wi: "rockSnowLarge2",
              frequency: 4
            }, {
              wi: "rockSnowLarge3",
              frequency: 4
            }, {
              wi: "ruinSnowSmall1",
              frequency: 6
            }, {
              wi: "ruinSnowSmall2",
              frequency: 6
            }, {
              wi: "ruinSnowSmall3",
              frequency: 6
            }, {
              wi: "ruinSnowSmall4",
              frequency: 6
            }, {
              wi: "ruinSnowMedium1",
              frequency: 4
            }, {
              wi: "ruinSnowMedium2",
              frequency: 4
            }, {
              wi: "ruinSnowLarge1",
              frequency: 3
            }, {
              wi: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsForest", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.melonChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.brownMushroomChance = 0, this.fatBrownMushroomChance = 0, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .08, this.spectralTreeChance = 8, this.shadowRoseChance = 8, this.topsoilBlockType = ui["Packed Snow"].id, this.lowsoilBlockType = ui.Snow.id, this.topwaterBlockType = ui.Ice.id, this.treeMinDist = 7, this._heightmapSimplex = new ei.f([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${Ri}FrozenBadlandsForestHeightMap`)
          }
        }
        class iu extends ji {
          constructor(ii, ui, Ui, Wi, mi, li) {
            super(ii, ui, Ui, `${Wi}Custom_${li.tu}_${li.Tu}`, mi), this.key = "custom", this.grassChance = 0, this.tallGrassChance = 0, this.mapleTreeChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.flowerPatchDistApart = null, this.treeMinDist = null, this.topsoilBlockType = (0, Ri.B)(li.tu, ui), this.lowsoilBlockType = (0, Ri.B)(li.Tu, ui), this._heightmapSimplex = new ei.f([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${Wi}CustomBiomeHeightMap`)
          }
        }
      },
      66245: (ii, ui, Ui) => {
        Ui.d(ui, {
          c: () => vi,
          d: () => Xi,
          e: () => Zi,
          g: () => Pi
        });
        var ei = Ui(66190),
          Ri = Ui(66156),
          Wi = Ui(66141),
          mi = Ui(458),
          li = Ui(66196),
          Gi = Ui(3999),
          Ii = Ui(66240);
        class vi {
          constructor(ii, ui, Ui, Ri, mi, Gi) {
            this.biomePointGen = void 0, this.biomeOffsetSimplex = void 0, this.biomeOffsetBound = void 0, this.veryHighSurfacePrefabCells = new WeakMap, this.baseBiome = void 0, this.biomesTotalFrequency = void 0, this.su = void 0, this.anyStrata = void 0, this.biomeFrequencies = void 0, this.seed = void 0, this.blockMetadata = void 0, this.HS = void 0, this.mostRecentlyAccessedPtForBiome = [0, 0], this.mostRecentlyAccessedBiome = void 0, this.biomesByPoint = new Map, this.mostRecentlyAccessedModifierPt = [0, 0], this.mostRecentlyAccessedModifier = void 0, this.lastBiomeOffsetAtX = NaN, this.lastBiomeOffsetAtZ = NaN, this.lastBiomeOffsets = [0, 0], this.lastScatteredLakeCellX = NaN, this.lastScatteredLakeCellZ = NaN, this.lastScatteredLakeCellResult = !1, this.seed = Ui, this.blockMetadata = mi, this.HS = Ri, this.biomePointGen = new li.d("biome", 150, !1, !0, Ui, 3, Ri), this.biomeOffsetSimplex = new Wi.f([{
              amplitude: 1,
              frequency: .2
            }, {
              amplitude: 5,
              frequency: 1 / 70
            }], `${Ui}BiomeOffsetSimplex`), this.biomeOffsetBound = Math.ceil((0, Wi.t)(this.biomeOffsetSimplex)), this.baseBiome = new ei.g(Ri, mi, ii, Ui, {
              oreGenerator: ui
            }), this.baseBiome.init(), this.su = Gi, this.anyStrata = Gi.some((ii => {
              let {
                biome: ui
              } = ii;
              return ui.strataDepth > 0
            })), this.biomesTotalFrequency = 0, this.biomeFrequencies = new Array(this.su.length);
            for (let ei = 0; ei < this.su.length; ei++) {
              const ii = this.su[ei],
                {
                  biome: ui,
                  frequency: Ui,
                  altBiome: Ri
                } = ii;
              if (this.biomeFrequencies[ei] = Ui, null !== Ri) {
                if (Ri.init(), Ri.minDistanceFromOrigin > 0) throw new Error(`Alt Biomes cannot have non-zero minDistanceFromOrigin: biomeId = ${ei}`);
                let ii = !1;
                for (let ui = 0; ui < this.su.length; ui++)
                  if (this.su[ui].biome === Ri) {
                    ii = !0;
                    break
                  } if (!ii) throw new Error(`Alt Biome not found in list of biomes: biomeId = ${ei}`)
              } else if (ui.minDistanceFromOrigin > 0) throw new Error(`Biome has non-zero minDistanceFromOrigin, but no altBiome: biomeId = ${ei}`);
              this.biomesTotalFrequency += Ui, ui.init()
            }
          }
          generate(ii, ui) {
            const [Ui, ei] = this.getBiomeOffsets(ii, ui), Ri = this.biomePointGen.getKClosestPointsWithWeights(ii + Ui, ui + ei, 60), Wi = [];
            for (let mi = 0; mi < Ri.length; mi++) {
              const ii = Ri[mi],
                {
                  biome: ui,
                  biomeId: Ui
                } = this.getBiomeForBiomePoint(ii.pt),
                ei = {
                  weight: ii.weight,
                  biome: ui,
                  biomeId: Ui,
                  biomeModifiers: null
                };
              0 === mi && (ei.biomeModifiers = this.getBiomeModifiersForBiomePoint(ii.pt)), Wi.push(ei)
            }
            return Wi
          }
          getBiome(ii, ui) {
            const [Ui, ei] = this.getBiomeOffsets(ii, ui), Ri = this.biomePointGen.getClosestPoint(ii + Ui, ui + ei);
            return this.getBiomeForBiomePoint(Ri)
          }
          regionMayHaveScatteredLakes(ii, ui) {
            const Ui = this.biomePointGen.gridSize;
            if (ii >= this.lastScatteredLakeCellX * Ui + this.biomeOffsetBound && ii < (this.lastScatteredLakeCellX + 1) * Ui - this.biomeOffsetBound && ui >= this.lastScatteredLakeCellZ * Ui + this.biomeOffsetBound && ui < (this.lastScatteredLakeCellZ + 1) * Ui - this.biomeOffsetBound) return this.lastScatteredLakeCellResult;
            const [ei, Ri] = this.getBiomeOffsets(ii, ui), Wi = ii + ei, mi = ui + Ri, li = this.biomePointGen.getCellCoordFromGlobalCoord(Wi, mi), Gi = li[0], Ii = li[1];
            if (Gi === this.lastScatteredLakeCellX && Ii === this.lastScatteredLakeCellZ) return this.lastScatteredLakeCellResult;
            let vi = !1;
            for (const Si of this.biomePointGen.getPointsAroundPoint(Wi, mi))
              if (this.getBiomeForBiomePoint(Si).biome.hasScatteredLakes) {
                vi = !0;
                break
              } return this.lastScatteredLakeCellX = Gi, this.lastScatteredLakeCellZ = Ii, this.lastScatteredLakeCellResult = vi, vi
          }
          regionMayHaveVeryHighSurfacePrefabs(ii, ui, Ui, ei) {
            const Wi = this.biomePointGen.gridSize,
              mi = Math.floor((ii - this.biomeOffsetBound) / Wi),
              li = Math.floor((ui - this.biomeOffsetBound) / Wi),
              Gi = Math.floor((Ui + this.biomeOffsetBound) / Wi),
              Ii = Math.floor((ei + this.biomeOffsetBound) / Wi);
            for (let vi = mi; vi <= Gi; vi++)
              for (let ii = li; ii <= Ii; ii++) {
                const ui = this.biomePointGen.getPointsAroundPoint(vi * Wi, ii * Wi);
                let Ui = this.veryHighSurfacePrefabCells.get(ui);
                if (void 0 === Ui) {
                  Ui = !1;
                  for (const ii of ui)
                    if (this.getBiomeForBiomePoint(ii).biome.hasPrefabs(Ri.k.SURFACE, Ri.i.VERY_HIGH)) {
                      Ui = !0;
                      break
                    } this.veryHighSurfacePrefabCells.set(ui, Ui)
                }
                if (Ui) return !0
              }
            return !1
          }
          getBiomeOffsets(ii, ui) {
            if (ii === this.lastBiomeOffsetAtX && ui === this.lastBiomeOffsetAtZ) return this.lastBiomeOffsets;
            const Ui = Math.floor(this.biomeOffsetSimplex.getOctaves(ii, ui)),
              ei = Math.floor(this.biomeOffsetSimplex.getOctaves(ii + 500, ui + 860));
            return this.lastBiomeOffsetAtX = ii, this.lastBiomeOffsetAtZ = ui, this.lastBiomeOffsets[0] = Ui, this.lastBiomeOffsets[1] = ei, this.lastBiomeOffsets
          }
          getBiomeForBiomePoint(ii) {
            if (this.mostRecentlyAccessedBiome && ii[0] === this.mostRecentlyAccessedPtForBiome[0] && ii[1] === this.mostRecentlyAccessedPtForBiome[1]) return this.mostRecentlyAccessedBiome;
            const ui = (0, Ii.g)(ii[0], ii[1]);
            let Ui = this.biomesByPoint.get(ui);
            return void 0 === Ui && (Ui = this.pickBiomeForBiomePoint(ii), this.biomesByPoint.size >= 1024 && this.biomesByPoint.clear(), this.biomesByPoint.set(ui, Ui)), this.mostRecentlyAccessedBiome = Ui, this.mostRecentlyAccessedPtForBiome[0] = ii[0], this.mostRecentlyAccessedPtForBiome[1] = ii[1], Ui
          }
          pickBiomeForBiomePoint(ii) {
            const ui = Math.max(Math.abs(ii[0]), Math.abs(ii[1])),
              Ui = new Gi.k(`${ii[0]}|${ii[1]}|${this.seed}`);
            let ei = Di(this.biomeFrequencies, this.biomesTotalFrequency, Ui),
              Ri = this.su[ei].biome;
            if (ui < Ri.minDistanceFromOrigin) {
              Ri = this.su[ei].altBiome;
              for (let ii = 0; ii < this.su.length; ii++)
                if (this.su[ii].biome === Ri) {
                  ei = ii;
                  break
                }
            }
            return {
              biome: Ri,
              biomeId: ei
            }
          }
          getBiomeModifiersForBiomePoint(ii) {
            if (this.mostRecentlyAccessedModifier && ii[0] === this.mostRecentlyAccessedModifierPt[0] && ii[1] === this.mostRecentlyAccessedModifierPt[1]) return this.mostRecentlyAccessedModifier;
            const {
              biomeId: ui
            } = this.getBiomeForBiomePoint(ii), {
              qu: Ui,
              stoneFrequencies: ei,
              stonesTotalFrequency: Ri
            } = this.su[ui], Wi = {
              stoneTypeId: Ui[Di(ei, Ri, new Gi.k(`${ii[0]}|${ii[1]}|${this.seed}Modifiers`))].stoneId
            };
            return this.mostRecentlyAccessedModifier = Wi, this.mostRecentlyAccessedModifierPt[0] = ii[0], this.mostRecentlyAccessedModifierPt[1] = ii[1], Wi
          }
          getBiomeInfoForChunkFill(ii, ui, Ui) {
            const ei = {
              biomeIds: new Wi.e(this.HS, [ii, ui]),
              stoneTypeIds: new Wi.e(this.HS, [ii, ui])
            };
            for (let Ri = ii; Ri < ii + this.HS; Ri++)
              for (let ii = ui; ii < ui + this.HS; ii++) ei.biomeIds.set(Ri, ii, Ui.biomeId(Ri, ii)), ei.stoneTypeIds.set(Ri, ii, Ui.stoneTypeId(Ri, ii));
            return ei
          }
          getBiomeFromId(ii) {
            return this.su[ii].biome
          }
        }

        function Si(ii) {
          let ui = 0;
          const Ui = [];
          for (const ei of ii) ui += ei.frequency, Ui.push(ei.frequency);
          return {
            qu: ii,
            stoneFrequencies: Ui,
            stonesTotalFrequency: ui
          }
        }

        function Pi(ii) {
          return Si(function(ii) {
            return [{
              stoneId: ii.Stone.id,
              frequency: 100
            }, {
              stoneId: ii.Andesite.id,
              frequency: 4
            }, {
              stoneId: ii.Diorite.id,
              frequency: 2
            }, {
              stoneId: ii.Granite.id,
              frequency: 1
            }]
          }(ii))
        }

        function Di(ii, ui, Ui) {
          const ei = Ui.next() * ui;
          let Ri = 0,
            Wi = 0;
          for (; Ri <= ei;) Ri += ii[Wi], Wi++;
          return Wi - 1
        }

        function Zi(ii) {
          let {
            HS: ui,
            blockMetadata: Ui,
            worldGenerator: Ri,
            seed: Wi,
            biomeOpts: mi
          } = ii;
          const li = new ei.p(ui, Ui, Ri, Wi, mi),
            Gi = new ei.y(ui, Ui, Ri, Wi, mi),
            Ii = new ei.C(ui, Ui, Ri, Wi, mi),
            vi = new ei.O(ui, Ui, Ri, Wi, mi),
            Si = new ei.J(ui, Ui, Ri, Wi, mi),
            Di = new ei.q(ui, Ui, Ri, Wi, mi),
            Zi = new ei.M(ui, Ui, Ri, Wi, mi),
            Xi = new ei.E(ui, Ui, Ri, Wi, mi),
            Qi = new ei.H(ui, Ui, Ri, Wi, mi),
            zi = new ei.X(ui, Ui, Ri, Wi, mi),
            Yi = new ei.w(ui, Ui, Ri, Wi, mi),
            di = new ei.c(ui, Ui, Ri, Wi, mi),
            si = new ei.S(ui, Ui, Ri, Wi, mi),
            Oi = new ei.T(ui, Ui, Ri, Wi, mi),
            ti = new ei.j(ui, Ui, Ri, Wi, mi),
            Ti = new ei.l(ui, Ui, Ri, Wi, mi),
            qi = new ei.$(ui, Ui, Ri, Wi, mi),
            gi = new ei.cb(ui, Ui, Ri, Wi, mi),
            ri = new ei.B(ui, Ui, Ri, Wi, mi),
            ki = new ei.v(ui, Ui, Ri, Wi, mi),
            ji = new ei.u(ui, Ui, Ri, Wi, mi),
            ni = Pi(Ui);
          return [{
            biome: Yi,
            frequency: 2,
            altBiome: Di
          }, {
            biome: li,
            frequency: 23,
            altBiome: null
          }, {
            biome: Ii,
            frequency: 8,
            altBiome: null
          }, {
            biome: ki,
            frequency: 2,
            altBiome: Si
          }, {
            biome: Gi,
            frequency: 1,
            altBiome: null
          }, {
            biome: vi,
            frequency: 4,
            altBiome: null
          }, {
            biome: Yi,
            frequency: 6,
            altBiome: Di
          }, {
            biome: Si,
            frequency: 62,
            altBiome: null
          }, {
            biome: ki,
            frequency: 2,
            altBiome: Si
          }, {
            biome: ri,
            frequency: 4,
            altBiome: null
          }, {
            biome: gi,
            frequency: 2,
            altBiome: null
          }, {
            biome: qi,
            frequency: 4,
            altBiome: null
          }, {
            biome: Di,
            frequency: 16,
            altBiome: null
          }, {
            biome: Ti,
            frequency: 4,
            altBiome: null
          }, {
            biome: Xi,
            frequency: 6,
            altBiome: null
          }, {
            biome: di,
            frequency: 6,
            altBiome: null
          }, {
            biome: Zi,
            frequency: 24,
            altBiome: null
          }, {
            biome: ji,
            frequency: 2,
            altBiome: Di
          }, {
            biome: Ti,
            frequency: 2,
            altBiome: null
          }, {
            biome: Yi,
            frequency: 4,
            altBiome: Di
          }, {
            biome: Qi,
            frequency: 12,
            altBiome: Di
          }, {
            biome: ji,
            frequency: 2,
            altBiome: Di
          }, {
            biome: zi,
            frequency: 2,
            altBiome: Di
          }, {
            biome: si,
            frequency: 32,
            altBiome: null
          }, {
            biome: Oi,
            frequency: 16,
            altBiome: null
          }, {
            biome: ti,
            frequency: 4,
            altBiome: null
          }].map((ii => ({
            ...ii,
            ...ni
          })))
        }

        function Xi(ii, ui) {
          let {
            HS: Ui,
            blockMetadata: Ri,
            worldGenerator: Wi,
            seed: li,
            biomeOpts: Gi
          } = ui;
          if (0 === ii.length) throw new Error("buildCustomBiomes requires at least one custom biome");
          return ii.map((ii => {
            const ui = new ei.m(Ui, Ri, Wi, li, Gi, ii),
              Ii = ii.qu.map((ii => ({
                stoneId: (0, mi.B)(ii.blockName, Ri),
                frequency: ii.frequency
              })));
            return {
              biome: ui,
              frequency: ii.frequency,
              altBiome: null,
              ...Si(Ii)
            }
          }))
        }
      },
      66162: (ii, ui, Ui) => {
        Ui.d(ui, {
          b: () => zi
        });
        var ei = Ui(66156),
          Ri = Ui(66141),
          Wi = Ui(2240),
          mi = Ui.n(Wi),
          li = Ui(458),
          Gi = Ui(66114),
          Ii = Ui.n(Gi),
          vi = Ui(43226),
          Si = Ui(66170),
          Pi = Ui(66177),
          Di = Ui(66185);

        function Zi(ii, ui, Ui) {
          const ei = new Pi.e;
          for (const Ri of Ui) {
            const ii = ei.get(Ri.chunkX, Ri.chunkY, Ri.chunkZ);
            if (!(0, li.C)(ii)) throw new Error(`Duplicate chunk at ${Ri.chunkX}, ${Ri.chunkY}, ${Ri.chunkZ}`);
            ei.set(Ri.chunkX, Ri.chunkY, Ri.chunkZ, Ri.rle)
          }
          return new Si.b(ii, {
            x: 0,
            y: 0,
            z: 0
          }, ui, ei)
        }
        const Xi = {
            platformStone: Zi("platformStone", {
              x: 41,
              y: 14,
              z: 41
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Di.d)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Di.d)("gBgABIEBAYgBGwAEgQEBHRsABIEBAYgBGwABiAEEgQEcAAEdAx/7BgAEAgKBARoABAIBgQEBiAEaAAQCAoEBGgAEBAKBARwAApYBAh/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR0AAZYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHwABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHAAB1QgCAAEfHAAB1gjdBgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAApYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBHRoABQQBgQEfAAEf+gYABQIBgQEaAAUCAYEBGgAFAgGIARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAHVCAEfHgAB1gjbBgAFAgGBARoABQIBiAEaAAUCAYEBGgAFBAGBAR4AAZYBAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgKBARkABQICgQEZAAUCAYEBAR0ZAAUEAYEBAYgBHQADgQEdAAMfHQADHB0AAxwdAAEcAh0dAAId2gUABQICgQEZAAUCAoEBGQAFAgKBARkABB8BAgKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHQEcHgACHboFAAUcBIEBFwAFHAOBAQEfFwAFHAKBAQEfGAAFHAKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHAIdHQACHboFAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAGHAEiGQAGHJoHAAkcFwAHHAEiGAAGHAEiGQAGHJoHAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAHHBkABhyaBwAJHBcACBwYAAYcASIZAAYcmgcACRwXAAgcGAAGHAEiGQADHAIiARyaBwAFHASBARcABRwDgQEBHxcABRwCgQEBHxgAASIBHAIiARwCgQEdAAKBAQGIAR0AAx8dAAMcHQABHQIcHQACHQEcHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAQfAQICgQEdAAOBAR0AAx8dAAMcHQABHQIcHgABHAEdHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAUEAoEBHQADgQEdAAMfHQADHB0AAh0BHB4AAh35BQAFAgEdGgAFAgGIARoABQIBgQEaAAUEAYEBHgAB1QgBHx4AAdYI2wYABQIBiAEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBARoAApYBAwABHfoGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBGgAB1QgBlgEDAAEfGgAB1gjfBgA=")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Di.d)("AwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwCIgEcAR8GBAMAAR8BlgEHAAGWAQ4AAZYB5wYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBCwQBHwYcAiIBHAEfBgQDAAEfAdUIAZYBBQABlgECAAGWAQ0AAZYBBwAB1gjeBgABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwBIgIcAR8GBAMAAR0BlgECAAGWAQYAAZYB9AYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYgBCwQBHwkcAR8GBA0AAZYBAdUICwABlgETAAHWCNQGAAKBAQsCCRwHAgMAAoEBCwIJHAcCAwACgQELAgkcBwIDAAEdAYgBCgQBAgEcASIHHAECBgQGAAKWAQMAAZYBAQAB1QgDgQEHAAOBAQHVCAGWARAAAdYIAx8HAAMfAdYIEgADHAcAAxwTAAMdBwADHBUAAR0HAAMcHQABHAIdHQACHaoFAA2BAQccCIEBBAAHgQEBiAEFgQEHHAiBAQQABoEBAYgBAR0FgQEHHAiBAQQAAR0BiAELgQECIgUcCIEBBwABHQYfA4EBBwADgQEFHw4AAx8HAAMfEwADHAcAAxwTAAEdAhwHAAMcEwABHQEcAR0HAAIcAR0UAAIdBwABHQEcAR0dAAIdtAUAA4EBBxwDgQETAAOBAQccAoEBAYgBEwADgQECIgIcAiIBHAKBAQEdEwADgQEHAAKBAQGIARMAAYgBAoEBBwADgQETAAMfBwADHxMAAxwHAAMcEwADHAcAAxwTAAIdARwHAAMdFAACHQcAAR3XBQABgQEHHAGBARcAAYEBBBwBIgIcAYEBFwABHwcAAR+3BwABgQEHHAGBARcAAR8HAAEfx78BAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Di.d)("BQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAA5YBAR/6BgAEAgKBARoABAIBgQEBiAEaAAQCAYEBAR0aAAQEAoEBGwABlgEB1QgBlgECHxwAAdYI3QYABYEBGwAFgQEbAAOBAQGIAQEdGwAEgQEBiAEbAAUf+9YBAA==")
            }]),
            smp2SpawnHub: Zi("smp2SpawnHub", {
              x: 64,
              y: 24,
              z: 64
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Di.d)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Di.d)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Di.d)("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AgEAGwQBHwMCDgABlwGxBwABBB8CAQAXBAgCCQABlgEOAASBAQGIAQMcGAABiAECgQEBiAEBHRsABR+bAwAFHxsAAYEBAQABgQEBAAGBARsAAYgBAQABgQEBAAGBAQGIAQEdAYgBGAABHQQAAYEBGgABHQGIAQKBAQEAA4EBGwABgQEfAAWBAYACAAEEHwIBABcECAICAAGWAQUAAZYBAwABlwEKAAGWAQWBAQMcGAAFgQEDHBgAAR8DgQEBHxwAAxwdAAMcHQACHAEdHQACHB4AAhwBHR0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARsAAYEBARwBgQEBHASBARgAAYEBBBwBgQECHBgAAYgBA4EBARwDgQEbAAGBAQQcGwAFgQGAAgACBB4CAgAWBAgCGAAFgQEDHBgABYEBAxwYAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGwAIgQEYAAiBARgACIEBGwAFgQEbAAWBAYACAAIEHgICABYECAIWAAGWAQEABYEBAxwYAAGIAQSBAQMcGAABHwOBAQEfHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHgACHB0AAR0CHB0AAxwdAAMcHQADHBwAAR8DHAEfGwABiAEBHAGBAQEcAYEBGwABgQEBHAGBAQEcBIEBGAABgQEEHAGBAQIcGAAEgQEBHAOBARsAAYEBBBwbAAGIAQSBAYACAAMEDAIGBAsCAwAMBAYAAwQIAhgAAYgBA4EBAYgBAxwYAAEdAYgBA4EBGwAFH5sDAAUfGwABHQEAAYEBAQABgQEbAAGIAQEAAYEBAQAEgQEYAAGBAQQAAYEBGgAEgQEBAAKBAQGIARsAAYgBHwABHQGIAQOBAYACAAcEBQIKBAoCBwAFBAoACgTABwAgBOAHAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Di.d)("HwIBBB4CAQQBAAQcFQAFHAIAAxwXAAEdAhz8AwAFgQEcAAEcAYEBARwcAAEdA4EBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAUcAgADHBcAAxz8AwAFgQEcAAEcAYEBARwcAAGIAQOBAQEdHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAQcAR0CAAEdAhwXAAIcAR38AwAFgQEbAAWBARsABIEBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEBgIMHwEdAwIBHQIfBQIBBAEAAh0CHBUAAYgBA4EBAR0bAASBAQGIARsABR+bAwAFHxsABYEBGwAFgQEcAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAASBAQGIAYICAB8CAQQGAgEfDAQCAgQEBQIBBBoABIEBAYgBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxwAARwBgQEBHB0AARwBgQEBHB0AARwBgQEBHBwABYEBGwAEgQEBiAEbAAOBAQGIAQEdggIAHwIBBAYCAR8MBAICBAQFAgEEGgAFgQEbAAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHBwAAR8DHAEfGwAFgQEbAAWBARwAARwBgQEBHBwABYEBwgIAHgICBAMCBB8MBAICBAQEAgGBARsAAYgBBIEBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAEdAhweAAIcHQABHQIcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8cAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAAGIAQSBAcICAB4CAgQDAgEfDwQCAgQEBAIBgQENAAGWAQ0AAR0BiAEDgQEbAAGIAQOBAQGIARsABR+bAwAFHxsABIEBAR0bAAWBARsAAYgBBIEBGwABHQGIAQOBAcICAB4CAgQDAgEfDwQCAgkEHQABlgGkBwAeAgIEAwIBHw8EAgIJBMIHAB4CAgQDAgEfDwQCAgkECwABmwG2BwAeAgIEAwIBHw8EAgIJBAwAAZsBBAABlgGwBwAeAgIEAwIBHw8EAgIJBAkAAZYBuAcAHwIBBAMCAR8PBAICCgQHAAGWARYAAZYBogcAHwIBBAMCAR8PBAICCgQdAAGWAaMHAB8CAQQDAgEfDwQCAgoEwQcAHwIBBAMCAR0PBAICCgQPAAIwsAcAHwIBBAMCAR8PBAICCgQPAAIwsAcAHwIBBAMCAR0OBAMCCgQbAAGdAaUHAB4CAgQVAgkEGwABnQEBAAGdAaQHAB4CAgQUAgoEwgcAHgICBAQCCAQGAgwEwgcAHQIDBAMCAR0ZBA4AARkGEwEZGAABGQYAARkYAAEZBgABGRcAAdUQARkGAAEZAdMQFgAB4RACNAQAAjQB3xAYAAY0jgYAHQIDBAMCAR8IBAYCCwQOAAETBgABEwGWAVYAAZ0RCAABmxEWAAGpEQI3BAACNwGnERgABjeOBgAcAgQEAwIBHwgEBgIKBA8AARMGAAETVwAB1RAIAAHTEBYAAeEQAjQEAAI0Ad8QGAAGNI4GABsCBQQIAgQEBgIJBAUAAxwBHQGIAQOBAQMAARMGAAETEAABiAEDgQEBiAEbAAUfIgABnREIAAGbERYAAakRAjcEAAI3AacRGAAGN7ECAAUfGwABgQEBAAGBAQEAAR0YAASBAQEAAYEBAQABgQEaAAGBAQQAAYEBGAABiAEBHQGIAQEABIEBHAABiAEbAAOBAQGIAQEdmwIAGwIFBAgCEwQFAAMcBYEBAwABGQYTARkNAAMcBYEBAwABGQYAARkQAAEfA4EBAR8DAAEZBgABGREAAxwDAAHVEAEZBgABGQHTEBAAAxwDAAHhEAI0BAACNAHfEBAAAxwFAAY0EgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8bAAGBAQEcAYEBARwBgQEYAASBAQEcAYEBARwBgQEYAAIcAYEBBBwBgQEYAAOBAQEcBIEBGAAEHAGBARsABIEBAYgBmwIAGwIFBAgCEwQFAAMcBYEBBAABlgELAAGWAQcAAxwFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGAAIgQEYAAiBARgACIEBGAAFgQEbAAWBAZsCABoCBgQIAhIEBgADHASBAQGIAREAAZYBBgADHAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAhwBHR0AAhweAAIcAR0dAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARgABIEBARwBgQEBHAGBARgAAhwBgQEEHAGBARgAA4EBARwDgQEBiAEYAAQcAYEBGwAFgQGbAgAYAggECAIQBAgAAxwBiAECgQEBiAEBHRsABIEBAYgBGwAFH5sDAAUfGwABgQEBAAGBAQEAAYEBGAAEgQEBAAGBAQEAAYEBGgABgQEEAAGIARgAAR0BiAEBgQEBAAKBAQGIAQEdHAABgQEbAAWBAZsCAAoCBAQGAhYEBAAGBAgAAZwBCAABlgG6BwAgBBsAAZwBxAcA")
            }])
          },
          Qi = [];
        class zi {
          constructor(ii, ui) {
            this.HS = ui, this.chunkToFixedPointPrefabs = void 0;
            const Ui = {},
              ei = ui + di;
            for (const {
                wi: Ri,
                x: Wi,
                y: mi,
                z: li
              }
              of ii) {
              const ii = Xi[Ri];
              if (void 0 === ii) throw new Error(`Fixed-point prefab "${Ri}" has not been inlined into the build using the BloxdSchematicInliner tool.`);
              const {
                dimensions: Gi
              } = ii, Ii = Gi.x, vi = Gi.y, Si = Gi.z, Pi = Wi - (Ii >> 1), Di = li - (Si >> 1), Zi = Pi + Ii - 1, Qi = Di + Si - 1, zi = {
                schematic: ii,
                bottomLeftX: Pi,
                bottomLeftZ: Di,
                floorY: mi,
                ceilingY: mi + vi - 1,
                topRightX: Zi,
                topRightZ: Qi
              }, Yi = Pi - ei, di = Zi + ei, si = Di - ei, Oi = Qi + ei, ti = Math.floor(Yi / ui) * ui, Ti = Math.floor(si / ui) * ui;
              for (let ei = ti; ei <= di; ei += ui)
                for (let ii = Ti; ii <= Oi; ii += ui) {
                  const ui = this.getKeyForChunk(ei, ii);
                  Ui[ui] ??= [], Ui[ui].push(zi)
                }
            }
            this.chunkToFixedPointPrefabs = Ui
          }
          fixedPointPrefabsForChunk(ii, ui) {
            var Ui;
            return null !== (Ui = this.chunkToFixedPointPrefabs[this.getKeyForChunk(ii, ui)]) && void 0 !== Ui ? Ui : Qi
          }
          getFixedPointPrefabInfoForChunk(ii, ui) {
            const Ui = this.getKeyForChunk(ii, ui),
              Wi = this.chunkToFixedPointPrefabs[Ui];
            if (void 0 === Wi) return {
              decodedFixedPointPrefabsForChunk: [],
              nearestFixedPrefabInfoForChunk: null
            };
            const mi = [];
            for (const ei of Wi) {
              const {
                schematic: ii,
                bottomLeftX: ui,
                bottomLeftZ: Ui,
                floorY: Ri,
                ceilingY: Wi,
                topRightX: li,
                topRightZ: Gi
              } = ei, Ii = this.getDecodedPrefabSchematic(ii);
              mi.push({
                decodedPrefabSchematic: Ii,
                bottomLeftX: ui,
                bottomLeftZ: Ui,
                floorY: Ri,
                ceilingY: Wi,
                topRightX: li,
                topRightZ: Gi
              })
            }
            const li = new Yi(Wi);
            return {
              decodedFixedPointPrefabsForChunk: mi,
              nearestFixedPrefabInfoForChunk: Ri.l.create(this.HS, [ii, ui], ei.h.NumFields, li)
            }
          }
          static smoothHeightmapForFixedPointPrefab(ii, ui, Ui, Ri) {
            if (null === Ri) return null;
            const Wi = Ri.getOrGenerate(ii, ui, ei.h.DistanceToNearestFixedPrefab);
            if (Wi > di) return null;
            let mi = Wi / di;
            mi *= mi;
            const li = Ri.getOrGenerate(ii, ui, ei.h.HeightOfNearestFixedPrefab);
            return Math.floor(Ui * mi + (1 - mi) * li)
          }
          static isNearFixedPointPrefab(ii, ui, Ui) {
            if (null === Ui) return !1;
            return Ui.getOrGenerate(ii, ui, ei.h.DistanceToNearestFixedPrefab) <= di
          }
          static isWithinFixedPointPrefab(ii, ui, Ui) {
            if (null === Ui) return !1;
            return 0 === Ui.getOrGenerate(ii, ui, ei.h.DistanceToNearestFixedPrefab)
          }
          static getBlockFromFixedPointPrefab(ii, ui, Ui, ei) {
            const {
              bottomLeftX: Ri,
              bottomLeftZ: Wi,
              floorY: mi,
              ceilingY: li,
              topRightX: Gi,
              topRightZ: Ii
            } = ei;
            if (ii < Ri || Gi < ii || ui < mi || li < ui || Ui < Wi || Ii < Ui) return 0;
            const vi = ii - Ri,
              Si = ui - mi,
              Pi = Ui - Wi;
            return ei.decodedPrefabSchematic.get(vi, Si, Pi)
          }
          getKeyForChunk(ii, ui) {
            return `${ii}|${ui}`
          }
          getDecodedPrefabSchematic(ii) {
            const ui = ii.name,
              Ui = zi.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.get(ui);
            if (!(0, li.C)(Ui)) return Ui;
            const {
              dimensions: ei
            } = ii, Ri = Ii()(new Uint16Array(ei.x * ei.y * ei.z), [ei.x, ei.y, ei.z]);
            for (let Wi = 0; Wi < ei.x; Wi += li.w)
              for (let ui = 0; ui < ei.y; ui += li.w)
                for (let Ui = 0; Ui < ei.z; Ui += li.w) {
                  const mi = Ii()(new Uint16Array(li.w * li.w * li.w), [li.w, li.w, li.w]),
                    Gi = ii.getRLEChunk((0, li.J)(Wi), (0, li.J)(ui), (0, li.J)(Ui));
                  vi.decode(Gi, mi.data);
                  const Si = Math.min(li.w, ei.x - Wi),
                    Pi = Math.min(li.w, ei.y - ui),
                    Di = Math.min(li.w, ei.z - Ui);
                  for (let ii = 0; ii < Si; ii++)
                    for (let ei = 0; ei < Pi; ei++)
                      for (let li = 0; li < Di; li++) {
                        const Gi = mi.get(ii, ei, li),
                          Ii = Wi + ii,
                          vi = ui + ei,
                          Si = Ui + li;
                        Ri.set(Ii, vi, Si, Gi)
                      }
                }
            return zi.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.set(ui, Ri), Ri
          }
        }
        zi.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE = new(mi())({
          max: 100,
          ttl: 6e4,
          updateAgeOnGet: !0
        });
        class Yi {
          constructor(ii) {
            this.fixedPointPrefabsForChunk = ii
          }
          generateAndSet(ii, ui, Ui) {
            let Ri = di + 1,
              Wi = 0;
            for (const ei of this.fixedPointPrefabsForChunk) {
              const {
                bottomLeftX: Ui,
                bottomLeftZ: mi,
                topRightX: li,
                topRightZ: Gi
              } = ei, Ii = Math.max(Ui - ii, 0, ii - li) + Math.max(mi - ui, 0, ui - Gi);
              Ii < Ri && (Ri = Ii, Wi = ei.floorY)
            }
            Ui.set(ii, ui, ei.h.DistanceToNearestFixedPrefab, Ri), Ui.set(ii, ui, ei.h.HeightOfNearestFixedPrefab, Wi)
          }
        }
        const di = 12
      },
      66194: (ii, ui, Ui) => {
        Ui.d(ui, {
          b: () => mi
        });
        var ei = Ui(66141),
          Ri = Ui(66196),
          Wi = Ui(3999);
        class mi {
          constructor(ii, ui, Ui, ei, mi, li, Gi, Ii, vi, Si, Pi, Di, Zi, Xi) {
            let {
              cactusChance: Qi,
              maxCactusHeight: zi
            } = Zi;
            this.columnRandom = new Wi.k(""), this.flowerPatchRandom = new Wi.k(""), this.cactusRandom = new Wi.k(""), this.blockMetadata = void 0, this.seed = void 0, this.grassChance = void 0, this.tallGrassChance = void 0, this.cornChance = void 0, this.spectralGrassChance = void 0, this.pineGrassChance = void 0, this.pineFernChance = void 0, this.jungleTallGrassChance = void 0, this.catnipChance = void 0, this.autumnFernChance = void 0, this.cactusChance = void 0, this.maxCactusHeight = void 0, this.doFlowerGen = void 0, this.flowerInfos = void 0, this.totalFlowerPatchChance = void 0, this.flowerPatchPointGen = void 0, this.HS = void 0, this.maxPatchRadius = void 0, this.grassId = void 0, this.tallGrassId = void 0, this.tallGrassTopId = void 0, this.cornSeedsId = void 0, this.cornPlantId = void 0, this.spectralGrassId = void 0, this.pineGrassId = void 0, this.pineFernId = void 0, this.jungleTallGrassId = void 0, this.jungleTallGrassTopId = void 0, this.catnipId = void 0, this.autumnFernId = void 0, this.cactusId = void 0, this.fatCactusId = void 0, this.blockMetadata = ii, this.seed = Ui, this.grassChance = ei, this.tallGrassChance = mi, this.cornChance = li, this.spectralGrassChance = Gi, this.pineGrassChance = Ii, this.pineFernChance = vi, this.jungleTallGrassChance = Si, this.catnipChance = Pi, this.autumnFernChance = Di, this.cactusChance = Qi, this.maxCactusHeight = zi, this.HS = ui, this.flowerInfos = [{
              flower: "Dandelion",
              patchChance: Xi.dandelionChance,
              insidePatchSpawnChance: Xi.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Xi.defaultFlowerPatchRadius
            }, {
              flower: "Poppy",
              patchChance: Xi.poppyChance,
              insidePatchSpawnChance: Xi.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Xi.defaultFlowerPatchRadius
            }, {
              flower: "Forget-me-not",
              patchChance: Xi.forgetMeNotChance,
              insidePatchSpawnChance: Xi.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Xi.defaultFlowerPatchRadius
            }, {
              flower: "Red Tulip",
              patchChance: Xi.redTulipChance,
              insidePatchSpawnChance: Xi.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Xi.defaultFlowerPatchRadius
            }, {
              flower: "Pink Tulip",
              patchChance: Xi.pinkTulipChance,
              insidePatchSpawnChance: Xi.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Xi.defaultFlowerPatchRadius
            }, {
              flower: "White Tulip",
              patchChance: Xi.whiteTulipChance,
              insidePatchSpawnChance: Xi.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Xi.defaultFlowerPatchRadius
            }, {
              flower: "Orange Tulip",
              patchChance: Xi.orangeTulipChance,
              insidePatchSpawnChance: Xi.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Xi.defaultFlowerPatchRadius
            }, {
              flower: "Daisy",
              patchChance: Xi.daisyChance,
              insidePatchSpawnChance: Xi.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Xi.defaultFlowerPatchRadius
            }, {
              flower: "Allium",
              patchChance: Xi.alliumChance,
              insidePatchSpawnChance: Xi.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Xi.defaultFlowerPatchRadius
            }, {
              flower: "Shadow Rose",
              patchChance: Xi.shadowRoseChance,
              insidePatchSpawnChance: Xi.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Xi.defaultFlowerPatchRadius
            }, {
              flower: "Bluebell",
              patchChance: Xi.bluebellChance,
              insidePatchSpawnChance: .85,
              patchRadius: 8
            }, {
              flower: "Fallen Maple Leaves",
              patchChance: Xi.fallenMapleLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fallen Cherry Leaves",
              patchChance: Xi.fallenCherryLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Melon",
              patchChance: Xi.melonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Watermelon",
              patchChance: Xi.watermelonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Pumpkin",
              patchChance: Xi.pumpkinChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Rice|FreshlyGrown",
              patchChance: Xi.riceChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cranberries_stage2",
              patchChance: Xi.cranberryChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Red Mushroom",
              patchChance: Xi.redMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Brown Mushroom",
              patchChance: Xi.brownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Red Mushroom",
              patchChance: Xi.fatRedMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Brown Mushroom",
              patchChance: Xi.fatBrownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cotton_stage3",
              patchChance: Xi.cottonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 3
            }, {
              flower: "Chili Pepper Plant|FreshlyGrown",
              patchChance: Xi.chiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Chili Pepper Plant|Lava|FreshlyGrown",
              patchChance: Xi.lavaChiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Fallen Pine Cone",
              patchChance: Xi.fallenPineConeChance,
              insidePatchSpawnChance: .4,
              patchRadius: 3
            }], this.maxPatchRadius = 0;
            for (const {
                patchRadius: Ri
              }
              of this.flowerInfos) this.maxPatchRadius = Math.max(this.maxPatchRadius, Ri);
            this.totalFlowerPatchChance = 0;
            for (const {
                patchChance: Ri
              }
              of this.flowerInfos) this.totalFlowerPatchChance += Ri;
            this.doFlowerGen = null !== Xi.flowerPatchDistApart, this.doFlowerGen && (this.flowerPatchPointGen = new Ri.d("flwrPtch", Xi.flowerPatchDistApart, !1, !0, Ui, 4, ui)), this.grassId = ii.Grass.id, this.tallGrassId = ii["Tall Grass"].id, this.tallGrassTopId = ii["Tall Grass|Top"].id, this.cornSeedsId = ii["Corn Seeds|FreshlyGrown"].id, this.cornPlantId = ii["Corn Plant|FreshlyGrown"].id, this.spectralGrassId = ii["Spectral Grass"].id, this.pineGrassId = ii["Pine Grass"].id, this.pineFernId = ii["Pine Fern"].id, this.jungleTallGrassId = ii["Jungle Tall Grass"].id, this.jungleTallGrassTopId = ii["Jungle Tall Grass|Top"].id, this.catnipId = ii.Catnip.id, this.autumnFernId = ii["Autumn Fern"].id, this.cactusId = ii.Cactus.id, this.fatCactusId = ii["Fat Cactus"].id
          }
          addBiomeFloraToColumn(ii, ui, Ui, Ri, Wi, mi, li) {
            if (li + 3 >= Wi && li + 1 < Wi + this.HS) {
              const Gi = this.columnRandom;
              Gi.reseed(`${Ri}${mi}${this.seed}flora`);
              const Ii = Gi.next();
              if (Ii < this.grassChance) {
                const ei = li + 1 - Wi;
                0 <= ei && ei < this.HS && ii.set(Ri - ui, ei, mi - Ui, this.grassId)
              } else {
                if (Ii < this.grassChance + this.tallGrassChance) {
                  {
                    const ei = li + 1 - Wi;
                    0 <= ei && ei < this.HS && ii.set(Ri - ui, ei, mi - Ui, this.tallGrassId)
                  } {
                    const ei = li + 2 - Wi;
                    0 <= ei && ei < this.HS && ii.set(Ri - ui, ei, mi - Ui, this.tallGrassTopId)
                  }
                  return
                }
                if (Ii < this.grassChance + this.tallGrassChance + this.cornChance) {
                  {
                    const ei = li + 1 - Wi;
                    0 <= ei && ei < this.HS && ii.set(Ri - ui, ei, mi - Ui, this.cornSeedsId)
                  } {
                    const ei = li + 2 - Wi;
                    0 <= ei && ei < this.HS && ii.set(Ri - ui, ei, mi - Ui, this.cornPlantId)
                  } {
                    const ei = li + 3 - Wi;
                    0 <= ei && ei < this.HS && ii.set(Ri - ui, ei, mi - Ui, this.cornPlantId)
                  }
                  return
                }
                if (Ii < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance) {
                  const ei = li + 1 - Wi;
                  0 <= ei && ei < this.HS && ii.set(Ri - ui, ei, mi - Ui, this.spectralGrassId)
                } else if (Ii < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance) {
                  const ei = li + 1 - Wi;
                  0 <= ei && ei < this.HS && ii.set(Ri - ui, ei, mi - Ui, this.pineGrassId)
                } else if (Ii < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance) {
                  const ei = li + 1 - Wi;
                  0 <= ei && ei < this.HS && ii.set(Ri - ui, ei, mi - Ui, this.pineFernId)
                } else {
                  if (Ii < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance) {
                    {
                      const ei = li + 1 - Wi;
                      0 <= ei && ei < this.HS && ii.set(Ri - ui, ei, mi - Ui, this.jungleTallGrassId)
                    } {
                      const ei = li + 2 - Wi;
                      0 <= ei && ei < this.HS && ii.set(Ri - ui, ei, mi - Ui, this.jungleTallGrassTopId)
                    }
                    return
                  }
                  if (Ii < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance) {
                    const ei = li + 1 - Wi;
                    0 <= ei && ei < this.HS && ii.set(Ri - ui, ei, mi - Ui, this.catnipId)
                  } else if (Ii < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance + this.autumnFernChance) {
                    const ei = li + 1 - Wi;
                    0 <= ei && ei < this.HS && ii.set(Ri - ui, ei, mi - Ui, this.autumnFernId)
                  }
                }
              }
              if (this.doFlowerGen && this.totalFlowerPatchChance > 0 && li + 1 >= Wi) {
                const Ii = this.flowerPatchPointGen.getClosestPoint(Ri, mi),
                  vi = (0, ei.w)(Ii, Ri, mi);
                if (vi < this.maxPatchRadius) {
                  const ei = this.flowerPatchRandom;
                  ei.reseed(`${Ii[0]}${Ii[1]}${this.seed}flowerpatch`);
                  const Si = Math.floor(ei.next() * this.totalFlowerPatchChance);
                  let Pi = 0,
                    Di = 0;
                  for (; Pi <= Si;) Pi += this.flowerInfos[Di].patchChance, Di++;
                  const Zi = this.flowerInfos[Di - 1];
                  if (vi < Zi.patchRadius && Gi.next() < Zi.insidePatchSpawnChance) {
                    const ei = Zi.flower;
                    ii.set(Ri - ui, li + 1 - Wi, mi - Ui, this.blockMetadata[ei].id)
                  }
                }
              }
            }
            if (0 !== this.cactusChance) {
              const ei = this.cactusRandom;
              ei.reseed(`${Ri}${mi}${this.seed}cactus`);
              const Gi = ei.next();
              if (Gi < this.cactusChance) {
                const Ii = Math.floor(ei.next() * (this.maxCactusHeight - 1)) + 1,
                  vi = Math.min(li + Ii + 1, Wi + this.HS),
                  Si = Gi < this.cactusChance * (2 / 3);
                for (let ei = Math.max(li + 1, Wi); ei < vi; ei++) ii.set(Ri - ui, ei - Wi, mi - Ui, Si ? this.fatCactusId : this.cactusId)
              }
            }
          }
        }
      },
      66138: (ii, ui, Ui) => {
        Ui.d(ui, {
          b: () => Ii,
          c: () => Gi,
          g: () => li
        });
        var ei = Ui(66141),
          Ri = Ui(66156),
          Wi = Ui(66150),
          mi = Ui(66162);

        function li(ii) {
          return new ei.f([{
            amplitude: 11,
            frequency: 1 / 4e3
          }, {
            amplitude: 4,
            frequency: .001
          }], `${ii}GlobalHeightmapOffset`)
        }
        class Gi {
          constructor(ii) {
            this.globalHeightmap = ii
          }
          getNoWaterHeightmapVal(ii, ui, Ui) {
            const ei = ii,
              Ri = ui;
            let Wi = 0;
            for (const {
                biome: li,
                weight: Gi
              }
              of Ui) Wi += li.getHeightmapVal(ei, Ri) * Gi;
            const mi = this.globalHeightmap.getOctaves(ei, Ri);
            return Math.floor(Wi) + Math.floor(mi)
          }
        }
        class Ii {
          constructor(ii, ui, Ui, ei, Ri) {
            this.closestBiomesForChunk = ii, this.nearestFixedPrefabInfoForChunk = ui, this.noWaterHeightmapGenerator = Ui, this.heightmapPerturb = ei, this.waterBodyGenerator = Ri
          }
          generateAndSet(ii, ui, Ui) {
            const ei = this.closestBiomesForChunk.getOrGenerate(ii, ui),
              Ri = Math.floor(this.heightmapPerturb.getOctaves(ii, ui)),
              mi = Math.floor(this.heightmapPerturb.getOctaves(ii + 200, ui + 778)),
              li = this.waterBodyGenerator.columnMayHaveScatteredLakes(ei, ii, ui),
              Gi = this.getWithWaterHeightmapVal(ii + Ri, ui + mi, ei, li);
            let {
              groundHeight: Ii,
              waterHeight: vi,
              cavesAllowedBelowY: Si,
              isLake: Pi
            } = Gi;
            const Di = ei[0].biome.carveGround(ii, ui, Ii);
            null !== Di && (Ii = Di, vi = Wi.q, Si = Di - Wi.f, Pi = 0), this.setHeightmapValuesWithFixedPrefabSmoothing(ii, ui, Ri, mi, Ui, Ii, vi, Si, Pi)
          }
          getWithWaterHeightmapVal(ii, ui, Ui, ei) {
            const Ri = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(ii, ui, Ui),
              {
                distFromWater: mi,
                waterRadius: li,
                waterHeight: Gi,
                waterbedHeight: Ii,
                isLake: vi,
                needOutsideWaterDist: Si
              } = this.waterBodyGenerator.getInfoNeededForWaterGen(ii, ui, ei);
            let Pi = 0,
              Di = Wi.q,
              Zi = Wi.l,
              Xi = 0;
            const Qi = li + Si;
            if (mi <= Qi) {
              const ii = li + 4,
                ui = Gi + 2;
              if (mi <= li) {
                let ii = mi / li;
                vi ? (ii *= ii * ii, Pi = Math.floor(Ii + (Gi - Ii) * ii - 2)) : (ii *= ii, Pi = Math.floor(Ii + (Gi - Ii) * ii)), Di = Gi, Xi = vi ? 1 : 0;
                const ui = Ui[0].biome.waterKept;
                ui < 1 && (Di = Ii + Math.floor((Gi - Ii) * ui), Pi >= Di && (Di = Wi.q, Xi = Wi.j))
              } else if (mi <= ii) {
                const Ui = (mi - li) / (ii - li);
                Pi = Gi + Math.ceil((ui - Gi) * Ui)
              } else {
                const Ui = (mi - ii) / (Qi - ii);
                Pi = ui + Math.ceil((Ri - ui) * Ui)
              }
              Zi = Pi - Wi.f
            } else Pi = Ri;
            return {
              groundHeight: Pi,
              waterHeight: Di,
              cavesAllowedBelowY: Zi,
              isLake: Xi
            }
          }
          setHeightmapValuesWithFixedPrefabSmoothing(ii, ui, Ui, ei, li, Gi, Ii, vi, Si) {
            const Pi = mi.b.smoothHeightmapForFixedPointPrefab(Math.round(ii + Ui / 4), Math.round(ui + ei / 4), Gi, this.nearestFixedPrefabInfoForChunk);
            null !== Pi && Ii > (Gi = Pi) && (Ii = Wi.q, Si = 0), li.set(ii, ui, Ri.g.GroundHeight, Gi), li.set(ii, ui, Ri.g.WaterHeight, Ii), li.set(ii, ui, Ri.g.CavesAllowedBelowY, vi), li.set(ii, ui, Ri.g.IsLake, Si), this.shouldCurtailCave(ii, ui, null !== Pi) && li.set(ii, ui, Ri.g.CavesAllowedBelowY, Gi - Wi.f)
          }
          shouldCurtailCave(ii, ui, Ui) {
            if (Ui) return !0;
            const ei = Math.max(Math.abs(ii), Math.abs(ui));
            if (ei < 50) return !0;
            const Ri = Math.min(Math.abs((ii - 300) % 1e3), 1e3 - Math.abs((ii - 300) % 1e3)),
              Wi = Math.min(Math.abs((ui - 300) % 1e3), 1e3 - Math.abs((ui - 300) % 1e3));
            return ei > 1e4 && Math.max(Ri, Wi) < 50
          }
        }
      },
      66196: (ii, ui, Ui) => {
        Ui.d(ui, {
          d: () => vi
        });
        var ei = Ui(66141),
          Ri = Ui(66199),
          Wi = Ui.n(Ri),
          mi = Ui(3999),
          li = Ui(66240),
          Gi = Ui(66153);
        const Ii = new li.e("point cells", 500, 6e4);
        class vi {
          constructor(ii, ui, Ui, ei, Ri, Wi, mi) {
            let li = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              vi = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              Si = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : void 0;
            if (this.name = ii, this.seed = Ri, this.minDist = void 0, this.variableDensitySettings = void 0, this.gridSize = void 0, this.cachedCells = Ii.partition(), this._tempCellCoord = [0, 0], this.useIsPoint = void 0, this.useKthClosestPoint = void 0, this.useJitteredGrid = void 0, this.customCellGap = void 0, this.mostRecentlyAccessedCell = null, this.backend = (0, Gi.Y)(), console.assert(Number.isInteger(ui)), this.minDist = ui, this.variableDensitySettings = li, this.customCellGap = Si, this.useJitteredGrid = vi, this.gridSize = Math.floor(Math.sqrt(Wi * Math.pow(ui, 2))), vi) {
              const ii = this.gridSize % ui;
              0 !== ii && (this.gridSize += ui - ii)
            } else {
              const ii = this.gridSize % mi;
              0 !== ii && (this.gridSize += mi - ii)
            }
            this.useIsPoint = Ui, this.useKthClosestPoint = ei
          }
          assertReachableFromChunkCentre(ii, ui) {
            const Ui = ii / 2 + ui - 1;
            if (this.gridSize < Ui) throw new Error(`PointsGenerator "${this.name}" has gridSize=${this.gridSize} but needs >= ${Ui} (chunkSize=${ii}, halfBox=${ui}). Points near chunk edges would be missed.`)
          }
          isPoint(ii, ui) {
            const Ui = this.getCellCoordFromGlobalCoord(ii, ui),
              {
                pointsSet: ei
              } = this.getCell(Ui[0], Ui[1]);
            return !!ei.has((0, li.g)(ii, ui))
          }
          getClosestPoint(ii, ui) {
            const Ui = this.getCellCoordFromGlobalCoord(ii, ui),
              Ri = this.getCell(Ui[0], Ui[1]),
              Wi = this._getPointsSurroundingCell(Ui, Ri);
            let mi = [0, 0],
              li = 1e4;
            for (const Gi of Wi) {
              const Ui = (0, ei.D)(Gi, ii, ui);
              Ui < li && (mi = Gi, li = Ui)
            }
            return mi
          }
          getKClosestPointsWithWeights(ii, ui, Ui) {
            const ei = this.getCellCoordFromGlobalCoord(ii, ui),
              Ri = this.getCell(ei[0], ei[1]);
            return this._getPointsSurroundingCell(ei, Ri), this._getClosestPointsForGeneratedCell(Ri, ii, ui, Ui)
          }
          getPointsAroundPoint(ii, ui) {
            const Ui = this.getCellCoordFromGlobalCoord(ii, ui),
              ei = this.getCell(Ui[0], Ui[1]);
            return this._getPointsSurroundingCell(Ui, ei)
          }
          _getPointsSurroundingCell(ii, ui) {
            if (!ui.surroundingPoints) {
              const Wi = [...ui.points];
              for (let ui = ii[0] - 1; ui <= ii[0] + 1; ui++)
                for (let mi = ii[1] - 1; mi <= ii[1] + 1; mi++) ei = ui, Ri = mi, ((Ui = ii)[0] !== ei || Ui[1] !== Ri) && Wi.push(...this.getCell(ui, mi).points);
              ui.surroundingPoints = Wi
            }
            var Ui, ei, Ri;
            return ui.surroundingPoints
          }
          _getClosestPointsForGeneratedCell(ii, ui, Ui, Ri) {
            let Wi = [0, 0],
              mi = 1e5;
            for (const Ii of ii.surroundingPoints) {
              const ii = (0, ei.D)(Ii, ui, Ui);
              ii < mi && (Wi = Ii, mi = ii)
            }
            const li = [{
              pt: Wi,
              distDiffFromFirstPt: 0,
              weight: 0
            }];
            let Gi = Ri;
            for (let Ii = 0; Ii < ii.surroundingPoints.length; Ii++) {
              const vi = ii.surroundingPoints[Ii];
              if (vi[0] === Wi[0] && vi[1] === Wi[1]) continue;
              const Si = (0, ei.D)(vi, ui, Ui) - mi;
              Si < Ri && (li.push({
                pt: vi,
                distDiffFromFirstPt: Si,
                weight: 0
              }), Gi += Ri - Si)
            }
            for (const ei of li) ei.weight = (Ri - ei.distDiffFromFirstPt) / Gi;
            return li
          }
          getCellCoordFromGlobalCoord(ii, ui) {
            return this._tempCellCoord[0] = Math.floor(ii / this.gridSize), this._tempCellCoord[1] = Math.floor(ui / this.gridSize), this._tempCellCoord
          }
          getCell(ii, ui) {
            if (this.mostRecentlyAccessedCell && this.mostRecentlyAccessedCell.coord[0] === ii && this.mostRecentlyAccessedCell.coord[1] === ui) return this.mostRecentlyAccessedCell;
            const Ui = this.cachedCells.get(ii, ui);
            if (Ui) return this.mostRecentlyAccessedCell = Ui, Ui;
            const {
              points: ei,
              pointsSet: Ri
            } = this.generateRandomPointsForCell(ii, ui), Wi = {
              coord: [ii, ui],
              points: ei,
              pointsSet: Ri,
              surroundingPoints: null
            };
            return this.cachedCells.set(ii, ui, Wi), this.mostRecentlyAccessedCell = Wi, Wi
          }
          generateRandomPointsForCell(ii, ui) {
            const Ui = ii * this.gridSize,
              ei = ui * this.gridSize;
            let Ri;
            const Gi = this.useJitteredGrid ? null : this.poissonCell(ii, ui, Ui, ei),
              Ii = null === Gi ? null : this.backendPoints(Gi, Ui, ei);
            if (null !== Ii) {
              Ri = [];
              for (let ii = 0; ii + 1 < Ii.length; ii += 2) Ri.push([Ii[ii], Ii[ii + 1]])
            } else if (null !== Gi) {
              const ii = new mi.k(Gi.seed),
                ui = () => ii.next();
              let li;
              const {
                shapeSize: Ii,
                variable: vi
              } = Gi;
              li = null === vi ? new(Wi())({
                shape: [Ii, Ii],
                minDistance: this.minDist,
                maxDistance: this.minDist,
                tries: 40
              }, ui) : new(Wi())({
                shape: [Ii, Ii],
                minDistance: vi.min,
                maxDistance: vi.max,
                tries: 10,
                distanceFunction: ii => vi.jv(ii[0], ii[1])
              }, ui);
              Ri = li.fill().map((ii => [Math.floor(Ui + ii[0]), Math.floor(ei + ii[1])]))
            } else {
              const Wi = new mi.k(`${ii}${ui}${this.seed}jitter`);
              Ri = [];
              const li = Ui + this.gridSize,
                Gi = ei + this.gridSize;
              for (let ii = Ui; ii < li; ii += this.minDist)
                for (let ui = ei; ui < Gi; ui += this.minDist) {
                  const Ui = ii + Math.floor(Wi.next() * this.minDist),
                    ei = ui + Math.floor(Wi.next() * this.minDist);
                  Ri.push([Ui, ei])
                }
            }
            let vi;
            if (this.useIsPoint) {
              vi = new Set;
              for (const ii of Ri) vi.add((0, li.g)(ii[0], ii[1]))
            }
            return {
              pointsSet: vi,
              points: this.useKthClosestPoint ? Ri : null
            }
          }
          poissonCell(ii, ui, Ui, ei) {
            const Ri = `${ii}${ui}${this.seed}pts`,
              Wi = this.gridSize - (this.customCellGap || this.minDist);
            if (null === this.variableDensitySettings) return {
              seed: Ri,
              shapeSize: Wi,
              variable: null
            };
            const {
              func: mi,
              min: li,
              max: Gi
            } = this.variableDensitySettings, Ii = Gi - li;
            return {
              seed: Ri,
              shapeSize: Wi,
              variable: {
                min: li,
                max: Gi,
                jv: (ii, ui) => (mi([ii + Ui, ui + ei]) - li) / Ii
              }
            }
          }
          backendPoints(ii, ui, Ui) {
            let {
              seed: ei,
              shapeSize: Ri,
              variable: Wi
            } = ii;
            const mi = this.backend;
            return null === mi ? null : null === Wi ? mi.poissonCell(ei, ui, Ui, Ri, this.minDist) : mi.poissonCellVariable(ei, ui, Ui, Ri, Wi.min, Wi.max, Wi.jv)
          }
        }
      },
      66250: (ii, ui, Ui) => {
        Ui.r(ui), Ui.d(ui, {
          WorldGenerator: () => Ze
        });
        var ei = Ui(66141),
          Ri = Ui(66196),
          Wi = Ui(66156),
          mi = Ui(66150),
          li = Ui(43226),
          Gi = Ui(458),
          Ii = Ui(3999);
        class vi {
          constructor(ii, ui, Ui, ei) {
            this.HS = ii, this.pointsGenerator = ui, this.seed = ei, this.tempChunkCoord = [0, 0], this.chunkSearchRadius = void 0, this.chunkSearchRadius = Math.floor(.5 * Ui / this.HS) + 1
          }
          getChunkCoordFromGlobalCoord(ii, ui) {
            return this.tempChunkCoord[0] = Math.floor(ii / this.HS), this.tempChunkCoord[1] = Math.floor(ui / this.HS), this.tempChunkCoord
          }
          getSurroundingFeatures(ii, ui) {
            const Ui = this.getChunkCoordFromGlobalCoord(ii, ui),
              ei = [];
            for (let Ri = Ui[0] - this.chunkSearchRadius; Ri <= Ui[0] + this.chunkSearchRadius; Ri++)
              for (let ii = Ui[1] - this.chunkSearchRadius; ii <= Ui[1] + this.chunkSearchRadius; ii++) this.pointsGenerator.isPoint(Ri, ii) && ei.push(this.getRandomPointInChunk(Ri, ii));
            return ei
          }
          getRandomPointInChunk(ii, ui) {
            const Ui = ii * this.HS,
              ei = ui * this.HS,
              Ri = new Ii.k(`${ii}|${ui}|${this.seed}`);
            return [Ui + Math.floor(Ri.next() * this.HS), ei + Math.floor(Ri.next() * this.HS)]
          }
        }
        var Si = Ui(66240),
          Pi = Ui(66153);
        class Di {
          constructor(ii, ui, Ui, ei) {
            this.numCaveTypes = ii, this.caveTypeToBlockIds = ui, this.caveTypePrioritization = Ui, this.HS = ei
          }
        }
        class Zi extends Di {
          constructor(ii, ui, Ui, ei, Ri) {
            super(ii, ui, Ui, ei), this.data = Ri
          }
          getOrGenerate(ii, ui, Ui, ei) {
            return this.data.getOrGenerate(ii, ui, Ui, ei)
          }
          viewJustInnerChunk() {
            return new Xi(this.numCaveTypes, this.caveTypeToBlockIds, this.caveTypePrioritization, this.HS, this.data.viewJustInnerChunk())
          }
        }
        class Xi extends Di {
          constructor(ii, ui, Ui, ei, Ri) {
            super(ii, ui, Ui, ei), this.data = Ri
          }
          getOrGenerate(ii, ui, Ui, ei) {
            return this.data.get(ii, ui, Ui, ei)
          }
          int16DataAt(ii, ui) {
            var Ui, ei, Ri;
            return null !== (Ui = null === (ei = (Ri = this.data).int16DataAt) || void 0 === ei ? void 0 : ei.call(Ri, ii, ui)) && void 0 !== Ui ? Ui : null
          }
        }

        function Qi(ii) {
          const ui = ii.high - ii.low;
          return {
            low: ii.low,
            high: ii.high,
            midpoint: (ii.low + ii.high) / 2,
            width: ui,
            halfWidth: ui / 2
          }
        }
        const zi = new Float64Array(2 * Gi.w * Gi.w);
        class Yi {
          constructor(ii, ui, Ui, ei) {
            this.HS = ui, this.caveMetadataForChunkCache = void 0, this.native = void 0, this.caveMetadataForChunkCache = new Ti(ii, ui, Ui, ei), this.native = ui === Gi.w && 16 === this.caveMetadataForChunkCache.numCaveTypes ? (0, Pi.P)(ii) : null
          }
          get nativeCaves() {
            return this.native
          }
          static isInCave(ii, ui, Ui, ei) {
            for (let Ri = 0; Ri < ei.numCaveTypes; Ri++) {
              const mi = ei.getOrGenerate(ii, Ui, Ri, Wi.e.FloorY),
                li = ei.getOrGenerate(ii, Ui, Ri, Wi.e.CeilingY);
              if (mi <= ui && ui <= li) return !0
            }
            return !1
          }
          static addCavesToChunk(ii, ui, Ui, ei, Ri, li) {
            const Gi = new Ii.k(`caveBlocks${ui}|${Ui}|${ei}`);
            for (let Ii = ui; Ii < ui + li.HS; Ii++)
              for (let vi = ei; vi < ei + li.HS; vi++) {
                const Si = Ri.get(Ii, vi, Wi.g.GroundHeight);
                for (const Ri of li.caveTypePrioritization) {
                  const Pi = li.getOrGenerate(Ii, vi, Ri, Wi.e.FloorY);
                  if (Pi === mi.n) continue;
                  const Di = li.getOrGenerate(Ii, vi, Ri, Wi.e.CeilingY),
                    Zi = Math.min(Di + 1, Ui + li.HS, Si + 1),
                    Xi = li.caveTypeToBlockIds[Ri];
                  for (let Ri = Math.max(Pi, Ui); Ri < Zi; Ri++) {
                    const Wi = "number" === typeof Xi ? Xi : Xi.sample(Gi);
                    ii.set(Ii - ui, Ri - Ui, vi - ei, Wi)
                  }
                }
              }
          }
          getCaveHeightmapVals(ii, ui, Ui) {
            const Ri = null === this.native ? null : Yi.nativeChunk(this.native, ii, ui, Ui);
            if (null !== Ri) return this.getCaveHeightmapValsFromInner(ii, ui, Ui, Ri);
            const mi = new si(this.caveMetadataForChunkCache, Ui, this.HS),
              {
                numCaveTypes: li,
                caveTypeToBlockId: Gi,
                caveTypePrioritization: Ii
              } = this.caveMetadataForChunkCache,
              vi = ei.d.create(this.HS, [ii, ui], li, Wi.e.NumFields, mi);
            return new Zi(li, Gi, Ii, this.HS, vi)
          }
          getCaveHeightmapValsFromInner(ii, ui, Ui, Ri) {
            const mi = new si(this.caveMetadataForChunkCache, Ui, this.HS),
              {
                numCaveTypes: li,
                caveTypeToBlockId: Gi,
                caveTypePrioritization: Ii
              } = this.caveMetadataForChunkCache,
              vi = null === this.native ? mi : new di(this.native, Ui, mi),
              Si = ei.d.fromInner(Ri, this.HS, [ii, ui], li, Wi.e.NumFields, vi);
            return new Zi(li, Gi, Ii, this.HS, Si)
          }
          static nativeChunk(ii, ui, Ui, ei) {
            const Ri = zi,
              mi = Gi.w * Gi.w;
            let li = 0;
            for (let Ii = ui; Ii < ui + Gi.w; Ii++)
              for (let ii = Ui; ii < Ui + Gi.w; ii++) Ri[li] = ei.getOrGenerate(Ii, ii, Wi.g.GroundHeight), Ri[mi + li] = ei.getOrGenerate(Ii, ii, Wi.g.CavesAllowedBelowY), li++;
            return ii.chunk(ui, Ui, Ri)
          }
        }
        class di {
          constructor(ii, ui, Ui) {
            this.native = ii, this.heightmapVals = ui, this.js = Ui
          }
          generateAndSet(ii, ui, Ui) {
            const ei = this.heightmapVals.getOrGenerate(ii, ui, Wi.g.GroundHeight),
              Ri = this.heightmapVals.getOrGenerate(ii, ui, Wi.g.CavesAllowedBelowY),
              mi = this.native.column(ii, ui, ei, Ri);
            if (null !== mi)
              for (let li = 0; li < 16; li++) Ui.set(ii, ui, li, Wi.e.FloorY, mi[2 * li]), Ui.set(ii, ui, li, Wi.e.CeilingY, mi[2 * li + 1]);
            else this.js.generateAndSet(ii, ui, Ui)
          }
        }
        class si {
          constructor(ii, ui, Ui) {
            if (this.caveMetadataForChunkCache = ii, this.heightmapVals = ui, this.caveGeneratorsPerChunk = [], Ui !== Gi.w) throw new Error(`Cave generation is not supported for chunk sizes other than ${Gi.w}`)
          }
          generateAndSet(ii, ui, Ui) {
            const ei = (0, Gi.J)(ii),
              Ri = (0, Gi.J)(ui);
            this.getOrCreateCaveGeneratorForChunk(ei, Ri).generateAndSet(ii, ui, Ui)
          }
          getOrCreateCaveGeneratorForChunk(ii, ui) {
            return void 0 === this.caveGeneratorsPerChunk[ii] && (this.caveGeneratorsPerChunk[ii] = []), void 0 === this.caveGeneratorsPerChunk[ii][ui] && (this.caveGeneratorsPerChunk[ii][ui] = this.caveMetadataForChunkCache.getOrCreateCaveGeneratorForChunk(ii, ui, this.heightmapVals)), this.caveGeneratorsPerChunk[ii][ui]
          }
        }
        class Oi {
          constructor(ii, ui, Ui, ei, Ri, Wi) {
            this.heightmapVals = ii, this.spaghettiCaveMetadataForChunk = ui, this.pitCaveMetadataForChunk = Ui, this.ravineCaveMetadataForChunk = ei, this.sphereCaveMetadataForChunk = Ri, this.numCaveTypes = Wi
          }
          generateAndSet(ii, ui, Ui) {
            this.setDefaultCaves(ii, ui, Ui), this.generateAndSetSpaghettiCaves(ii, ui, Ui), this.generateAndSetPitCaves(ii, ui, Ui), this.generateAndSetRavineCaves(ii, ui, Ui), this.generateAndSetSphereCaves(ii, ui, Ui), this.removeCavesNearWater(ii, ui, Ui)
          }
          setDefaultCaves(ii, ui, Ui) {
            for (let ei = 0; ei < this.numCaveTypes; ei++) Ui.set(ii, ui, ei, Wi.e.FloorY, mi.n), Ui.set(ii, ui, ei, Wi.e.CeilingY, mi.n)
          }
          generateAndSetSpaghettiCaves(ii, ui, Ui) {
            for (const ei of this.spaghettiCaveMetadataForChunk) {
              const Ri = ei.caveEdgeNoiseGenerator.getOctaves(ii, ui);
              if (Ri >= Oi.SPAGHETTI_CAVE_EDGE_CUTOFF) continue;
              const li = ei.caveHeightNoiseGenerator.getOctaves(ii, ui);
              if (li === mi.d) continue;
              if (!(ei.caveHeightThreshold.low < li && li < ei.caveHeightThreshold.high)) continue;
              let Gi;
              {
                let ii = 1 - Math.abs(li - ei.caveHeightThreshold.midpoint) / ei.caveHeightThreshold.halfWidth;
                ii = Math.min(ei.caveHeightPercentageUpperBound, ii), Gi = ei.caveHeightMax * ii
              }
              Ri > 0 && (Gi *= (Oi.SPAGHETTI_CAVE_EDGE_CUTOFF - Ri) / Oi.SPAGHETTI_CAVE_EDGE_CUTOFF);
              const Ii = ei.caveXZPerturbNoiseGenerator.getOctaves(ii, ui),
                vi = ei.caveXZPerturbNoiseGenerator.getOctaves(ii + 980, ui - 370),
                Si = ei.caveYPerturbNoiseGenerator.getOctaves(ii + Ii, ui + vi),
                Pi = Math.floor(ei.caveCentreY + Si - Gi);
              let Di = Math.floor(ei.caveCentreY + Si + Gi);
              Di + 1 === this.heightmapVals.getOrGenerate(ii, ui, Wi.g.GroundHeight) && Di++, Ui.set(ii, ui, ei.caveType, Wi.e.FloorY, Pi), Ui.set(ii, ui, ei.caveType, Wi.e.CeilingY, Di)
            }
          }
          generateAndSetPitCaves(ii, ui, Ui) {
            for (const ei of this.pitCaveMetadataForChunk) {
              const Ri = ei.pitMinX,
                mi = ei.pitMaxX,
                li = ei.pitMinZ,
                Gi = ei.pitMaxZ;
              if (ii < ei.reachMinX || ii > ei.reachMaxX || ui < ei.reachMinZ || ui > ei.reachMaxZ) continue;
              const Ii = ii + ei.pitXZPerturbNoiseGenerator.getOctaves(ii, ui),
                vi = ui + ei.pitXZPerturbNoiseGenerator.getOctaves(ii + 430, ui - 330);
              if (Ii < Ri || Ii > mi || vi < li || vi > Gi) continue;
              const Si = null === ei.pitHeightPerturbNoiseGenerator,
                Pi = ei.pitFloorYPerturbNoiseGenerator.getOctaves(ii, ui),
                Di = Si ? 0 : ei.pitHeightPerturbNoiseGenerator.getOctaves(ii, ui);
              let Zi = ei.pitFloorY + Pi,
                Xi = ei.pitFloorY + ei.pitHeight + Di;
              const Qi = 4,
                zi = Math.min(Ii - Ri, mi - Ii),
                Yi = Math.min(vi - li, Gi - vi),
                di = Math.min(zi, Yi);
              if (di < Qi) {
                const Ui = 1 - di / Qi;
                Zi += (5 + ei.pitMidpointYPerturbNoiseGenerator.getOctaves(ii, ui)) * Ui, Si || (Xi -= (Xi - Zi) * Ui)
              }
              Zi = Math.floor(Zi), Xi = Math.floor(Xi), (Si || Xi + 1 === this.heightmapVals.getOrGenerate(ii, ui, Wi.g.GroundHeight)) && Xi++;
              let si = ei.caveType;
              null !== ei.wallType && (zi <= .9 || Yi <= .9) ? si = ei.wallType : ei.pitCeilingThickness > 0 && (Xi -= ei.pitCeilingThickness, Ui.set(ii, ui, ei.ceilingType, Wi.e.FloorY, Xi), Ui.set(ii, ui, ei.ceilingType, Wi.e.CeilingY, Xi + ei.pitCeilingThickness)), Ui.set(ii, ui, si, Wi.e.FloorY, Zi), Ui.set(ii, ui, si, Wi.e.CeilingY, Xi)
            }
          }
          generateAndSetRavineCaves(ii, ui, Ui) {
            for (const Ri of this.ravineCaveMetadataForChunk) {
              const mi = Ri.ravineCentre,
                li = Ri.ravineWidth,
                Gi = Ri.ravineLength,
                Ii = ii - mi[0],
                vi = ui - mi[1];
              if (Ii * Ii + vi * vi > Ri.reachDistanceSquared) continue;
              if (Math.abs(Ii * Ri.axisNormalX + vi * Ri.axisNormalZ) > Ri.reachFromAxis) continue;
              const Si = ii + Ri.ravineXZPerturbNoiseGenerator.getOctaves(ii, ui),
                Pi = ui + Ri.ravineXZPerturbNoiseGenerator.getOctaves(ii + 430, ui - 330),
                Di = (0, ei.D)(mi, Si, Pi);
              if (Di > Gi) continue;
              const Zi = [Si, Pi],
                Xi = mi,
                Qi = [mi[0] + Ri.ravineDirection[0], mi[1] + Ri.ravineDirection[1]],
                zi = (0, ei.p)(Zi, Xi, Qi),
                Yi = li * (1 - Di / Gi);
              if (zi > Yi) continue;
              const di = Ri.ravineYPerturbNoiseGenerator.getOctaves(ii, ui);
              let si = Ri.ravineFloorY + di,
                Oi = Ri.ravineFloorY + Ri.ravineHeight + di;
              const ti = 3,
                Ti = Yi - zi;
              if (Ti < ti) {
                const ii = 1 - Ti / ti;
                si += Ri.ravineHeight * ii
              }
              si = Math.floor(si), Oi = Math.floor(Oi), Oi + 1 === this.heightmapVals.getOrGenerate(ii, ui, Wi.g.GroundHeight) && Oi++, Ui.set(ii, ui, Ri.caveType, Wi.e.FloorY, si), Ui.set(ii, ui, Ri.caveType, Wi.e.CeilingY, Oi)
            }
          }
          generateAndSetSphereCaves(ii, ui, Ui) {
            for (const ei of this.sphereCaveMetadataForChunk) {
              const Ri = ii - ei.sphereCentreX,
                mi = ui - ei.sphereCentreZ;
              if (Ri * Ri + mi * mi > ei.reachDistanceSquared) continue;
              const li = ii + ei.sphereXZPerturbNoiseGenerator.getOctaves(ii, ui),
                Gi = ui + ei.sphereXZPerturbNoiseGenerator.getOctaves(ii + 430, ui - 330),
                Ii = ei.sphereCentreX - li,
                vi = ei.sphereCentreZ - Gi,
                Si = Ii * Ii + vi * vi;
              if (Si > ei.sphereRadiusSquared) continue;
              const Pi = Math.sqrt(ei.sphereRadiusSquared - Si),
                Di = Math.floor(ei.sphereCentreY - Pi);
              let Zi = Math.floor(ei.sphereCentreY + Pi);
              Zi + 1 === this.heightmapVals.getOrGenerate(ii, ui, Wi.g.GroundHeight) && Zi++, Ui.set(ii, ui, ei.caveType, Wi.e.FloorY, Di), Ui.set(ii, ui, ei.caveType, Wi.e.CeilingY, Zi)
            }
          }
          removeCavesNearWater(ii, ui, Ui) {
            const ei = this.heightmapVals.getOrGenerate(ii, ui, Wi.g.CavesAllowedBelowY);
            if (ei !== mi.l)
              for (let Ri = 0; Ri < this.numCaveTypes; Ri++) {
                if (Ui.get(ii, ui, Ri, Wi.e.CeilingY) <= ei) continue;
                Ui.get(ii, ui, Ri, Wi.e.FloorY) <= ei ? Ui.set(ii, ui, Ri, Wi.e.CeilingY, ei) : (Ui.set(ii, ui, Ri, Wi.e.FloorY, mi.n), Ui.set(ii, ui, Ri, Wi.e.CeilingY, mi.n))
              }
          }
        }
        Oi.SPAGHETTI_CAVE_EDGE_CUTOFF = .08;
        const ti = new Si.e("cave chunk metadata", 100, 6e4);
        class Ti {
          constructor(ii, ui, Ui, Wi) {
            this.seed = ii, this.spaghettiCaveMetadata = void 0, this.pitCaveMetadata = void 0, this.ravineCaveMetadata = void 0, this.sphereCaveMetadata = void 0, this.numCaveTypes = void 0, this.caveTypeToBlockId = void 0, this.caveTypePrioritization = void 0, this.perChunkCache = ti.partition();
            let mi = 0;
            const li = [],
              Si = [];
            {
              const {
                spaghettiCaveMetadata: ui,
                nextCaveType: Ui
              } = function(ii, ui) {
                const Ui = {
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
                  Ri = [...[{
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
                  }].map((ii => ({
                    ...Ui,
                    ...ii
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
                  Wi = [];
                for (let mi = 0; mi < Ri.length; mi++) {
                  const Ui = Ri[mi];
                  let li = 0;
                  for (const ii of Ui.caveYPerturbNoiseParams) li += ii.amplitude;
                  for (let Ri = 0; Ri < Ui.count; Ri++) Wi.push({
                    caveType: ui++,
                    caveEdgeNoiseGenerator: new ei.f(Ui.caveEdgeNoiseParams, `${ii}CaveCutoff${mi}${Ri}`),
                    caveHeightNoiseGenerator: new ei.j(Ui.caveHeightNoiseParams, Ui.caveHeightNoiseThresholdParams, `${ii}Cave${mi}${Ri}`),
                    caveHeightThreshold: Qi(Ui.caveHeightNoiseThresholdParams),
                    caveHeightMax: Ui.caveHeightMax,
                    caveHeightPercentageUpperBound: Ui.caveHeightPercentageUpperBound,
                    caveXZPerturbNoiseGenerator: new ei.f(Ui.caveXZPerturbNoiseParams, `${ii}CaveHeightPerturb${mi}${Ri}`),
                    caveYPerturbNoiseGenerator: new ei.f(Ui.caveYPerturbNoiseParams, `${ii}CaveHeightNoise${mi}${Ri}`),
                    caveCentreY: Ui.caveCentreYMin + li
                  })
                }
                return {
                  spaghettiCaveMetadata: Wi,
                  nextCaveType: ui
                }
              }(ii, mi);
              this.spaghettiCaveMetadata = ui, mi = Ui
            } {
              const {
                pitCaveMetadata: Pi,
                nextCaveType: Di
              } = function(ii, ui, Ui, Wi, mi, li, Si) {
                const Pi = [{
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
                    fillBlockId: (0, Gi.B)(Wi, Ui),
                    wallBlockIds: new Ii.h([{
                      value: Ui.Stone.id,
                      weight: 3
                    }, {
                      value: Ui["Compressed Messy Stone"].id,
                      weight: 5
                    }, {
                      value: Ui.Magma.id,
                      weight: 1
                    }]),
                    ceilingParams: {
                      blockIds: 0,
                      minThickness: 2,
                      maxThickness: 5
                    },
                    numChunksBetweenPits: 2
                  }],
                  Di = [];
                for (const Gi of Pi) {
                  let Ui = 0;
                  for (const ii of Gi.pitXZPerturbNoiseParams) Ui += ii.amplitude;
                  for (let Wi = 0; Wi < Gi.count; Wi++) {
                    const Wi = Di.length,
                      Pi = new ei.f(Gi.pitXZPerturbNoiseParams, `${ii}DistPitPerturb${Wi}`),
                      Zi = `${ii}PitGen${Wi}`,
                      Xi = new Ri.d("cavePit", Gi.numChunksBetweenPits, !0, !1, Zi, 100, ui),
                      Qi = new vi(ui, Xi, Gi.pitMaxWidth + 2 * Ui, Zi);
                    console.assert(Qi.chunkSearchRadius <= Gi.numChunksBetweenPits / 2, `Cannot have overlapping cave features (pits), ${Qi.chunkSearchRadius} ${Gi.numChunksBetweenPits/2}`);
                    const zi = new Ii.m(Gi.pitMinWidth, Gi.pitMaxWidth),
                      Yi = new Ii.m(Gi.pitMinFloorY, Gi.pitMaxFloorY),
                      di = new Ii.m(Gi.pitMinHeight, Gi.pitMaxHeight),
                      si = new ei.f(Gi.pitFloorYPerturbNoiseParams, `${ii}yPitPerturb${Wi}`);
                    let Oi = null;
                    null !== Gi.pitHeightPerturbNoiseParams && (Oi = new ei.f(Gi.pitHeightPerturbNoiseParams, `${ii}heightPitPerturb${Wi}`));
                    const ti = new ei.f(Gi.pitMidpointNoiseParams, `${ii}edgesPitPerturb${Wi}`),
                      Ti = mi++;
                    li[Ti] = Gi.fillBlockId;
                    let qi = null;
                    null !== Gi.wallBlockIds && (qi = mi++, li[qi] = Gi.wallBlockIds);
                    let gi = null,
                      ri = null;
                    null !== Gi.ceilingParams && (gi = mi++, ri = new Ii.m(Gi.ceilingParams.minThickness, Gi.ceilingParams.maxThickness), li[gi] = Gi.ceilingParams.blockIds), void 0 !== Gi.priority && (Si[Ti] = Gi.priority, null !== qi && (Si[qi] = Gi.priority), null !== gi && (Si[gi] = Gi.priority)), Di.push({
                      caveType: Ti,
                      wallType: qi,
                      ceilingType: gi,
                      pitCeilingThicknessDistribution: ri,
                      pitPointGenerator: Qi,
                      pitXZPerturbNoiseGenerator: Pi,
                      pitWidthDistribution: zi,
                      pitLengthDistribution: zi,
                      pitFloorYDistribution: Yi,
                      pitHeightDistribution: di,
                      pitFloorYPerturbNoiseGenerator: si,
                      pitHeightPerturbNoiseGenerator: Oi,
                      pitMidpointYPerturbNoiseGenerator: ti
                    })
                  }
                }
                return {
                  pitCaveMetadata: Di,
                  nextCaveType: mi
                }
              }(ii, ui, Ui, Wi, mi, li, Si);
              this.pitCaveMetadata = Pi, mi = Di
            } {
              const {
                ravineCaveMetadata: Ui,
                nextCaveType: Wi
              } = function(ii, ui, Ui) {
                const Wi = {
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
                  mi = [];
                for (let li = 0; li < Wi.count; li++) {
                  const Gi = Wi,
                    Si = new ei.f(Gi.ravineXZPerturbNoiseParams, `${ii}DistRavPerturb${li}`);
                  let Pi = 0;
                  for (const ii of Gi.ravineXZPerturbNoiseParams) Pi += ii.amplitude;
                  const Di = new ei.f(Gi.ravineYPerturbNoiseParams, `${ii}yRavinePerturb${li}`),
                    Zi = `${ii}RavineGen${li}`,
                    Xi = new Ri.d("caveRav", Gi.numChunksBetweenRavines, !0, !1, Zi, 100, ui),
                    Qi = new vi(ui, Xi, Math.max(Gi.ravineMaxLength, Gi.ravineMaxWidth) + 2 * Pi, Zi);
                  console.assert(Qi.chunkSearchRadius <= Gi.numChunksBetweenRavines / 2, `Cannot have overlapping cave features (ravines), ${Qi.chunkSearchRadius} ${Gi.numChunksBetweenRavines/2}`);
                  const zi = new Ii.m(Gi.ravineMinWidth, Gi.ravineMaxWidth),
                    Yi = new Ii.m(Gi.ravineMinLength, Gi.ravineMaxLength),
                    di = new Ii.m(Gi.ravineMinFloorY, Gi.ravineMaxFloorY, !0),
                    si = new Ii.m(Gi.ravineMinHeight, Gi.ravineMaxHeight),
                    Oi = new Ii.o(-1, 1);
                  mi.push({
                    caveType: Ui++,
                    ravinePointGenerator: Qi,
                    ravineXZPerturbNoiseGenerator: Si,
                    ravineYPerturbNoiseGenerator: Di,
                    ravineWidthDistribution: zi,
                    ravineLengthDistribution: Yi,
                    ravineFloorYDistribution: di,
                    ravineHeightDistribution: si,
                    ravineXZDirectionDistribution: Oi
                  })
                }
                return {
                  ravineCaveMetadata: mi,
                  nextCaveType: Ui
                }
              }(ii, ui, mi);
              this.ravineCaveMetadata = Ui, mi = Wi
            } {
              const {
                sphereCaveMetadata: Ui,
                nextCaveType: Wi
              } = function(ii, ui, Ui) {
                const Wi = {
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
                  mi = [];
                for (let li = 0; li < Wi.count; li++) {
                  const Gi = Wi,
                    Si = new ei.f(Gi.sphereXZPerturbNoiseParams, `${ii}DistSpherePerturb${li}`);
                  let Pi = 0;
                  for (const ii of Gi.sphereXZPerturbNoiseParams) Pi += ii.amplitude;
                  const Di = `${ii}SphereGen${li}`,
                    Zi = new Ri.d("caveSph", Gi.numChunksBetweenSpheres, !0, !1, Di, 100, ui),
                    Xi = new vi(ui, Zi, 2 * (Gi.sphereMaxRadius + Pi), Di);
                  console.assert(Xi.chunkSearchRadius <= Gi.numChunksBetweenSpheres / 2, `Cannot have overlapping cave features (spheres), ${Xi.chunkSearchRadius} ${Gi.numChunksBetweenSpheres/2}`);
                  const Qi = new Ii.m(Gi.sphereMinRadius, Gi.sphereMaxRadius, !0),
                    zi = new Ii.m(Gi.sphereMinCentreY, Gi.sphereMaxCentreY);
                  mi.push({
                    caveType: Ui,
                    spherePointGenerator: Xi,
                    sphereXZPerturbNoiseGenerator: Si,
                    sphereRadiusDistribution: Qi,
                    sphereCentreYDistribution: zi
                  })
                }
                return {
                  sphereCaveMetadata: mi,
                  nextCaveType: Ui
                }
              }(ii, ui, mi);
              this.sphereCaveMetadata = Ui, mi = Wi
            }
            this.numCaveTypes = mi;
            for (let ei = 0; ei < this.numCaveTypes; ei++) void 0 === li[ei] && (li[ei] = 0), void 0 === Si[ei] && (Si[ei] = 0);
            this.caveTypeToBlockId = li, this.caveTypePrioritization = Si.map(((ii, ui) => ({
              caveType: ui,
              priority: ii
            }))).sort(((ii, ui) => ii.priority - ui.priority)).map((ii => {
              let {
                caveType: ui
              } = ii;
              return ui
            }))
          }
          getOrCreateCaveGeneratorForChunk(ii, ui, Ui) {
            const ei = this.getOrBuildCaveMetadataForChunk(ii, ui);
            return new Oi(Ui, ei.spaghettiCaveMetadataForChunk, ei.pitCaveMetadataForChunk, ei.ravineCaveMetadataForChunk, ei.sphereCaveMetadataForChunk, this.numCaveTypes)
          }
          getOrBuildCaveMetadataForChunk(ii, ui) {
            const Ui = this.perChunkCache.get(ii, ui);
            if (!(0, Gi.C)(Ui)) return Ui;
            const ei = [(0, Gi.v)(ii), (0, Gi.v)(ui)],
              Ri = {
                spaghettiCaveMetadataForChunk: this.spaghettiCaveMetadata,
                pitCaveMetadataForChunk: this.buildPitCaveMetadataForChunk(ei),
                ravineCaveMetadataForChunk: this.buildRavineCaveMetadataForChunk(ei),
                sphereCaveMetadataForChunk: this.buildSphereCaveMetadataForChunk(ei)
              };
            return this.perChunkCache.set(ii, ui, Ri), Ri
          }
          buildPitCaveMetadataForChunk(ii) {
            const ui = [];
            for (let Ri = 0; Ri < this.pitCaveMetadata.length; Ri++) {
              const Wi = this.pitCaveMetadata[Ri],
                mi = Wi.pitPointGenerator.getSurroundingFeatures(ii[0], ii[1]);
              for (const ii of mi) {
                var Ui, ei;
                const mi = ii[0],
                  li = ii[1],
                  Gi = new Ii.k(`pit${mi}|${li}|${Ri}${this.seed}`),
                  vi = Wi.pitWidthDistribution.sample(Gi) >> 1,
                  Si = Wi.pitLengthDistribution.sample(Gi) >> 1,
                  Pi = mi - vi,
                  Di = mi + vi,
                  Zi = li - Si,
                  Xi = li + Si,
                  Qi = Wi.pitXZPerturbNoiseGenerator.maxMagnitude(),
                  zi = Wi.pitFloorYDistribution.sample(Gi),
                  Yi = Wi.pitHeightDistribution.sample(Gi),
                  di = null !== (Ui = null === (ei = Wi.pitCeilingThicknessDistribution) || void 0 === ei ? void 0 : ei.sample(Gi)) && void 0 !== Ui ? Ui : 0;
                ui.push({
                  caveType: Wi.caveType,
                  wallType: Wi.wallType,
                  ceilingType: Wi.ceilingType,
                  pitCeilingThickness: di,
                  pitMinX: Pi,
                  pitMaxX: Di,
                  pitMinZ: Zi,
                  pitMaxZ: Xi,
                  reachMinX: Pi - Qi,
                  reachMaxX: Di + Qi,
                  reachMinZ: Zi - Qi,
                  reachMaxZ: Xi + Qi,
                  pitFloorY: zi,
                  pitHeight: Yi,
                  pitXZPerturbNoiseGenerator: Wi.pitXZPerturbNoiseGenerator,
                  pitFloorYPerturbNoiseGenerator: Wi.pitFloorYPerturbNoiseGenerator,
                  pitHeightPerturbNoiseGenerator: Wi.pitHeightPerturbNoiseGenerator,
                  pitMidpointYPerturbNoiseGenerator: Wi.pitMidpointYPerturbNoiseGenerator
                })
              }
            }
            return ui
          }
          buildRavineCaveMetadataForChunk(ii) {
            const ui = [];
            for (let Ui = 0; Ui < this.ravineCaveMetadata.length; Ui++) {
              const Ri = this.ravineCaveMetadata[Ui],
                Wi = Ri.ravinePointGenerator.getSurroundingFeatures(ii[0], ii[1]);
              for (const ii of Wi) {
                const Wi = ii[0],
                  mi = ii[1],
                  li = new Ii.k(`rav${Wi}|${mi}|${Ui}${this.seed}`),
                  Gi = Ri.ravineWidthDistribution.sample(li),
                  vi = Ri.ravineLengthDistribution.sample(li),
                  Si = Ri.ravineFloorYDistribution.sample(li),
                  Pi = Ri.ravineHeightDistribution.sample(li),
                  Di = [Ri.ravineXZDirectionDistribution.sample(li), Ri.ravineXZDirectionDistribution.sample(li)];
                (0, ei.A)(Di);
                const Zi = Math.SQRT2 * Ri.ravineXZPerturbNoiseGenerator.maxMagnitude(),
                  Xi = vi + Zi,
                  Qi = Math.hypot(Di[0], Di[1]);
                ui.push({
                  caveType: Ri.caveType,
                  ravineCentre: ii,
                  ravineWidth: Gi,
                  ravineLength: vi,
                  ravineFloorY: Si,
                  ravineHeight: Pi,
                  ravineDirection: Di,
                  reachDistanceSquared: Xi * Xi,
                  axisNormalX: -Di[1] / Qi,
                  axisNormalZ: Di[0] / Qi,
                  reachFromAxis: Math.max(Gi, 0) + Zi,
                  ravineXZPerturbNoiseGenerator: Ri.ravineXZPerturbNoiseGenerator,
                  ravineYPerturbNoiseGenerator: Ri.ravineYPerturbNoiseGenerator
                })
              }
            }
            return ui
          }
          buildSphereCaveMetadataForChunk(ii) {
            const ui = [];
            for (let Ui = 0; Ui < this.sphereCaveMetadata.length; Ui++) {
              const ei = this.sphereCaveMetadata[Ui],
                Ri = ei.spherePointGenerator.getSurroundingFeatures(ii[0], ii[1]);
              for (const ii of Ri) {
                const Ri = ii[0],
                  Wi = ii[1],
                  mi = new Ii.k(`sph${Ri}|${Wi}|${Ui}${this.seed}`),
                  li = ei.sphereRadiusDistribution.sample(mi),
                  Gi = li * li,
                  vi = ei.sphereCentreYDistribution.sample(mi),
                  Si = li + Math.SQRT2 * ei.sphereXZPerturbNoiseGenerator.maxMagnitude();
                ui.push({
                  caveType: ei.caveType,
                  sphereRadiusSquared: Gi,
                  sphereCentreX: Ri,
                  sphereCentreY: vi,
                  sphereCentreZ: Wi,
                  reachDistanceSquared: Si * Si,
                  sphereXZPerturbNoiseGenerator: ei.sphereXZPerturbNoiseGenerator
                })
              }
            }
            return ui
          }
        }
        var qi = Ui(420),
          gi = Ui(66177);
        class ri {
          constructor(ii) {
            this.suffixMapping = void 0, this.suffixMapping = Object.fromEntries(Object.entries(ii).map((ii => {
              let [ui, Ui] = ii;
              const ei = Ui.name;
              return void 0 !== ki[ei] ? [ui, ei] : [ui, ei.split(" ").at(-1)]
            })))
          }
          getPossibleEnchantmentsForItem(ii) {
            var ui;
            return null !== (ui = ki[this.suffixMapping[ii]]) && void 0 !== ui ? ui : []
          }
          chooseRandomEnchantmentAttributes(ii, ui, Ui, ei) {
            const Ri = [...Ui],
              Wi = {
                enchantments: {},
                enchantmentTier: ui,
                id: ei
              },
              mi = ji[ui];
            for (let Gi = 0; Gi < mi; Gi++) {
              var li;
              if (0 === Ri.length) {
                console.warn("Ran out of enchantments to choose from");
                break
              }
              const {
                enchantments: ui
              } = Wi, Ui = Ri[Math.floor(ii.next() * Ri.length)];
              ui[Ui] = (null !== (li = ui[Ui]) && void 0 !== li ? li : 0) + 1, ui[Ui] >= ni && Ri.splice(Ri.indexOf(Ui), 1)
            }
            return Wi
          }
        }
        const ki = {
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
          ji = {
            "Tier 1": 1,
            "Tier 2": 2,
            "Tier 3": 3,
            "Tier 4": 4,
            "Tier 5": 5
          },
          ni = 3;
        const Vi = [0, 90, 180, 270],
          Hi = /^(meta\|rot\d)\|([lrud]+)$/,
          Ei = "nesw",
          fi = /^meta\|([nesw]*)\|?(Stacked)?$/,
          Ni = ["nx", "px", "ny", "py", "nz", "pz"],
          yi = [
            [-1, 0, 0],
            [1, 0, 0],
            [0, -1, 0],
            [0, 1, 0],
            [0, 0, -1],
            [0, 0, 1]
          ],
          Ki = /^meta\|conn\|([a-z_]+)$/;

        function ci(ii, ui, Ui) {
          const ei = new Set(ii.split("_").map((ii => {
            const [ei, Ri, Wi] = yi[Ni.indexOf(ii)];
            let [mi, li] = [ei, Wi];
            Ui && ([mi, li] = [li, mi]);
            for (let Ui = 0; Ui < ui; Ui++)[mi, li] = [-li, mi];
            return yi.findIndex((ii => ii[0] === mi && ii[1] === Ri && ii[2] === li))
          })));
          return Ni.filter(((ii, ui) => ei.has(ui))).join("_")
        }
        const oi = /^(meta\|rot\d(?:\|Up|\|Down)?)\|conn\|([a-z_]+)$/,
          Fi = /(?:^| )Glass Pane$/,
          xi = /^Patterned .+ Glass Pane$/,
          ai = /^meta\|([xz])(?:\|([a-z_]+))?$/,
          Ai = /^meta\|arms\|([a-z_]+)(?:\|([xz]))?$/,
          Mi = {
            x: "ny_py_nz_pz",
            z: "nx_px_ny_py"
          };

        function bi(ii) {
          const ui = ii.split("_").filter((ii => !ii.endsWith("y")));
          return 2 !== ui.length ? void 0 : ui[0][0] === ui[1][0] ? "z" : "x"
        }
        const Ji = function(ii) {
          const ui = new WeakMap;
          return (Ui, ei) => {
            let Ri = ui.get(Ui);
            return void 0 === Ri && (Ri = ii(Ui, ei), ui.set(Ui, Ri)), Ri
          }
        }((ii => new wi(ii)));
        class wi {
          constructor(ii) {
            this.blockMetadata = ii, this.blockIdMappings = new Map, this.maxBlockId = void 0;
            const ui = new Set(Object.keys(ii).map((ui => ii[ui].id)));
            ui.add(0), this.maxBlockId = Math.max(...ui)
          }
          static
          for (ii) {
            return Ji(ii)
          }
          getBlockIdMapping(ii, ui) {
            const Ui = this.getBlockIdMappingKey(ii, ui);
            let ei = this.blockIdMappings.get(Ui);
            return void 0 === ei && Vi.includes(ii) && (ei = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, ii, ui), this.blockIdMappings.set(Ui, ei)), ei
          }
          turnBlockId(ii, ui, Ui) {
            return this.mapBlockId(this.blockMetadata[ii], ui, this.getRotationMapping(ui, Ui), Ui)
          }
          getBlockIdMappingKey(ii, ui) {
            return `r${ii}|m${Number(ui)}`
          }
          createBlockIdMapping(ii, ui, Ui, ei) {
            const Ri = new Uint16Array(ui + 1),
              Wi = this.getRotationMapping(Ui, ei);
            for (const mi in ii) {
              const ui = ii[mi];
              Ri[ui.id] = this.mapBlockId(ui, Ui, Wi, ei)
            }
            return Ri
          }
          getRotationMapping(ii, ui) {
            const Ui = Math.round(ii / 90),
              ei = new Uint8Array(4);
            for (let Ri = 0; Ri < 4; Ri++) ei[Ri] = (4 + Ri - Ui) % 4;
            if (ui) {
              let ii = ei[0];
              ei[0] = ei[1], ei[1] = ii, ii = ei[2], ei[2] = ei[3], ei[3] = ii
            }
            return ei
          }
          mapBlockId(ii, ui, Ui, ei) {
            var Ri, Wi, mi, li;
            const {
              blockMetadata: Gi
            } = this, Ii = Math.round(ui / 90), {
              id: vi,
              meta: Si
            } = ii, {
              rot: Pi,
              rootName: Di,
              metaStr: Zi
            } = Si;
            let Xi;
            const [, Qi, zi] = null !== (Ri = fi.exec(Zi)) && void 0 !== Ri ? Ri : [], Yi = !0 === (null === (Wi = Gi[Di]) || void 0 === Wi ? void 0 : Wi.connectedTexture) ? null === (mi = Ki.exec(Zi)) || void 0 === mi ? void 0 : mi[1] : void 0, di = !0 === (null === (li = Gi[Di]) || void 0 === li ? void 0 : li.connectedTexture) ? oi.exec(Zi) : null;
            if (null !== di) {
              var si, Oi, ti;
              const [, ii, Ri] = di, Wi = `${Di}|${ii}`, mi = Gi[Di], li = null !== (si = Gi[Wi]) && void 0 !== si ? si : mi.rootMetaDesc === Wi ? mi : void 0, Si = void 0 === li ? void 0 : Gi[this.mapBlockId(li, ui, Ui, ei)], Pi = null === Si || void 0 === Si ? void 0 : Si.name;
              Xi = null !== (Oi = null === (ti = Gi[`${void 0===Pi||Pi.includes("|meta|")?Pi:`${Pi}|meta|rot1`}|conn|${ci(Ri,Ii,ei)}`]) || void 0 === ti ? void 0 : ti.id) && void 0 !== Oi ? Oi : vi
            } else if (Fi.test(Di)) {
              var Ti, qi;
              Xi = null !== (Ti = null === (qi = Gi[function(ii, ui, Ui, ei) {
                var Ri, Wi;
                const mi = ii => (Number(ei) + Ui) % 2 === 0 ? ii : "x" === ii ? "z" : "x",
                  [, li, Gi] = null !== (Ri = Ai.exec(ui)) && void 0 !== Ri ? Ri : [];
                if (void 0 !== li) {
                  const ui = ci(li, Ui, ei),
                    Ri = null !== Gi && void 0 !== Gi ? Gi : bi(li),
                    Wi = Ri && mi(Ri);
                  return `${ii}|meta|arms|${ui}${Wi===bi(ui)?"":`|${Wi}`}`
                }
                const [, Ii = "z", vi] = null !== (Wi = ai.exec(ui)) && void 0 !== Wi ? Wi : [], Si = mi(Ii);
                if (xi.test(ii)) return "z" === Si ? ii : `${ii}|meta|x`;
                const Pi = null !== vi && void 0 !== vi ? vi : Mi[Ii],
                  Di = "none" === Pi ? "" : ci(Pi, Ui, ei);
                return "z" === Si && Di === Mi.z ? ii : `${ii}|meta|${Si}|${""===Di?"none":Di}`
              }(Di, Zi, Ii, ei)]) || void 0 === qi ? void 0 : qi.id) && void 0 !== Ti ? Ti : vi
            } else if (void 0 !== Yi) {
              var gi, ri;
              Xi = null !== (gi = null === (ri = Gi[`${Di}|meta|conn|${ci(Yi,Ii,ei)}`]) || void 0 === ri ? void 0 : ri.id) && void 0 !== gi ? gi : vi
            } else if (void 0 !== Qi) {
              var ki, ji;
              Xi = null !== (ki = null === (ji = Gi[`${Di}|meta|${[Ei.split("").filter(((ii,ui)=>Qi.split("").some((ii=>{const Ui=Ei.indexOf(ii);return((ei?3-Ui:Ui)+Ii)%4===ui})))).join(""),zi].filter(Boolean).join("|")}`]) || void 0 === ji ? void 0 : ji.id) && void 0 !== ki ? ki : vi
            } else if (null === Pi) Xi = vi;
            else {
              var ni, Vi, Ni;
              const ii = Ui[Pi - 1] + 1;
              let ui = Zi.replace(`rot${Pi}`, `rot${ii}`);
              ei && Si.stairsCorner && (ui = ui.replace(/(Left|Right)$/, (ii => "Left" === ii ? "Right" : "Left"))), ei && "Chest" === Di && (ui = ui.replace(/\|(left|right)$/, ((ii, ui) => "left" === ui ? "|right" : "|left"))), ei && "door" === (null === (ni = Gi[Di]) || void 0 === ni ? void 0 : ni.model) && (ui = ui.endsWith("|right") ? ui.slice(0, -6) : `${ui}|right`);
              const Ri = Hi.exec(ui);
              if (ei && null !== Ri) {
                const ii = "lrud".split("").filter((ii => Ri[2].includes("l" === ii ? "r" : "r" === ii ? "l" : ii)));
                ui = `${Ri[1]}|${ii.join("")}`
              }
              const Wi = `${Di}|${ui}`;
              if (Xi = null !== (Vi = null === (Ni = Gi[Wi]) || void 0 === Ni ? void 0 : Ni.id) && void 0 !== Vi ? Vi : null, null === Xi) {
                const ii = Gi[Di];
                Xi = ii.rootMetaDesc === Wi ? ii.id : vi
              }
            }
            return Xi
          }
        }
        var Bi = Ui(66114),
          Li = Ui.n(Bi);
        let Ci = (ii, ui, Ui) => {
            let ei = (2 << Math.log(ii.length - 1) / Math.LN2) - 1,
              Ri = -~(1.6 * ei * ui / ii.length);
            return function() {
              let Wi = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ui,
                mi = "";
              for (;;) {
                let ui = Ui(Ri),
                  li = 0 | Ri;
                for (; li--;)
                  if (mi += ii[ui[li] & ei] || "", mi.length === Wi) return mi
              }
            }
          },
          iu = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";
        var uu = Ui(66162),
          Uu = Ui(66190),
          eu = Ui(66245),
          Ru = Ui(66138);
        let Wu = null;
        class mu {
          constructor(ii, ui, Ui, Wi, mi, li, Gi, Ii) {
            this.biomeSelector = ii, this.noWaterHeightmapGenerator = ui, this.hydrology = Ui, this.lakeRadiusNoiseModifier = Wi, this.seed = mi, this.needOutsideWaterDist = Gi, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, this.pointGenerator = void 0, this.lakes = void 0, this.lakeRadiusNoiseAmplitude = void 0, Wu || (Wu = new Si.e("scattered lakes", Ii ? 4e3 : 500, 6e4)), this.lakes = Wu.partition(), this.pointGenerator = new Ri.d("oasisLake", this.distApart, !1, !0, `${mi}oasisLake`, 6, li), this.lakeRadiusNoiseAmplitude = (0, ei.t)(Wi)
          }
          getWaterGenInfo(ii, ui, Ui) {
            const Ri = this.maxRadius + Ui,
              Wi = Ri * Ri;
            let mi, li = null,
              Gi = 0,
              Ii = 0,
              vi = 1e4;
            for (const Si of this.pointGenerator.getPointsAroundPoint(ii, ui)) {
              if ((0, ei.H)(Si, ii, ui) > Wi) continue;
              const Ui = this.getLakeAtOrigin(Si);
              if (null === Ui) continue;
              void 0 === mi && (mi = this.lakeRadiusNoiseModifier.getOctaves(ii, ui) + this.lakeRadiusNoiseAmplitude);
              const Ri = (0, ei.D)(Ui.origin, ii, ui),
                Pi = mi * (Ui.radius / this.maxRadius),
                Di = Ui.radius - Pi,
                Zi = Ri - Di;
              Zi >= vi || (vi = Zi, li = Ui, Gi = Ri, Ii = Di)
            }
            return null === li ? null : {
              distFromWater: Gi,
              waterRadius: Ii,
              waterHeight: li.waterHeight,
              waterbedHeight: li.bedHeight,
              isLake: !0,
              needOutsideWaterDist: this.needOutsideWaterDist
            }
          }
          getLakeAtOrigin(ii) {
            const ui = this.lakes.get(ii[0], ii[1]);
            if (!(0, Gi.C)(ui)) return ui.lake;
            const Ui = this.buildLake(ii);
            return this.lakes.set(ii[0], ii[1], {
              lake: Ui
            }), Ui
          }
          buildLake(ii) {
            const ui = this.biomeSelector.generate(ii[0], ii[1]);
            if (!ui[0].biome.hasScatteredLakes) return null;
            const {
              minRadius: Ui,
              maxRadius: ei,
              minGapFromHydrologyWater: Ri
            } = this, Wi = new Ii.k(`${ii[0]}|${ii[1]}${this.seed}oasisLake`), mi = this.hydrology.getHydrologyWaterGenInfo(ii[0], ii[1]), li = Math.floor(mi.distFromWater - mi.waterRadius - Ri);
            if (li < Ui) return null;
            const Gi = Math.min(Ui + Math.floor(Wi.next() * (ei - Ui + 1)), li),
              vi = Math.floor(this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(ii[0], ii[1], ui) - 7);
            return {
              origin: [ii[0], ii[1]],
              radius: Gi,
              waterHeight: vi,
              bedHeight: Math.floor(vi - (4 + .35 * Gi))
            }
          }
        }
        class lu {
          constructor() {
            this.hasLake = !1, this.lakeCreationHasBeenAttempted = !1, this.lakeWaterHeight = 0, this.lakeRadius = 0, this.lakeBedHeight = 0
          }
        }
        let Gu = null;
        class Iu {
          constructor(ii, ui, Ui, Ri, Wi, mi, li, Gi) {
            this.biomeSelector = ii, this.noWaterHeightmapGenerator = ui, this.needOutsideWaterBodyDist = mi, this.eu = Gi, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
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
            }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, Gu || (Gu = new Si.e("water cells", li ? 800 : 60, 6e4)), this.waterBodyInfos = Gu.partition();
            const Ii = Math.max(this.lakeSettings.maxRadius, this.maxRiverSettings.width / 2 + this.widthOffset) + mi + Wi;
            this.cellCenterMaxOffset = this.gridSize / 2 - Ii, this.seed = Ui, this.lakeRadiusNoiseModifier = new ei.f([{
              amplitude: 10,
              frequency: 1 / 55
            }, {
              amplitude: 4,
              frequency: .04
            }], `${Ui}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, ei.t)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new mu(ii, ui, this, this.lakeRadiusNoiseModifier, Ui, Ri, mi, li)
          }
          getInfoNeededForWaterGen(ii, ui) {
            let Ui = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (!this.eu) return Su(this.needOutsideWaterBodyDist);
            const ei = this.getHydrologyWaterGenInfo(ii, ui);
            if (!Ui) return ei;
            const Ri = this.scatteredLakes.getWaterGenInfo(ii, ui, this.needOutsideWaterBodyDist);
            return null === Ri || vu(ei) <= vu(Ri) ? ei : Ri
          }
          columnMayHaveScatteredLakes(ii, ui, Ui) {
            for (const {
                biome: ei
              }
              of ii)
              if (ei.hasScatteredLakes) return !0;
            return this.biomeSelector.regionMayHaveScatteredLakes(ui, Ui)
          }
          getDistToScatteredLakeEdge(ii, ui, Ui) {
            const ei = this.scatteredLakes.getWaterGenInfo(ii, ui, Ui);
            return null === ei ? 1e4 : vu(ei)
          }
          getHydrologyWaterGenInfo(ii, ui) {
            const Ui = [ii, ui],
              Ri = this.getWaterInfo(ii, ui, !0);
            let Wi = 1e4,
              mi = 0,
              li = 0,
              Gi = 0,
              Ii = 0,
              vi = 0,
              Si = 0;
            if (Ri.downhill) {
              const {
                jv: ii,
                fracAlong: ui,
                lineSegmentLength: Pi
              } = (0, ei.s)(Ui, Ri.origin, Ri.downhill.origin);
              mi = Math.floor(ii);
              let Di = Ri.incomingFlux;
              if (Di += ui * Ri.selfFlux, Gi = Math.min(1, Di / this.maxRiverSettings.atFlux), li = Math.max(1, Math.ceil(Gi * this.maxRiverSettings.width)), Wi = mi - li / 2, vi = Ri.originNoWaterHeight + -3, Ri.downhill.lakeInfo.hasLake) {
                Si = Ri.downhill.lakeInfo.lakeWaterHeight;
                const ii = Pi - Ri.downhill.lakeInfo.lakeRadius,
                  Ui = Pi * ui;
                Ii = Math.min(1, Ui / ii)
              } else Si = Ri.downhill.originNoWaterHeight + -3, Ii = ui
            }
            for (const Pi of Ri.uphills) {
              const {
                jv: ii,
                fracAlong: ui,
                lineSegmentLength: Di
              } = (0, ei.s)(Ui, Pi.origin, Ri.origin), Zi = Math.floor(ii);
              let Xi = Pi.incomingFlux;
              Xi += ui * Pi.selfFlux;
              const Qi = Math.min(1, Xi / this.maxRiverSettings.atFlux),
                zi = Math.max(1, Math.ceil(Qi * this.maxRiverSettings.width)),
                Yi = Zi - zi / 2;
              if (Yi < Wi)
                if (Wi = Yi, mi = Zi, Gi = Qi, li = zi, vi = Pi.originNoWaterHeight + -3, Ri.lakeInfo.hasLake) {
                  Si = Ri.lakeInfo.lakeWaterHeight;
                  const ii = Di - Ri.lakeInfo.lakeRadius,
                    Ui = Di * ui;
                  Ii = Math.min(1, Ui / ii)
                } else Si = Ri.originNoWaterHeight + -3, Ii = ui
            }
            if (1e4 !== Wi) {
              let Ui = 1e4,
                Pi = 0;
              if (Ri.lakeInfo.hasLake) {
                const Wi = Ri.lakeInfo;
                let mi = this.lakeRadiusNoiseModifier.getOctaves(ii, ui);
                mi += this.lakeRadiusNoiseAmplitude;
                mi *= Wi.lakeRadius / this.lakeSettings.maxRadius, Pi = Wi.lakeRadius - mi, Ui = (0, ei.D)(Ri.origin, ii, ui) - Pi
              }
              const Di = Math.floor(Si + (vi - Si) * (1 - Ii)),
                Zi = Di - (Math.ceil(10 * Gi) + 2);
              if (Wi < Ui) {
                return {
                  distFromWater: mi,
                  waterRadius: (li + this.widthOffset) / 2,
                  waterHeight: Di,
                  waterbedHeight: Zi,
                  isLake: !1,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              } {
                const Ui = (0, ei.D)(Ri.origin, ii, ui),
                  Wi = Ri.lakeInfo;
                return {
                  distFromWater: Ui,
                  waterRadius: Pi,
                  waterHeight: Wi.lakeWaterHeight,
                  waterbedHeight: Wi.lakeBedHeight,
                  isLake: !0,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              }
            }
            return Su(this.needOutsideWaterBodyDist)
          }
          getWaterInfo(ii, ui, Ui) {
            const ei = Math.floor(ii / this.gridSize),
              Ri = Math.floor(ui / this.gridSize),
              Wi = this.getCellInfo(ei, Ri);
            if (Wi.uphills || this.fillInUphillInfo(ei, Ri, Wi), Wi.downhill || Wi.lakeInfo.lakeCreationHasBeenAttempted || (this.fillInLakeInfo(Wi), Wi.lakeInfo.lakeCreationHasBeenAttempted = !0), Ui && Wi.downhill) {
              const ii = this.getWaterInfo(Wi.downhill.origin[0], Wi.downhill.origin[1], !1);
              Wi.downhill.lakeInfo = ii.lakeInfo
            }
            return Wi
          }
          getCellInfo(ii, ui) {
            if (ii === this.lastReadInfo.cellX && ui === this.lastReadInfo.cellZ) return this.lastReadInfo.info;
            const Ui = this.waterBodyInfos.get(ii, ui);
            if (!(0, Gi.C)(Ui)) return this.lastReadInfo.cellX = ii, this.lastReadInfo.cellZ = ui, this.lastReadInfo.info = Ui, Ui;
            const ei = this.getCellOrigin(ii, ui),
              Ri = this.biomeSelector.generate(ei[0], ei[1]),
              Wi = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(ei[0], ei[1], Ri),
              mi = {
                origin: ei,
                originNoWaterHeight: Wi,
                downhill: this.getDownhillFromCell(ii, ui, Wi),
                uphills: null,
                incomingFlux: null,
                selfFlux: this.getRainfall(ei[0], ei[1]),
                lakeInfo: new lu
              };
            return this.lastReadInfo.cellX = ii, this.lastReadInfo.cellZ = ui, this.lastReadInfo.info = mi, this.waterBodyInfos.set(ii, ui, mi), mi
          }
          fillInUphillInfo(ii, ui, Ui) {
            const ei = this.getUphillsFromCell(ii, ui);
            let Ri = 0;
            for (const {
                incomingFlux: Wi,
                selfFlux: mi
              }
              of ei) Ri += Wi + mi;
            Ui.uphills = ei, Ui.incomingFlux = Ri
          }
          getUphillsFromCell(ii, ui) {
            const Ui = [];
            for (let Wi = -1; Wi <= 1; Wi++)
              for (let mi = -1; mi <= 1; mi++) {
                var ei, Ri;
                const li = ii + Wi,
                  Gi = ui + mi,
                  Ii = Math.abs(Wi) + Math.abs(mi);
                if (2 === Ii || 0 === Ii) continue;
                const vi = this.getCellInfo(li, Gi);
                (null === (ei = vi.downhill) || void 0 === ei ? void 0 : ei.cell[0]) === ii && (null === (Ri = vi.downhill) || void 0 === Ri ? void 0 : Ri.cell[1]) === ui && (vi.uphills || this.fillInUphillInfo(li, Gi, vi), Ui.push({
                  incomingFlux: vi.incomingFlux,
                  selfFlux: vi.selfFlux,
                  origin: vi.origin,
                  originNoWaterHeight: vi.originNoWaterHeight
                }))
              }
            return Ui
          }
          getDownhillFromCell(ii, ui, Ui) {
            const ei = {
              cell: [0, 0],
              origin: null,
              originNoWaterHeight: 0,
              lakeInfo: new lu
            };
            let Ri = -1;
            for (let Wi = -1; Wi <= 1; Wi++)
              for (let mi = -1; mi <= 1; mi++) {
                const li = ii + Wi,
                  Gi = ui + mi,
                  Ii = Math.abs(Wi) + Math.abs(mi);
                if (2 === Ii || 0 === Ii) continue;
                const vi = this.getCellOrigin(li, Gi),
                  Si = this.biomeSelector.generate(vi[0], vi[1]),
                  Pi = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(vi[0], vi[1], Si),
                  Di = Ui - Pi;
                Di > 0 && Di > Ri && (Ri = Di, ei.cell[0] = li, ei.cell[1] = Gi, ei.origin = vi, ei.originNoWaterHeight = Pi)
              }
            return -1 !== Ri ? ei : null
          }
          getCellOrigin(ii, ui) {
            const Ui = ii * this.gridSize + this.gridSize / 2,
              ei = ui * this.gridSize + this.gridSize / 2,
              Ri = new Ii.k(`${ii}${ui}${this.seed}riverCell`);
            return [Ui + Math.floor(Ri.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset), ei + Math.floor(Ri.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset)]
          }
          fillInLakeInfo(ii) {
            const ui = ii.lakeInfo,
              Ui = ii.incomingFlux + ii.selfFlux;
            if (Ui < this.lakeSettings.noLakeFluxCutoff) return;
            ui.hasLake = !0;
            const ei = Ui / this.lakeSettings.maxRadiusAtFlux,
              Ri = this.lakeSettings.minRadius + Math.ceil(ei * (this.lakeSettings.maxRadius - this.lakeSettings.minRadius));
            ui.lakeRadius = Ri, ui.lakeWaterHeight = Math.floor(ii.originNoWaterHeight - 7);
            const Wi = 4 + .35 * Ri;
            ui.lakeBedHeight = Math.floor(ui.lakeWaterHeight - Wi)
          }
          getRainfall(ii, ui) {
            return 100
          }
        }

        function vu(ii) {
          let {
            distFromWater: ui,
            waterRadius: Ui
          } = ii;
          return ui - Ui
        }

        function Su(ii) {
          return {
            distFromWater: 1e4,
            waterRadius: 0,
            waterHeight: 0,
            waterbedHeight: 0,
            isLake: !1,
            needOutsideWaterDist: ii
          }
        }

        function Pu(ii) {
          return "number" === typeof ii ? ii : null
        }

        function Du(ii) {
          for (const ui in ii)
            if (null === Pu(ii[ui])) return null;
          return ii
        }

        function Zu(ii) {
          if (!(ii instanceof ei.f) || ii.getOctaves !== ei.f.prototype.getOctaves) return null;
          const ui = [],
            Ui = [],
            Ri = [],
            Wi = ii.customOctaves;
          for (let ei = 0; ei < Wi.length; ei++) {
            const mi = Pu(Wi[ei].amplitude),
              li = Pu(Wi[ei].frequency);
            if (null === mi || null === li) return null;
            ui.push(`${ii.seed}${ei}`), Ui.push(mi), Ri.push(li)
          }
          return {
            seeds: ui,
            amplitudes: Ui,
            frequencies: Ri
          }
        }

        function Xu(ii) {
          if (ii.constructor !== Ri.d || ii.useJitteredGrid || null !== ii.variableDensitySettings || !ii.useKthClosestPoint || "string" !== typeof ii.seed) return null;
          const ui = Pu(ii.gridSize - (ii.customCellGap || ii.minDist)),
            Ui = Pu(ii.gridSize),
            ei = Pu(ii.minDist);
          return null === ui || null === Ui || null === ei ? null : {
            seed: ii.seed,
            gridSize: Ui,
            minDistance: ei,
            shapeSize: ui
          }
        }

        function Qu(ii) {
          if (ii.carveGround !== Uu.g.prototype.carveGround) return null;
          let ui = null;
          if (ii.getHeightmapVal === Uu.g.prototype.getHeightmapVal) {
            const Ui = Zu(ii._heightmapSimplex);
            ui = null === Ui ? null : {
              kind: "octaves",
              octaves: Ui
            }
          } else if (ii instanceof Uu.T && ii.getHeightmapVal === Uu.T.prototype.getHeightmapVal) {
            const Ui = Pu(ii.ridgedNoiseAmplitude),
              ei = Zu(ii.ridgedNoiseOctave1),
              Ri = Zu(ii.ridgedNoiseOctave2),
              Wi = Zu(ii.nonRidgedNoise);
            null !== Ui && null !== ei && null !== Ri && null !== Wi && (ui = {
              kind: "snowyMountains",
              ridgedAmplitude: Ui,
              ridged1: ei,
              ridged2: Ri,
              nonRidged: Wi
            })
          }
          const Ui = Pu(ii.offsettedHeight),
            ei = Pu(ii.minDistanceFromOrigin),
            Ri = Pu(ii.waterKept);
          return null === ui || null === Ui || null === ei || null === Ri ? null : {
            height: ui,
            offsettedHeight: Ui,
            hasScatteredLakes: Boolean(ii.hasScatteredLakes),
            minDistanceFromOrigin: ei,
            waterKept: Ri
          }
        }

        function zu(ii) {
          const {
            biomeSelector: ui,
            noWaterHeightmapGenerator: Ui,
            waterBodyGenerator: ei
          } = ii;
          if (32 !== ii.HS || ui.constructor !== eu.c || 32 !== ui.HS || Ui.getNoWaterHeightmapVal !== Ru.c.prototype.getNoWaterHeightmapVal || "string" !== typeof ui.seed) return null;
          const Ri = [],
            Wi = [],
            mi = [],
            li = ui.su;
          for (let Qi = 0; Qi < li.length; Qi++) {
            const {
              biome: ii,
              altBiome: Ui,
              qu: ei,
              stoneFrequencies: Gi
            } = li[Qi];
            let Ii = Ri.indexOf(ii);
            if (-1 === Ii) {
              const ui = Qu(ii);
              if (null === ui) return null;
              Ii = Ri.length, Ri.push(ii), Wi.push(ui)
            }
            let vi = -1;
            if (null !== Ui && (vi = li.findIndex((ii => ii.biome === Ui)), -1 === vi)) return null;
            const Si = Pu(ui.biomeFrequencies[Qi]),
              Pi = Pu(li[Qi].stonesTotalFrequency),
              Di = ei.map((ii => {
                let {
                  stoneId: ui
                } = ii;
                return Pu(ui)
              })),
              Zi = Gi.map(Pu);
            if (null === Si || null === Pi || Di.length !== Zi.length || [...Di, ...Zi].some((ii => null === ii))) return null;
            mi.push({
              biome: Ii,
              frequency: Si,
              altEntry: vi,
              stoneIds: Di,
              stoneFrequencies: Zi,
              stonesTotalFrequency: Pi
            })
          }
          const Gi = Xu(ui.biomePointGen),
            Ii = Zu(ui.biomeOffsetSimplex),
            vi = Zu(Ui.globalHeightmap),
            Si = Zu(ii.heightmapPerturb),
            Pi = function(ii) {
              const ui = Zu(ii.lakeRadiusNoiseModifier),
                Ui = Du({
                  gridSize: ii.gridSize,
                  cellCenterMaxOffset: ii.cellCenterMaxOffset,
                  riverMaxWidth: ii.maxRiverSettings.width,
                  riverMaxWidthAtFlux: ii.maxRiverSettings.atFlux,
                  lakeMinRadius: ii.lakeSettings.minRadius,
                  lakeMaxRadius: ii.lakeSettings.maxRadius,
                  lakeMaxRadiusAtFlux: ii.lakeSettings.maxRadiusAtFlux,
                  noLakeFluxCutoff: ii.lakeSettings.noLakeFluxCutoff,
                  widthOffset: ii.widthOffset,
                  needOutsideWaterDist: ii.needOutsideWaterBodyDist,
                  lakeRadiusNoiseAmplitude: ii.lakeRadiusNoiseAmplitude
                });
              if (ii.constructor !== Iu || null === ui || "string" !== typeof ii.seed || null === Ui) return null;
              const {
                lakeRadiusNoiseAmplitude: ei,
                ...Ri
              } = Ui;
              return {
                seed: ii.seed,
                ...Ri,
                lakeRadiusNoise: ui,
                lakeRadiusNoiseAmplitude: ei
              }
            }(ei),
            Di = function(ii) {
              const ui = Xu(ii.pointGenerator),
                Ui = Zu(ii.lakeRadiusNoiseModifier),
                ei = Du({
                  minRadius: ii.minRadius,
                  maxRadius: ii.maxRadius,
                  minGapFromHydrologyWater: ii.minGapFromHydrologyWater,
                  needOutsideWaterDist: ii.needOutsideWaterDist,
                  lakeRadiusNoiseAmplitude: ii.lakeRadiusNoiseAmplitude
                });
              if (ii.constructor !== mu || null === ui || null === Ui || "string" !== typeof ii.seed || null === ei) return null;
              const {
                lakeRadiusNoiseAmplitude: Ri,
                ...Wi
              } = ei;
              return {
                seed: ii.seed,
                points: ui,
                ...Wi,
                lakeRadiusNoise: Ui,
                lakeRadiusNoiseAmplitude: Ri
              }
            }(ei.scatteredLakes),
            Zi = Pu(ui.biomesTotalFrequency),
            Xi = Pu(ui.biomeOffsetBound);
          return null === Gi || null === Ii || null === vi || null === Si || null === Pi || null === Di || null === Zi || null === Xi ? null : {
            seed: ui.seed,
            su: Wi,
            entries: mi,
            biomesTotalFrequency: Zi,
            biomePoints: Gi,
            biomeOffset: Ii,
            biomeOffsetBound: Xi,
            globalOffset: vi,
            perturb: Si,
            eu: Boolean(ei.eu),
            water: Pi,
            scatteredLakes: Di
          }
        }
        const Yu = [0, -1, 0],
          du = [0, 1, 0],
          su = [-1, 0, 0],
          Ou = [1, 0, 0],
          tu = [0, 0, -1],
          Tu = [0, 0, 1];

        function qu(ii, ui) {
          const {
            Pu: Ui,
            zu: ei,
            shallowClusterY: Ri,
            deepClusterY: Wi
          } = ii;
          if (void 0 === ei || void 0 === Ri || void 0 === Wi) return Ui;
          return Ui + (ei - Ui) * Math.max(0, Math.min(1, (Ri - ui) / (Ri - Wi)))
        }

        function hu(ii, ui, Ui) {
          const ei = [];
          return Ui.Iu && ei.push({
            offset: Yu,
            ov: ii[ui].id
          }), Ui.vu && ei.push({
            offset: su,
            ov: ii[`${ui}|meta|rot2|side`].id
          }, {
            offset: Ou,
            ov: ii[`${ui}|meta|rot4|side`].id
          }, {
            offset: tu,
            ov: ii[`${ui}|meta|rot1|side`].id
          }, {
            offset: Tu,
            ov: ii[`${ui}|meta|rot3|side`].id
          }), Ui.Su && ei.push({
            offset: du,
            ov: ii[`${ui}|meta|rot1|top`].id
          }), ei
        }

        function gu(ii, ui) {
          return null === ui ? function(ii) {
            return [{
              seedPrefix: "crystal",
              anchorOptions: hu(ii, "Crystal", {
                Iu: !0,
                vu: !0,
                Su: !0
              }),
              clusterBoxSize: 4,
              Du: .8,
              Zu: 0,
              Pu: .12,
              zu: .25,
              shallowClusterY: -20,
              deepClusterY: -85
            }, {
              seedPrefix: "mushroom",
              anchorOptions: hu(ii, "Glowing Mushroom", {
                Iu: !0,
                vu: !0,
                Su: !1
              }),
              clusterBoxSize: 4,
              Du: .7,
              Zu: 2,
              Pu: .58
            }]
          }(ii) : ui.map((ui => function(ii, ui) {
            const Ui = ui.Xu;
            return {
              seedPrefix: ui.blockName,
              anchorOptions: hu(ii, ui.blockName, {
                Iu: ui.Iu,
                vu: ui.vu,
                Su: ui.Su
              }),
              clusterBoxSize: 4,
              Du: ui.Du,
              Zu: ui.Zu,
              Pu: ui.Pu,
              zu: null === Ui || void 0 === Ui ? void 0 : Ui.zu,
              shallowClusterY: null === Ui || void 0 === Ui ? void 0 : Ui.Yu,
              deepClusterY: null === Ui || void 0 === Ui ? void 0 : Ui.du
            }
          }(ii, ui)))
        }

        function ru(ii, ui, Ui, ei, Ri) {
          for (let li = 0; li < Ui.numCaveTypes; li++) {
            if (ei && 0 !== Ui.caveTypeToBlockIds[li]) continue;
            const Gi = Ui.getOrGenerate(ii, ui, li, Wi.e.FloorY);
            if (Gi === mi.n) continue;
            ju(Ri, Gi, Ui.getOrGenerate(ii, ui, li, Wi.e.CeilingY))
          }
        }

        function ku(ii, ui, Ui, ei) {
          const Ri = [];
          return ru(ii, ui, Ui, ei, Ri), Ri
        }

        function ju(ii, ui, Ui) {
          let ei = 0;
          for (; ei < ii.length;) {
            const Ri = ii[ei];
            if (ui > Ri.ceilingY) break;
            Ui < Ri.floorY ? ei++ : (ui = Math.min(Ri.floorY, ui), Ui = Math.max(Ri.ceilingY, Ui), ii.splice(ei, 1))
          }
          ii.splice(ei, 0, {
            floorY: ui,
            ceilingY: Ui
          })
        }
        class nu {
          constructor(ii) {
            this.caveHeightmapVals = ii
          }
          generate(ii, ui) {
            return ku(ii, ui, this.caveHeightmapVals, !1)
          }
        }
        class Vu {
          constructor(ii, ui, Ui, ei) {
            this.caveHeightmapVals = ii, this.heightmapVals = ui, this.surfaceMargin = Ui, this.minCaveHeight = ei
          }
          generate(ii, ui) {
            const Ui = ku(ii, ui, this.caveHeightmapVals, !0);
            if (0 === Ui.length) return Ui;
            const ei = this.heightmapVals.getOrGenerate(ii, ui, Wi.g.GroundHeight) - this.surfaceMargin,
              {
                minCaveHeight: Ri
              } = this,
              mi = [];
            for (const Wi of Ui) {
              const ii = Math.min(Wi.ceilingY, ei);
              ii - Wi.floorY + 1 < Ri || mi.push(ii === Wi.ceilingY ? Wi : {
                floorY: Wi.floorY,
                ceilingY: ii
              })
            }
            return mi
          }
        }
        class Hu {
          constructor(ii, ui, Ui, Ri) {
            this.heightmapVals = ii, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new ei.k(new nu(ui)), this.decoratableCavesCache = new ei.k(new Vu(ui, ii, Ui, Ri))
          }
          getAllCaves(ii, ui) {
            return this.allCavesCache.getOrGenerate(ii, ui)
          }
          getGroundHeight(ii, ui) {
            return this.heightmapVals.getOrGenerate(ii, ui, Wi.g.GroundHeight)
          }
          getDecoratableCaves(ii, ui) {
            return this.decoratableCavesCache.getOrGenerate(ii, ui)
          }
        }

        function Eu(ii, ui, Ui, ei) {
          if (ui > ei.getGroundHeight(ii, Ui)) return !1;
          const Ri = ei.getAllCaves(ii, Ui);
          for (const Wi of Ri)
            if (ui >= Wi.floorY && ui <= Wi.ceilingY) return !1;
          return !0
        }

        function fu(ii, ui, Ui, ei, Ri, Wi) {
          let mi = null;
          const li = [];
          for (const Gi of ei) {
            Eu(ii + Gi.offset[0], ui + Gi.offset[1], Ui + Gi.offset[2], Wi) && (Gi.offset === Yu ? mi = Gi : li.push(Gi))
          }
          return null !== mi ? mi : 0 === li.length ? null : li[Math.floor(Ri * li.length)]
        }
        class Nu {
          constructor(ii, ui, Ui) {
            let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            this.HS = ui, this.seed = Ui, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
            const Wi = gu(ii, ei);
            let mi = 0,
              li = 0;
            for (const Ri of Wi) {
              var Gi;
              if (!Number.isInteger(Ri.clusterBoxSize) || Ri.clusterBoxSize < 2 || Ri.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${Ri.seedPrefix}" has invalid clusterBoxSize (${Ri.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs at least one cell per axis).`);
              const ii = Ri.clusterBoxSize >> 1;
              ii > mi && (mi = ii), li += Math.max(Ri.Pu, null !== (Gi = Ri.zu) && void 0 !== Gi ? Gi : Ri.Pu)
            }
            if (li > 1) throw new Error(`Cave decoration cluster chances sum to ${li} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
            this.pointsGen = new Ri.d("caveDeco", 10, !1, !0, Ui, 4, ui, null, !0), this.pointsGen.assertReachableFromChunkCentre(ui, mi), this.configs = Wi, this.maxHalfBox = mi
          }
          getDecorationsForChunkColumn(ii, ui, Ui, ei) {
            const Ri = [],
              Wi = this.HS,
              mi = ii + Wi,
              li = ui + Wi,
              Gi = new Hu(Ui, ei, 4, 3),
              Ii = ii + (Wi >> 1),
              vi = ui + (Wi >> 1),
              Si = this.pointsGen.getPointsAroundPoint(Ii, vi),
              Pi = this.maxHalfBox;
            for (const Di of Si) {
              const Ui = Di[0],
                ei = Di[1];
              Ui + Pi <= ii || Ui - Pi >= mi || ei + Pi <= ui || ei - Pi >= li || this.collectClusterPlacements(Ui, ei, ii, mi, ui, li, Gi, Ri)
            }
            return Ri
          }
          static addCaveDecorationsToChunk(ii, ui, Ui, ei, Ri, Wi) {
            const mi = Ui + Ri;
            for (const li of Wi) li.y >= Ui && li.y < mi && ii.set(li.x - ui, li.y - Ui, li.z - ei, li.ov)
          }
          collectClusterPlacements(ii, ui, Ui, ei, Ri, Wi, mi, li) {
            const Gi = mi.getDecoratableCaves(ii, ui);
            if (0 === Gi.length) return;
            const vi = new Ii.k(`${this.seed}|${ii}|${ui}|cluster`),
              Si = vi.next(),
              Pi = vi.next(),
              Di = vi.next(),
              Zi = Gi[Math.floor(Si * Gi.length)],
              Xi = Zi.floorY + Math.floor(Pi * (Zi.ceilingY - Zi.floorY + 1));
            let Qi = 0,
              zi = null;
            for (const Ii of this.configs)
              if (Qi += qu(Ii, Xi), Di < Qi) {
                zi = Ii;
                break
              } if (null === zi) return;
            const Yi = [];
            if (this.scatterClusterCells(ii, Xi, ui, zi, mi, vi, Yi), !(Yi.length < zi.Zu))
              for (const Ii of Yi) Ii.x >= Ui && Ii.x < ei && Ii.z >= Ri && Ii.z < Wi && li.push(Ii)
          }
          scatterClusterCells(ii, ui, Ui, ei, Ri, Wi, mi) {
            const {
              clusterBoxSize: li,
              Du: Gi,
              anchorOptions: Ii
            } = ei, vi = li >> 1, Si = ii - vi, Pi = ui - vi, Di = Ui - vi;
            for (let Zi = 0; Zi < vi; Zi++)
              for (let ii = 0; ii < vi; ii++)
                for (let ui = 0; ui < vi; ui++) {
                  const Ui = Wi.next(),
                    ei = Wi.next(),
                    li = Wi.next();
                  if (Ui >= Gi) continue;
                  const vi = Math.floor(8 * ei),
                    Xi = Si + 2 * Zi + (1 & vi),
                    Qi = Pi + 2 * ii + (vi >> 1 & 1),
                    zi = Di + 2 * ui + (vi >> 2 & 1);
                  if (!yu(Xi, Qi, zi, Ri)) continue;
                  const Yi = fu(Xi, Qi, zi, Ii, li, Ri);
                  null !== Yi && mi.push({
                    x: Xi,
                    y: Qi,
                    z: zi,
                    ov: Yi.ov
                  })
                }
          }
        }

        function yu(ii, ui, Ui, ei) {
          const Ri = ei.getDecoratableCaves(ii, Ui);
          for (const Wi of Ri)
            if (ui >= Wi.floorY && ui <= Wi.ceilingY) return !0;
          return !1
        }
        var Ku = Ui(66194);
        const cu = [{
          blockName: "Moonstone Ore",
          radius: 2,
          ku: 40,
          iu: -85,
          uu: -85,
          ju: .5
        }, {
          blockName: "Diamond Ore",
          radius: 2,
          ku: 13,
          iu: -100,
          uu: -85,
          ju: .28
        }, {
          blockName: "Gold Ore",
          radius: 2,
          ku: 10,
          iu: -100,
          uu: -75,
          ju: .4
        }, {
          blockName: "Iron Ore",
          radius: 2,
          ku: 5,
          iu: -80,
          uu: 15,
          ju: .5
        }, {
          blockName: "Coal Ore",
          radius: 3,
          ku: 4,
          iu: -60,
          uu: 40,
          ju: .5
        }];
        class ou {
          constructor(ii, ui, Ui, ei) {
            this.seed = ui, this.HS = Ui, this.gu = void 0, this.gu = ei.map((ei => {
              const Wi = new Ri.d("ore", ei.ku, !1, !0, `${ui}${ei.blockName}`, 20, Ui, null, !0);
              return Wi.assertReachableFromChunkCentre(Ui, ei.radius), {
                ov: (0, Gi.B)(ei.blockName, ii),
                radius: ei.radius,
                ku: ei.ku,
                iu: ei.iu,
                uu: ei.uu,
                ju: ei.ju,
                pointGenerator: Wi
              }
            }))
          }
          getOreBlocksForChunk(ii, ui) {
            const Ui = [],
              Ri = new Ii.k(`${ii}${ui}${this.seed}oreExists`);
            for (const Wi of this.gu) {
              const mi = Wi.pointGenerator.getPointsAroundPoint(ii + this.HS / 2, ui + this.HS / 2),
                li = ii + this.HS + Wi.radius,
                Gi = ii - Wi.radius - 1,
                vi = ui + this.HS + Wi.radius,
                Si = ui - Wi.radius - 1;
              for (const Pi of mi) {
                if (Pi[0] >= li || Pi[0] <= Gi || Pi[1] >= vi || Pi[1] <= Si) continue;
                const mi = new Ii.k(`${Pi[0]}${Pi[1]}${this.seed}ore`),
                  Di = Math.floor(mi.next() * (Wi.uu + 1 - Wi.iu)) + Wi.iu,
                  Zi = Math.max(ii, Pi[0] - Wi.radius),
                  Xi = Math.min(ii + this.HS - 1, Pi[0] + Wi.radius),
                  Qi = Math.max(ui, Pi[1] - Wi.radius),
                  zi = Math.min(ui + this.HS - 1, Pi[1] + Wi.radius);
                for (let ii = Zi; ii <= Xi; ii++)
                  for (let ui = Qi; ui <= zi; ui++) {
                    (0, ei.w)(Pi, ii, ui) > Wi.radius || (Ri.next() >= Wi.ju || Ui.push(ii, Di, ui, Wi.ov))
                  }
              }
            }
            return new Int32Array(Ui)
          }
          addOresToChunk(ii, ui, Ui, ei, Ri, mi, li) {
            const Gi = Ui + this.HS,
              Ii = li.length;
            for (let vi = 0; vi < Ii; vi += 4) {
              const Ii = li[vi + 1];
              if (Ii < Ui || Ii >= Gi) continue;
              const Si = li[vi],
                Pi = li[vi + 2];
              if (Ii < mi.get(Si, Pi, Wi.g.GroundHeight) - Ri) {
                const Ri = li[vi + 3];
                ii.set(Si - ui, Ii - Ui, Pi - ei, Ri)
              }
            }
          }
        }
        class Fu {
          constructor() {
            this.blocks = [], this.startY = 0
          }
          set(ii, ui, Ui, ei) {
            return this.blocks.push(ii, this.startY + ui, Ui, ei), ei
          }
        }
        class xu {
          constructor(ii, ui, Ui, ei) {
            this.HS = ii, this.biomeSelector = ui, this.seed = Ui, this.random = new Ii.k(""), this.lilyPadId = void 0, this.lilyPadId = ei["Lily Pad"].id
          }
          getInfoForChunkColumn(ii, ui, Ui, ei, Ri, li) {
            const Gi = [],
              Ii = [],
              vi = [],
              Si = new Fu;
            let Pi = 1 / 0,
              Di = -1 / 0,
              Zi = !1;
            for (let Xi = ii; Xi < ii + this.HS; Xi++)
              for (let Qi = ui; Qi < ui + this.HS; Qi++) {
                const zi = this.biomeSelector.getBiomeFromId(Ri.biomeIds.get(Xi, Qi)),
                  di = Ui.getOrGenerate(Xi, Qi, Wi.g.GroundHeight),
                  si = Ui.getOrGenerate(Xi, Qi, Wi.g.WaterHeight);
                Pi = Math.min(Pi, di), Di = Math.max(Di, di);
                const Oi = Xi - ii,
                  ti = Qi - ui;
                if (si !== mi.q) {
                  Zi = !0, di < si && Gi.push(Oi, ti, di + 1, si, zi.topwaterBlockType), zi.hasScatteredLakes && 1 === Ui.getOrGenerate(Xi, Qi, Wi.g.IsLake) && (this.random.reseed(`${Xi}|${Qi}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(Xi, Qi, Ui) && vi.push(Oi, si + 1, ti, this.lilyPadId));
                  continue
                }
                let Ti = zi.floraGenerator;
                if (zi.hasScatteredLakes && this.isBesideLake(Xi, Qi, Ui) && (this.random.reseed(`${Xi}|${Qi}|${this.seed}oasisShore`), this.random.next() < .85 && (Ii.push(Oi, di, ti), Ti = this.biomeSelector.baseBiome.floraGenerator)), !Yi.isInCave(Xi, di, Qi, ei) && !uu.b.isWithinFixedPointPrefab(Xi, Qi, li))
                  for (let Ui = di + 1; Ui <= di + zi.maxFloraHeight; Ui += this.HS) Si.startY = Ui, Ti.addBiomeFloraToColumn(Si, ii, ui, Xi, Ui, Qi, di)
              }
            return {
              minTerrainHeight: Pi,
              maxTerrainHeight: Di,
              hasWater: Zi,
              water: new Int32Array(Gi),
              banks: new Int32Array(Ii),
              flora: new Int32Array(Si.blocks),
              lilyPads: new Int32Array(vi)
            }
          }
          isInsideWater(ii, ui, Ui) {
            return Ui.getOrGenerate(ii + 1, ui, Wi.g.WaterHeight) !== mi.q && Ui.getOrGenerate(ii - 1, ui, Wi.g.WaterHeight) !== mi.q && Ui.getOrGenerate(ii, ui + 1, Wi.g.WaterHeight) !== mi.q && Ui.getOrGenerate(ii, ui - 1, Wi.g.WaterHeight) !== mi.q
          }
          isBesideLake(ii, ui, Ui) {
            return this.isLakeWater(ii + 1, ui, Ui) || this.isLakeWater(ii - 1, ui, Ui) || this.isLakeWater(ii, ui + 1, Ui) || this.isLakeWater(ii, ui - 1, Ui)
          }
          isLakeWater(ii, ui, Ui) {
            return Ui.getOrGenerate(ii, ui, Wi.g.WaterHeight) !== mi.q && 1 === Ui.getOrGenerate(ii, ui, Wi.g.IsLake)
          }
        }
        const au = ["getPointsAroundPoint", "_getPointsSurroundingCell", "getCell", "getCellCoordFromGlobalCoord", "generateRandomPointsForCell", "getClosestPoint"];

        function Au(ii, ui, Ui) {
          return "object" === typeof ii && null !== ii && ii.constructor === ui && Ui.every((Ui => ii[Ui] === ui.prototype[Ui]))
        }

        function Mu(ii) {
          return 0 | ii
        }

        function bu(ii) {
          const ui = [];
          for (const Ui of ii) {
            const ii = Pu(Ui);
            if (null === ii) return null;
            ui.push(ii)
          }
          return ui
        }

        function Ju(ii) {
          if (!Au(ii, Ri.d, au)) return null;
          const ui = ii,
            Ui = Pu(ui.gridSize),
            ei = Pu(ui.minDist);
          return ui.useJitteredGrid && ui.useKthClosestPoint && "string" === typeof ui.seed && null !== Ui && null !== ei ? {
            seed: ui.seed,
            gridSize: Ui,
            minDistance: ei
          } : null
        }

        function wu(ii) {
          const ui = [];
          for (const Si of ii.anchorOptions) {
            const ii = bu([Si.offset[0], Si.offset[1], Si.offset[2], Si.ov]);
            if (null === ii) return null;
            const [Ui, ei, Ri, Wi] = ii;
            ui.push({
              offset: [Ui, ei, Ri],
              ov: Wi,
              below: Si.offset === Yu
            })
          }
          const Ui = bu([ii.clusterBoxSize, ii.Du, ii.Zu, ii.Pu]);
          if (null === Ui) return null;
          const [ei, Ri, Wi, mi] = Ui, {
            zu: li,
            shallowClusterY: Gi,
            deepClusterY: Ii
          } = ii;
          let vi = null;
          if (void 0 !== li && void 0 !== Gi && void 0 !== Ii) {
            const ii = bu([li, Gi, Ii]);
            if (null === ii) return null;
            vi = [ii[0], ii[1], ii[2]]
          }
          return {
            anchors: ui,
            clusterBoxSize: ei,
            Du: Ri,
            Zu: Wi,
            Pu: mi,
            ramp: vi
          }
        }

        function Bu(ii) {
          if (!Au(ii, Ku.b, ["addBiomeFloraToColumn"])) return null;
          const ui = ii,
            Ui = bu([ui.grassChance, ui.tallGrassChance, ui.cornChance, ui.spectralGrassChance, ui.pineGrassChance, ui.pineFernChance, ui.jungleTallGrassChance, ui.catnipChance, ui.autumnFernChance]),
            ei = bu([ui.cactusChance, ui.maxCactusHeight]),
            Wi = function(ii) {
              const ui = Pu(ii.totalFlowerPatchChance);
              if (null === ui) return;
              if (!ii.doFlowerGen || !(ui > 0)) return null;
              const Ui = ii.flowerPatchPointGen,
                ei = Au(Ui, Ri.d, au) ? Xu(Ui) : null,
                Wi = Pu(ii.maxPatchRadius);
              if (null === ei || null === Wi || !Array.isArray(ii.flowerInfos)) return;
              const mi = [];
              for (const Ri of ii.flowerInfos) {
                var li, Gi;
                const ui = bu([null === Ri || void 0 === Ri ? void 0 : Ri.patchChance, null === Ri || void 0 === Ri ? void 0 : Ri.insidePatchSpawnChance, null === Ri || void 0 === Ri ? void 0 : Ri.patchRadius]),
                  Ui = Pu(null === (li = ii.blockMetadata) || void 0 === li || null === (Gi = li[null === Ri || void 0 === Ri ? void 0 : Ri.flower]) || void 0 === Gi ? void 0 : Gi.id);
                if (null === ui || null === Ui) return;
                const [ei, Wi, Ii] = ui;
                mi.push({
                  patchChance: ei,
                  insidePatchSpawnChance: Wi,
                  patchRadius: Ii,
                  ov: Mu(Ui)
                })
              }
              return {
                points: ei,
                flowers: mi,
                maxPatchRadius: Wi,
                totalPatchChance: ui
              }
            }(ui);
          if (32 !== ui.HS || "string" !== typeof ui.seed || null === Ui || null === ei || void 0 === Wi) return null;
          const mi = [ui.grassId, ui.tallGrassId, ui.tallGrassTopId, ui.cornSeedsId, ui.cornPlantId, ui.spectralGrassId, ui.pineGrassId, ui.pineFernId, ui.jungleTallGrassId, ui.jungleTallGrassTopId, ui.catnipId, ui.autumnFernId, ui.cactusId, ui.fatCactusId].map(Mu);
          return {
            seed: ui.seed,
            chances: Ui,
            ids: mi,
            cactusChance: ei[0],
            maxCactusHeight: ei[1],
            flowers: Wi
          }
        }

        function pu(ii) {
          const {
            biomeSelector: ui,
            surfaceGenerator: Ui,
            caveDecorationGenerator: ei,
            chunkFiller: Ri
          } = ii, Wi = Ri.oreGenerator;
          if (32 !== ii.HS || !Au(ui, eu.c, ["getBiomeFromId"]) || !Au(Ui, xu, ["getInfoForChunkColumn", "isInsideWater", "isBesideLake", "isLakeWater"]) || 32 !== Ui.HS || Ui.biomeSelector !== ui || "string" !== typeof Ui.seed || Wi.seed !== Ui.seed || ei.seed !== Ui.seed) return null;
          const mi = function(ii) {
              if (!Au(ii, ou, ["getOreBlocksForChunk"]) || 32 !== ii.HS) return null;
              const ui = [];
              for (const Ui of ii.gu) {
                const ii = Ju(Ui.pointGenerator),
                  ei = bu([Ui.radius, Ui.iu, Ui.uu, Ui.ju]);
                if (null === ii || null === ei) return null;
                const [Ri, Wi, mi, li] = ei;
                ui.push({
                  ov: Mu(Ui.ov),
                  radius: Ri,
                  iu: Wi,
                  uu: mi,
                  ju: li,
                  points: ii
                })
              }
              return ui
            }(Wi),
            li = function(ii, ui) {
              if (!Au(ii, Nu, ["getDecorationsForChunkColumn", "collectClusterPlacements", "scatterClusterCells"]) || 32 !== ii.HS) return null;
              const Ui = Ju(ii.pointsGen),
                ei = Pu(ii.maxHalfBox),
                {
                  numCaveTypes: Ri,
                  caveTypeToBlockId: Wi
                } = ui.caveMetadataForChunkCache;
              if (null === Ui || null === ei || 16 !== Ri) return null;
              const mi = [];
              for (const Gi of ii.configs) {
                const ii = wu(Gi);
                if (null === ii) return null;
                mi.push(ii)
              }
              const li = [];
              for (let Gi = 0; Gi < 16; Gi++) li.push(0 === Wi[Gi]);
              return {
                points: Ui,
                configs: mi,
                maxHalfBox: ei,
                air: li
              }
            }(ei, ii.caveGenerator);
          if (null === mi || null === li) return null;
          const Gi = [],
            Ii = [],
            vi = ii => {
              let ui = Gi.indexOf(ii);
              if (-1 === ui) {
                const Ui = Bu(ii);
                if (null === Ui) return -1;
                ui = Gi.length, Gi.push(ii), Ii.push(Ui)
              }
              return ui
            },
            Si = [];
          for (const {
              biome: Di
            }
            of ui.su) {
            const ii = vi(Di.floraGenerator),
              ui = Pu(Di.maxFloraHeight);
            if (Di.oreGenerator !== Wi || -1 === ii || null === ui) return null;
            Si.push({
              topwaterBlock: Mu(Di.topwaterBlockType),
              hasScatteredLakes: Boolean(Di.hasScatteredLakes),
              maxFloraHeight: ui,
              flora: ii
            })
          }
          const Pi = vi(ui.baseBiome.floraGenerator);
          return -1 === Pi ? null : {
            seed: Ui.seed,
            gu: mi,
            lu: li,
            floras: Ii,
            su: Si,
            baseFlora: Pi,
            lilyPadId: Mu(Ui.lilyPadId)
          }
        }
        const Lu = [0, 90, 180, 270];

        function Cu(ii) {
          var ui;
          return null === ii ? null : null !== (ui = Pu(ii)) && void 0 !== ui ? ui : void 0
        }

        function iU(ii) {
          if (!Au(ii, Ii.h, ["sample"])) return null;
          const ui = ii.distribution;
          if (!Array.isArray(ui) || 0 === ui.length) return null;
          const Ui = [],
            ei = [];
          for (const Ri of ui) {
            const ii = Pu(Ri.cumulativeProbability);
            if (null === ii) return null;
            Ui.push(ii), ei.push(Ri.value)
          }
          return {
            spec: {
              cumulative: Ui
            },
            values: ei
          }
        }

        function uU(ii, ui) {
          if (!Array.isArray(ii)) return null;
          const Ui = [];
          for (const ei of ii) {
            const ii = Pu(ei.localX),
              Ri = Pu(ei.localY),
              Wi = Pu(ei.localZ),
              mi = iU(ei[ui]);
            if (null === ii || null === Ri || null === Wi || null === mi) return null;
            Ui.push({
              local: [ii, Ri, Wi],
              jv: mi.spec
            })
          }
          return Ui
        }

        function UU(ii, ui) {
          if (null === ii) return null;
          if ("object" !== typeof ii || void 0 === ii) return;
          const {
            density: Ui,
            distribution: ei
          } = ii, Ri = Pu(Ui), Wi = iU(ei);
          if (null === Ri || null === Wi) return;
          const mi = [];
          for (const li of Wi.values) {
            const ii = null === li ? -1 : ui(li);
            if (-2 === ii) return;
            mi.push(ii)
          }
          return {
            density: Ri,
            jv: Wi.spec,
            prefabs: mi
          }
        }

        function eU(ii) {
          var ui, Ui, ei;
          const {
            biomeSelector: mi,
            treeGenerator: li,
            prefabGenerator: Ii
          } = ii, vi = Ii, Si = li;
          if (32 !== ii.HS || 32 !== vi.HS || !Au(ii, Ze, ["getDistToLakeEdge"]) || !Au(ii.waterBodyGenerator, Iu, ["getDistToScatteredLakeEdge"]) || !Au(Ii, KU, ["getPrefabsForChunk", "prefabRandomAt", "getPrefabGroundingInfo", "getSurfaceGroundingInfoFromGroundingPoints", "getCaveGroundingInfoFromGroundingPoints", "prefabAtPoint"]) || !Au(mi, eu.c, ["getBiome", "regionMayHaveVeryHighSurfacePrefabs", "getBiomeForBiomePoint", "getBiomeOffsets", "getBiomeFromId"]) || "string" !== typeof vi.seed) return null;
          const Di = vi.seed,
            Zi = Pu(vi.prefabRadius),
            Xi = iU(vU),
            Qi = iU(SU);
          if (null === Zi || null === Xi || null === Qi || !Xi.values.every((ii => Lu.includes(ii))) || !Qi.values.every((ii => "boolean" === typeof ii))) return null;
          const zi = [],
            Yi = vi.prefabCentrePointGeneratorPerDensityPerType;
          for (const Ri in Yi) {
            const ii = Yi[Ri];
            for (const ui in ii) {
              const Ui = ii[ui];
              if (null === Ui) continue;
              const ei = Ju(Ui);
              if (null === ei) return null;
              zi.push({
                prefabType: Number(Ri),
                density: Number(ui),
                points: ei
              })
            }
          }
          const di = [],
            si = [],
            Oi = ii => {
              let ui = di.indexOf(ii);
              if (-1 === ui) {
                const Ui = "object" === typeof ii && null !== ii ? function(ii) {
                  const ui = [Pu(ii.dimensionX), Pu(ii.dimensionY), Pu(ii.dimensionZ)],
                    Ui = Pu(ii.groundingRadius),
                    ei = Pu(ii.yOffset),
                    Ri = Pu(ii.clearingRadiusSquared);
                  if (ui.includes(null) || null === Ui || null === ei || null === Ri) return null;
                  const Wi = "centre" === ii.groundingPoints,
                    mi = [];
                  if (!Wi) {
                    if (!Array.isArray(ii.groundingPoints)) return null;
                    for (const ui of ii.groundingPoints) {
                      const ii = Pu(ui.localX),
                        Ui = Pu(ui.localZ);
                      if (null === ii || null === Ui) return null;
                      mi.push([ii, Ui])
                    }
                  }
                  const li = ii.undergroundYInterval;
                  let Gi = null;
                  if (null !== li) {
                    if ("object" !== typeof li || void 0 === li) return null;
                    const {
                      iu: ii,
                      uu: ui
                    } = li, Ui = Pu(ii), ei = Pu(ui);
                    if (null === Ui || null === ei) return null;
                    Gi = [Ui, ei]
                  }
                  const Ii = uU(ii.chestLocations, "qualityDistribution"),
                    vi = uU(ii.spawnerBlockLocations, "mobTypeDistribution");
                  return null === Ii || null === vi ? null : {
                    dims: ui,
                    centreGrounding: Wi,
                    groundingPoints: mi,
                    groundingRadius: Ui,
                    underground: Gi,
                    yOffset: ei,
                    transformations: Boolean(ii.transformationsEnabled),
                    clearingRadiusSq: Ri,
                    chests: Ii,
                    spawners: vi
                  }
                }(ii) : null;
                if (null === Ui) return -2;
                ui = di.length, di.push(ii), si.push(Ui)
              }
              return ui
            };
          let ti = !0;
          const Ti = Au(li, BU, ["getTreesForChunk", "getRandTreeInfo"]) && Si.seed === Di ? function(ii) {
              const ui = ii.variableDensitySettings;
              if (!Au(ii, Ri.d, [...au, "isPoint", "poissonCell", "backendPoints"]) || ii.useJitteredGrid || !ii.useIsPoint || null === ui || "string" !== typeof ii.seed) return null;
              const Ui = Pu(ii.gridSize),
                ei = Pu(ii.minDist),
                Wi = Pu(ii.gridSize - (ii.customCellGap || ii.minDist)),
                mi = Pu(ui.min),
                li = Pu(ui.max);
              return null === Ui || null === ei || null === Wi || null === mi || null === li ? null : {
                cells: {
                  seed: ii.seed,
                  gridSize: Ui,
                  minDistance: ei,
                  shapeSize: Wi
                },
                min: mi,
                max: li
              }
            }(Si.treePointGen) : null,
            qi = Pu(Si.maxTreeRadius);
          null !== Ti && null !== qi && Ti.max > Ti.min || (ti = !1);
          const gi = null !== (ui = null === Ti || void 0 === Ti ? void 0 : Ti.max) && void 0 !== ui ? ui : 0,
            ri = function(ii) {
              const ui = Pu(ii.minTreeHeight),
                Ui = Pu(ii.maxTreeHeight);
              if (null === ui || null === Ui || "object" !== typeof ii.treeInfos || null === ii.treeInfos) return null;
              const ei = {};
              for (const Ri of Object.keys(ii.treeInfos)) {
                const Wi = ii.treeInfos[Ri],
                  mi = Number(Ri);
                if (void 0 === Wi || !Number.isInteger(mi) || mi < 0 || mi > 255) return null;
                const li = void 0 === Wi.minHeight || null === Wi.minHeight ? ui : Pu(Wi.minHeight),
                  Gi = void 0 === Wi.maxHeight || null === Wi.maxHeight ? Ui : Pu(Wi.maxHeight),
                  Ii = Pu(Wi.vineProbability);
                if (null === li || null === Gi || null === Ii) return null;
                ei[mi] = {
                  minHeight: li,
                  maxHeight: Gi,
                  vineProbability: Ii
                }
              }
              return ei
            }(Si);
          null === ri && (ti = !1);
          const ki = [];
          for (const {
              biome: Ri
            }
            of mi.su) {
            if (Ri.getRandomPrefab !== Uu.g.prototype.getRandomPrefab || Ri.hasPrefabs !== Uu.g.prototype.hasPrefabs || Ri.allowsPrefab !== Uu.g.prototype.allowsPrefab) return null;
            let ui = null;
            if (Ri.canPlaceSurfacePrefab !== Uu.g.prototype.canPlaceSurfacePrefab) {
              const Ui = Ri;
              if (ui = Pu(Ui.maxPrefabDistFromLakeEdge), !(Ri instanceof Uu.C) || Ri.canPlaceSurfacePrefab !== Uu.C.prototype.canPlaceSurfacePrefab || Ui.worldGenerator !== ii || null === ui) return null
            }
            const Ui = Ri.prefabDataPerType,
              ei = UU(Ui[Wi.k.SURFACE], Oi),
              mi = UU(Ui[Wi.k.UNDERGROUND], Oi),
              li = Cu(Ri.maxSurfacePrefabRelief);
            if (void 0 === ei || void 0 === mi || void 0 === li) return null;
            const Gi = Cu(Ri.treeMinDist),
              Ii = [];
            let vi = 0;
            if (void 0 !== Gi && Ri.getTotalTreeChance === Uu.g.prototype.getTotalTreeChance && Array.isArray(Ri.treeChances)) {
              const ii = Pu(Ri.getTotalTreeChance());
              vi = null !== ii && void 0 !== ii ? ii : 0;
              for (const ui of Ri.treeChances) {
                const ii = Pu(ui.treeType),
                  Ui = Pu(ui.chance);
                if (null === ii || null === Ui || null !== ri && void 0 === ri[ii]) {
                  ti = !1;
                  break
                }
                Ii.push([ii, Ui])
              }
              null === Gi || null !== ii && Number.isFinite(ii) && ii > 0 || (ti = !1)
            } else ti = !1;
            ki.push({
              tables: [ei, mi],
              lakeEdgeMax: ui,
              maxRelief: li,
              treeMinDist: null !== Gi && void 0 !== Gi ? Gi : null,
              densityDist: (null !== Gi && void 0 !== Gi ? Gi : 0) || gi,
              treeChances: Ii,
              totalTreeChance: vi
            })
          }
          return {
            spec: {
              seed: Di,
              prefabRadius: Zi,
              qE: zi,
              rotation: Xi.spec,
              mirror: Qi.spec,
              rotationValues: Xi.values,
              mirrorValues: Qi.values,
              prefabs: si,
              su: ki,
              treePoints: null !== (Ui = null === Ti || void 0 === Ti ? void 0 : Ti.cells) && void 0 !== Ui ? Ui : {
                seed: Di,
                gridSize: 128,
                minDistance: 6,
                shapeSize: 126
              },
              treeMin: null !== (ei = null === Ti || void 0 === Ti ? void 0 : Ti.min) && void 0 !== ei ? ei : 0,
              treeMax: gi,
              maxTreeRadius: null !== qi && void 0 !== qi ? qi : 0,
              treeInfos: RU(ri),
              fallenLogType: Gi.s.FallenLog
            },
            live: {
              prefabs: di,
              rotationValues: Xi.values,
              mirrorValues: Qi.values
            },
            stages: Pi.D | (ti ? Pi.H : 0)
          }
        }

        function RU(ii) {
          const ui = [];
          if (null === ii) return ui;
          const Ui = Math.max(-1, ...Object.keys(ii).map(Number));
          for (let Ri = 0; Ri <= Ui; Ri++) {
            var ei;
            ui.push(null !== (ei = ii[Ri]) && void 0 !== ei ? ei : {
              minHeight: 0,
              maxHeight: 0,
              vineProbability: 0
            })
          }
          return ui
        }

        function WU(ii) {
          return JSON.stringify(ii).slice(1, -1)
        }

        function mU(ii) {
          if (!Au(ii, Ii.m, ["sample"])) return null;
          const ui = ii.uniformRealDistribution;
          if (!Au(ui, Ii.o, ["sample"])) return null;
          const {
            multiplier: Ui,
            offset: ei
          } = ui, Ri = Pu(Ui), Wi = Pu(ei);
          return null !== Ri && null !== Wi && Number.isFinite(Ri) && Number.isFinite(Wi) ? {
            multiplier: Ri,
            offset: Wi
          } : null
        }

        function lU(ii, ui) {
          if ("object" !== typeof ii || null === ii) return null;
          const {
            name: Ui,
            amountDistribution: ei,
            attributesDistribution: Ri
          } = ii;
          if ("string" !== typeof Ui) return null;
          const Wi = null === ei ? null : mU(ei);
          if (null !== ei && null === Wi) return null;
          let mi = null;
          if (null !== Ri) {
            if (!Au(Ri, QU, ["sample"])) return null;
            const ii = Ri.mobType;
            if ("string" !== typeof ii) return null;
            mi = WU(ii)
          }
          const li = ui.getPossibleEnchantmentsForItem(Ui);
          return Array.isArray(li) && new Set(li).size === li.length && li.every((ii => "string" === typeof ii && ! function(ii) {
            return /^(0|[1-9][0-9]*)$/.test(ii) && Number(ii) < 2 ** 32 - 1
          }(ii))) ? {
            name: WU(Ui),
            amount: Wi,
            mob: mi,
            perks: li.map(WU)
          } : null
        }

        function GU(ii, ui) {
          if (!Au(ii, zU, ["sample", "getEnchantmentAttributesForItem"])) return null;
          const {
            itemCategoryDistributions: Ui,
            shouldEnchantDistribution: ei,
            enchantmentTier: Ri
          } = ii;
          if (!Array.isArray(Ui) || !Au(ei, Ii.d, ["sample"]) || "string" !== typeof Ri) return null;
          const Wi = Pu(ei.probability),
            mi = Object.hasOwn(ji, Ri) ? Pu(ji[Ri]) : null;
          if (null === Wi || null === mi) return null;
          const li = [];
          for (const Gi of Ui) {
            const ii = mU(Gi.numItemsDistribution),
              Ui = iU(Gi.itemDistribution);
            if (null === ii || null === Ui) return null;
            const ei = [];
            for (const Ri of Ui.values) {
              const ii = lU(Ri, ui);
              if (null === ii) return null;
              ei.push(ii)
            }
            li.push({
              numItems: ii,
              jv: Ui.spec,
              items: ei
            })
          }
          return {
            categories: li,
            enchantProbability: Wi,
            tier: WU(Ri),
            enchantments: mi
          }
        }

        function IU() {
          const ii = ZU();
          if (void 0 === ii || !Au(ii, ri, ["getPossibleEnchantmentsForItem", "chooseRandomEnchantmentAttributes"]) || 3 !== ni || ! function() {
              let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ci;
              const ui = [],
                Ui = Uint8Array.from({
                  length: 34
                }, ((ii, ui) => 7 * ui + 3)),
                ei = ii(iu, 21, (ii => (ui.push(ii), Ui.slice(0, ii))))();
              let Ri = "";
              for (let Wi = 33; Wi >= 13; Wi--) Ri += iu[63 & Ui[Wi]];
              return 1 === ui.length && 34 === ui[0] && ei === Ri
            }()) return null;
          const ui = [];
          for (const ei of [Gi.f.COMMON, Gi.f.UNCOMMON, Gi.f.RARE, Gi.f.EPIC, Gi.f.LEGENDARY]) {
            if (ei !== ui.length) return null;
            const Ui = GU(fU[ei], ii);
            if (null === Ui) return null;
            ui.push(Ui)
          }
          const Ui = iU(XU);
          return null !== Ui && Ui.values.every((ii => "string" === typeof ii)) ? {
            slots: Gi.g,
            qualities: ui,
            adjectives: Ui.spec,
            adjectiveNames: Ui.values.map(WU),
            alphabet: iu
          } : null
        }
        const vU = new Ii.h([{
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
          SU = new Ii.h([{
            value: !1,
            weight: 1
          }, {
            value: !0,
            weight: 1
          }]);
        let PU, DU = function(ii) {
          return ii[ii.GUARANTEED_AIR = -1] = "GUARANTEED_AIR", ii
        }({});

        function ZU() {
          return PU
        }
        const XU = new Ii.h(["Powerful", "Legendary", "Majestic", "Fearless", "Celestial", "Mythic", "Epic", "Ethereal", "Omniscient", "Omnipotent", "Arcane", "Enigmatic", "Formidable", "Indomitable", "Luminous", "Ferocious", "Astral", "Unyielding", "Celestine", "Ascendant", "Otherworldly", "Runic", "Fabled", "Primordial", "Cosmic", "Enkindled"].map((ii => ({
          value: ii,
          weight: 1
        }))));
        class QU {
          constructor(ii) {
            this.mobType = ii
          }
          sample(ii) {
            const ui = `${XU.sample(ii)} ${this.mobType}`;
            return {
              customDisplayName: ui,
              customAttributes: {
                mobSettings: {
                  name: ui
                }
              }
            }
          }
        }
        class zU {
          constructor(ii) {
            this.itemCategoryDistributions = void 0, this.shouldEnchantDistribution = void 0, this.enchantmentTier = void 0;
            const ui = [];
            for (const ei of ii.itemCategories) {
              const ii = new Ii.m(ei.minItems, ei.maxItems + 1),
                Ri = [];
              for (const ui of ei.items) {
                var Ui;
                const ii = ui.amount ? new Ii.m(ui.amount.min, ui.amount.max + 1) : null,
                  ei = null !== (Ui = ui.itemAttributesDistribution) && void 0 !== Ui ? Ui : null;
                Ri.push({
                  weight: ui.frequency,
                  value: {
                    name: ui.name,
                    amountDistribution: ii,
                    attributesDistribution: ei
                  }
                })
              }
              const Wi = new Ii.h(Ri);
              ui.push({
                numItemsDistribution: ii,
                itemDistribution: Wi
              })
            }
            this.itemCategoryDistributions = ui, this.shouldEnchantDistribution = new Ii.d(ii.enchantmentProbability), this.enchantmentTier = ii.enchantmentTier
          }
          sample(ii, ui) {
            const Ui = Array(Gi.g).fill(null);
            let ei = 0;
            for (const Gi of this.itemCategoryDistributions) {
              const Ii = Gi.numItemsDistribution.sample(ii);
              for (let Pi = 0; Pi < Ii; Pi++, ei++) {
                var Ri, Wi, mi, li, vi, Si;
                const Ii = Gi.itemDistribution.sample(ii),
                  Pi = Ii.name,
                  Di = null !== (Ri = null === (Wi = Ii.amountDistribution) || void 0 === Wi ? void 0 : Wi.sample(ii)) && void 0 !== Ri ? Ri : null,
                  Zi = null !== (mi = null === (li = Ii.attributesDistribution) || void 0 === li ? void 0 : li.sample(ii)) && void 0 !== mi ? mi : {},
                  Xi = null !== (vi = this.getEnchantmentAttributesForItem(ii, ui, Pi)) && void 0 !== vi ? vi : {};
                Ui[ei] = {
                  name: Pi,
                  amount: Di,
                  attributes: {
                    ...Zi,
                    customAttributes: {
                      ...null !== (Si = Zi.customAttributes) && void 0 !== Si ? Si : {},
                      ...Xi
                    }
                  }
                }
              }
            }
            return (0, Ii.r)(Ui, ii), Ui
          }
          getEnchantmentAttributesForItem(ii, ui, Ui) {
            if (!this.shouldEnchantDistribution.sample(ii)) return null;
            const ei = PU.getPossibleEnchantmentsForItem(Ui);
            return 0 === ei.length ? null : PU.chooseRandomEnchantmentAttributes(ii, this.enchantmentTier, ei, ui())
          }
        }

        function YU(ii, ui) {
          let Ui = 0;
          for (const Wi of ii) Ui += Wi.frequency;
          const ei = ui / Ui,
            Ri = [];
          for (const Wi of ii) Ri.push({
            ...Wi,
            frequency: Wi.frequency * ei
          });
          return Ri
        }
        var dU = function(ii) {
          return ii.WOOD = "Wood", ii.STONE = "Stone", ii.IRON = "Iron", ii.GOLD = "Gold", ii.DIAMOND = "Diamond", ii
        }(dU || {});
        const sU = {
            name: "Coal",
            frequency: 1,
            amount: {
              min: 5,
              max: 15
            }
          },
          OU = {
            name: "Iron Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          tU = {
            name: "Gold Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          TU = {
            name: "Diamond",
            frequency: 1,
            amount: {
              min: 2,
              max: 4
            }
          },
          qU = {
            name: "Spirit Saddle",
            frequency: .5,
            amount: null
          };

        function hU(ii) {
          return YU([{
            name: "Aura XP Potion",
            frequency: 4,
            amount: null
          }, {
            name: "Aura XP Potion II",
            frequency: 1,
            amount: null
          }], ii)
        }

        function gU(ii) {
          return YU([...YU([{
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
          }], 4), ...YU([{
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
          }], 2), ...YU([{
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
          }], 1), ...YU([{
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
          }], 2)], ii)
        }

        function rU(ii) {
          const ui = {
              min: 2,
              max: 4
            },
            Ui = [{
              name: "Carrot",
              frequency: 1,
              amount: ui
            }, {
              name: "Raw Potato",
              frequency: 1,
              amount: ui
            }, {
              name: "Beetroot",
              frequency: 1,
              amount: ui
            }];
          return YU([...YU([{
            name: "Apple",
            frequency: 1,
            amount: ui
          }, {
            name: "Bowl of Rice",
            frequency: 1,
            amount: null
          }, {
            name: "Bread",
            frequency: 1,
            amount: ui
          }, {
            name: "Cherry",
            frequency: 1,
            amount: ui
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
            amount: ui
          }, {
            name: "Plum",
            frequency: 1,
            amount: ui
          }, {
            name: "Pumpkin Pie",
            frequency: 1,
            amount: ui
          }], 2), ...YU(Ui, 1)], ii)
        }

        function kU(ii) {
          return YU([{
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
          }], ii)
        }

        function jU(ii) {
          const ui = [
              ["White Concrete", "Orange Concrete", "Magenta Concrete", "Light Blue Concrete", "Yellow Concrete", "Lime Concrete", "Pink Concrete", "Gray Concrete", "Light Gray Concrete", "Cyan Concrete", "Purple Concrete", "Blue Concrete", "Brown Concrete", "Green Concrete", "Red Concrete", "Black Concrete"],
              ["Green Glass", "White Glass", "Light Gray Glass", "Gray Glass", "Black Glass", "Brown Glass", "Red Glass", "Orange Glass", "Yellow Glass", "Lime Glass", "Cyan Glass", "Light Blue Glass", "Blue Glass", "Purple Glass", "Magenta Glass", "Pink Glass"],
              ["Patterned Green Glass", "Patterned White Glass", "Patterned Light Gray Glass", "Patterned Gray Glass", "Patterned Black Glass", "Patterned Brown Glass", "Patterned Red Glass", "Patterned Orange Glass", "Patterned Yellow Glass", "Patterned Lime Glass", "Patterned Cyan Glass", "Patterned Light Blue Glass", "Patterned Blue Glass", "Patterned Purple Glass", "Patterned Magenta Glass", "Patterned Pink Glass"],
              ["White Baked Clay", "Orange Baked Clay", "Magenta Baked Clay", "Light Blue Baked Clay", "Yellow Baked Clay", "Lime Baked Clay", "Pink Baked Clay", "Gray Baked Clay", "Light Gray Baked Clay", "Cyan Baked Clay", "Purple Baked Clay", "Blue Baked Clay", "Brown Baked Clay", "Green Baked Clay", "Red Baked Clay", "Black Baked Clay"],
              ["White Ceramic", "Orange Ceramic", "Magenta Ceramic", "Light Blue Ceramic", "Yellow Ceramic", "Lime Ceramic", "Pink Ceramic", "Gray Ceramic", "Light Gray Ceramic", "Cyan Ceramic", "Purple Ceramic", "Blue Ceramic", "Brown Ceramic", "Green Ceramic", "Red Ceramic", "Black Ceramic"],
              ["Stone Bricks", "Engraved Stone", "Mossy Stone Bricks", "Cracked Stone Bricks", "Mossy Messy Stone", "Compressed Messy Stone", "Extra Compressed Messy Stone", "Smooth Sandstone", "Engraved Sandstone", "Marked Sandstone", "Sandstone Bricks", "Smooth Red Sandstone", "Engraved Red Sandstone", "Marked Red Sandstone", "Red Sandstone Bricks", "Engraved Diorite", "Diorite Bricks", "Engraved Andesite", "Andesite Bricks", "Engraved Granite", "Granite Bricks", "Ice Bricks", "Dark Red Stone", "Dark Red Brick"],
              ["White Chalk", "Orange Chalk", "Magenta Chalk", "Light Blue Chalk", "Yellow Chalk", "Lime Chalk", "Pink Chalk", "Gray Chalk", "Light Gray Chalk", "Cyan Chalk", "Purple Chalk", "Blue Chalk", "Brown Chalk", "Green Chalk", "Red Chalk", "Black Chalk"]
            ],
            Ui = [];
          for (const Wi of ui) {
            const ii = [];
            for (const ui of Wi) ii.push({
              name: ui,
              frequency: 1,
              amount: {
                min: 10,
                max: 25
              }
            });
            Ui.push(...YU(ii, 1))
          }
          const ei = ["Super Compressed Messy Stone", "Hyper Compressed Messy Stone", "Ultra Compressed Messy Stone"],
            Ri = [];
          for (const Wi of ei) Ri.push({
            name: Wi,
            frequency: 1,
            amount: {
              min: 1,
              max: 1
            }
          });
          return [...YU(Ui, .999 * ii), ...YU(Ri, .001 * ii)]
        }

        function nU(ii, ui) {
          return YU([{
            name: `${ii} Pickaxe`,
            frequency: 1,
            amount: null
          }, {
            name: `${ii} Axe`,
            frequency: .9,
            amount: null
          }, {
            name: `${ii} Spade`,
            frequency: .7,
            amount: null
          }, {
            name: `${ii} Hoe`,
            frequency: .2,
            amount: null
          }], ui)
        }

        function VU(ii, ui) {
          if (ui < 0 || ui > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${ui}`);
          const Ui = [{
              name: "Arrow",
              frequency: 1 - ui,
              amount: {
                min: 15,
                max: 25
              }
            }],
            ei = ["Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Instant Damage"],
            Ri = [];
          for (const Wi of ei) Ri.push({
            name: Wi,
            frequency: 1,
            amount: {
              min: 10,
              max: 15
            }
          });
          return Ui.push(...YU(Ri, ui)), YU(Ui, ii)
        }

        function HU(ii, ui) {
          return YU([{
            name: `${ii} Sword`,
            frequency: .75,
            amount: null
          }, {
            name: `${ii} Bow`,
            frequency: .6,
            amount: null
          }, {
            name: `${ii} Crossbow`,
            frequency: .15,
            amount: null
          }, ...VU(1, {
            [dU.WOOD]: .05,
            [dU.STONE]: .1,
            [dU.IRON]: .3,
            [dU.GOLD]: .5,
            [dU.DIAMOND]: .7
          } [ii])], ui)
        }

        function EU(ii, ui) {
          if (ii === dU.STONE) throw new Error(`${ii} armour is not supported`);
          const Ui = [{
              name: `${ii} Helmet`,
              frequency: 1,
              amount: null
            }, {
              name: `${ii} Chestplate`,
              frequency: 1,
              amount: null
            }, {
              name: `${ii} Gauntlets`,
              frequency: 1,
              amount: null
            }, {
              name: `${ii} Leggings`,
              frequency: 1,
              amount: null
            }, {
              name: `${ii} Boots`,
              frequency: 1,
              amount: null
            }],
            ei = [...HU(ii, 1), ...YU(Ui, 1.5)];
          return YU(ei, ui)
        }
        const fU = {
          [Gi.f.COMMON]: new zU({
            enchantmentTier: "Tier 1",
            enchantmentProbability: 1,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: hU(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: gU(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: rU(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: kU(1)
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...nU(dU.WOOD, 1), ...nU(dU.STONE, 1), ...EU(dU.WOOD, 1), ...HU(dU.STONE, 1)]
            }, {
              minItems: 1,
              maxItems: 2,
              items: [sU]
            }]
          }),
          [Gi.f.UNCOMMON]: new zU({
            enchantmentTier: "Tier 2",
            enchantmentProbability: .9,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: hU(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: gU(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: rU(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...kU(2), ...jU(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...nU(dU.STONE, 1), ...nU(dU.IRON, 1), ...HU(dU.STONE, 1), ...EU(dU.IRON, 1)]
            }, {
              minItems: 2,
              maxItems: 3,
              items: [sU, OU]
            }]
          }),
          [Gi.f.RARE]: new zU({
            enchantmentTier: "Tier 3",
            enchantmentProbability: .75,
            itemCategories: [{
              minItems: 2,
              maxItems: 3,
              items: hU(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: gU(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: rU(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...jU(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...nU(dU.IRON, 1), ...nU(dU.GOLD, 1), ...EU(dU.IRON, 1), ...EU(dU.GOLD, 1)]
            }, {
              minItems: 2,
              maxItems: 4,
              items: [sU, OU, tU, qU]
            }]
          }),
          [Gi.f.EPIC]: new zU({
            enchantmentTier: "Tier 4",
            enchantmentProbability: .6,
            itemCategories: [{
              minItems: 3,
              maxItems: 4,
              items: hU(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: gU(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: rU(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...jU(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...nU(dU.GOLD, 1), ...nU(dU.DIAMOND, 1), ...EU(dU.GOLD, 1), ...EU(dU.DIAMOND, 1), ...YU([{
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
              items: [tU, TU, qU]
            }]
          }),
          [Gi.f.LEGENDARY]: new zU({
            enchantmentTier: "Tier 5",
            enchantmentProbability: .5,
            itemCategories: [{
              minItems: 4,
              maxItems: 5,
              items: hU(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...jU(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...nU(dU.DIAMOND, 1), ...EU(dU.DIAMOND, 2), ...YU([{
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
              items: [tU, TU, {
                name: "Moonstone",
                frequency: 1,
                amount: {
                  min: 2,
                  max: 4
                }
              }, qU]
            }, {
              minItems: 1,
              maxItems: 1,
              items: (NU = 1, YU([{
                name: "Caught Mob Spirit_Golem Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new QU("Spirit Golem")
              }, {
                name: "Caught Mob Spirit_Wolf Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new QU("Spirit Wolf")
              }, {
                name: "Caught Mob Spirit_Bear Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new QU("Spirit Bear")
              }, {
                name: "Caught Mob Spirit_Stag Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new QU("Spirit Stag")
              }, {
                name: "Caught Mob Spirit_Gorilla Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new QU("Spirit Gorilla")
              }], NU))
            }, {
              minItems: 2,
              maxItems: 3,
              items: function(ii) {
                return YU([{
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
                }], ii)
              }(1)
            }]
          })
        };
        var NU;
        class yU {
          constructor(ii, ui, Ui, ei, Ri, Wi, mi) {
            this.lootChestBlockId = ii, this.seed = ui, this.x = Ui, this.y = ei, this.z = Ri, this.chestQuality = Wi, this.nativeLoot = mi, this.lootChestInventoryDistribution = void 0, this.lootChestInventoryDistribution = fU[Wi]
          }
          getBlockId() {
            return this.lootChestBlockId
          }
          generate() {
            var ii, ui;
            return {
              data: {
                persisted: {
                  chestStr: null !== (ii = null === (ui = this.nativeLoot) || void 0 === ui ? void 0 : ui.chest(this.x, this.y, this.z, this.chestQuality)) && void 0 !== ii ? ii : this.jsChestStr(),
                  lootQuality: this.chestQuality
                }
              },
              persisted: !0
            }
          }
          jsChestStr() {
            const ii = `${this.seed}|${this.x}|${this.y}|${this.z}`,
              ui = new Ii.k(`${ii}|lootChestIds`),
              Ui = Ci(iu, 21, (ii => Uint8Array.from({
                length: ii
              }, (() => Math.floor(256 * ui.next()))))),
              ei = this.lootChestInventoryDistribution.sample(new Ii.k(`${ii}|lootChest`), Ui);
            return (0, Gi.y)(ei)
          }
        }
        class KU {
          constructor(ii) {
            this.seed = void 0, this.HS = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.nativeLoot = void 0, this.prefabCentrePointGeneratorPerDensityPerType = void 0;
            const {
              seed: ui,
              HS: Ui,
              blockMetadata: ei,
              itemMetadata: mi,
              prefabSize: li,
              typeSettings: Gi
            } = ii;
            KU.BLOCK_ID_MAPPINGS || (KU.BLOCK_ID_MAPPINGS = new wi(ei)), PU || (PU = new ri(mi)), this.seed = ui, this.HS = Ui, this.nativeLoot = Pi.w ? (0, Pi.T)((() => function(ii) {
              const ui = IU();
              return null === ui ? null : {
                seed: ii,
                ...ui
              }
            }(ui))) : null, this.invisibleSolidBlockId = ei["Invisible Solid"].id, this.emptySpawnerBlockId = ei["Empty Spawner Block"].id, this.chestToLootChestBlockId = new qi.c({
              [ei.Chest.id]: ei["Loot Chest"].id,
              [ei["Chest|meta|rot2"].id]: ei["Loot Chest|meta|rot2"].id,
              [ei["Chest|meta|rot3"].id]: ei["Loot Chest|meta|rot3"].id,
              [ei["Chest|meta|rot4"].id]: ei["Loot Chest|meta|rot4"].id
            }, "number");
            const Ii = {};
            for (const Ri of Wi.o) Ii[Ri] = ei[`${Ri} Spawner Block`].id;
            this.mobTypeToSpawnerBlockId = Ii, this.defaultSpawnerBlockId = this.mobTypeToSpawnerBlockId[KU.DEFAULT_MOB_TYPE], this.prefabRadius = Math.ceil(li / 2);
            const vi = {};
            for (const Wi in Gi) {
              const ii = Number(Wi);
              vi[ii] = {};
              const {
                densitySettings: ei
              } = Gi[ii];
              for (const Wi in ei) {
                const mi = Number(Wi),
                  li = ei[mi];
                let Gi = null;
                if (null !== li) {
                  const ei = Math.ceil(400 / li.minDistanceBetweenPrefabs);
                  Gi = new Ri.d(`prefab|${ii}|${mi}`, li.minDistanceBetweenPrefabs, !1, !0, ui, ei, Ui, null, !0)
                }
                vi[ii][mi] = Gi
              }
            }
            this.prefabCentrePointGeneratorPerDensityPerType = vi
          }
          static isWithinPrefabClearing(ii, ui, Ui) {
            for (const ei of Ui) {
              if ((ii - ei.centreX) ** 2 + (ui - ei.centreZ) ** 2 < ei.prefab.clearingRadiusSquared) return !0
            }
            return !1
          }
          prefabRandomAt(ii, ui) {
            return new Ii.k(`${ii}|${ui}|${this.seed}|prefabGenerator`)
          }
          getLootPrefabCentres(ii, ui, Ui, ei, Ri) {
            const Wi = [];
            for (const mi in this.prefabCentrePointGeneratorPerDensityPerType) {
              const li = Number(mi),
                Gi = this.prefabCentrePointGeneratorPerDensityPerType[li];
              for (const mi in Gi) {
                const Ii = Number(mi),
                  vi = Gi[Ii];
                if (null === vi) continue;
                const Si = vi.gridSize;
                for (let mi = Math.floor(ii / Si); mi <= Math.floor((Ui - 1) / Si); mi++)
                  for (let Gi = Math.floor(ui / Si); Gi <= Math.floor((ei - 1) / Si); Gi++)
                    for (const [Si, Pi] of vi.getCell(mi, Gi).points) {
                      if (Si < ii || Si >= Ui || Pi < ui || Pi >= ei) continue;
                      const mi = Ri.generate(Si, Pi)[0].biome.getRandomPrefab(this.prefabRandomAt(Si, Pi), li, Ii);
                      null !== mi && mi.chestLocations.length > 0 && Wi.push({
                        x: Si,
                        z: Pi,
                        prefab: mi
                      })
                    }
              }
            }
            return Wi
          }
          getPrefabsForChunk(ii, ui, Ui, ei, Ri, mi, li) {
            const Gi = [],
              Ii = this.HS >> 1,
              vi = ii - this.prefabRadius,
              Si = ii + this.HS + this.prefabRadius,
              Pi = ui - this.prefabRadius,
              Di = ui + this.HS + this.prefabRadius;
            for (const Zi in this.prefabCentrePointGeneratorPerDensityPerType) {
              const Xi = Number(Zi),
                Qi = this.prefabCentrePointGeneratorPerDensityPerType[Xi];
              for (const Zi in Qi) {
                const zi = Number(Zi),
                  Yi = Qi[zi];
                if (null === Yi) continue;
                if (Xi === Wi.k.SURFACE && zi === Wi.i.VERY_HIGH && !li.regionMayHaveVeryHighSurfacePrefabs(vi, Pi, Si, Di)) continue;
                const di = Yi.getPointsAroundPoint(ii + Ii, ui + Ii);
                for (const ii of di) {
                  const ui = ii[0],
                    li = ii[1];
                  if (ui < vi || ui >= Si || li < Pi || li >= Di) continue;
                  const Ii = ei.biome(ui, li),
                    Zi = this.prefabRandomAt(ui, li),
                    Qi = Ii.getRandomPrefab(Zi, Xi, zi);
                  if (null === Qi) continue;
                  if (Xi === Wi.k.SURFACE && !Ii.canPlaceSurfacePrefab(ui, li)) continue;
                  const Yi = Qi.transformationsEnabled ? vU.sample(Zi) : 0,
                    di = !!Qi.transformationsEnabled && SU.sample(Zi),
                    si = FU(Qi, ui, li, Yi, di),
                    {
                      anchorY: Oi,
                      isOnSolidGround: ti
                    } = this.getPrefabGroundingInfo(si, Zi, Ui, Ri, mi);
                  if (!ti) continue;
                  if (Xi === Wi.k.SURFACE && null !== Ii.maxSurfacePrefabRelief) {
                    const ii = si.shouldSwapXZ ? Qi.dimensionZ : Qi.dimensionX,
                      ei = si.shouldSwapXZ ? Qi.dimensionX : Qi.dimensionZ;
                    if (KU.footprintRelief(ui, li, ii, ei, Ui) > Ii.maxSurfacePrefabRelief) continue
                  }
                  const Ti = Math.ceil(Math.sqrt(Qi.dimensionX * Qi.dimensionX + Qi.dimensionZ * Qi.dimensionZ) / 2);
                  if (!Ii.allowsPrefab(ui, li, Ti, Oi, Oi + Qi.dimensionY - 1)) continue;
                  const qi = [];
                  for (const ii of Qi.chestLocations) qi.push(ii.qualityDistribution.sample(Zi));
                  const gi = [];
                  for (const ii of Qi.spawnerBlockLocations) gi.push(ii.mobTypeDistribution.sample(Zi));
                  Gi.push(this.prefabAtPoint(si, Yi, di, Oi, qi, gi))
                }
              }
            }
            return Gi
          }
          prefabAtPoint(ii, ui, Ui, ei, Ri, Wi) {
            const mi = ii.prefab,
              li = new gi.e;
            for (let vi = 0; vi < mi.chestLocations.length; vi++) {
              const ui = mi.chestLocations[vi],
                Ui = aU(ii, ui.localX, ui.localZ),
                Wi = AU(ii, ui.localX, ui.localZ),
                Gi = ei + ui.localY;
              li.set(Ui, Gi, Wi, Ri[vi])
            }
            const Gi = new gi.e;
            for (let vi = 0; vi < mi.spawnerBlockLocations.length; vi++) {
              const ui = mi.spawnerBlockLocations[vi],
                Ui = aU(ii, ui.localX, ui.localZ),
                Ri = AU(ii, ui.localX, ui.localZ),
                li = ei + ui.localY,
                Ii = this.mobTypeToSpawnerBlockId[Wi[vi]];
              Gi.set(Ui, li, Ri, Ii)
            }
            let Ii = null;
            return (0 !== ui || Ui) && (Ii = KU.BLOCK_ID_MAPPINGS.getBlockIdMapping(ui, Ui)), {
              ...ii,
              anchorY: ei,
              chestLocationToQuality: li,
              spawnerBlockLocationToBlockId: Gi,
              blockIdMapping: Ii,
              decodedPrefabSchematic: this.getDecodedPrefabSchematic(mi),
              worldBox: xU(ii, ei)
            }
          }
          static footprintRelief(ii, ui, Ui, ei, Ri) {
            let mi = 1 / 0,
              li = -1 / 0;
            const Gi = Ui >> 1,
              Ii = ei >> 1;
            for (let vi = -Gi; vi <= Gi; vi += Math.max(1, Gi))
              for (let Ui = -Ii; Ui <= Ii; Ui += Math.max(1, Ii)) {
                const ei = Ri.getOrGenerate(ii + vi, ui + Ui, Wi.g.GroundHeight);
                mi = Math.min(mi, ei), li = Math.max(li, ei)
              }
            return li - mi
          }
          getPrefabGroundingInfo(ii, ui, Ui, ei, Ri) {
            const Wi = ii.prefab,
              mi = ii.centreX,
              li = ii.centreZ,
              Gi = [];
            if ("centre" === Wi.groundingPoints) Gi.push([mi, li]);
            else
              for (const Si of Wi.groundingPoints) {
                const ui = aU(ii, Si.localX, Si.localZ),
                  Ui = AU(ii, Si.localX, Si.localZ);
                Gi.push([ui, Ui])
              }
            let Ii;
            const vi = Wi.undergroundYInterval;
            if (null !== vi) {
              const {
                iu: ii,
                uu: Ui
              } = vi;
              Ii = this.getCaveGroundingInfoFromGroundingPoints(Gi, Wi.groundingRadius, ui, ii, Ui, ei)
            } else Ii = this.getSurfaceGroundingInfoFromGroundingPoints(Gi, Wi.groundingRadius, Ui, ei, Ri);
            return Ii.anchorY += Wi.yOffset, Ii
          }
          getSurfaceGroundingInfoFromGroundingPoints(ii, ui, Ui, ei, Ri) {
            let li = 1e4;
            for (const Gi of ii) {
              const ii = Gi[0],
                Ii = Gi[1];
              for (let Gi = ii - ui; Gi < ii + ui; Gi++)
                for (let ii = Ii - ui; ii < Ii + ui; ii++) {
                  if (Ui.getOrGenerate(Gi, ii, Wi.g.WaterHeight) !== mi.q) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  const ui = Ui.getOrGenerate(Gi, ii, Wi.g.GroundHeight);
                  if (Yi.isInCave(Gi, ui, ii, ei)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  if (uu.b.isNearFixedPointPrefab(Gi, ii, Ri)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  li = Math.min(li, ui)
                }
            }
            return {
              anchorY: li,
              isOnSolidGround: !0
            }
          }
          getCaveGroundingInfoFromGroundingPoints(ii, ui, Ui, ei, Ri, Wi) {
            const mi = [];
            for (const Gi of ii) {
              const ii = Gi[0],
                Ui = Gi[1];
              for (let ei = ii - ui; ei < ii + ui; ei++)
                for (let ii = Ui - ui; ii < Ui + ui; ii++) ru(ei, ii, Wi, !1, mi)
            }

            function li(ii, ui) {
              return Math.floor(Ui.next() * (ui - ii + 1)) + ii
            }
            if (0 === mi.length) return {
              anchorY: li(ei, Ri),
              isOnSolidGround: !0
            };
            if (function(ii, ui, Ui) {
                for (let ei = 0; ei < ii.length; ei++) {
                  const Ri = ii[ei];
                  (Ri.floorY < ui || Ri.floorY > Ui) && (ii.splice(ei, 1), ei--)
                }
              }(mi, ei, Ri), 0 === mi.length) return {
              anchorY: -1e4,
              isOnSolidGround: !1
            };
            return {
              anchorY: mi[li(0, mi.length - 1)].floorY,
              isOnSolidGround: !0
            }
          }
          getBlockFromPrefabAtPoint(ii, ui, Ui, ei, Ri) {
            var Wi, mi;
            let li = this.getPrefabBlock(ii, ui, Ui, ei);
            if (0 === li) return li;
            var Gi;
            if (li === this.emptySpawnerBlockId && (li = null !== (Gi = ei.spawnerBlockLocationToBlockId.get(ii, ui, Ui)) && void 0 !== Gi ? Gi : this.defaultSpawnerBlockId), li < 0) return li;
            if (li = null !== (Wi = null === (mi = ei.blockIdMapping) || void 0 === mi ? void 0 : mi[li]) && void 0 !== Wi ? Wi : li, void 0 !== this.chestToLootChestBlockId.reverseGet(li)) {
              var Ii;
              const Wi = null !== (Ii = ei.chestLocationToQuality.get(ii, ui, Ui)) && void 0 !== Ii ? Ii : KU.DEFAULT_CHEST_QUALITY,
                mi = new yU(li, this.seed, ii, ui, Ui, Wi, this.nativeLoot);
              Ri.set(ii, ui, Ui, mi)
            }
            return li
          }
          getPrefabBlock(ii, ui, Ui, ei) {
            const Ri = ei.prefab,
              Wi = ui - ei.anchorY;
            if (Wi < 0 || Wi >= Ri.dimensionY) return 0;
            const mi = function(ii, ui, Ui) {
                if (ii.shouldSwapXZ) return oU(ii, Ui);
                return cU(ii, ui)
              }(ei, ii, Ui),
              li = function(ii, ui, Ui) {
                if (ii.shouldSwapXZ) return cU(ii, ui);
                return oU(ii, Ui)
              }(ei, ii, Ui);
            return mi < 0 || mi >= Ri.dimensionX || li < 0 || li >= Ri.dimensionZ ? 0 : ei.decodedPrefabSchematic.get(mi, Wi, li)
          }
          getDecodedPrefabSchematic(ii) {
            const ui = KU.DECODED_PREFAB_SCHEMATIC_CACHE.get(ii.schematic);
            if (void 0 !== ui) return ui;
            const {
              dimensionX: Ui,
              dimensionY: ei,
              dimensionZ: Ri
            } = ii, Wi = Li()(new Int32Array(Ui * ei * Ri), [Ui, ei, Ri]), mi = new gi.e;
            for (const li of ii.chestLocations) mi.set(li.localX, li.localY, li.localZ, !0);
            const Ii = new gi.e;
            for (const li of ii.spawnerBlockLocations) Ii.set(li.localX, li.localY, li.localZ, !0);
            for (let vi = 0; vi < Ui; vi += Gi.w)
              for (let ui = 0; ui < ei; ui += Gi.w)
                for (let Si = 0; Si < Ri; Si += Gi.w) {
                  const Pi = Li()(new Uint16Array(Gi.w * Gi.w * Gi.w), [Gi.w, Gi.w, Gi.w]),
                    Di = ii.schematic.getRLEChunk((0, Gi.J)(vi), (0, Gi.J)(ui), (0, Gi.J)(Si));
                  li.decode(Di, Pi.data);
                  const Zi = Math.min(Gi.w, Ui - vi),
                    Xi = Math.min(Gi.w, ei - ui),
                    Qi = Math.min(Gi.w, Ri - Si);
                  for (let Ui = 0; Ui < Zi; Ui++)
                    for (let ei = 0; ei < Xi; ei++)
                      for (let Ri = 0; Ri < Qi; Ri++) {
                        let li = Pi.get(Ui, ei, Ri);
                        const Gi = vi + Ui,
                          Di = ui + ei,
                          Zi = Si + Ri;
                        if (this.invisibleSolidBlockId === li) li = DU.GUARANTEED_AIR;
                        else if (this.emptySpawnerBlockId === li) Ii.get(Gi, Di, Zi) || console.error(`Empty spawner block found in prefab ${ii.schematic.name} at (${Gi}, ${Di}, ${Zi}) with no mob type specified. Defaulting to "${KU.DEFAULT_MOB_TYPE}" mob type.`);
                        else {
                          const ui = this.chestToLootChestBlockId.get(li);
                          void 0 !== ui && (mi.get(Gi, Di, Zi) || console.error(`Chest found in prefab ${ii.schematic.name} at (${Gi}, ${Di}, ${Zi}) with no quality specified. Defaulting to "${KU.DEFAULT_CHEST_QUALITY}" quality.`), li = ui)
                        }
                        Wi.set(Gi, Di, Zi, li)
                      }
                }
            return KU.DECODED_PREFAB_SCHEMATIC_CACHE.set(ii.schematic, Wi), Wi
          }
        }

        function cU(ii, ui) {
          let Ui = ui - ii.anchorX;
          return null !== ii.xRotationOffset && (Ui = ii.xRotationOffset - Ui), Ui
        }

        function oU(ii, ui) {
          let Ui = ui - ii.anchorZ;
          return null !== ii.zRotationOffset && (Ui = ii.zRotationOffset - Ui), Ui
        }

        function FU(ii, ui, Ui, ei, Ri) {
          let Wi = null,
            mi = null,
            li = Ri;
          switch (ei) {
            case 0:
              break;
            case 90:
              Wi = ii.dimensionX - 1, li = !li;
              break;
            case 180:
              Wi = ii.dimensionX - 1, mi = ii.dimensionZ - 1;
              break;
            case 270:
              mi = ii.dimensionZ - 1, li = !li;
              break;
            default:
              console.error(`Invalid prefab rotation: ${ei}`)
          }
          return {
            centreX: ui,
            centreZ: Ui,
            anchorX: ui - (ii.dimensionX >> 1),
            anchorZ: Ui - (ii.dimensionZ >> 1),
            prefab: ii,
            xRotationOffset: Wi,
            zRotationOffset: mi,
            shouldSwapXZ: li
          }
        }

        function xU(ii, ui) {
          const {
            prefab: Ui
          } = ii, ei = Ui.dimensionX - 1, Ri = Ui.dimensionZ - 1, Wi = aU(ii, 0, 0), mi = aU(ii, ei, Ri), li = AU(ii, 0, 0), Gi = AU(ii, ei, Ri);
          return {
            minX: Math.min(Wi, mi),
            maxX: Math.max(Wi, mi),
            iu: ui,
            uu: ui + Ui.dimensionY - 1,
            minZ: Math.min(li, Gi),
            maxZ: Math.max(li, Gi)
          }
        }

        function aU(ii, ui, Ui) {
          return function(ii, ui) {
            null !== ii.xRotationOffset && (ui = ii.xRotationOffset - ui);
            return ui + ii.anchorX
          }(ii, ii.shouldSwapXZ ? Ui : ui)
        }

        function AU(ii, ui, Ui) {
          return function(ii, ui) {
            null !== ii.zRotationOffset && (ui = ii.zRotationOffset - ui);
            return ui + ii.anchorZ
          }(ii, ii.shouldSwapXZ ? ui : Ui)
        }
        KU.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, KU.BLOCK_ID_MAPPINGS = void 0, KU.DEFAULT_MOB_TYPE = "Draugr Zombie", KU.DEFAULT_CHEST_QUALITY = Gi.f.COMMON;
        var MU = function(ii) {
            return ii[ii.STANDARD = 0] = "STANDARD", ii[ii.FRILLED = 1] = "FRILLED", ii[ii.TALL = 2] = "TALL", ii[ii.FLAT = 3] = "FLAT", ii[ii.DROOPY = 4] = "DROOPY", ii
          }(MU || {}),
          bU = function(ii) {
            return ii[ii.TOP = 0] = "TOP", ii[ii.UPPER_MIDDLE = 1] = "UPPER_MIDDLE", ii[ii.MIDDLE = 2] = "MIDDLE", ii[ii.LOWER_MIDDLE = 3] = "LOWER_MIDDLE", ii[ii.BOTTOM = 4] = "BOTTOM", ii
          }(bU || {}),
          JU = function(ii) {
            return ii[ii.CIRCLE = 0] = "CIRCLE", ii[ii.DIAMOND = 1] = "DIAMOND", ii
          }(JU || {}),
          wU = function(ii) {
            return ii[ii.ALWAYS = 0] = "ALWAYS", ii[ii.SOMETIMES = 1] = "SOMETIMES", ii[ii.NEVER = 2] = "NEVER", ii
          }(wU || {});
        class BU {
          static initCanopyGenerationSchemaByShape(ii, ui, Ui, ei) {
            return this.initCanopyGenerationSchemaByFunction(Ui, ((Ui, Ri) => {
              const Wi = ei === JU.CIRCLE ? Math.sqrt(Ui * Ui + Ri * Ri) : Math.max(Math.abs(Ui - Ri), Math.abs(Ui + Ri));
              return Wi < ii ? wU.ALWAYS : Wi < ui ? wU.SOMETIMES : wU.NEVER
            }))
          }
          static initCanopyGenerationSchemaByFunction(ii, ui) {
            const Ui = new ei.e(2 * ii + 1, [-ii, -ii]);
            for (let ei = -ii; ei <= ii; ei++)
              for (let Ri = -ii; Ri <= ii; Ri++) {
                const ii = ui(ei, Ri);
                Ui.set(ei, Ri, ii)
              }
            return Ui
          }
          constructor(ii, ui, Ui, ei, Wi) {
            this.HS = Ui, this.seed = ei, this.blockMetadata = Wi, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
            const mi = 1 / 30;
            if (this.treeInfos = {
                [Gi.s.Maple]: {
                  trunkBlockId: Wi["Maple Log"].id,
                  trunkBaseId: Wi["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: Wi["Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Wi["Fruity Maple Leaves"].id,
                  canopyType: MU.STANDARD,
                  vineProbability: mi
                },
                [Gi.s.Pine]: {
                  trunkBlockId: Wi["Pine Log"].id,
                  trunkBaseId: Wi["Pine Log|TreeBase|Pine"].id,
                  canopyLeavesId: Wi["Pine Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Wi["Pine Cone Leaves"].id,
                  canopyType: MU.FRILLED,
                  vineProbability: 0,
                  minHeight: 5,
                  maxHeight: 7
                },
                [Gi.s.Plum]: {
                  trunkBlockId: Wi["Plum Log"].id,
                  trunkBaseId: Wi["Plum Log|TreeBase|Plum"].id,
                  canopyLeavesId: Wi["Plum Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Wi["Fruity Plum Leaves"].id,
                  canopyType: MU.STANDARD,
                  vineProbability: mi
                },
                [Gi.s.Cedar]: {
                  trunkBlockId: Wi["Cedar Log"].id,
                  trunkBaseId: Wi["Cedar Log|TreeBase|Cedar"].id,
                  canopyLeavesId: Wi["Cedar Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: MU.STANDARD,
                  vineProbability: mi
                },
                [Gi.s.Aspen]: {
                  trunkBlockId: Wi["Aspen Log"].id,
                  trunkBaseId: Wi["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: Wi["Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: MU.FRILLED,
                  vineProbability: mi,
                  minHeight: 5,
                  maxHeight: 6
                },
                [Gi.s.Jungle]: {
                  trunkBlockId: Wi["Jungle Log"].id,
                  trunkBaseId: Wi["Jungle Log|TreeBase|Jungle"].id,
                  canopyLeavesId: Wi["Jungle Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: MU.FLAT,
                  vineProbability: .5,
                  minHeight: 2,
                  maxHeight: 7
                },
                [Gi.s.Palm]: {
                  trunkBlockId: Wi["Palm Log"].id,
                  trunkBaseId: Wi["Palm Log|TreeBase|Palm"].id,
                  canopyLeavesId: Wi["Palm Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Wi["Fruity Palm Leaves"].id,
                  canopyType: MU.DROOPY,
                  vineProbability: 1 / 3,
                  minHeight: 4,
                  maxHeight: 6
                },
                [Gi.s.AutumnMaple]: {
                  trunkBlockId: Wi["Maple Log"].id,
                  trunkBaseId: Wi["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: Wi["Autumn Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: MU.STANDARD,
                  vineProbability: mi
                },
                [Gi.s.Pear]: {
                  trunkBlockId: Wi["Pear Log"].id,
                  trunkBaseId: Wi["Pear Log|TreeBase|Pear"].id,
                  canopyLeavesId: Wi["Pear Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Wi["Fruity Pear Leaves"].id,
                  canopyType: MU.TALL,
                  vineProbability: mi,
                  minHeight: 3,
                  maxHeight: 5
                },
                [Gi.s.Cherry]: {
                  trunkBlockId: Wi["Cherry Log"].id,
                  trunkBaseId: Wi["Cherry Log|TreeBase|Cherry"].id,
                  canopyLeavesId: Wi["Cherry Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Wi["Fruity Cherry Leaves"].id,
                  canopyType: MU.DROOPY,
                  vineProbability: 0,
                  minHeight: 4,
                  maxHeight: 6
                },
                [Gi.s.Spectral]: {
                  trunkBlockId: Wi["Spectral Log"].id,
                  trunkBaseId: Wi["Spectral Log|TreeBase|Spectral"].id,
                  canopyLeavesId: Wi["Spectral Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: MU.STANDARD,
                  vineProbability: 0
                },
                [Gi.s.Mango]: {
                  trunkBlockId: Wi["Mango Log"].id,
                  trunkBaseId: Wi["Mango Log|TreeBase|Mango"].id,
                  canopyLeavesId: Wi["Mango Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Wi["Fruity Mango Leaves"].id,
                  canopyType: MU.TALL,
                  vineProbability: .2,
                  minHeight: 3,
                  maxHeight: 6
                },
                [Gi.s.AutumnAspen]: {
                  trunkBlockId: Wi["Aspen Log"].id,
                  trunkBaseId: Wi["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: Wi["Autumn Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: MU.FRILLED,
                  vineProbability: mi,
                  minHeight: 5,
                  maxHeight: 6
                },
                [Gi.s.Dead]: {
                  trunkBlockId: Wi["Barkless Maple Log"].id,
                  trunkBaseId: Wi["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: MU.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 7
                },
                [Gi.s.FallenLog]: {
                  trunkBlockId: Wi["Barkless Maple Log"].id,
                  trunkBaseId: Wi["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: MU.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 6
                }
              }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((ii => Wi[ii].id)), this.maxTreeRadius = ii.maxTreeRadius, this.HS <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk size");
            if (this.HS <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
            this.canopyInfos = {
              [MU.STANDARD]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [bU.TOP]: BU.initCanopyGenerationSchemaByShape(.2, 1.1, 2, JU.CIRCLE),
                  [bU.UPPER_MIDDLE]: null,
                  [bU.MIDDLE]: BU.initCanopyGenerationSchemaByShape(1.2, 1.7, 2, JU.CIRCLE),
                  [bU.LOWER_MIDDLE]: null,
                  [bU.BOTTOM]: BU.initCanopyGenerationSchemaByShape(2.8, 3, 2, JU.CIRCLE)
                }
              },
              [MU.FRILLED]: {
                canopyBottomOffset: -3,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [bU.TOP]: BU.initCanopyGenerationSchemaByShape(.1, .1, 2, JU.CIRCLE),
                  [bU.UPPER_MIDDLE]: BU.initCanopyGenerationSchemaByShape(2, 2, 2, JU.DIAMOND),
                  [bU.MIDDLE]: null,
                  [bU.LOWER_MIDDLE]: BU.initCanopyGenerationSchemaByShape(3, 3, 2, JU.DIAMOND),
                  [bU.BOTTOM]: BU.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, JU.CIRCLE)
                }
              },
              [MU.TALL]: {
                canopyBottomOffset: -1,
                canopyTopOffset: 2,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [bU.TOP]: BU.initCanopyGenerationSchemaByShape(.8, 2, 2, JU.DIAMOND),
                  [bU.UPPER_MIDDLE]: BU.initCanopyGenerationSchemaByShape(1.7, 1.7, 2, JU.CIRCLE),
                  [bU.MIDDLE]: null,
                  [bU.LOWER_MIDDLE]: BU.initCanopyGenerationSchemaByShape(1.7, 2.2, 2, JU.CIRCLE),
                  [bU.BOTTOM]: BU.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, JU.CIRCLE)
                }
              },
              [MU.FLAT]: {
                canopyBottomOffset: 0,
                canopyTopOffset: 1,
                radius: 3,
                canopyLevelToGenerationSchema: {
                  [bU.TOP]: BU.initCanopyGenerationSchemaByShape(2.2, 2.5, 3, JU.CIRCLE),
                  [bU.UPPER_MIDDLE]: BU.initCanopyGenerationSchemaByFunction(3, ((ii, ui) => {
                    if (Math.sqrt(ii * ii + ui * ui) > 3.2) return wU.NEVER;
                    const Ui = Math.abs(ii),
                      ei = Math.abs(ui);
                    return 1 === Ui && 3 === ei || 3 === Ui && 1 === ei ? wU.SOMETIMES : wU.ALWAYS
                  })),
                  [bU.MIDDLE]: null,
                  [bU.LOWER_MIDDLE]: null,
                  [bU.BOTTOM]: null
                }
              },
              [MU.DROOPY]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [bU.TOP]: BU.initCanopyGenerationSchemaByShape(2, 2, 2, JU.CIRCLE),
                  [bU.UPPER_MIDDLE]: BU.initCanopyGenerationSchemaByShape(2.2, 2.8, 2, JU.CIRCLE),
                  [bU.MIDDLE]: null,
                  [bU.LOWER_MIDDLE]: BU.initCanopyGenerationSchemaByFunction(2, ((ii, ui) => 2 === Math.abs(ii) && 2 === Math.abs(ui) ? wU.SOMETIMES : wU.ALWAYS)),
                  [bU.BOTTOM]: BU.initCanopyGenerationSchemaByFunction(2, ((ii, ui) => {
                    const Ui = Math.abs(ii),
                      ei = Math.abs(ui);
                    return 2 === Ui && 2 === ei || 0 === Ui && 1 === ei || 1 === Ui && 0 === ei ? wU.ALWAYS : wU.NEVER
                  }))
                }
              }
            };
            for (const Ri in this.canopyInfos) {
              const ii = this.canopyInfos[Ri];
              if (ii.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${ii.radius} for canopy type "${Ri}" is larger than tree radius ${this.maxTreeRadius}`)
            }
            let li = 1e5,
              Ii = 0;
            for (const Ri of ii.biomeSelector.su) Ri.biome.treeMinDist && (li = Math.min(li, Ri.biome.treeMinDist), Ii = Math.max(Ii, Ri.biome.treeMinDist));
            this.treePointGen = new Ri.d("tree", 6, !0, !1, ei, 300, Ui, {
              func: ii => ui.getBiome(ii[0], ii[1]).biome.treeMinDist || Ii,
              min: li,
              max: Ii
            }, !1, 2)
          }
          getTreesForChunk(ii, ui, Ui, ei, Ri, li, vi) {
            const Si = [];
            for (let Pi = ii - this.maxTreeRadius; Pi < ii + this.HS + this.maxTreeRadius; Pi++)
              for (let ii = ui - this.maxTreeRadius; ii < ui + this.HS + this.maxTreeRadius; ii++) {
                if (!this.treePointGen.isPoint(Pi, ii)) continue;
                const ui = ei.biome(Pi, ii);
                if (null !== ui.treeMinDist) {
                  if (ui.getTotalTreeChance() <= 0 && console.error("Biome", ui, "has 0 total tree chance"), Ui.getOrGenerate(Pi, ii, Wi.g.WaterHeight) !== mi.q) continue;
                  const ei = Ui.getOrGenerate(Pi, ii, Wi.g.GroundHeight);
                  if (Yi.isInCave(Pi, ei, ii, Ri)) continue;
                  if (KU.isWithinPrefabClearing(Pi, ii, li)) continue;
                  if (uu.b.isNearFixedPointPrefab(Pi, ii, vi)) continue;
                  const Di = new Ii.k(`${Pi}${ii}${this.seed}treeHeight`),
                    Zi = BU.getTreeTypeFromBiome(ui, Di);
                  let {
                    height: Xi,
                    vineDir: Qi
                  } = this.getRandTreeInfo(Di, Zi);
                  if (Zi === Gi.s.FallenLog) {
                    Qi = Di.next() < .5 ? 0 : 1;
                    for (let ui = -1; ui < Xi - 1; ui++) {
                      if (Ui.getOrGenerate(0 === Qi ? Pi + ui : Pi, 0 === Qi ? ii : ii + ui, Wi.g.GroundHeight) !== ei) {
                        Xi = 1;
                        break
                      }
                    }
                  }
                  Si.push({
                    treeX: Pi,
                    treeZ: ii,
                    trunkBase: ei + 1,
                    height: Xi,
                    vineDir: Qi,
                    treeType: Zi
                  })
                }
              }
            return Si
          }
          getRandTreeInfo(ii, ui) {
            var Ui, ei;
            const Ri = this.treeInfos[ui],
              Wi = null !== (Ui = Ri.minHeight) && void 0 !== Ui ? Ui : this.minTreeHeight,
              mi = null !== (ei = Ri.maxHeight) && void 0 !== ei ? ei : this.maxTreeHeight;
            return {
              height: Math.floor(ii.next() * (mi - Wi)) + Wi,
              vineDir: ii.next() < Ri.vineProbability ? Math.floor(4 * ii.next()) : -1
            }
          }
          static getTreeTypeFromBiome(ii, ui) {
            const Ui = Math.floor(ui.next() * ii.getTotalTreeChance());
            let ei = 0,
              Ri = 0;
            for (; ei <= Ui;) ei += ii.treeChances[Ri].chance, Ri++;
            return ii.treeChances[Ri - 1].treeType
          }
          addTreesToChunk(ii, ui, Ui, ei, Ri) {
            for (const Wi of Ri) {
              const Ri = new Ii.k(`${Wi.treeX}|${Wi.treeZ}|${Wi.trunkBase}|tree`);
              if (Wi.treeType === Gi.s.Dead || Wi.treeType === Gi.s.FallenLog) {
                this.addDeadTreeToChunk(ii, ui, Ui, ei, Wi, Ri);
                continue
              }
              const mi = this.addTreeCanopyToChunk(ii, ui, Ui, ei, Wi, Ri);
              this.addTreeTrunkToChunk(ii, ui, Ui, ei, Wi, mi)
            }
          }
          addDeadTreeToChunk(ii, ui, Ui, ei, Ri, Wi) {
            const mi = this.deadWoodIds[Math.floor(Wi.next() * this.deadWoodIds.length)],
              {
                treeX: li,
                treeZ: Ii,
                trunkBase: vi,
                height: Si
              } = Ri,
              Pi = (Ri, Wi, li) => {
                Ri >= ui && Ri < ui + this.HS && Wi >= Ui && Wi < Ui + this.HS && li >= ei && li < ei + this.HS && ii.set(Ri - ui, Wi - Ui, li - ei, mi)
              };
            if (Ri.treeType === Gi.s.FallenLog) {
              if (Si <= 1) return void Pi(li, vi, Ii);
              for (let ii = -1; ii < Si - 1; ii++) Pi(0 === Ri.vineDir ? li + ii : li, vi, 0 === Ri.vineDir ? Ii : Ii + ii);
              return
            }
            for (let Gi = vi; Gi < vi + Si; Gi++) Pi(li, Gi, Ii);
            const Di = Si <= 3 ? 1 : 1 + Math.floor(3 * Wi.next()),
              Zi = vi + (Si >> 1);
            for (let Gi = 0; Gi < Di; Gi++) {
              const ii = Zi + Math.floor(Wi.next() * (vi + Si - Zi)),
                ui = Math.floor(4 * Wi.next()),
                Ui = 0 === ui ? 1 : 1 === ui ? -1 : 0,
                ei = 2 === ui ? 1 : 3 === ui ? -1 : 0;
              Pi(li + Ui, ii, Ii + ei), Wi.next() < .5 && Pi(li + 2 * Ui, ii + (Wi.next() < .6 ? 1 : 0), Ii + 2 * ei)
            }
            Wi.next() < .35 && Pi(li, vi + Si, Ii)
          }
          addTreeCanopyToChunk(ii, ui, Ui, ei, Ri, Wi) {
            const mi = Ri.treeX,
              li = Ri.treeZ,
              Gi = Ri.trunkBase,
              Ii = Gi + Ri.height - 1,
              vi = this.treeInfos[Ri.treeType],
              Si = this.canopyInfos[vi.canopyType],
              Pi = Gi + Ri.height + Si.canopyBottomOffset,
              Di = Gi + Ri.height + Si.canopyTopOffset,
              Zi = Math.max(Pi, Ui),
              Xi = Math.min(Di, Ui + this.HS - 1);
            if (Xi < Zi) return Pi;
            const Qi = Math.max(mi - Si.radius, ui),
              zi = Math.min(mi + Si.radius, ui + this.HS - 1);
            if (Qi > zi) return Pi;
            const Yi = Math.max(li - Si.radius, ei),
              di = Math.min(li + Si.radius, ei + this.HS - 1);
            if (Yi > di) return Pi;
            const si = vi.canopyLeavesId,
              Oi = vi.canopyLeavesWithDropId;
            return vi.canopyType === MU.FRILLED ? this.addFrilledCanopyToChunk(ii, ui, Ui, ei, mi, li, Qi, zi, Yi, di, Ii, si, Oi, Zi, Xi, Di, Si.canopyLevelToGenerationSchema, Wi) : vi.canopyType === MU.TALL || vi.canopyType === MU.DROOPY ? this.addTallOrDroopyCanopyToChunk(ii, ui, Ui, ei, mi, li, Qi, zi, Yi, di, Ii, si, Oi, Zi, Xi, Di, Si.canopyLevelToGenerationSchema, Wi) : vi.canopyType === MU.FLAT ? this.addFlatCanopyToChunk(ii, ui, Ui, ei, mi, li, Qi, zi, Yi, di, Ii, si, Oi, Zi, Xi, Di, Si.canopyLevelToGenerationSchema, Wi) : this.addStandardCanopyToChunk(ii, ui, Ui, ei, mi, li, Qi, zi, Yi, di, Ii, si, Oi, Zi, Xi, Di, Si.canopyLevelToGenerationSchema, Wi), Pi
          }
          addStandardCanopyToChunk(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi, Si, Pi, Di, Zi, Xi, Qi, zi) {
            for (let Yi = mi; Yi <= li; Yi++) {
              const mi = Yi - Ri;
              for (let Ri = Di; Ri <= Zi; Ri++) {
                let li;
                li = Ri === Xi ? bU.TOP : Ri === Xi - 1 ? bU.MIDDLE : bU.BOTTOM;
                const Di = Qi[li];
                for (let Zi = Gi; Zi <= Ii; Zi++) {
                  const li = Zi - Wi;
                  this.applyCanopyGenerationSchema(ii, ui, Ui, ei, Yi, Ri, Zi, vi, Si, Pi, mi, li, Di, zi)
                }
              }
            }
          }
          addFrilledCanopyToChunk(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi, Si, Pi, Di, Zi, Xi, Qi, zi) {
            const Yi = zi.next() < .7;
            for (let di = mi; di <= li; di++) {
              const mi = di - Ri;
              for (let Ri = Di; Ri <= Zi; Ri++) {
                const li = Xi - Ri;
                let Di;
                if (0 === li) Di = bU.TOP;
                else if (2 === li) {
                  if (!Yi) continue;
                  Di = bU.LOWER_MIDDLE
                } else Di = 4 === li ? bU.BOTTOM : bU.UPPER_MIDDLE;
                const Zi = Qi[Di];
                for (let Xi = Gi; Xi <= Ii; Xi++) {
                  const li = Xi - Wi;
                  this.applyCanopyGenerationSchema(ii, ui, Ui, ei, di, Ri, Xi, vi, Si, Pi, mi, li, Zi, zi)
                }
              }
            }
          }
          addTallOrDroopyCanopyToChunk(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi, Si, Pi, Di, Zi, Xi, Qi, zi) {
            for (let Yi = mi; Yi <= li; Yi++) {
              const mi = Yi - Ri;
              for (let Ri = Di; Ri <= Zi; Ri++) {
                let li;
                li = Ri === Xi ? bU.TOP : Ri === Xi - 1 ? bU.UPPER_MIDDLE : Ri === Xi - 2 ? bU.LOWER_MIDDLE : bU.BOTTOM;
                const Di = Qi[li];
                for (let Zi = Gi; Zi <= Ii; Zi++) {
                  const li = Zi - Wi;
                  this.applyCanopyGenerationSchema(ii, ui, Ui, ei, Yi, Ri, Zi, vi, Si, Pi, mi, li, Di, zi)
                }
              }
            }
          }
          addFlatCanopyToChunk(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi, Si, Pi, Di, Zi, Xi, Qi, zi) {
            for (let Yi = mi; Yi <= li; Yi++) {
              const mi = Yi - Ri;
              for (let Ri = Di; Ri <= Zi; Ri++) {
                let li;
                Ri === Xi ? li = bU.TOP : Ri === Xi - 1 && (li = bU.UPPER_MIDDLE);
                const Di = Qi[li];
                for (let Zi = Gi; Zi <= Ii; Zi++) {
                  const li = Zi - Wi;
                  this.applyCanopyGenerationSchema(ii, ui, Ui, ei, Yi, Ri, Zi, vi, Si, Pi, mi, li, Di, zi)
                }
              }
            }
          }
          applyCanopyGenerationSchema(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi, Si, Pi, Di) {
            if (Wi <= li && 0 === vi && 0 === Si) return;
            let Zi;
            const Xi = Pi.get(vi, Si);
            if (Xi === wU.ALWAYS) Zi = Gi;
            else {
              if (Xi === wU.NEVER) return;
              if (Xi !== wU.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${Xi}`);
              if (!(Di.next() < .8)) return;
              Zi = Gi
            }
            null !== Ii && Di.next() < 1 / 15 && (Zi = Ii), ii.set(Ri - ui, Wi - Ui, mi - ei, Zi)
          }
          addTreeTrunkToChunk(ii, ui, Ui, ei, Ri, Wi) {
            const mi = ui + this.HS,
              li = Ui + this.HS,
              Gi = ei + this.HS,
              Ii = Ri.treeX,
              vi = Ri.trunkBase,
              Si = Ri.treeZ,
              Pi = this.treeInfos[Ri.treeType],
              Di = ui <= Ii && Ii < mi && ei <= Si && Si < Gi,
              Zi = Ui <= vi && vi < li,
              Xi = Math.max(vi + 1, Ui),
              Qi = Math.min(vi + Ri.height, li) - 1;
            if (Wi = Math.min(Wi, li), Di) {
              Zi && ii.set(Ii - ui, vi - Ui, Si - ei, Pi.trunkBaseId);
              for (let Ri = Xi; Ri <= Qi; Ri++) ii.set(Ii - ui, Ri - Ui, Si - ei, Pi.trunkBlockId)
            }
            const zi = Ri.vineDir;
            if (-1 === zi) return;
            let Yi, di = 0,
              si = 0;
            0 === zi ? (di = -1, Yi = this.blockMetadata["Vines|meta|rot4"].id) : 1 === zi ? (si = 1, Yi = this.blockMetadata.Vines.id) : 2 === zi ? (di = 1, Yi = this.blockMetadata["Vines|meta|rot2"].id) : 3 === zi && (si = -1, Yi = this.blockMetadata["Vines|meta|rot3"].id);
            const Oi = Ii + di,
              ti = Si + si;
            if (!(Oi < ui || Oi >= mi || ti < ei || ti >= Gi)) {
              Zi && ii.set(Oi - ui, vi - Ui, ti - ei, Yi);
              for (let Ri = Xi; Ri < Wi; Ri++) ii.set(Oi - ui, Ri - Ui, ti - ei, Yi)
            }
          }
          getAllBlocksForTree(ii) {
            const ui = this.HS >> 1,
              Ui = ii.treeX - ui,
              ei = ii.trunkBase,
              Ri = ii.treeZ - ui,
              Wi = [],
              mi = new pU(Wi, Ui, ei, Ri);
            return this.addTreesToChunk(mi, Ui, ei, Ri, [ii]), Wi
          }
        }
        class pU {
          constructor(ii, ui, Ui, ei) {
            this.treeBlocks = ii, this.startX = ui, this.startY = Ui, this.startZ = ei
          }
          set(ii, ui, Ui, ei) {
            this.treeBlocks.push({
              x: ii + this.startX,
              y: ui + this.startY,
              z: Ui + this.startZ,
              id: ei
            })
          }
        }
        class LU {
          constructor(ii, ui, Ui, ei, Wi, mi, li, Gi) {
            this.prefabGenerator = ei, this.seed = void 0, this.HS = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.nativeFill = null, this.bedrockId = void 0, this.spanWaterId = void 0, this.stillWaterId = void 0, this.sandId = void 0, this.clayId = void 0, this.chalkId = void 0, this.grassBlockId = void 0, this.dirtId = void 0, this.seed = li, this.HS = ii, this.biomeSelector = ui, this.treeGenerator = Ui, this.blockMetadata = Wi, this.oreGenerator = mi, this.bedrockId = Wi.Bedrock.id, this.stillWaterId = Wi.Water.id, this.spanWaterId = Gi ? Wi["River Water"].id : this.stillWaterId, this.sandId = Wi.Sand.id, this.clayId = Wi.Clay.id, this.chalkId = Wi.Chalk.id, this.grassBlockId = Wi["Grass Block"].id, this.dirtId = Wi.Dirt.id, this.riverbedFeatureGenerator = new Ri.d("clay", 50, !1, !0, li, 4, ii, null, !0)
          }
          fillChunk(ii, ui, Ui, Ri, li, Gi, vi, Si, Pi, Di, Zi, Xi, Qi) {
            if (Ui + this.HS <= mi.r.bedrockLevel) return {
              specialBlocks: []
            };
            const zi = new gi.e,
              Yi = Qi.minTerrainHeight,
              di = Qi.maxTerrainHeight,
              si = Qi.hasWater,
              Oi = this.nativeFill;
            null !== Oi && Oi.base(ii, ui, Ui, Ri, li, Di, Si, Pi, Xi, Qi) || this.fillBaseJs(ii, ui, Ui, Ri, li, Si, Pi, Di, Xi, Qi);
            for (const ei of vi) {
              const Wi = ei.worldBox,
                mi = Math.min(ui + this.HS - 1, Wi.maxX),
                li = Math.min(Ui + this.HS - 1, Wi.uu),
                Gi = Math.min(Ri + this.HS - 1, Wi.maxZ);
              for (let Ii = Math.max(ui, Wi.minX); Ii <= mi; Ii++)
                for (let mi = Math.max(Ui, Wi.iu); mi <= li; mi++)
                  for (let li = Math.max(Ri, Wi.minZ); li <= Gi; li++) {
                    const Wi = this.prefabGenerator.getBlockFromPrefabAtPoint(Ii, mi, li, ei, zi);
                    0 !== Wi && ii.set(Ii - ui, mi - Ui, li - Ri, Wi === DU.GUARANTEED_AIR ? 0 : Wi)
                  }
            }
            di + this.treeGenerator.maxTreeHeight >= Ui && this.treeGenerator.addTreesToChunk(ii, ui, Ui, Ri, Gi);
            const ti = Qi.water;
            for (let ei = 0; ei < ti.length; ei += 5) {
              const ui = ti[ei],
                Ri = ti[ei + 1],
                Wi = ti[ei + 2] - Ui,
                mi = ti[ei + 3] - Ui;
              for (let Ui = Math.max(Wi, 0); Ui < Math.min(mi, this.HS); Ui++) ii.set(ui, Ui, Ri, this.spanWaterId);
              if (mi >= 0 && mi < this.HS) {
                const Ui = ti[ei + 4];
                ii.set(ui, mi, Ri, Ui === this.stillWaterId ? this.spanWaterId : Ui)
              }
            }
            let Ti, qi, ri;
            if (this.addSurfaceBlocks(ii, Ui, Qi.lilyPads), si && di >= Ui && Yi < Ui + this.HS)
              for (let gi = ui; gi < ui + this.HS; gi++)
                for (let Gi = Ri; Gi < Ri + this.HS; Gi++) {
                  const vi = li.get(gi, Gi, Wi.g.WaterHeight),
                    Si = li.get(gi, Gi, Wi.g.GroundHeight);
                  if (vi !== mi.q && Si >= Ui && Si < Ui + this.HS)
                    if (vi === Si) ii.set(gi - ui, Si - Ui, Gi - Ri, this.sandId);
                    else {
                      const Wi = this.riverbedFeatureGenerator.getClosestPoint(gi, Gi);
                      if ((0, ei.H)(Wi, gi, Gi) < 100) Ti === Wi[0] && qi === Wi[1] || (Ti = Wi[0], qi = Wi[1], ri = new Ii.k(`${this.seed}${Ti}${qi}`).next() < .3 ? this.chalkId : this.clayId), ii.set(gi - ui, Si - Ui, Gi - Ri, ri), Si - 1 >= Ui && ii.set(gi - ui, Si - 1 - Ui, Gi - Ri, ri), Si - 2 >= Ui && ii.set(gi - ui, Si - 2 - Ui, Gi - Ri, ri);
                      else {
                        const ei = Di.biomeIds.get(gi, Gi),
                          Wi = this.biomeSelector.getBiomeFromId(ei);
                        ii.set(gi - ui, Si - Ui, Gi - Ri, Wi.getLowsoilBlockType(gi, Si, Gi, Si))
                      }
                    }
                }
            for (const ei of Zi)
              for (let Wi = ui; Wi < ui + this.HS; Wi++)
                for (let mi = Ui; mi < Ui + this.HS; mi++)
                  for (let li = Ri; li < Ri + this.HS; li++) {
                    const Gi = uu.b.getBlockFromFixedPointPrefab(Wi, mi, li, ei);
                    0 !== Gi && ii.set(Wi - ui, mi - Ui, li - Ri, Gi)
                  }
            const ki = [];
            for (const ei of zi) {
              const Wi = ei.val;
              if (ii.get(ei.x - ui, ei.y - Ui, ei.z - Ri) !== Wi.getBlockId()) continue;
              const mi = Wi.generate(),
                li = [ei.x, ei.y, ei.z];
              ki.push({
                pos: li,
                ...mi
              })
            }
            return {
              specialBlocks: ki
            }
          }
          fillBaseJs(ii, ui, Ui, ei, Ri, li, Gi, Ii, vi, Si) {
            const Pi = Si.minTerrainHeight,
              Di = Si.maxTerrainHeight;
            if (Di >= Ui && Pi < Ui + this.HS)
              for (let Xi = ui; Xi < ui + this.HS; Xi++)
                for (let li = ei; li < ei + this.HS; li++) {
                  const Gi = Ii.biomeIds.get(Xi, li),
                    vi = this.biomeSelector.getBiomeFromId(Gi),
                    Si = Ri.get(Xi, li, Wi.g.GroundHeight);
                  if (Si >= Ui && Si < Ui + this.HS) {
                    const Gi = Ri.get(Xi, li, Wi.g.IsLake) === mi.j ? vi.getDryBedBlock(Xi, Si, li) : vi.getTopsoilBlock(Xi, Si, li);
                    ii.set(Xi - ui, Si - Ui, li - ei, Gi)
                  }
                }
            if (Di + 1 >= Ui && Pi - 4 < Ui + this.HS)
              for (let mi = ui; mi < ui + this.HS; mi++)
                for (let li = ei; li < ei + this.HS; li++) {
                  const Gi = Ii.biomeIds.get(mi, li),
                    vi = this.biomeSelector.getBiomeFromId(Gi),
                    Si = Ri.get(mi, li, Wi.g.GroundHeight),
                    Pi = Math.min(Si, Ui + this.HS);
                  for (let Ri = Math.max(Si - 4, Ui); Ri < Pi; Ri++) ii.set(mi - ui, Ri - Ui, li - ei, vi.getLowsoilBlockType(mi, Ri, li, Si))
                }
            const Zi = Si.banks;
            for (let Wi = 0; Wi < Zi.length; Wi += 3) {
              const ui = Zi[Wi],
                ei = Zi[Wi + 1] - Ui,
                Ri = Zi[Wi + 2];
              for (let Ui = Math.max(ei - 4, 0); Ui < Math.min(ei, this.HS); Ui++) ii.set(ui, Ui, Ri, this.dirtId);
              ei >= 0 && ei < this.HS && ii.set(ui, ei, Ri, this.grassBlockId)
            }
            if (Di - 4 >= Ui) {
              const mi = this.biomeSelector.anyStrata;
              for (let li = ui; li < ui + this.HS; li++)
                for (let Gi = ei; Gi < ei + this.HS; Gi++) {
                  const vi = Ii.stoneTypeIds.get(li, Gi),
                    Si = Ri.get(li, Gi, Wi.g.GroundHeight),
                    Pi = Math.min(Si - 4, Ui + this.HS),
                    Di = mi ? this.biomeSelector.getBiomeFromId(Ii.biomeIds.get(li, Gi)) : null,
                    Zi = null !== Di && Di.strataDepth > 0 ? Si - 4 - Di.strataDepth : Pi;
                  for (let Ri = Ui; Ri < Pi; Ri++) {
                    const Wi = Ri >= Zi ? Di.getStrataBlock(li, Ri, Gi, Si) : 0;
                    ii.set(li - ui, Ri - Ui, Gi - ei, 0 !== Wi ? Wi : vi)
                  }
                }
            }
            if (Di - 4 >= Ui && this.oreGenerator.addOresToChunk(ii, ui, Ui, ei, 4, Ri, Gi), Di >= Ui && (Yi.addCavesToChunk(ii, ui, Ui, ei, Ri, li), Nu.addCaveDecorationsToChunk(ii, ui, Ui, ei, this.HS, vi)), mi.r.bedrockLevel >= Ui && mi.r.bedrockLevel < Ui + this.HS)
              for (let Wi = ui; Wi < ui + this.HS; Wi++)
                for (let Ri = ei; Ri < ei + this.HS; Ri++) ii.set(Wi - ui, mi.r.bedrockLevel - Ui, Ri - ei, this.bedrockId);
            this.addSurfaceBlocks(ii, Ui, Si.flora)
          }
          addSurfaceBlocks(ii, ui, Ui) {
            for (let ei = 0; ei < Ui.length; ei += 4) {
              const Ri = Ui[ei + 1] - ui;
              Ri >= 0 && Ri < this.HS && ii.set(Ui[ei], Ri, Ui[ei + 2], Ui[ei + 3])
            }
          }
        }
        class CU {
          constructor(ii) {
            this.closest = ii
          }
          biome(ii, ui) {
            return this.closest.getOrGenerate(ii, ui)[0].biome
          }
          biomeId(ii, ui) {
            return this.closest.getOrGenerate(ii, ui)[0].biomeId
          }
          stoneTypeId(ii, ui) {
            return this.closest.getOrGenerate(ii, ui)[0].biomeModifiers.stoneTypeId
          }
        }
        class ie {
          constructor(ii, ui, Ui, ei) {
            this.native = ii, this.chunkX = ui, this.chunkZ = Ui, this.fixed = ei, this.columns = []
          }
          get(ii, ui) {
            const Ui = this.columns[ii] ??= [];
            let ei = Ui[ui];
            if (void 0 === ei) {
              const Ri = this.native.column(this.chunkX, this.chunkZ, ii, ui, this.fixed);
              ei = null === Ri ? null : Float64Array.from(Ri), Ui[ui] = ei
            }
            return ei
          }
        }
        const ue = Wi.g.NumFields,
          Ue = Wi.g.NumFields + 1;
        class ee {
          constructor(ii, ui) {
            this.outer = ii, this.makeJs = ui, this.js = null
          }
          generateAndSet(ii, ui, Ui) {
            const ei = this.outer.get(ii, ui);
            if (null === ei) return this.js ??= this.makeJs(), void this.js.generateAndSet(ii, ui, Ui);
            Ui.set(ii, ui, Wi.g.GroundHeight, ei[Wi.g.GroundHeight]), Ui.set(ii, ui, Wi.g.WaterHeight, ei[Wi.g.WaterHeight]), Ui.set(ii, ui, Wi.g.CavesAllowedBelowY, ei[Wi.g.CavesAllowedBelowY]), Ui.set(ii, ui, Wi.g.IsLake, ei[Wi.g.IsLake])
          }
        }
        class Re {
          constructor(ii, ui, Ui, ei, Ri, Wi, mi, li) {
            this.biomeSelector = ii, this.chunkX = ui, this.chunkZ = Ui, this.HS = ei, this.biomeIds = Ri, this.stoneIds = Wi, this.outer = mi, this.js = li
          }
          inner(ii, ui) {
            return ii >= this.chunkX && ii < this.chunkX + this.HS && ui >= this.chunkZ && ui < this.chunkZ + this.HS
          }
          biome(ii, ui) {
            if (this.inner(ii, ui)) return this.biomeSelector.getBiomeFromId(this.biomeIds.get(ii, ui));
            const Ui = this.outer.get(ii, ui);
            return null === Ui ? this.js.getOrGenerate(ii, ui)[0].biome : this.biomeSelector.getBiomeFromId(Ui[ue])
          }
          biomeId(ii, ui) {
            if (this.inner(ii, ui)) return this.biomeIds.get(ii, ui);
            const Ui = this.outer.get(ii, ui);
            return null === Ui ? this.js.getOrGenerate(ii, ui)[0].biomeId : Ui[ue]
          }
          stoneTypeId(ii, ui) {
            if (this.inner(ii, ui)) return this.stoneIds.get(ii, ui);
            const Ui = this.outer.get(ii, ui);
            return null === Ui ? this.js.getOrGenerate(ii, ui)[0].biomeModifiers.stoneTypeId : Ui[Ue]
          }
        }
        class We {
          constructor(ii, ui) {
            this.native = ii, this.parts = ui
          }
          make(ii, ui) {
            const {
              parts: Ui
            } = this, Ri = Ui.fixedPointPrefabTracker.fixedPointPrefabsForChunk(ii, ui);
            if (Ri.length > Pi.o) return null;
            const mi = this.native.chunk(ii, ui, Ri);
            if (null === mi) return null;
            const li = mi.heightmap.slice(),
              Gi = new ei.e(Ui.HS, [ii, ui], mi.biomeIds.slice()),
              Ii = new ei.e(Ui.HS, [ii, ui], mi.stoneIds.slice()),
              vi = null === mi.Ru ? null : mi.Ru.slice(),
              Si = (this.native.hasSurface ? Pi.A : 0) | (null === this.native.placement ? 0 : Pi.z & this.native.placement.stages),
              Di = null !== vi && 0 !== Si ? this.native.surface(ii, ui, Si) : null,
              {
                nearestFixedPrefabInfoForChunk: Zi,
                decodedFixedPointPrefabsForChunk: Xi
              } = Ui.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(ii, ui),
              Qi = new ie(this.native, ii, ui, Ri),
              zi = new ei.k(Ui.biomeSelector),
              Yi = new ee(Qi, (() => Ui.heightmapGenerator(zi, Zi))),
              di = ei.l.fromInner(li, Ui.HS, [ii, ui], Wi.g.NumFields, Yi),
              si = null === vi ? Ui.caveGenerator.getCaveHeightmapVals(ii, ui, di) : Ui.caveGenerator.getCaveHeightmapValsFromInner(ii, ui, di, vi);
            return {
              mainBiomes: new Re(Ui.biomeSelector, ii, ui, Ui.HS, Gi, Ii, Qi, zi),
              nearestFixedPrefabInfoForChunk: Zi,
              decodedFixedPointPrefabsForChunk: Xi,
              heightmapVals: di,
              caveHeightmapVals: si,
              biomeInfos: () => ({
                biomeIds: Gi,
                stoneTypeIds: Ii
              }),
              native: Di
            }
          }
        }
        const me = ["getTopsoilBlock", "getLowsoilBlockType", "getDryBedBlock", "getStrataBlock"];

        function le(ii) {
          return 65535 & ii
        }

        function Ge(ii) {
          if (!(ii instanceof Uu.g)) return null;
          const ui = Uu.g.prototype;
          if (me.every((Ui => ii[Ui] === ui[Ui]))) return {
            snowy: !1,
            topsoil: le(ii.topsoilBlockType),
            lowsoil: le(ii.lowsoilBlockType)
          };
          const Ui = Uu.T.prototype;
          if (ii.getTopsoilBlock !== Ui.getTopsoilBlock || ii.getLowsoilBlockType !== Ui.getLowsoilBlockType || ii.getDryBedBlock !== ui.getDryBedBlock || ii.getStrataBlock !== ui.getStrataBlock) return null;
          const ei = [];
          for (const vi of ["Snow", "Stone", "Grass Block", "Rocky Dirt", "Dirt"]) {
            var Ri;
            const ui = null === (Ri = ii.blockMetadata) || void 0 === Ri ? void 0 : Ri[vi];
            if (void 0 === ui || null === ui) return null;
            ei.push(le(ui.id))
          }
          const [Wi, mi, li, Gi, Ii] = ei;
          return {
            snowy: !0,
            snow: Wi,
            stone: mi,
            grass: li,
            rockyDirt: Gi,
            dirt: Ii
          }
        }
        class Ie {
          constructor(ii, ui) {
            this.backend = ii, this.tables = ui, this.registration = void 0, this.registration = new Pi.d(ii, (() => ii.addFill(ui.spec)))
          }
          base(ii, ui, Ui, ei, Ri, Wi, li, Gi, Ii, vi) {
            const Si = ii.data;
            if (!(Si instanceof Uint16Array) || 32768 !== Si.length || 0 !== ii.offset || 1024 !== ii.stride[0] || 32 !== ii.stride[1] || 1 !== ii.stride[2] || (0 | ui) !== ui || (0 | Ui) !== Ui || (0 | ei) !== ei) return !1;
            if (function(ii, ui) {
                return ii > ui.maxTerrainHeight + 1 && !(mi.r.bedrockLevel >= ii && mi.r.bedrockLevel < ii + 32)
              }(Ui, vi)) return !1;
            const Di = this.backend,
              Zi = this.registration.idNow();
            let Xi = Di.fillBase(Zi, ui, Ui, ei);
            if (Xi === Pi.h) {
              const ii = function(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi) {
                var Ii, vi;
                if (16 !== Wi.numCaveTypes || 32 !== Wi.HS || Wi.caveTypeToBlockIds !== ii.caveTypeToBlockIds || Wi.caveTypePrioritization !== ii.caveTypePrioritization || !(mi instanceof Int32Array) || !(Gi.banks instanceof Int32Array) || !(Gi.flora instanceof Int32Array)) return null;
                const Si = null !== (Ii = null === (vi = ei.int16DataAt) || void 0 === vi ? void 0 : vi.call(ei, ui, Ui)) && void 0 !== Ii ? Ii : null,
                  Pi = Ri.biomeIds.int16DataAt(ui, Ui),
                  Di = Ri.stoneTypeIds.int16DataAt(ui, Ui),
                  Zi = Wi.int16DataAt(ui, Ui);
                if (null === Si || null === Pi || null === Di || null === Zi) return null;
                const Xi = new Float64Array(4 * li.length);
                return li.forEach(((ii, ui) => {
                  Xi[4 * ui] = ii.x, Xi[4 * ui + 1] = ii.y, Xi[4 * ui + 2] = ii.z, Xi[4 * ui + 3] = ii.ov
                })), {
                  heightmap: Si,
                  biomeIds: Pi,
                  stoneIds: Di,
                  Ru: Zi,
                  gu: mi,
                  lu: Xi,
                  banks: Gi.banks,
                  flora: Gi.flora,
                  minTerrainHeight: Gi.minTerrainHeight,
                  maxTerrainHeight: Gi.maxTerrainHeight
                }
              }(this.tables, ui, ei, Ri, Wi, li, Gi, Ii, vi);
              if (null === ii || !Di.fillColumn(Zi, ui, ei, ii)) return !1;
              Xi = Di.fillBase(Zi, ui, Ui, ei)
            }
            return Xi === Pi.f && (Si.set(Di.fillOut()), !0)
          }
        }

        function ve(ii, ui) {
          var Ui;
          return null === (Ui = ii.distribution[ui]) || void 0 === Ui ? void 0 : Ui.value
        }
        const Se = 8,
          Pe = 6;
        let De = null;
        class Ze {
          constructor(ii, ui, Ui, Ri, mi, li, Gi, Ii, vi, Di) {
            var Zi, Xi, Qi, zi, di, si, Oi, ti, Ti;
            if (this.HS = ii, this.hashChunkContents = vi, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSelector = void 0, this.fixedPointPrefabTracker = void 0, this.noWaterHeightmapGenerator = void 0, this.heightmapPerturb = void 0, this.waterBodyGenerator = void 0, this.needOutsideWaterDist = 15, this.mostRecentlyAccessedChunkColumnPos = [0, 0], this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = void 0, this.chunkFiller = void 0, this.surfaceGenerator = void 0, this.terrainParts = void 0, this.nativeColumnTerrain = void 0, this.nativePlacementLive = void 0, !De) {
              const ii = mi ? 1750 : 125;
              De = new Si.e("chunk columns", ii, 4e4)
            }
            this.chunkColumnInfos = De.partition(), this.caveGenerator = new Yi(Ri, ii, ui, null !== (Zi = null === Gi || void 0 === Gi ? void 0 : Gi.Ru.mu) && void 0 !== Zi ? Zi : "Lava");
            const qi = new ou(ui, Ri, ii, null !== (Xi = null === Gi || void 0 === Gi ? void 0 : Gi.gu) && void 0 !== Xi ? Xi : [...cu, ...null !== (Qi = null === Ii || void 0 === Ii ? void 0 : Ii.fu) && void 0 !== Qi ? Qi : []]),
              gi = {
                HS: ii,
                blockMetadata: ui,
                worldGenerator: this,
                seed: Ri,
                biomeOpts: {
                  oreGenerator: qi
                }
              },
              ri = null !== (zi = null === Gi || void 0 === Gi ? void 0 : Gi.su) && void 0 !== zi ? zi : null,
              ki = null !== (di = null === Ii || void 0 === Ii ? void 0 : Ii.buildBiomes) && void 0 !== di ? di : null,
              ji = null !== ri ? (0, eu.d)(ri, gi) : null !== ki ? this.buildTerrainBiomes(ki, gi) : (0, eu.e)(gi);
            this.biomeSelector = new eu.c(this, qi, Ri, ii, ui, ji), this.treeGenerator = new BU(this, this.biomeSelector, ii, Ri, ui), this.fixedPointPrefabTracker = new uu.b(li, ii), this.prefabGenerator = new KU({
              seed: Ri,
              HS: ii,
              blockMetadata: ui,
              itemMetadata: Ui,
              typeSettings: {
                [Wi.k.SURFACE]: {
                  densitySettings: {
                    [Wi.i.MEDIUM]: {
                      minDistanceBetweenPrefabs: 100
                    },
                    [Wi.i.HIGH]: {
                      minDistanceBetweenPrefabs: 50
                    },
                    [Wi.i.VERY_HIGH]: {
                      minDistanceBetweenPrefabs: 25
                    }
                  }
                },
                [Wi.k.UNDERGROUND]: {
                  densitySettings: {
                    [Wi.i.MEDIUM]: {
                      minDistanceBetweenPrefabs: 80
                    },
                    [Wi.i.HIGH]: null,
                    [Wi.i.VERY_HIGH]: null
                  }
                }
              },
              prefabSize: this.prefabSize
            }), this.noWaterHeightmapGenerator = new Ru.c((0, Ru.g)(Ri)), this.heightmapPerturb = new ei.f([{
              amplitude: 1,
              frequency: 1 / 14
            }, {
              amplitude: 5,
              frequency: 1 / 65
            }, {
              amplitude: 20,
              frequency: .004
            }], `${Ri}HeightmapPerturb`);
            let ni = 0;
            for (const {
                amplitude: ei
              }
              of this.heightmapPerturb.customOctaves) ni += ei;
            this.waterBodyGenerator = new Iu(this.biomeSelector, this.noWaterHeightmapGenerator, Ri, ii, ni, this.needOutsideWaterDist, mi, null === (si = null === Gi || void 0 === Gi ? void 0 : Gi.eu) || void 0 === si || si), this.caveDecorationGenerator = new Nu(ui, ii, Ri, null !== (Oi = null === Gi || void 0 === Gi ? void 0 : Gi.Ru.lu) && void 0 !== Oi ? Oi : null), this.surfaceGenerator = new xu(ii, this.biomeSelector, Ri, ui), this.chunkFiller = new LU(ii, this.biomeSelector, this.treeGenerator, this.prefabGenerator, ui, qi, Ri, Di), this.terrainParts = {
              HS: ii,
              biomeSelector: this.biomeSelector,
              caveGenerator: this.caveGenerator,
              fixedPointPrefabTracker: this.fixedPointPrefabTracker,
              closestBiomesForChunk: (ii, ui) => this.getClosestBiomesForChunk(ii, ui),
              heightmapGenerator: (ii, ui) => new Ru.b(ii, ui, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator)
            };
            const Vi = (0, Pi.X)((() => zu(this)), this.caveGenerator.nativeCaves, (() => pu(this)), (() => eU(this)));
            this.nativeColumnTerrain = null === Vi ? null : new We(Vi, this.terrainParts), this.nativePlacementLive = null !== (ti = null === Vi || void 0 === Vi || null === (Ti = Vi.placement) || void 0 === Ti ? void 0 : Ti.live) && void 0 !== ti ? ti : null, this.chunkFiller.nativeFill = function(ii) {
              const ui = (0, Pi.Y)();
              if (!Pi.s || null === ui || ! function(ii) {
                  return void 0 !== ii.addFill && void 0 !== ii.fillColumn && void 0 !== ii.fillBase && void 0 !== ii.fillOut
                }(ui)) return null;
              const Ui = ii();
              return null === Ui ? null : new Ie(ui, Ui)
            }((() => function(ii) {
              const {
                biomeSelector: ui,
                chunkFiller: Ui,
                caveGenerator: ei
              } = ii;
              if (32 !== ii.HS || !Au(Ui, LU, ["fillChunk", "fillBaseJs", "addSurfaceBlocks"]) || 32 !== Ui.HS || Ui.biomeSelector !== ui || !Au(ui, eu.c, ["getBiomeFromId"]) || ui.anyStrata || !Au(Ui.oreGenerator, ou, ["addOresToChunk"]) || 32 !== Ui.oreGenerator.HS) return null;
              const Ri = [];
              for (const Di of ui.su) {
                const ii = Ge(null === Di || void 0 === Di ? void 0 : Di.biome);
                if (null === ii) return null;
                Ri.push(ii)
              }
              const {
                numCaveTypes: Wi,
                caveTypeToBlockId: mi,
                caveTypePrioritization: li
              } = ei.caveMetadataForChunkCache;
              if (16 !== Wi || !Array.isArray(mi) || !Array.isArray(li)) return null;
              const Gi = [];
              for (const Di of li) {
                if (!Number.isInteger(Di) || Di < 0 || Di >= 16) return null;
                Gi.push(Di)
              }
              const Ii = [];
              for (let Di = 0; Di < 16; Di++) {
                const ii = mi[Di];
                if ("number" === typeof ii) Ii.push({
                  block: le(ii)
                });
                else if (Gi.includes(Di)) {
                  const ui = iU(ii);
                  if (null === ui) return null;
                  Ii.push({
                    jv: ui.spec,
                    values: ui.values.map(le)
                  })
                } else Ii.push({
                  block: 0
                })
              }
              const {
                bedrockId: vi,
                dirtId: Si,
                grassBlockId: Pi
              } = Ui;
              return {
                spec: {
                  su: Ri,
                  Ru: Ii,
                  priority: Gi,
                  bedrock: le(vi),
                  dirt: le(Si),
                  grass: le(Pi)
                },
                caveTypeToBlockIds: mi,
                caveTypePrioritization: li
              }
            }(this)))
          }
          getChunk(ii, ui, Ui, ei) {
            try {
              const {
                specialBlocks: Ri
              } = this.getChunkInternal(ii, ui, Ui, ei);
              return {
                hash: this.hashChunkContents(ii.data, JSON.stringify(Ri)),
                specialBlocks: Ri
              }
            } catch (Ri) {
              return console.log(Ri.stack), void console.error(Ri.stack)
            }
          }
          getDistToLakeEdge(ii, ui, Ui) {
            return this.waterBodyGenerator.getDistToScatteredLakeEdge(ii, ui, Ui)
          }
          getOresForChunkColumn(ii, ui) {
            const Ui = this.HS,
              ei = Math.floor(ii / Ui) * Ui,
              Ri = Math.floor(ui / Ui) * Ui,
              Wi = Math.floor(Ui / 2);
            return this.getClosestBiomesForChunk(ei, Ri).getOrGenerate(ei + Wi, Ri + Wi)[0].biome.oreGenerator.getOreBlocksForChunk(ei, Ri)
          }
          buildTerrainBiomes(ii, ui) {
            const Ui = ii({
              ...ui,
              biomeAt: (ii, ui) => this.biomeSelector.getBiome(ii, ui).biome
            });
            if (0 === Ui.length) throw new Error("A world-gen terrain must build at least one biome");
            const ei = new Map;
            for (const {
                biome: Wi
              }
              of Ui) {
              var Ri;
              if ((null !== (Ri = ei.get(Wi.key)) && void 0 !== Ri ? Ri : Wi) !== Wi) throw new Error(`A world-gen terrain built two biomes keyed "${Wi.key}"`);
              ei.set(Wi.key, Wi)
            }
            return [...Ui]
          }
          getPrefabLootChests(ii, ui, Ui, ei, Ri) {
            const Wi = new Map;
            for (const Gi of this.prefabGenerator.getLootPrefabCentres(ii, ui, Ui, ei, this.biomeSelector)) {
              var mi;
              if (void 0 !== Ri && Gi.prefab.name !== Ri) continue;
              const ii = `${Math.floor(Gi.x/this.HS)}|${Math.floor(Gi.z/this.HS)}`,
                ui = null !== (mi = Wi.get(ii)) && void 0 !== mi ? mi : [];
              ui.push(Gi), Wi.set(ii, ui)
            }
            const li = [];
            for (const Gi of Wi.values()) {
              const ii = Math.floor(Gi[0].x / this.HS) * this.HS,
                ui = Math.floor(Gi[0].z / this.HS) * this.HS,
                {
                  mainBiomes: Ui,
                  nearestFixedPrefabInfoForChunk: ei,
                  heightmapVals: Ri,
                  caveHeightmapVals: Wi
                } = this.getColumnTerrain(ii, ui),
                mi = this.prefabGenerator.getPrefabsForChunk(ii, ui, Ri, Ui, Wi, ei, this.biomeSelector);
              for (const Ii of mi) {
                if (!Gi.some((ii => ii.x === Ii.centreX && ii.z === Ii.centreZ && ii.prefab === Ii.prefab))) continue;
                const ii = null !== Ii.prefab.undergroundYInterval;
                for (const {
                    x: ui,
                    y: Ui,
                    z: ei
                  }
                  of Ii.chestLocationToQuality.entries()) li.push({
                  x: ui,
                  y: Ui,
                  z: ei,
                  underground: ii,
                  wi: Ii.prefab.name
                })
              }
            }
            return li
          }
          getChunkInternal(ii, ui, Ui, ei) {
            const {
              biomeInfos: Ri,
              heightmapVals: Wi,
              caveHeightmapVals: mi,
              treesForChunk: li,
              chunkPrefabs: Gi,
              chunkOres: Ii,
              decodedFixedPointPrefabsForChunk: vi,
              caveDecorations: Si,
              surface: Pi
            } = this.getInfoForChunkColumn(ui, ei);
            return this.chunkFiller.fillChunk(ii, ui, Ui, ei, Wi, li, Gi, mi, Ii, Ri, vi, Si, Pi)
          }
          getInfoForChunkColumn(ii, ui) {
            var Ui, ei, Ri;
            if (this.mostRecentlyAccessedChunkColumn && this.mostRecentlyAccessedChunkColumnPos[0] === ii && this.mostRecentlyAccessedChunkColumnPos[1] === ui) return this.mostRecentlyAccessedChunkColumn;
            const Wi = this.chunkColumnInfos.get(ii, ui);
            if (Wi) return this.mostRecentlyAccessedChunkColumnPos[0] = ii, this.mostRecentlyAccessedChunkColumnPos[1] = ui, this.mostRecentlyAccessedChunkColumn = Wi, Wi;
            const mi = this.getColumnTerrain(ii, ui),
              {
                mainBiomes: li,
                nearestFixedPrefabInfoForChunk: Gi,
                decodedFixedPointPrefabsForChunk: Ii,
                heightmapVals: vi,
                caveHeightmapVals: Si,
                native: Pi
              } = mi,
              Di = null !== Pi && void 0 !== Pi && Pi.prefabs && null !== this.nativePlacementLive ? function(ii, ui, Ui) {
                const ei = [];
                let Ri = 0;
                for (; Ri < ii.length;) {
                  if (Ri + Se > ii.length) return null;
                  const Wi = ui.prefabs[ii[Ri]],
                    mi = ii[Ri + 6],
                    li = ii[Ri + 7],
                    Gi = Ri + Se + mi + li;
                  if (void 0 === Wi || mi !== Wi.chestLocations.length || li !== Wi.spawnerBlockLocations.length || Gi > ii.length) return null;
                  const Ii = Wi.transformationsEnabled ? ui.rotationValues[ii[Ri + 3]] : 0,
                    vi = !!Wi.transformationsEnabled && ui.mirrorValues[ii[Ri + 4]];
                  if (void 0 === Ii || void 0 === vi) return null;
                  const Si = [];
                  for (let ui = 0; ui < mi; ui++) {
                    const Ui = ve(Wi.chestLocations[ui].qualityDistribution, ii[Ri + Se + ui]);
                    if (void 0 === Ui) return null;
                    Si.push(Ui)
                  }
                  const Pi = [];
                  for (let ui = 0; ui < li; ui++) {
                    const Ui = ve(Wi.spawnerBlockLocations[ui].mobTypeDistribution, ii[Ri + Se + mi + ui]);
                    if (void 0 === Ui) return null;
                    Pi.push(Ui)
                  }
                  const Di = FU(Wi, ii[Ri + 1], ii[Ri + 2], Ii, vi);
                  ei.push(Ui.prefabAtPoint(Di, Ii, vi, ii[Ri + 5], Si, Pi)), Ri = Gi
                }
                return ei
              }(Pi.prefabs, this.nativePlacementLive, this.prefabGenerator) : null,
              Zi = null !== Di && void 0 !== Di ? Di : this.prefabGenerator.getPrefabsForChunk(ii, ui, vi, li, Si, Gi, this.biomeSelector),
              Xi = null !== Pi && void 0 !== Pi && Pi.trees ? function(ii) {
                const ui = [];
                for (let Ui = 0; Ui + Pe <= ii.length; Ui += Pe) ui.push({
                  treeX: ii[Ui],
                  treeZ: ii[Ui + 1],
                  trunkBase: ii[Ui + 2],
                  height: ii[Ui + 3],
                  vineDir: ii[Ui + 4],
                  treeType: ii[Ui + 5]
                });
                return ui
              }(Pi.trees) : this.treeGenerator.getTreesForChunk(ii, ui, vi, li, Si, Zi, Gi);
            let Qi = null !== (Ui = null === Pi || void 0 === Pi ? void 0 : Pi.gu) && void 0 !== Ui ? Ui : null;
            if (null === Qi) {
              Qi = li.biome(ii + Math.floor(this.HS / 2), ui + Math.floor(this.HS / 2)).oreGenerator.getOreBlocksForChunk(ii, ui)
            }
            const zi = null !== (ei = null === Pi || void 0 === Pi ? void 0 : Pi.lu) && void 0 !== ei ? ei : this.caveDecorationGenerator.getDecorationsForChunkColumn(ii, ui, vi, Si),
              Yi = mi.biomeInfos(),
              di = null !== (Ri = null === Pi || void 0 === Pi ? void 0 : Pi.surface) && void 0 !== Ri ? Ri : this.surfaceGenerator.getInfoForChunkColumn(ii, ui, vi, Si, Yi, Gi),
              si = {
                biomeInfos: Yi,
                heightmapVals: vi.viewJustInnerChunk(),
                caveHeightmapVals: Si.viewJustInnerChunk(),
                treesForChunk: Xi,
                chunkPrefabs: Zi,
                chunkOres: Qi,
                decodedFixedPointPrefabsForChunk: Ii,
                caveDecorations: zi,
                surface: di
              };
            return this.mostRecentlyAccessedChunkColumnPos[0] = ii, this.mostRecentlyAccessedChunkColumnPos[1] = ui, this.mostRecentlyAccessedChunkColumn = si, this.chunkColumnInfos.set(ii, ui, si), si
          }
          getColumnTerrain(ii, ui) {
            var Ui, Ri;
            return null !== (Ui = null === (Ri = this.nativeColumnTerrain) || void 0 === Ri ? void 0 : Ri.make(ii, ui)) && void 0 !== Ui ? Ui : function(ii, ui, Ui) {
              const Ri = ii.closestBiomesForChunk(ui, Ui),
                {
                  nearestFixedPrefabInfoForChunk: mi,
                  decodedFixedPointPrefabsForChunk: li
                } = ii.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(ui, Ui),
                Gi = ii.heightmapGenerator(Ri, mi),
                Ii = ei.l.create(ii.HS, [ui, Ui], Wi.g.NumFields, Gi),
                vi = ii.caveGenerator.getCaveHeightmapVals(ui, Ui, Ii),
                Si = new CU(Ri);
              return {
                mainBiomes: Si,
                nearestFixedPrefabInfoForChunk: mi,
                decodedFixedPointPrefabsForChunk: li,
                heightmapVals: Ii,
                caveHeightmapVals: vi,
                biomeInfos: () => ii.biomeSelector.getBiomeInfoForChunkFill(ui, Ui, Si),
                native: null
              }
            }(this.terrainParts, ii, ui)
          }
          getClosestBiomesForChunk(ii, ui) {
            return ei.o.create(this.HS, [ii, ui], this.biomeSelector)
          }
        }
      },
      66153: (ii, ui, Ui) => {
        Ui.d(ui, {
          A: () => li,
          D: () => Gi,
          H: () => Ii,
          K: () => Wi,
          L: () => Ri,
          M: () => mi,
          P: () => Ti,
          T: () => ki,
          V: () => Oi,
          X: () => gi,
          Y: () => Yi,
          ab: () => zi,
          d: () => di,
          f: () => Zi,
          h: () => Xi,
          l: () => Di,
          o: () => ei,
          s: () => Pi,
          w: () => Si,
          z: () => vi
        });
        const ei = 16,
          Ri = 1,
          Wi = 2,
          mi = 4,
          li = Ri | Wi | mi,
          Gi = 8,
          Ii = 16,
          vi = Gi,
          Si = !0,
          Pi = !0,
          Di = 0,
          Zi = 1,
          Xi = 2;
        let Qi = null;

        function zi(ii, ui) {
          const Ui = Qi;
          Qi = ii;
          try {
            return ui()
          } finally {
            Qi = Ui
          }
        }

        function Yi() {
          return Qi
        }
        class di {
          constructor(ii, ui) {
            this.backend = ii, this.add = ui, this.id = 0, this.generation = 0, this.register()
          }
          idNow() {
            return this.generation !== this.backend.generation && this.register(), this.id
          }
          register() {
            const ii = this.backend.generation;
            this.id = this.add(), this.generation = ii
          }
        }
        class si {
          constructor(ii, ui, Ui, ei, Ri) {
            this.backend = ii, this.registration = void 0, this.registration = new di(ii, (() => void 0 === Ri ? ii.addOctaves(ui, Ui, ei) : ii.addThreshold(ui, Ui, ei, Ri.remaining, Ri.low, Ri.high)))
          }
          getOctaves(ii, ui) {
            return this.backend.octaves(this.registration.idNow(), ii, ui)
          }
        }

        function Oi(ii, ui, Ui) {
          const ei = Qi;
          if (null === ei) return null;
          const Ri = ui.map(((ui, Ui) => `${ii}${Ui}`)),
            Wi = ui.map((ii => {
              let {
                amplitude: ui
              } = ii;
              return ui
            })),
            mi = ui.map((ii => {
              let {
                frequency: ui
              } = ii;
              return ui
            }));
          return new si(ei, Ri, Wi, mi, Ui)
        }
        class ti {
          constructor(ii, ui) {
            this.backend = ii, this.registration = void 0, this.registration = new di(ii, (() => ii.addCaves(ui)))
          }
          idNow() {
            return this.registration.idNow()
          }
          chunk(ii, ui, Ui) {
            return this.backend.cavesChunk(this.registration.idNow(), ii, ui, Ui)
          }
          column(ii, ui, Ui, ei) {
            return this.backend.cavesColumn(this.registration.idNow(), ii, ui, Ui, ei)
          }
        }

        function Ti(ii) {
          return null === Qi ? null : new ti(Qi, ii)
        }
        class qi {
          constructor(ii, ui, Ui, ei, Ri) {
            this.backend = ii, this.registration = void 0, this.hasSurface = void 0, this.placement = void 0, this.hasSurface = null !== ei, this.placement = Ri, this.registration = new di(ii, (() => ii.addTerrain(ui, null === Ui ? null : Ui.idNow(), ei, null === Ri ? null : Ri.spec)))
          }
          chunk(ii, ui, Ui) {
            return this.backend.terrainChunk(this.registration.idNow(), ii, ui, Ui)
          }
          column(ii, ui, Ui, ei, Ri) {
            return this.backend.terrainColumn(this.registration.idNow(), ii, ui, Ui, ei, Ri)
          }
          surface(ii, ui, Ui) {
            return this.backend.terrainSurface(this.registration.idNow(), ii, ui, Ui)
          }
        }

        function gi(ii, ui, Ui, ei) {
          const Ri = Qi;
          if (null === Ri) return null;
          const Wi = ii();
          return null === Wi ? null : new qi(Ri, Wi, ui, null === ui ? null : Ui(), null === ui ? null : ei())
        }
        class ri {
          constructor(ii, ui) {
            this.backend = ii, this.registration = void 0, this.registration = new di(ii, (() => ii.addLoot(ui)))
          }
          chest(ii, ui, Ui, ei) {
            return this.backend.lootChest(this.registration.idNow(), ii, ui, Ui, ei)
          }
        }

        function ki(ii) {
          const ui = Qi;
          if (null === ui) return null;
          const Ui = ii();
          return null === Ui ? null : new ri(ui, Ui)
        }
      },
      66141: (ii, ui, Ui) => {
        Ui.d(ui, {
          d: () => xi,
          e: () => ri,
          f: () => qi,
          j: () => gi,
          k: () => Hi,
          l: () => Ki,
          o: () => Vi,
          p: () => Oi,
          s: () => si,
          t: () => Ti,
          w: () => Qi,
          A: () => ti,
          D: () => di,
          H: () => Yi
        });
        var ei = Ui(66114),
          Ri = Ui.n(ei);
        const Wi = .5 * (Math.sqrt(3) - 1),
          mi = (3 - Math.sqrt(3)) / 6,
          li = 1 / 3,
          Gi = 1 / 6,
          Ii = (Math.sqrt(5) - 1) / 4,
          vi = (5 - Math.sqrt(5)) / 20,
          Si = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
          Pi = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
        const Di = class {
          constructor() {
            let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
            const ui = "function" == typeof ii ? ii : function(ii) {
              let ui = 0,
                Ui = 0,
                ei = 0,
                Ri = 1;
              const Wi = function() {
                let ii = 4022871197;
                return function(ui) {
                  ui = ui.toString();
                  for (let Ui = 0; Ui < ui.length; Ui++) {
                    ii += ui.charCodeAt(Ui);
                    let ei = .02519603282416938 * ii;
                    ii = ei >>> 0, ei -= ii, ei *= ii, ii = ei >>> 0, ei -= ii, ii += 4294967296 * ei
                  }
                  return 2.3283064365386963e-10 * (ii >>> 0)
                }
              }();
              ui = Wi(" "), Ui = Wi(" "), ei = Wi(" "), ui -= Wi(ii), ui < 0 && (ui += 1);
              Ui -= Wi(ii), Ui < 0 && (Ui += 1);
              ei -= Wi(ii), ei < 0 && (ei += 1);
              return function() {
                const ii = 2091639 * ui + 2.3283064365386963e-10 * Ri;
                return ui = Ui, Ui = ei, ei = ii - (Ri = 0 | ii)
              }
            }(ii);
            this.p = function(ii) {
              const ui = new Uint8Array(256);
              for (let Ui = 0; Ui < 256; Ui++) ui[Ui] = Ui;
              for (let Ui = 0; Ui < 255; Ui++) {
                const ei = Ui + ~~(ii() * (256 - Ui)),
                  Ri = ui[Ui];
                ui[Ui] = ui[ei], ui[ei] = Ri
              }
              return ui
            }(ui), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
            for (let Ui = 0; Ui < 512; Ui++) this.perm[Ui] = this.p[255 & Ui], this.permMod12[Ui] = this.perm[Ui] % 12
          }
          noise2D(ii, ui) {
            const Ui = this.permMod12,
              ei = this.perm;
            let Ri = 0,
              li = 0,
              Gi = 0;
            const Ii = (ii + ui) * Wi,
              vi = Math.floor(ii + Ii),
              Pi = Math.floor(ui + Ii),
              Di = (vi + Pi) * mi,
              Zi = ii - (vi - Di),
              Xi = ui - (Pi - Di);
            let Qi, zi;
            Zi > Xi ? (Qi = 1, zi = 0) : (Qi = 0, zi = 1);
            const Yi = Zi - Qi + mi,
              di = Xi - zi + mi,
              si = Zi - 1 + 2 * mi,
              Oi = Xi - 1 + 2 * mi,
              ti = 255 & vi,
              Ti = 255 & Pi;
            let qi = .5 - Zi * Zi - Xi * Xi;
            if (qi >= 0) {
              const ii = 3 * Ui[ti + ei[Ti]];
              qi *= qi, Ri = qi * qi * (Si[ii] * Zi + Si[ii + 1] * Xi)
            }
            let gi = .5 - Yi * Yi - di * di;
            if (gi >= 0) {
              const ii = 3 * Ui[ti + Qi + ei[Ti + zi]];
              gi *= gi, li = gi * gi * (Si[ii] * Yi + Si[ii + 1] * di)
            }
            let ri = .5 - si * si - Oi * Oi;
            if (ri >= 0) {
              const ii = 3 * Ui[ti + 1 + ei[Ti + 1]];
              ri *= ri, Gi = ri * ri * (Si[ii] * si + Si[ii + 1] * Oi)
            }
            return 70 * (Ri + li + Gi)
          }
          noise3D(ii, ui, Ui) {
            const ei = this.permMod12,
              Ri = this.perm;
            let Wi, mi, Ii, vi;
            const Pi = (ii + ui + Ui) * li,
              Di = Math.floor(ii + Pi),
              Zi = Math.floor(ui + Pi),
              Xi = Math.floor(Ui + Pi),
              Qi = (Di + Zi + Xi) * Gi,
              zi = ii - (Di - Qi),
              Yi = ui - (Zi - Qi),
              di = Ui - (Xi - Qi);
            let si, Oi, ti, Ti, qi, gi;
            zi >= Yi ? Yi >= di ? (si = 1, Oi = 0, ti = 0, Ti = 1, qi = 1, gi = 0) : zi >= di ? (si = 1, Oi = 0, ti = 0, Ti = 1, qi = 0, gi = 1) : (si = 0, Oi = 0, ti = 1, Ti = 1, qi = 0, gi = 1) : Yi < di ? (si = 0, Oi = 0, ti = 1, Ti = 0, qi = 1, gi = 1) : zi < di ? (si = 0, Oi = 1, ti = 0, Ti = 0, qi = 1, gi = 1) : (si = 0, Oi = 1, ti = 0, Ti = 1, qi = 1, gi = 0);
            const ri = zi - si + Gi,
              ki = Yi - Oi + Gi,
              ji = di - ti + Gi,
              ni = zi - Ti + 2 * Gi,
              Vi = Yi - qi + 2 * Gi,
              Hi = di - gi + 2 * Gi,
              Ei = zi - 1 + .5,
              fi = Yi - 1 + .5,
              Ni = di - 1 + .5,
              yi = 255 & Di,
              Ki = 255 & Zi,
              ci = 255 & Xi;
            let oi = .6 - zi * zi - Yi * Yi - di * di;
            if (oi < 0) Wi = 0;
            else {
              const ii = 3 * ei[yi + Ri[Ki + Ri[ci]]];
              oi *= oi, Wi = oi * oi * (Si[ii] * zi + Si[ii + 1] * Yi + Si[ii + 2] * di)
            }
            let Fi = .6 - ri * ri - ki * ki - ji * ji;
            if (Fi < 0) mi = 0;
            else {
              const ii = 3 * ei[yi + si + Ri[Ki + Oi + Ri[ci + ti]]];
              Fi *= Fi, mi = Fi * Fi * (Si[ii] * ri + Si[ii + 1] * ki + Si[ii + 2] * ji)
            }
            let xi = .6 - ni * ni - Vi * Vi - Hi * Hi;
            if (xi < 0) Ii = 0;
            else {
              const ii = 3 * ei[yi + Ti + Ri[Ki + qi + Ri[ci + gi]]];
              xi *= xi, Ii = xi * xi * (Si[ii] * ni + Si[ii + 1] * Vi + Si[ii + 2] * Hi)
            }
            let ai = .6 - Ei * Ei - fi * fi - Ni * Ni;
            if (ai < 0) vi = 0;
            else {
              const ii = 3 * ei[yi + 1 + Ri[Ki + 1 + Ri[ci + 1]]];
              ai *= ai, vi = ai * ai * (Si[ii] * Ei + Si[ii + 1] * fi + Si[ii + 2] * Ni)
            }
            return 32 * (Wi + mi + Ii + vi)
          }
          noise4D(ii, ui, Ui, ei) {
            const Ri = this.perm;
            let Wi, mi, li, Gi, Si;
            const Di = (ii + ui + Ui + ei) * Ii,
              Zi = Math.floor(ii + Di),
              Xi = Math.floor(ui + Di),
              Qi = Math.floor(Ui + Di),
              zi = Math.floor(ei + Di),
              Yi = (Zi + Xi + Qi + zi) * vi,
              di = ii - (Zi - Yi),
              si = ui - (Xi - Yi),
              Oi = Ui - (Qi - Yi),
              ti = ei - (zi - Yi);
            let Ti = 0,
              qi = 0,
              gi = 0,
              ri = 0;
            di > si ? Ti++ : qi++, di > Oi ? Ti++ : gi++, di > ti ? Ti++ : ri++, si > Oi ? qi++ : gi++, si > ti ? qi++ : ri++, Oi > ti ? gi++ : ri++;
            const ki = Ti >= 3 ? 1 : 0,
              ji = qi >= 3 ? 1 : 0,
              ni = gi >= 3 ? 1 : 0,
              Vi = ri >= 3 ? 1 : 0,
              Hi = Ti >= 2 ? 1 : 0,
              Ei = qi >= 2 ? 1 : 0,
              fi = gi >= 2 ? 1 : 0,
              Ni = ri >= 2 ? 1 : 0,
              yi = Ti >= 1 ? 1 : 0,
              Ki = qi >= 1 ? 1 : 0,
              ci = gi >= 1 ? 1 : 0,
              oi = ri >= 1 ? 1 : 0,
              Fi = di - ki + vi,
              xi = si - ji + vi,
              ai = Oi - ni + vi,
              Ai = ti - Vi + vi,
              Mi = di - Hi + 2 * vi,
              bi = si - Ei + 2 * vi,
              Ji = Oi - fi + 2 * vi,
              wi = ti - Ni + 2 * vi,
              Bi = di - yi + 3 * vi,
              Li = si - Ki + 3 * vi,
              Ci = Oi - ci + 3 * vi,
              iu = ti - oi + 3 * vi,
              uu = di - 1 + 4 * vi,
              Uu = si - 1 + 4 * vi,
              eu = Oi - 1 + 4 * vi,
              Ru = ti - 1 + 4 * vi,
              Wu = 255 & Zi,
              mu = 255 & Xi,
              lu = 255 & Qi,
              Gu = 255 & zi;
            let Iu = .6 - di * di - si * si - Oi * Oi - ti * ti;
            if (Iu < 0) Wi = 0;
            else {
              const ii = Ri[Wu + Ri[mu + Ri[lu + Ri[Gu]]]] % 32 * 4;
              Iu *= Iu, Wi = Iu * Iu * (Pi[ii] * di + Pi[ii + 1] * si + Pi[ii + 2] * Oi + Pi[ii + 3] * ti)
            }
            let vu = .6 - Fi * Fi - xi * xi - ai * ai - Ai * Ai;
            if (vu < 0) mi = 0;
            else {
              const ii = Ri[Wu + ki + Ri[mu + ji + Ri[lu + ni + Ri[Gu + Vi]]]] % 32 * 4;
              vu *= vu, mi = vu * vu * (Pi[ii] * Fi + Pi[ii + 1] * xi + Pi[ii + 2] * ai + Pi[ii + 3] * Ai)
            }
            let Su = .6 - Mi * Mi - bi * bi - Ji * Ji - wi * wi;
            if (Su < 0) li = 0;
            else {
              const ii = Ri[Wu + Hi + Ri[mu + Ei + Ri[lu + fi + Ri[Gu + Ni]]]] % 32 * 4;
              Su *= Su, li = Su * Su * (Pi[ii] * Mi + Pi[ii + 1] * bi + Pi[ii + 2] * Ji + Pi[ii + 3] * wi)
            }
            let Pu = .6 - Bi * Bi - Li * Li - Ci * Ci - iu * iu;
            if (Pu < 0) Gi = 0;
            else {
              const ii = Ri[Wu + yi + Ri[mu + Ki + Ri[lu + ci + Ri[Gu + oi]]]] % 32 * 4;
              Pu *= Pu, Gi = Pu * Pu * (Pi[ii] * Bi + Pi[ii + 1] * Li + Pi[ii + 2] * Ci + Pi[ii + 3] * iu)
            }
            let Du = .6 - uu * uu - Uu * Uu - eu * eu - Ru * Ru;
            if (Du < 0) Si = 0;
            else {
              const ii = Ri[Wu + 1 + Ri[mu + 1 + Ri[lu + 1 + Ri[Gu + 1]]]] % 32 * 4;
              Du *= Du, Si = Du * Du * (Pi[ii] * uu + Pi[ii + 1] * Uu + Pi[ii + 2] * eu + Pi[ii + 3] * Ru)
            }
            return 27 * (Wi + mi + li + Gi + Si)
          }
        };
        var Zi = Ui(66150),
          Xi = Ui(66153);

        function Qi(ii, ui, Ui) {
          return Math.abs(ii[0] - ui) + Math.abs(ii[1] - Ui)
        }

        function zi(ii, ui) {
          const Ui = ii[0] - ui[0],
            ei = ii[1] - ui[1];
          return Ui * Ui + ei * ei
        }

        function Yi(ii, ui, Ui) {
          const ei = ii[0] - ui,
            Ri = ii[1] - Ui;
          return ei * ei + Ri * Ri
        }

        function di(ii, ui, Ui) {
          const ei = ii[0] - ui,
            Ri = ii[1] - Ui;
          return Math.sqrt(ei * ei + Ri * Ri)
        }

        function si(ii, ui, Ui) {
          const ei = zi(ui, Ui),
            Ri = ((ii[0] - ui[0]) * (Ui[0] - ui[0]) + (ii[1] - ui[1]) * (Ui[1] - ui[1])) / ei;
          let Wi, mi, li;
          return Ri < 0 ? (Wi = ui[0], mi = ui[1], li = 0) : Ri > 1 ? (Wi = Ui[0], mi = Ui[1], li = 1) : (Wi = ui[0] + Ri * (Ui[0] - ui[0]), mi = ui[1] + Ri * (Ui[1] - ui[1]), li = Ri), {
            jv: di(ii, Wi, mi),
            fracAlong: li,
            lineSegmentLength: Math.sqrt(ei)
          }
        }

        function Oi(ii, ui, Ui) {
          const ei = zi(ui, Ui),
            Ri = ((ii[0] - ui[0]) * (Ui[0] - ui[0]) + (ii[1] - ui[1]) * (Ui[1] - ui[1])) / ei;
          return di(ii, ui[0] + Ri * (Ui[0] - ui[0]), ui[1] + Ri * (Ui[1] - ui[1]))
        }

        function ti(ii) {
          if (Math.abs(ii[0]) < 1e-4) ii[0] = 0, ii[1] = 1;
          else {
            const ui = Math.sqrt(ii[0] * ii[0] + ii[1] * ii[1]);
            ii[0] = ii[0] / ui, ii[1] = ii[1] / ui
          }
        }

        function Ti(ii) {
          let ui = 0;
          for (const {
              amplitude: Ui
            }
            of ii.customOctaves) ui += Ui;
          return ui
        }
        class qi {
          constructor(ii, ui) {
            if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== ui, "Seed must be defined"), this.customOctaves = ii, this.seed = ui, this.native = (0, Xi.V)(ui, ii), null === this.native)
              for (let Ui = 0; Ui < ii.length; Ui++) this._simplexes.push(new Di(`${ui}${Ui}`))
          }
          maxMagnitude() {
            let ii = 1;
            for (const {
                amplitude: ui
              }
              of this.customOctaves) ii += Math.abs(ui);
            return ii
          }
          getOctaves(ii, ui) {
            if (null !== this.native) return this.native.getOctaves(ii, ui);
            let Ui = 0;
            for (let ei = 0; ei < this.customOctaves.length; ei++) {
              const {
                amplitude: Ri,
                frequency: Wi
              } = this.customOctaves[ei];
              Ui += this._simplexes[ei].noise2D(ii * Wi, ui * Wi) * Ri
            }
            return Ui
          }
        }
        class gi {
          constructor(ii, ui, Ui) {
            this.customOctaves = void 0, this._simplexes = [], this.remainingAmplitudes = void 0, this.threshold = void 0, this.native = void 0, console.assert(void 0 !== Ui, "Seed must be defined"), this.customOctaves = ii, this.threshold = ui, this.remainingAmplitudes = new Array(ii.length);
            let ei = 0;
            for (let Ri = this.remainingAmplitudes.length - 1; Ri >= 0; Ri--) ei += this.customOctaves[Ri].amplitude, this.remainingAmplitudes[Ri] = ei;
            if (this.native = (0, Xi.V)(Ui, ii, {
                remaining: this.remainingAmplitudes,
                low: ui.low,
                high: ui.high
              }), null === this.native)
              for (let Ri = 0; Ri < ii.length; Ri++) this._simplexes.push(new Di(`${Ui}${Ri}`))
          }
          getOctaves(ii, ui) {
            if (null !== this.native) return this.native.getOctaves(ii, ui);
            let Ui = 0;
            for (let ei = 0; ei < this.customOctaves.length; ei++) {
              if (Ui - this.remainingAmplitudes[ei] > this.threshold.high || Ui + this.remainingAmplitudes[ei] < this.threshold.low) return Zi.d;
              const {
                amplitude: Ri,
                frequency: Wi
              } = this.customOctaves[ei];
              Ui += this._simplexes[ei].noise2D(ii * Wi, ui * Wi) * Ri
            }
            return Ui
          }
        }
        class ri {
          constructor(ii, ui) {
            let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Int16Array(ii * ii);
            this.chunkBottomLeft = ui, this.array = void 0, this.array = Ri()(Ui, [ii, ii])
          }
          set(ii, ui, Ui) {
            this.array.set(ii - this.chunkBottomLeft[0], ui - this.chunkBottomLeft[1], Ui)
          }
          get(ii, ui) {
            return this.array.get(ii - this.chunkBottomLeft[0], ui - this.chunkBottomLeft[1])
          }
          int16DataAt(ii, ui) {
            return this.chunkBottomLeft[0] === ii && this.chunkBottomLeft[1] === ui ? this.array.data : null
          }
        }
        class ki {
          constructor(ii, ui, Ui, ei) {
            let Wi = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Int16Array(ii * ii * Ui * ei);
            if (this.chunkBottomLeft = ui, this.chunkTopRight = void 0, this.array = void 0, Wi.length !== ii * ii * Ui * ei) throw new Error(`Int16FourDArray data holds ${Wi.length} values, not ${ii*ii*Ui*ei}`);
            this.chunkTopRight = [this.chunkBottomLeft[0] + ii - 1, this.chunkBottomLeft[1] + ii - 1], this.array = Ri()(Wi, [ii, ii, Ui, ei])
          }
          isInBounds(ii, ui) {
            return ii >= this.chunkBottomLeft[0] && ii <= this.chunkTopRight[0] && ui >= this.chunkBottomLeft[1] && ui <= this.chunkTopRight[1]
          }
          set(ii, ui, Ui, ei, Ri) {
            this.array.set(ii - this.chunkBottomLeft[0], ui - this.chunkBottomLeft[1], Ui, ei, Ri)
          }
          get(ii, ui, Ui, ei) {
            return this.array.get(ii - this.chunkBottomLeft[0], ui - this.chunkBottomLeft[1], Ui, ei)
          }
          int16DataAt(ii, ui) {
            return this.chunkBottomLeft[0] === ii && this.chunkBottomLeft[1] === ui ? this.array.data : null
          }
          fill(ii) {
            for (let ui = 0; ui < this.array.shape[0]; ui++)
              for (let Ui = 0; Ui < this.array.shape[1]; Ui++)
                for (let ei = 0; ei < this.array.shape[2]; ei++)
                  for (let Ri = 0; Ri < this.array.shape[3]; Ri++) this.array.set(ui, Ui, ei, Ri, ii)
          }
        }
        class ji {
          constructor(ii, ui, Ui) {
            let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Int16Array(ii * ii * Ui);
            this.chunkBottomLeft = ui, this.chunkTopRight = void 0, this.array = void 0, this.chunkTopRight = [this.chunkBottomLeft[0] + ii - 1, this.chunkBottomLeft[1] + ii - 1], this.array = Ri()(ei, [ii, ii, Ui])
          }
          isInBounds(ii, ui) {
            return ii >= this.chunkBottomLeft[0] && ii <= this.chunkTopRight[0] && ui >= this.chunkBottomLeft[1] && ui <= this.chunkTopRight[1]
          }
          set(ii, ui, Ui, ei) {
            this.array.set(ii - this.chunkBottomLeft[0], ui - this.chunkBottomLeft[1], Ui, ei)
          }
          get(ii, ui, Ui) {
            return this.array.get(ii - this.chunkBottomLeft[0], ui - this.chunkBottomLeft[1], Ui)
          }
          int16DataAt(ii, ui) {
            return this.chunkBottomLeft[0] === ii && this.chunkBottomLeft[1] === ui ? this.array.data : null
          }
        }
        class ni {
          constructor(ii, ui) {
            let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.chunkBottomLeft = ui, this.needOutsideChunkDist = Ui, this.chunkTopRight = void 0, this.array = void 0;
            const ei = ii + 2 * Ui,
              Wi = new Array(ei * ei);
            this.chunkTopRight = [this.chunkBottomLeft[0] + ii - 1, this.chunkBottomLeft[1] + ii - 1], this.array = Ri()(Wi, [ei, ei])
          }
          isInBounds(ii, ui) {
            return ii >= this.chunkBottomLeft[0] && ii <= this.chunkTopRight[0] && ui >= this.chunkBottomLeft[1] && ui <= this.chunkTopRight[1]
          }
          set(ii, ui, Ui) {
            this.array.set(ii - this.chunkBottomLeft[0] + this.needOutsideChunkDist, ui - this.chunkBottomLeft[1] + this.needOutsideChunkDist, Ui)
          }
          get(ii, ui) {
            return this.array.get(ii - this.chunkBottomLeft[0] + this.needOutsideChunkDist, ui - this.chunkBottomLeft[1] + this.needOutsideChunkDist)
          }
        }
        class Vi {
          constructor(ii, ui) {
            this.innerContiguousArray = ii, this.generator = ui, this.outerSparseArray = []
          }
          static create(ii, ui, Ui) {
            const ei = new ni(ii, ui);
            for (let Ri = ui[0]; Ri < ui[0] + ii; Ri++)
              for (let Wi = ui[1]; Wi < ui[1] + ii; Wi++) {
                const ii = Ui.generate(Ri, Wi);
                ei.set(Ri, Wi, ii)
              }
            return new Vi(ei, Ui)
          }
          getOrGenerate(ii, ui) {
            var Ui;
            if (this.innerContiguousArray.isInBounds(ii, ui)) return this.innerContiguousArray.get(ii, ui);
            let ei = null === (Ui = this.outerSparseArray[ii]) || void 0 === Ui ? void 0 : Ui[ui];
            return void 0 !== ei || (ei = this.generator.generate(ii, ui), this.outerSparseArray[ii] || (this.outerSparseArray[ii] = []), this.outerSparseArray[ii][ui] = ei), ei
          }
        }
        class Hi {
          constructor(ii) {
            this.generator = ii, this.cache = new Map
          }
          getOrGenerate(ii, ui) {
            let Ui = this.cache.get(ii);
            if (void 0 !== Ui) {
              const ii = Ui.get(ui);
              if (void 0 !== ii) return ii
            } else Ui = new Map, this.cache.set(ii, Ui);
            const ei = this.generator.generate(ii, ui);
            return Ui.set(ui, ei), ei
          }
        }
        class Ei {
          constructor() {
            this.columns = [], this.lastX = NaN, this.lastZ = NaN, this.lastColumn = void 0
          }
          get(ii, ui) {
            if (ii !== this.lastX || ui !== this.lastZ) {
              var Ui;
              const ei = null === (Ui = this.columns[ii]) || void 0 === Ui ? void 0 : Ui[ui];
              if (void 0 === ei) return;
              this.keep(ii, ui, ei)
            }
            return this.lastColumn
          }
          getOrCreate(ii, ui) {
            return ii === this.lastX && ui === this.lastZ || this.keep(ii, ui, (this.columns[ii] ??= [])[ui] ??= []), this.lastColumn
          }
          keep(ii, ui, Ui) {
            this.lastX = ii, this.lastZ = ui, this.lastColumn = Ui
          }
        }
        class fi {
          constructor() {
            this.columns = new Ei
          }
          get(ii, ui, Ui) {
            var ei;
            return null === (ei = this.columns.get(ii, ui)) || void 0 === ei ? void 0 : ei[Ui]
          }
          set(ii, ui, Ui, ei) {
            this.columns.getOrCreate(ii, ui)[Ui] = ei
          }
        }
        class Ni {
          constructor(ii, ui) {
            this.outerSparseArray = ii, this.innerContiguousArray = ui
          }
          get(ii, ui, Ui) {
            if (this.innerContiguousArray.isInBounds(ii, ui)) return this.innerContiguousArray.get(ii, ui, Ui);
            const ei = this.outerSparseArray.get(ii, ui, Ui);
            if (void 0 === ei) throw new Error(`Number not found for x=${ii}, z=${ui}, thirdIndex=${Ui}`);
            return ei
          }
          int16DataAt(ii, ui) {
            return this.innerContiguousArray.int16DataAt(ii, ui)
          }
        }
        const yi = new class {
          get(ii, ui, Ui) {}
        };
        class Ki {
          constructor(ii, ui) {
            this.innerContiguousArray = ii, this.generator = ui, this.outerSparseArray = new fi
          }
          static create(ii, ui, Ui, ei) {
            const Ri = new ji(ii, ui, Ui);
            for (let Wi = ui[0]; Wi < ui[0] + ii; Wi++)
              for (let Ui = ui[1]; Ui < ui[1] + ii; Ui++) ei.generateAndSet(Wi, Ui, Ri);
            return new Ki(Ri, ei)
          }
          static fromInner(ii, ui, Ui, ei, Ri) {
            return new Ki(new ji(ui, Ui, ei, ii), Ri)
          }
          getOrGenerate(ii, ui, Ui) {
            if (this.innerContiguousArray.isInBounds(ii, ui)) return this.innerContiguousArray.get(ii, ui, Ui);
            {
              const ei = this.outerSparseArray.get(ii, ui, Ui);
              if (void 0 !== ei) return ei
            }
            return this.generator.generateAndSet(ii, ui, this.outerSparseArray), this.outerSparseArray.get(ii, ui, Ui)
          }
          viewJustInnerChunk() {
            return new Ni(yi, this.innerContiguousArray)
          }
        }
        class ci {
          constructor() {
            this.columns = new Ei
          }
          get(ii, ui, Ui, ei) {
            var Ri, Wi;
            return null === (Ri = this.columns.get(ii, ui)) || void 0 === Ri || null === (Wi = Ri[Ui]) || void 0 === Wi ? void 0 : Wi[ei]
          }
          set(ii, ui, Ui, ei, Ri) {
            const Wi = this.columns.getOrCreate(ii, ui);
            Wi[Ui] || (Wi[Ui] = []), Wi[Ui][ei] = Ri
          }
        }
        class oi {
          constructor(ii, ui) {
            this.outerSparseArray = ii, this.innerContiguousArray = ui
          }
          get(ii, ui, Ui, ei) {
            if (this.innerContiguousArray.isInBounds(ii, ui)) return this.innerContiguousArray.get(ii, ui, Ui, ei);
            const Ri = this.outerSparseArray.get(ii, ui, Ui, ei);
            if (void 0 === Ri) throw new Error(`Number not found for x=${ii}, z=${ui}, thirdIndex=${Ui}, fourthIndex=${ei}`);
            return Ri
          }
          int16DataAt(ii, ui) {
            return this.innerContiguousArray.int16DataAt(ii, ui)
          }
        }
        const Fi = new class {
          get(ii, ui, Ui, ei) {}
        };
        class xi {
          constructor(ii, ui) {
            this.innerContiguousArray = ii, this.generator = ui, this.outerSparseArray = new ci
          }
          static create(ii, ui, Ui, ei, Ri) {
            const Wi = new ki(ii, ui, Ui, ei);
            for (let mi = ui[0]; mi < ui[0] + ii; mi++)
              for (let Ui = ui[1]; Ui < ui[1] + ii; Ui++) Ri.generateAndSet(mi, Ui, Wi);
            return new xi(Wi, Ri)
          }
          static fromInner(ii, ui, Ui, ei, Ri, Wi) {
            const mi = new ki(ui, Ui, ei, Ri, ii);
            return new xi(mi, Wi)
          }
          getOrGenerate(ii, ui, Ui, ei) {
            if (this.innerContiguousArray.isInBounds(ii, ui)) return this.innerContiguousArray.get(ii, ui, Ui, ei);
            {
              const Ri = this.outerSparseArray.get(ii, ui, Ui, ei);
              if (void 0 !== Ri) return Ri
            }
            return this.generator.generateAndSet(ii, ui, this.outerSparseArray), this.outerSparseArray.get(ii, ui, Ui, ei)
          }
          viewJustInnerChunk() {
            return new oi(Fi, this.innerContiguousArray)
          }
        }
      },
      66150: (ii, ui, Ui) => {
        Ui.d(ui, {
          d: () => Gi,
          f: () => mi,
          j: () => Ii,
          l: () => Wi,
          n: () => li,
          q: () => Ri,
          r: () => ei
        });
        const ei = {
            seaLevel: 0,
            bedrockLevel: -100
          },
          Ri = -1e4,
          Wi = 1e4,
          mi = 15,
          li = -1e4,
          Gi = -1e4,
          Ii = 2
      },
      66156: (ii, ui, Ui) => {
        Ui.d(ui, {
          e: () => Ri,
          g: () => ei,
          h: () => Gi,
          i: () => li,
          k: () => mi,
          o: () => Wi
        });
        let ei = function(ii) {
            return ii[ii.GroundHeight = 0] = "GroundHeight", ii[ii.WaterHeight = 1] = "WaterHeight", ii[ii.CavesAllowedBelowY = 2] = "CavesAllowedBelowY", ii[ii.IsLake = 3] = "IsLake", ii[ii.NumFields = 4] = "NumFields", ii
          }({}),
          Ri = function(ii) {
            return ii[ii.FloorY = 0] = "FloorY", ii[ii.CeilingY = 1] = "CeilingY", ii[ii.NumFields = 2] = "NumFields", ii
          }({});
        const Wi = ["Cave Golem", "Draugr Zombie", "Draugr Skeleton", "Frost Golem", "Frost Zombie", "Frost Skeleton", "Draugr Knight", "Draugr Huntress", "Magma Golem"];
        let mi = function(ii) {
            return ii[ii.SURFACE = 0] = "SURFACE", ii[ii.UNDERGROUND = 1] = "UNDERGROUND", ii
          }({}),
          li = function(ii) {
            return ii[ii.HIGH = 0] = "HIGH", ii[ii.MEDIUM = 1] = "MEDIUM", ii[ii.VERY_HIGH = 2] = "VERY_HIGH", ii
          }({}),
          Gi = function(ii) {
            return ii[ii.DistanceToNearestFixedPrefab = 0] = "DistanceToNearestFixedPrefab", ii[ii.HeightOfNearestFixedPrefab = 1] = "HeightOfNearestFixedPrefab", ii[ii.NumFields = 2] = "NumFields", ii
          }({})
      },
      3999: (ii, ui, Ui) => {
        Ui.d(ui, {
          d: () => Gi,
          h: () => Wi,
          k: () => ei,
          m: () => li,
          o: () => mi,
          r: () => Ri
        });
        class ei {
          constructor(ii) {
            this.a = void 0, this.reseed(ii)
          }
          reseed(ii) {
            let ui = 2166136261;
            for (let Ui = 0; Ui < ii.length; Ui++) ui = Math.imul(ui ^ ii.charCodeAt(Ui), 16777619);
            this.a = ui
          }
          next() {
            let ii = this.a += 1831565813;
            return ii = Math.imul(ii ^ ii >>> 15, 1 | ii), ii ^= ii + Math.imul(ii ^ ii >>> 7, 61 | ii), ((ii ^ ii >>> 14) >>> 0) / 4294967296
          }
        }

        function Ri(ii, ui) {
          for (let Ui = 0; Ui < ii.length; Ui++) {
            const ei = Ui + Math.floor(ui.next() * (ii.length - Ui));
            [ii[Ui], ii[ei]] = [ii[ei], ii[Ui]]
          }
          return ii
        }
        class Wi {
          constructor(ii) {
            if (this.distribution = void 0, ii.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(ii)}`);
            const ui = new Set;
            let Ui = 0;
            for (const Ri of ii) {
              const ei = Ri.value;
              if (ui.has(ei)) throw new Error(`Values must be unique: ${JSON.stringify(ii)}`);
              ui.add(ei);
              const Wi = Ri.weight;
              if (Wi <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(ii)}`);
              Ui += Wi
            }
            let ei = 0;
            this.distribution = ii.map((ii => {
              let {
                weight: ui,
                value: Ri
              } = ii;
              return ei += ui / Ui, {
                cumulativeProbability: ei,
                value: Ri
              }
            }))
          }
          sample(ii) {
            const ui = ii.next();
            for (const Ui of this.distribution)
              if (ui < Ui.cumulativeProbability) return Ui.value;
            return this.distribution[this.distribution.length - 1].value
          }
        }
        class mi {
          constructor(ii, ui) {
            let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.offset = void 0, this.multiplier = void 0, ii > ui) throw new Error(`Min must be less than or equal to Max, but Min=${ii} and Max=${ui}`);
            Ui ? (this.multiplier = ii - ui, this.offset = ui) : (this.multiplier = ui - ii, this.offset = ii)
          }
          sample(ii) {
            return ii.next() * this.multiplier + this.offset
          }
        }
        class li {
          constructor(ii, ui) {
            let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new mi(ii, ui, Ui), !Number.isInteger(ii) || !Number.isInteger(ui)) throw new Error(`Min and Max must be integers, but Min=${ii} and Max=${ui}`)
          }
          sample(ii) {
            const ui = this.uniformRealDistribution.sample(ii);
            return Math.floor(ui)
          }
        }
        class Gi {
          constructor(ii) {
            this.probability = ii
          }
          sample(ii) {
            return ii.next() < this.probability
          }
        }
      },
      458: (ii, ui, Ui) => {
        Ui.d(ui, {
          B: () => Zi,
          C: () => Gi,
          J: () => Si,
          c: () => li,
          f: () => mi,
          g: () => Ri,
          s: () => Wi,
          v: () => Pi,
          w: () => Ii,
          y: () => Di
        });
        var ei = Ui(467);
        const Ri = 36;
        let Wi = function(ii) {
            return ii[ii.Maple = 0] = "Maple", ii[ii.Pine = 1] = "Pine", ii[ii.Plum = 2] = "Plum", ii[ii.Cedar = 4] = "Cedar", ii[ii.Aspen = 5] = "Aspen", ii[ii.Jungle = 6] = "Jungle", ii[ii.Palm = 7] = "Palm", ii[ii.AutumnMaple = 8] = "AutumnMaple", ii[ii.Pear = 9] = "Pear", ii[ii.Cherry = 10] = "Cherry", ii[ii.Spectral = 11] = "Spectral", ii[ii.Mango = 12] = "Mango", ii[ii.AutumnAspen = 13] = "AutumnAspen", ii[ii.Dead = 14] = "Dead", ii[ii.FallenLog = 15] = "FallenLog", ii
          }({}),
          mi = function(ii) {
            return ii[ii.COMMON = 0] = "COMMON", ii[ii.UNCOMMON = 1] = "UNCOMMON", ii[ii.RARE = 2] = "RARE", ii[ii.EPIC = 3] = "EPIC", ii[ii.LEGENDARY = 4] = "LEGENDARY", ii
          }({}),
          li = function(ii) {
            return ii[ii.PLAINS = 0] = "PLAINS", ii[ii.AUTUMN = 1] = "AUTUMN", ii[ii.OASIS = 2] = "OASIS", ii
          }({});

        function Gi(ii) {
          return void 0 === ii || null === ii
        }
        const Ii = 32,
          vi = 0 | Math.log2(Ii);

        function Si(ii) {
          return ii >> vi
        }

        function Pi(ii) {
          return ii << vi
        }

        function Di(ii) {
          return JSON.stringify(ii)
        }
        Di(new Array(Ri).fill(null));
        ei.b, Number(atob("NQ==")), Number(atob("MTM="));

        function Zi(ii, ui) {
          if ("Air" === ii) return 0;
          const Ui = ui[ii];
          return null === Ui || void 0 === Ui ? void 0 : Ui.id
        }
      },
      467: (ii, ui, Ui) => {
        Ui.d(ui, {
          b: () => ei
        });
        const ei = 897
      },
      2240: ii => {
        const ui = "object" === typeof performance && performance && "function" === typeof performance.now ? performance : Date,
          Ui = () => ui.now(),
          ei = ii => ii === 1 / 0 || (ii => ii && ii === Math.floor(ii) && ii > 0 && isFinite(ii))(ii);
        class Ri {
          constructor() {
            let {
              max: ii = 1 / 0,
              ttl: ui,
              updateAgeOnGet: Ui = !1,
              checkAgeOnGet: Ri = !1,
              noUpdateTTL: Wi = !1,
              dispose: mi,
              noDisposeOnSet: li = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            if (this.expirations = Object.create(null), this.data = new Map, this.expirationMap = new Map, void 0 !== ui && !ei(ui)) throw new TypeError("ttl must be positive integer or Infinity if set");
            if (!ei(ii)) throw new TypeError("max must be positive integer or Infinity");
            if (this.ttl = ui, this.max = ii, this.updateAgeOnGet = !!Ui, this.checkAgeOnGet = !!Ri, this.noUpdateTTL = !!Wi, this.noDisposeOnSet = !!li, void 0 !== mi) {
              if ("function" !== typeof mi) throw new TypeError("dispose must be function if set");
              this.dispose = mi
            }
            this.timer = void 0, this.timerExpiration = void 0
          }
          setTimer(ii, ui) {
            if (this.timerExpiration < ii) return;
            this.timer && clearTimeout(this.timer);
            const ei = setTimeout((() => {
              this.timer = void 0, this.timerExpiration = void 0, this.purgeStale();
              for (const ii in this.expirations) {
                this.setTimer(ii, Math.max(0, ii - Ui()));
                break
              }
            }), ui);
            ei.unref && ei.unref(), this.timerExpiration = ii, this.timer = ei
          }
          cancelTimer() {
            this.timer && (clearTimeout(this.timer), this.timerExpiration = void 0, this.timer = void 0)
          }
          cancelTimers() {
            return process.emitWarning('TTLCache.cancelTimers has been renamed to TTLCache.cancelTimer (no "s"), and will be removed in the next major version update'), this.cancelTimer()
          }
          clear() {
            const ii = this.dispose !== Ri.prototype.dispose ? [...this] : [];
            this.data.clear(), this.expirationMap.clear(), this.cancelTimer(), this.expirations = Object.create(null);
            for (const [ui, Ui] of ii) this.dispose(Ui, ui, "delete")
          }
          setTTL(ii) {
            let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.ttl;
            const ei = this.expirationMap.get(ii);
            if (void 0 !== ei) {
              const ui = this.expirations[ei];
              !ui || ui.length <= 1 ? delete this.expirations[ei] : this.expirations[ei] = ui.filter((ui => ui !== ii))
            }
            if (ui !== 1 / 0) {
              const ei = Math.floor(Ui() + ui);
              this.expirationMap.set(ii, ei), this.expirations[ei] || (this.expirations[ei] = [], this.setTimer(ei, ui)), this.expirations[ei].push(ii)
            } else this.expirationMap.set(ii, 1 / 0)
          }
          set(ii, ui) {
            let {
              ttl: Ui = this.ttl,
              noUpdateTTL: Ri = this.noUpdateTTL,
              noDisposeOnSet: Wi = this.noDisposeOnSet
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            if (!ei(Ui)) throw new TypeError("ttl must be positive integer or Infinity");
            if (this.expirationMap.has(ii)) {
              Ri || this.setTTL(ii, Ui);
              const ei = this.data.get(ii);
              ei !== ui && (this.data.set(ii, ui), Wi || this.dispose(ei, ii, "set"))
            } else this.setTTL(ii, Ui), this.data.set(ii, ui);
            for (; this.size > this.max;) this.purgeToCapacity();
            return this
          }
          has(ii) {
            return this.data.has(ii)
          }
          getRemainingTTL(ii) {
            const ui = this.expirationMap.get(ii);
            return ui === 1 / 0 ? ui : void 0 !== ui ? Math.max(0, Math.ceil(ui - Ui())) : 0
          }
          get(ii) {
            let {
              updateAgeOnGet: ui = this.updateAgeOnGet,
              ttl: Ui = this.ttl,
              checkAgeOnGet: ei = this.checkAgeOnGet
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Ri = this.data.get(ii);
            if (!ei || 0 !== this.getRemainingTTL(ii)) return ui && this.setTTL(ii, Ui), Ri;
            this.delete(ii)
          }
          dispose(ii, ui) {}
          delete(ii) {
            const ui = this.expirationMap.get(ii);
            if (void 0 !== ui) {
              const Ui = this.data.get(ii);
              this.data.delete(ii), this.expirationMap.delete(ii);
              const ei = this.expirations[ui];
              return ei && (ei.length <= 1 ? delete this.expirations[ui] : this.expirations[ui] = ei.filter((ui => ui !== ii))), this.dispose(Ui, ii, "delete"), 0 === this.size && this.cancelTimer(), !0
            }
            return !1
          }
          purgeToCapacity() {
            for (const ii in this.expirations) {
              const ui = this.expirations[ii];
              if (!(this.size - ui.length >= this.max)) {
                const ii = this.size - this.max,
                  Ui = [];
                for (const ei of ui.splice(0, ii)) Ui.push([ei, this.data.get(ei)]), this.data.delete(ei), this.expirationMap.delete(ei);
                for (const [ui, ei] of Ui) this.dispose(ei, ui, "evict");
                return
              } {
                delete this.expirations[ii];
                const Ui = [];
                for (const ii of ui) Ui.push([ii, this.data.get(ii)]), this.data.delete(ii), this.expirationMap.delete(ii);
                for (const [ii, ui] of Ui) this.dispose(ui, ii, "evict")
              }
            }
          }
          get size() {
            return this.data.size
          }
          purgeStale() {
            const ii = Math.ceil(Ui());
            for (const ui in this.expirations) {
              if ("Infinity" === ui || ui > ii) return;
              const Ui = [...this.expirations[ui] || []],
                ei = [];
              delete this.expirations[ui];
              for (const ii of Ui) ei.push([ii, this.data.get(ii)]), this.data.delete(ii), this.expirationMap.delete(ii);
              for (const [ii, ui] of ei) this.dispose(ui, ii, "stale")
            }
            0 === this.size && this.cancelTimer()
          }* entries() {
            for (const ii in this.expirations)
              for (const ui of this.expirations[ii]) yield [ui, this.data.get(ui)]
          }* keys() {
            for (const ii in this.expirations)
              for (const ui of this.expirations[ii]) yield ui
          }* values() {
            for (const ii in this.expirations)
              for (const ui of this.expirations[ii]) yield this.data.get(ui)
          } [Symbol.iterator]() {
            return this.entries()
          }
        }
        ii.exports = Ri
      },
      66116: ii => {
        ii.exports = function(ii) {
          for (var ui = new Array(ii), Ui = 0; Ui < ii; ++Ui) ui[Ui] = Ui;
          return ui
        }
      },
      66124: ii => {
        function ui(ii) {
          return !!ii.constructor && "function" === typeof ii.constructor.isBuffer && ii.constructor.isBuffer(ii)
        }
        ii.exports = function(ii) {
          return null != ii && (ui(ii) || function(ii) {
            return "function" === typeof ii.readFloatLE && "function" === typeof ii.slice && ui(ii.slice(0, 0))
          }(ii) || !!ii._isBuffer)
        }
      },
      66229: ii => {
        ii.exports = function(ii, ui) {
          ui = ui || 2;
          for (var Ui = 2 * (ii = ii || 1) + 1, ei = Math.pow(Ui, ui) - 1, Ri = new Array(ei), Wi = 0; Wi < ei; Wi++)
            for (var mi = Ri[Wi] = new Array(ui), li = Wi < ei / 2 ? Wi : Wi + 1, Gi = 1; Gi <= ui; Gi++) {
              var Ii = li % Math.pow(Ui, Gi);
              mi[Gi - 1] = Ii / Math.pow(Ui, Gi - 1) - ii, li -= Ii
            }
          return Ri
        }
      },
      66114: (ii, ui, Ui) => {
        var ei = Ui(66116),
          Ri = Ui(66124),
          Wi = "undefined" !== typeof Float64Array;

        function mi(ii, ui) {
          return ii[0] - ui[0]
        }

        function li() {
          var ii, ui = this.stride,
            Ui = new Array(ui.length);
          for (ii = 0; ii < Ui.length; ++ii) Ui[ii] = [Math.abs(ui[ii]), ii];
          Ui.sort(mi);
          var ei = new Array(Ui.length);
          for (ii = 0; ii < ei.length; ++ii) ei[ii] = Ui[ii][1];
          return ei
        }

        function Gi(ii, ui) {
          var Ui = ["View", ui, "d", ii].join("");
          ui < 0 && (Ui = "View_Nil" + ii);
          var Ri = "generic" === ii;
          if (-1 === ui) {
            var Wi = "function " + Ui + "(a){this.data=a;};var proto=" + Ui + ".prototype;proto.dtype='" + ii + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + Ui + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + Ui + "(a){return new " + Ui + "(a);}";
            return new Function(Wi)()
          }
          if (0 === ui) {
            Wi = "function " + Ui + "(a,d) {this.data = a;this.offset = d};var proto=" + Ui + ".prototype;proto.dtype='" + ii + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + Ui + "_copy() {return new " + Ui + "(this.data,this.offset)};proto.pick=function " + Ui + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + Ui + "_get(){return " + (Ri ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + Ui + "_set(v){return " + (Ri ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + Ui + "(a,b,c,d){return new " + Ui + "(a,d)}";
            return new Function("TrivialArray", Wi)(Ii[ii][0])
          }
          Wi = ["'use strict'"];
          var mi = ei(ui),
            Gi = mi.map((function(ii) {
              return "i" + ii
            })),
            vi = "this.offset+" + mi.map((function(ii) {
              return "this.stride[" + ii + "]*i" + ii
            })).join("+"),
            Si = mi.map((function(ii) {
              return "b" + ii
            })).join(","),
            Pi = mi.map((function(ii) {
              return "c" + ii
            })).join(",");
          Wi.push("function " + Ui + "(a," + Si + "," + Pi + ",d){this.data=a", "this.shape=[" + Si + "]", "this.stride=[" + Pi + "]", "this.offset=d|0}", "var proto=" + Ui + ".prototype", "proto.dtype='" + ii + "'", "proto.dimension=" + ui), Wi.push("Object.defineProperty(proto,'size',{get:function " + Ui + "_size(){return " + mi.map((function(ii) {
            return "this.shape[" + ii + "]"
          })).join("*"), "}})"), 1 === ui ? Wi.push("proto.order=[0]") : (Wi.push("Object.defineProperty(proto,'order',{get:"), ui < 4 ? (Wi.push("function " + Ui + "_order(){"), 2 === ui ? Wi.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === ui && Wi.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : Wi.push("ORDER})")), Wi.push("proto.set=function " + Ui + "_set(" + Gi.join(",") + ",v){"), Ri ? Wi.push("return this.data.set(" + vi + ",v)}") : Wi.push("return this.data[" + vi + "]=v}"), Wi.push("proto.get=function " + Ui + "_get(" + Gi.join(",") + "){"), Ri ? Wi.push("return this.data.get(" + vi + ")}") : Wi.push("return this.data[" + vi + "]}"), Wi.push("proto.index=function " + Ui + "_index(", Gi.join(), "){return " + vi + "}"), Wi.push("proto.hi=function " + Ui + "_hi(" + Gi.join(",") + "){return new " + Ui + "(this.data," + mi.map((function(ii) {
            return ["(typeof i", ii, "!=='number'||i", ii, "<0)?this.shape[", ii, "]:i", ii, "|0"].join("")
          })).join(",") + "," + mi.map((function(ii) {
            return "this.stride[" + ii + "]"
          })).join(",") + ",this.offset)}");
          var Di = mi.map((function(ii) {
              return "a" + ii + "=this.shape[" + ii + "]"
            })),
            Zi = mi.map((function(ii) {
              return "c" + ii + "=this.stride[" + ii + "]"
            }));
          Wi.push("proto.lo=function " + Ui + "_lo(" + Gi.join(",") + "){var b=this.offset,d=0," + Di.join(",") + "," + Zi.join(","));
          for (var Xi = 0; Xi < ui; ++Xi) Wi.push("if(typeof i" + Xi + "==='number'&&i" + Xi + ">=0){d=i" + Xi + "|0;b+=c" + Xi + "*d;a" + Xi + "-=d}");
          Wi.push("return new " + Ui + "(this.data," + mi.map((function(ii) {
            return "a" + ii
          })).join(",") + "," + mi.map((function(ii) {
            return "c" + ii
          })).join(",") + ",b)}"), Wi.push("proto.step=function " + Ui + "_step(" + Gi.join(",") + "){var " + mi.map((function(ii) {
            return "a" + ii + "=this.shape[" + ii + "]"
          })).join(",") + "," + mi.map((function(ii) {
            return "b" + ii + "=this.stride[" + ii + "]"
          })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
          for (Xi = 0; Xi < ui; ++Xi) Wi.push("if(typeof i" + Xi + "==='number'){d=i" + Xi + "|0;if(d<0){c+=b" + Xi + "*(a" + Xi + "-1);a" + Xi + "=ceil(-a" + Xi + "/d)}else{a" + Xi + "=ceil(a" + Xi + "/d)}b" + Xi + "*=d}");
          Wi.push("return new " + Ui + "(this.data," + mi.map((function(ii) {
            return "a" + ii
          })).join(",") + "," + mi.map((function(ii) {
            return "b" + ii
          })).join(",") + ",c)}");
          var Qi = new Array(ui),
            zi = new Array(ui);
          for (Xi = 0; Xi < ui; ++Xi) Qi[Xi] = "a[i" + Xi + "]", zi[Xi] = "b[i" + Xi + "]";
          Wi.push("proto.transpose=function " + Ui + "_transpose(" + Gi + "){" + Gi.map((function(ii, ui) {
            return ii + "=(" + ii + "===undefined?" + ui + ":" + ii + "|0)"
          })).join(";"), "var a=this.shape,b=this.stride;return new " + Ui + "(this.data," + Qi.join(",") + "," + zi.join(",") + ",this.offset)}"), Wi.push("proto.pick=function " + Ui + "_pick(" + Gi + "){var a=[],b=[],c=this.offset");
          for (Xi = 0; Xi < ui; ++Xi) Wi.push("if(typeof i" + Xi + "==='number'&&i" + Xi + ">=0){c=(c+this.stride[" + Xi + "]*i" + Xi + ")|0}else{a.push(this.shape[" + Xi + "]);b.push(this.stride[" + Xi + "])}");
          return Wi.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), Wi.push("return function construct_" + Ui + "(data,shape,stride,offset){return new " + Ui + "(data," + mi.map((function(ii) {
            return "shape[" + ii + "]"
          })).join(",") + "," + mi.map((function(ii) {
            return "stride[" + ii + "]"
          })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", Wi.join("\n"))(Ii[ii], li)
        }
        var Ii = {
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
        ii.exports = function(ii, ui, Ui, ei) {
          if (void 0 === ii) return (0, Ii.array[0])([]);
          "number" === typeof ii && (ii = [ii]), void 0 === ui && (ui = [ii.length]);
          var mi = ui.length;
          if (void 0 === Ui) {
            Ui = new Array(mi);
            for (var li = mi - 1, vi = 1; li >= 0; --li) Ui[li] = vi, vi *= ui[li]
          }
          if (void 0 === ei) {
            ei = 0;
            for (li = 0; li < mi; ++li) Ui[li] < 0 && (ei -= (ui[li] - 1) * Ui[li])
          }
          for (var Si = function(ii) {
              if (Ri(ii)) return "buffer";
              if (Wi) switch (Object.prototype.toString.call(ii)) {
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
              return Array.isArray(ii) ? "array" : "generic"
            }(ii), Pi = Ii[Si]; Pi.length <= mi + 1;) Pi.push(Gi(Si, Pi.length - 1));
          return (0, Pi[mi + 1])(ii, ui, Ui, ei)
        }
      },
      66202: (ii, ui, Ui) => {
        var ei = Ui(66211).integer,
          Ri = Ui(66216),
          Wi = Ui(66222);

        function mi(ii, ui) {
          for (var Ui = 0, ei = 0; ei < ii.length; ei++) Ui += Math.pow(ii[ei] - ui[ei], 2);
          return Ui
        }

        function li(ii, ui) {
          if ("function" === typeof ii.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the fixed density implementation with a distanceFunction");
          this.shape = ii.shape, this.minDistance = ii.minDistance, this.maxDistance = ii.maxDistance || 2 * ii.minDistance, this.maxTries = Math.ceil(Math.max(1, ii.tries || 30)), this.rng = ui || Math.random, this.dimension = this.shape.length, this.squaredMinDistance = this.minDistance * this.minDistance, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.minDistance / Math.sqrt(this.dimension), this.neighbourhood = Wi(this.dimension), this.currentPoint = null, this.processList = [], this.samplePoints = [], this.gridShape = [];
          for (var Ui = 0; Ui < this.dimension; Ui++) this.gridShape.push(Math.ceil(this.shape[Ui] / this.cellSize));
          this.grid = ei(this.gridShape)
        }
        li.prototype.shape = null, li.prototype.dimension = null, li.prototype.minDistance = null, li.prototype.maxDistance = null, li.prototype.minDistancePlusEpsilon = null, li.prototype.squaredMinDistance = null, li.prototype.deltaDistance = null, li.prototype.cellSize = null, li.prototype.maxTries = null, li.prototype.rng = null, li.prototype.neighbourhood = null, li.prototype.currentPoint = null, li.prototype.processList = null, li.prototype.samplePoints = null, li.prototype.gridShape = null, li.prototype.grid = null, li.prototype.addRandomPoint = function() {
          for (var ii = new Array(this.dimension), ui = 0; ui < this.dimension; ui++) ii[ui] = this.rng() * this.shape[ui];
          return this.directAddPoint(ii)
        }, li.prototype.addPoint = function(ii) {
          var ui, Ui = !0;
          if (ii.length === this.dimension)
            for (ui = 0; ui < this.dimension && Ui; ui++) Ui = ii[ui] >= 0 && ii[ui] <= this.shape[ui];
          else Ui = !1;
          return Ui ? this.directAddPoint(ii) : null
        }, li.prototype.directAddPoint = function(ii) {
          var ui, Ui = 0,
            ei = this.grid.stride;
          for (this.processList.push(ii), this.samplePoints.push(ii), ui = 0; ui < this.dimension; ui++) Ui += (ii[ui] / this.cellSize | 0) * ei[ui];
          return this.grid.data[Ui] = this.samplePoints.length, ii
        }, li.prototype.inNeighbourhood = function(ii) {
          var ui, Ui, ei, Ri, Wi = this.dimension,
            li = this.grid.stride;
          for (ui = 0; ui < this.neighbourhood.length; ui++) {
            for (Ui = 0, ei = 0; ei < Wi; ei++) {
              if ((Ri = (ii[ei] / this.cellSize | 0) + this.neighbourhood[ui][ei]) < 0 || Ri >= this.gridShape[ei]) {
                Ui = -1;
                break
              }
              Ui += Ri * li[ei]
            }
            if (-1 !== Ui && 0 !== this.grid.data[Ui] && mi(ii, this.samplePoints[this.grid.data[Ui] - 1]) < this.squaredMinDistance) return !0
          }
          return !1
        }, li.prototype.next = function() {
          for (var ii, ui, Ui, ei, Wi, mi, li; this.processList.length > 0;) {
            for (null === this.currentPoint && (this.currentPoint = this.processList.shift()), ei = this.currentPoint, ii = 0; ii < this.maxTries; ii++) {
              for (mi = !0, Ui = this.minDistancePlusEpsilon + this.deltaDistance * this.rng(), 2 === this.dimension ? (ui = this.rng() * Math.PI * 2, Wi = [Math.cos(ui), Math.sin(ui)]) : Wi = Ri(this.dimension, this.rng), li = 0; mi && li < this.dimension; li++) Wi[li] = ei[li] + Wi[li] * Ui, mi = Wi[li] >= 0 && Wi[li] < this.shape[li];
              if (mi && !this.inNeighbourhood(Wi)) return this.directAddPoint(Wi)
            }
            ii === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, li.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, li.prototype.getAllPoints = function() {
          return this.samplePoints
        }, li.prototype.getAllPointsWithDistance = function() {
          throw new Error("PoissonDiskSampling: getAllPointsWithDistance() is not available in fixed-density implementation")
        }, li.prototype.reset = function() {
          var ii = this.grid.data,
            ui = 0;
          for (ui = 0; ui < ii.length; ui++) ii[ui] = 0;
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, ii.exports = li
      },
      66231: (ii, ui, Ui) => {
        var ei = Ui(66211).array,
          Ri = Ui(66216),
          Wi = Ui(66222);

        function mi(ii, ui) {
          for (var Ui = 0, ei = 0; ei < ii.length; ei++) Ui += Math.pow(ii[ei] - ui[ei], 2);
          return Math.sqrt(Ui)
        }

        function li(ii, ui) {
          if ("function" !== typeof ii.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the variable density implementation without a distanceFunction");
          this.shape = ii.shape, this.minDistance = ii.minDistance, this.maxDistance = ii.maxDistance || 2 * ii.minDistance, this.maxTries = Math.ceil(Math.max(1, ii.tries || 30)), this.distanceFunction = ii.distanceFunction, this.bias = Math.max(0, Math.min(1, ii.bias || 0)), this.rng = ui || Math.random, this.dimension = this.shape.length, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.maxDistance / Math.sqrt(this.dimension), this.neighbourhood = Wi(this.dimension), this.currentPoint = null, this.currentDistance = 0, this.processList = [], this.samplePoints = [], this.sampleDistance = [], this.gridShape = [];
          for (var Ui = 0; Ui < this.dimension; Ui++) this.gridShape.push(Math.ceil(this.shape[Ui] / this.cellSize));
          this.grid = ei(this.gridShape)
        }
        li.prototype.shape = null, li.prototype.dimension = null, li.prototype.minDistance = null, li.prototype.maxDistance = null, li.prototype.minDistancePlusEpsilon = null, li.prototype.deltaDistance = null, li.prototype.cellSize = null, li.prototype.maxTries = null, li.prototype.distanceFunction = null, li.prototype.bias = null, li.prototype.rng = null, li.prototype.neighbourhood = null, li.prototype.currentPoint = null, li.prototype.currentDistance = null, li.prototype.processList = null, li.prototype.samplePoints = null, li.prototype.sampleDistance = null, li.prototype.gridShape = null, li.prototype.grid = null, li.prototype.addRandomPoint = function() {
          for (var ii = new Array(this.dimension), ui = 0; ui < this.dimension; ui++) ii[ui] = this.rng() * this.shape[ui];
          return this.directAddPoint(ii)
        }, li.prototype.addPoint = function(ii) {
          var ui, Ui = !0;
          if (ii.length === this.dimension)
            for (ui = 0; ui < this.dimension && Ui; ui++) Ui = ii[ui] >= 0 && ii[ui] <= this.shape[ui];
          else Ui = !1;
          return Ui ? this.directAddPoint(ii) : null
        }, li.prototype.directAddPoint = function(ii) {
          var ui, Ui = 0,
            ei = this.grid.stride,
            Ri = this.samplePoints.length;
          for (this.processList.push(Ri), this.samplePoints.push(ii), this.sampleDistance.push(this.distanceFunction(ii)), ui = 0; ui < this.dimension; ui++) Ui += (ii[ui] / this.cellSize | 0) * ei[ui];
          return this.grid.data[Ui].push(Ri), ii
        }, li.prototype.inNeighbourhood = function(ii) {
          var ui, Ui, ei, Ri, Wi, li, Gi = this.dimension,
            Ii = this.grid.stride,
            vi = this.distanceFunction(ii);
          for (ui = 0; ui < this.neighbourhood.length; ui++) {
            for (Ui = 0, ei = 0; ei < Gi; ei++) {
              if ((Ri = (ii[ei] / this.cellSize | 0) + this.neighbourhood[ui][ei]) < 0 || Ri >= this.gridShape[ei]) {
                Ui = -1;
                break
              }
              Ui += Ri * Ii[ei]
            }
            if (-1 !== Ui && this.grid.data[Ui].length > 0)
              for (var Si = 0; Si < this.grid.data[Ui].length; Si++) {
                Wi = this.samplePoints[this.grid.data[Ui][Si]], li = this.sampleDistance[this.grid.data[Ui][Si]];
                var Pi = Math.min(li, vi),
                  Di = Pi + (Math.max(li, vi) - Pi) * this.bias;
                if (mi(ii, Wi) < this.minDistance + this.deltaDistance * Di) return !0
              }
          }
          return !1
        }, li.prototype.next = function() {
          for (var ii, ui, Ui, ei, Wi, mi, li, Gi; this.processList.length > 0;) {
            if (null === this.currentPoint) {
              var Ii = this.processList.shift();
              this.currentPoint = this.samplePoints[Ii], this.currentDistance = this.sampleDistance[Ii]
            }
            for (ei = this.currentPoint, Wi = this.currentDistance, ii = 0; ii < this.maxTries; ii++) {
              for (li = !0, Ui = this.minDistancePlusEpsilon + this.deltaDistance * (Wi + (1 - Wi) * this.bias), 2 === this.dimension ? (ui = this.rng() * Math.PI * 2, mi = [Math.cos(ui), Math.sin(ui)]) : mi = Ri(this.dimension, this.rng), Gi = 0; li && Gi < this.dimension; Gi++) mi[Gi] = ei[Gi] + mi[Gi] * Ui, li = mi[Gi] >= 0 && mi[Gi] < this.shape[Gi];
              if (li && !this.inNeighbourhood(mi)) return this.directAddPoint(mi)
            }
            ii === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, li.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, li.prototype.getAllPoints = function() {
          return this.samplePoints
        }, li.prototype.getAllPointsWithDistance = function() {
          var ii, ui = new Array(this.samplePoints.length),
            Ui = 0,
            ei = 0;
          for (Ui = 0; Ui < this.samplePoints.length; Ui++) {
            for (ii = new Array(this.dimension + 1), ei = 0; ei < this.dimension; ei++) ii[ei] = this.samplePoints[Ui][ei];
            ii[this.dimension] = this.sampleDistance[Ui], ui[Ui] = ii
          }
          return ui
        }, li.prototype.reset = function() {
          var ii = this.grid.data,
            ui = 0;
          for (ui = 0; ui < ii.length; ui++) ii[ui] = [];
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, ii.exports = li
      },
      66222: (ii, ui, Ui) => {
        var ei = Ui(66229);
        var Ri = {};
        ii.exports = function(ii) {
          return Ri[ii] || (Ri[ii] = function(ii) {
            var ui, Ui = ei(2, ii),
              Ri = [];
            for (Ui = Ui.filter((function(ui) {
                for (var Ui = 0, ei = 0; ei < ii; ei++) Ui += Math.pow(Math.max(0, Math.abs(ui[ei]) - 1), 2);
                return Ui < ii
              })), ui = 0; ui < ii; ui++) Ri.push(0);
            return Ui.push(Ri), Ui.sort((function(ui, Ui) {
              var ei, Ri = 0,
                Wi = 0;
              for (ei = 0; ei < ii; ei++) Ri += Math.pow(ui[ei], 2), Wi += Math.pow(Ui[ei], 2);
              return Ri < Wi ? -1 : Ri > Wi ? 1 : 0
            })), Ui
          }(ii)), Ri[ii]
        }
      },
      66199: (ii, ui, Ui) => {
        var ei = Ui(66202),
          Ri = Ui(66231);

        function Wi(ii, ui) {
          this.shape = ii.shape, "function" === typeof ii.distanceFunction ? this.implementation = new Ri(ii, ui) : this.implementation = new ei(ii, ui)
        }
        Wi.prototype.implementation = null, Wi.prototype.addRandomPoint = function() {
          return this.implementation.addRandomPoint()
        }, Wi.prototype.addPoint = function(ii) {
          return this.implementation.addPoint(ii)
        }, Wi.prototype.next = function() {
          return this.implementation.next()
        }, Wi.prototype.fill = function() {
          return this.implementation.fill()
        }, Wi.prototype.getAllPoints = function() {
          return this.implementation.getAllPoints()
        }, Wi.prototype.getAllPointsWithDistance = function() {
          return this.implementation.getAllPointsWithDistance()
        }, Wi.prototype.reset = function() {
          this.implementation.reset()
        }, ii.exports = Wi
      },
      66216: ii => {
        ii.exports = function(ii, ui) {
          var Ui, ei, Ri, Wi, mi, li = new Array(ii),
            Gi = Math.floor(ii / 2) << 1,
            Ii = 0;
          for (mi = 0; mi < Gi; mi += 2) Ui = -2 * Math.log(ui()), ei = Math.sqrt(Ui), Ri = 2 * Math.PI * ui(), Ii += Ui, li[mi] = ei * Math.cos(Ri), li[mi + 1] = ei * Math.sin(Ri);
          if (ii % 2) {
            var vi = Math.sqrt(-2 * Math.log(ui())) * Math.cos(2 * Math.PI * ui());
            li[ii - 1] = vi, Ii += Math.pow(vi, 2)
          }
          for (Wi = 1 / Math.sqrt(Ii), mi = 0; mi < ii; ++mi) li[mi] *= Wi;
          return li
        }
      },
      66211: ii => {
        ii.exports = {
          integer: function(ii) {
            var ui, Ui = ii.length,
              ei = 1,
              Ri = new Array(Ui);
            for (ui = Ui; ui > 0; ui--) Ri[ui - 1] = ei, ei *= ii[ui - 1];
            return {
              stride: Ri,
              data: new Uint32Array(ei)
            }
          },
          array: function(ii) {
            var ui, Ui, ei = ii.length,
              Ri = 1,
              Wi = new Array(ei),
              mi = [];
            for (ui = ei; ui > 0; ui--) Wi[ui - 1] = Ri, Ri *= ii[ui - 1];
            for (Ui = 0; Ui < Ri; Ui++) mi.push([]);
            return {
              stride: Wi,
              data: mi
            }
          }
        }
      },
      43226: (ii, ui, Ui) => {
        var ei = Ui(43229);

        function Ri(ii) {
          for (var ui, Ui, Ri = 0, Wi = ii.length, mi = 0; mi < ii.length;) {
            for (ui = ii[mi], Ui = 0; mi < Wi && ii[mi] === ui;) ++mi, ++Ui;
            Ri += ei.log2(Ui) / 7 | 0, Ri += ei.log2(ui >>> 0) / 7 | 0, Ri += 2
          }
          return Ri
        }
        ui.size = Ri, ui.encode = function(ii, ui) {
          ui || (ui = new Uint8Array(Ri(ii)));
          for (var Ui, ei, Wi = 0, mi = ui.length, li = 0; li < ii.length;) {
            for (Ui = ii[li], ei = 0; li < ii.length && ii[li] === Ui;) ++li, ++ei;
            for (; Wi < mi && ei >= 128;) ui[Wi++] = 128 + (127 & ei), ei >>>= 7;
            if (Wi >= mi) throw new Error("RLE buffer overflow");
            for (ui[Wi++] = ei, Ui >>>= 0; Wi < mi && Ui >= 128;) ui[Wi++] = 128 + (127 & Ui), Ui >>>= 7;
            if (Wi >= mi) throw new Error("RLE buffer overflow");
            ui[Wi++] = Ui
          }
          return ui
        }, ui.decode = function(ii, ui) {
          for (var Ui, ei, Ri, Wi, mi = ui.length, li = ii.length, Gi = 0, Ii = 0; Ii < li;) {
            for (Ui = 0, ei = 0; Ii < li && ii[Ii] >= 128;) Ui += (127 & ii[Ii++]) << ei, ei += 7;
            if (Ui += ii[Ii++] << ei, Ii >= li) throw new Error("RLE buffer underrun");
            if (Gi + Ui > mi) throw new Error("Chunk buffer overflow");
            for (Ri = 0, ei = 0; Ii < li && ii[Ii] >= 128;) Ri += (127 & ii[Ii++]) << ei, ei += 7;
            if (Ii >= li) throw new Error("RLE buffer underrun");
            for (Ri += ii[Ii++] << ei, Wi = 0; Wi < Ui; ++Wi) ui[Gi++] = Ri
          }
          return ui
        }
      },
      43229: (ii, ui) => {
        function Ui(ii) {
          var ui = 32;
          return (ii &= -ii) && ui--, 65535 & ii && (ui -= 16), 16711935 & ii && (ui -= 8), 252645135 & ii && (ui -= 4), 858993459 & ii && (ui -= 2), 1431655765 & ii && (ui -= 1), ui
        }
        ui.INT_BITS = 32, ui.INT_MAX = 2147483647, ui.INT_MIN = -1 << 31, ui.sign = function(ii) {
          return (ii > 0) - (ii < 0)
        }, ui.abs = function(ii) {
          var ui = ii >> 31;
          return (ii ^ ui) - ui
        }, ui.min = function(ii, ui) {
          return ui ^ (ii ^ ui) & -(ii < ui)
        }, ui.max = function(ii, ui) {
          return ii ^ (ii ^ ui) & -(ii < ui)
        }, ui.isPow2 = function(ii) {
          return !(ii & ii - 1) && !!ii
        }, ui.log2 = function(ii) {
          var ui, Ui;
          return ui = (ii > 65535) << 4, ui |= Ui = ((ii >>>= ui) > 255) << 3, ui |= Ui = ((ii >>>= Ui) > 15) << 2, (ui |= Ui = ((ii >>>= Ui) > 3) << 1) | (ii >>>= Ui) >> 1
        }, ui.log10 = function(ii) {
          return ii >= 1e9 ? 9 : ii >= 1e8 ? 8 : ii >= 1e7 ? 7 : ii >= 1e6 ? 6 : ii >= 1e5 ? 5 : ii >= 1e4 ? 4 : ii >= 1e3 ? 3 : ii >= 100 ? 2 : ii >= 10 ? 1 : 0
        }, ui.popCount = function(ii) {
          return 16843009 * ((ii = (858993459 & (ii -= ii >>> 1 & 1431655765)) + (ii >>> 2 & 858993459)) + (ii >>> 4) & 252645135) >>> 24
        }, ui.countTrailingZeros = Ui, ui.nextPow2 = function(ii) {
          return ii += 0 === ii, --ii, ii |= ii >>> 1, ii |= ii >>> 2, ii |= ii >>> 4, ii |= ii >>> 8, (ii |= ii >>> 16) + 1
        }, ui.prevPow2 = function(ii) {
          return ii |= ii >>> 1, ii |= ii >>> 2, ii |= ii >>> 4, ii |= ii >>> 8, (ii |= ii >>> 16) - (ii >>> 1)
        }, ui.parity = function(ii) {
          return ii ^= ii >>> 16, ii ^= ii >>> 8, ii ^= ii >>> 4, 27030 >>> (ii &= 15) & 1
        };
        var ei = new Array(256);
        ! function(ii) {
          for (var ui = 0; ui < 256; ++ui) {
            var Ui = ui,
              ei = ui,
              Ri = 7;
            for (Ui >>>= 1; Ui; Ui >>>= 1) ei <<= 1, ei |= 1 & Ui, --Ri;
            ii[ui] = ei << Ri & 255
          }
        }(ei), ui.reverse = function(ii) {
          return ei[255 & ii] << 24 | ei[ii >>> 8 & 255] << 16 | ei[ii >>> 16 & 255] << 8 | ei[ii >>> 24 & 255]
        }, ui.interleave2 = function(ii, ui) {
          return (ii = 1431655765 & ((ii = 858993459 & ((ii = 252645135 & ((ii = 16711935 & ((ii &= 65535) | ii << 8)) | ii << 4)) | ii << 2)) | ii << 1)) | (ui = 1431655765 & ((ui = 858993459 & ((ui = 252645135 & ((ui = 16711935 & ((ui &= 65535) | ui << 8)) | ui << 4)) | ui << 2)) | ui << 1)) << 1
        }, ui.deinterleave2 = function(ii, ui) {
          return (ii = 65535 & ((ii = 16711935 & ((ii = 252645135 & ((ii = 858993459 & ((ii = ii >>> ui & 1431655765) | ii >>> 1)) | ii >>> 2)) | ii >>> 4)) | ii >>> 16)) << 16 >> 16
        }, ui.interleave3 = function(ii, ui, Ui) {
          return ii = 1227133513 & ((ii = 3272356035 & ((ii = 251719695 & ((ii = 4278190335 & ((ii &= 1023) | ii << 16)) | ii << 8)) | ii << 4)) | ii << 2), (ii |= (ui = 1227133513 & ((ui = 3272356035 & ((ui = 251719695 & ((ui = 4278190335 & ((ui &= 1023) | ui << 16)) | ui << 8)) | ui << 4)) | ui << 2)) << 1) | (Ui = 1227133513 & ((Ui = 3272356035 & ((Ui = 251719695 & ((Ui = 4278190335 & ((Ui &= 1023) | Ui << 16)) | Ui << 8)) | Ui << 4)) | Ui << 2)) << 2
        }, ui.deinterleave3 = function(ii, ui) {
          return (ii = 1023 & ((ii = 4278190335 & ((ii = 251719695 & ((ii = 3272356035 & ((ii = ii >>> ui & 1227133513) | ii >>> 2)) | ii >>> 4)) | ii >>> 8)) | ii >>> 16)) << 22 >> 22
        }, ui.nextCombination = function(ii) {
          var ui = ii | ii - 1;
          return ui + 1 | (~ui & -~ui) - 1 >>> Ui(ii) + 1
        }
      },
      762: ii => {
        function ui(ii) {
          var ui = new Error("Cannot find module '" + ii + "'");
          throw ui.code = "MODULE_NOT_FOUND", ui
        }
        ui.keys = () => [], ui.resolve = ui, ui.id = 762, ii.exports = ui
      }
    },
    ui = {};

  function Ui(ei) {
    var Ri = ui[ei];
    if (void 0 !== Ri) return Ri.exports;
    var Wi = ui[ei] = {
      exports: {}
    };
    return ii[ei](Wi, Wi.exports, Ui), Wi.exports
  }
  Ui.m = ii, Ui.n = ii => {
    var ui = ii && ii.__esModule ? () => ii.default : () => ii;
    return Ui.d(ui, {
      a: ui
    }), ui
  }, Ui.d = (ii, ui) => {
    for (var ei in ui) Ui.o(ui, ei) && !Ui.o(ii, ei) && Object.defineProperty(ii, ei, {
      enumerable: !0,
      get: ui[ei]
    })
  }, Ui.f = {}, Ui.e = ii => Promise.all(Object.keys(Ui.f).reduce(((ui, ei) => (Ui.f[ei](ii, ui), ui)), [])), Ui.u = ii => "static/js/4rici8." + (96 === ii ? "worldgenTables" : ii) + "." + {
    96: "f389ce6c",
    100: "7265735a",
    101: "1dd7d50f",
    102: "2383ebf4",
    103: "b46a1dd6",
    104: "c4a44b10"
  } [ii] + ".chunk.js", Ui.miniCssF = ii => {}, Ui.o = (ii, ui) => Object.prototype.hasOwnProperty.call(ii, ui), Ui.r = ii => {
    "undefined" !== typeof Symbol && Symbol.toStringTag && Object.defineProperty(ii, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty(ii, "__esModule", {
      value: !0
    })
  }, Ui.j = 97, Ui.p = "/", (() => {
    var ii = Ui.u,
      ui = Ui.e,
      ei = {},
      Ri = {};
    Ui.u = function(ui) {
      return ii(ui) + (ei.hasOwnProperty(ui) ? "?" + ei[ui] : "")
    }, Ui.e = function(Wi) {
      return ui(Wi).catch((function(ui) {
        var mi = Ri.hasOwnProperty(Wi) ? Ri[Wi] : 4;
        if (mi < 1) {
          var li = ii(Wi);
          if (ui.message = "Loading chunk " + Wi + " failed after 4 retries.\n(" + li + ")", ui.request = li, ei[Wi] = "cache-bust=" + Date.now(), setTimeout((function() {
              delete Ri[Wi]
            }), 0), "CSS_CHUNK_LOAD_FAILED" === ui.code) {
            var Gi = Ui.miniCssF(Wi);
            ui.message = ui.message.replace("Loading chunk", "Loading CSS chunk").replace(li, Gi), ui.request = Gi, "function" === typeof reportError ? reportError(ui) : console.error(ui);
            var Ii = [];
            return Ui.f.j(Wi, Ii), Promise.all(Ii)
          }
          throw ui
        }
        return new Promise((function(ii) {
          var ui = 4 - mi + 1;
          setTimeout((function() {
            var ui = "cache-bust=" + Date.now();
            ei[Wi] = ui, Ri[Wi] = mi - 1, ii(Ui.e(Wi))
          }), function(ii) {
            return 500 * Math.pow(2, ii)
          }(ui))
        }))
      }))
    }
  })(), (() => {
    var ii = {
        97: 0
      },
      ui = ui => {
        var ei, Ri, Wi = ui.ids,
          mi = ui.modules,
          li = ui.runtime,
          Gi = 0;
        for (ei in mi) Ui.o(mi, ei) && (Ui.m[ei] = mi[ei]);
        for (li && li(Ui); Gi < Wi.length; Gi++) Ri = Wi[Gi], Ui.o(ii, Ri) && ii[Ri] && ii[Ri][0](), ii[Wi[Gi]] = 0
      };
    Ui.f.j = (ei, Ri) => {
      var Wi = Ui.o(ii, ei) ? ii[ei] : void 0;
      if (0 !== Wi)
        if (Wi) Ri.push(Wi[1]);
        else {
          var mi = import("../../" + Ui.u(ei)).then(ui, (ui => {
            throw 0 !== ii[ei] && (ii[ei] = void 0), ui
          }));
          mi = Promise.race([mi, new Promise((ui => Wi = ii[ei] = [ui]))]);
          Ri.push(Wi[1] = mi)
        }
    }
  })();
  var ei = {};

  function Ri(ii, ui, Ui) {
    ui in ii || Object.defineProperty(ii, ui, {
      value: Ui,
      writable: !0,
      configurable: !0
    })
  }

  function Wi(ii) {
    const ui = Math.trunc(ii) || 0,
      Ui = ui < 0 ? this.length + ui : ui;
    return Ui < 0 || Ui >= this.length ? void 0 : this[Ui]
  }

  function mi(ii, ui) {
    for (let Ui = this.length - 1; Ui >= 0; Ui--)
      if (ii.call(ui, this[Ui], Ui, this)) return Ui;
    return -1
  }

  function li(ii, ui) {
    const Ui = mi.call(this, ii, ui);
    return -1 === Ui ? void 0 : this[Ui]
  }
  Ui.r(ei), Ui.d(ei, {
    QP: () => Pi,
    zP: () => Di,
    Nu: () => Zi,
    default: () => Ku,
    initSync: () => yu,
    We: () => Xi,
    YP: () => Qi,
    dP: () => zi,
    sP: () => Yi,
    OP: () => di,
    tP: () => si,
    TP: () => Oi,
    qP: () => ti,
    hP: () => Ti,
    gP: () => qi,
    rP: () => gi,
    kP: () => ri,
    jP: () => ki,
    nP: () => ji,
    VP: () => ni,
    HP: () => Vi,
    EP: () => Hi,
    fP: () => Ei,
    yP: () => fi,
    cP: () => Ni,
    oP: () => yi,
    FP: () => Ki,
    xP: () => ci,
    aP: () => oi,
    AP: () => Fi,
    bP: () => xi,
    wP: () => ai,
    BP: () => Ai,
    pP: () => Mi,
    LP: () => bi,
    CP: () => Ji,
    iD: () => wi,
    uD: () => Bi,
    UD: () => Li,
    eD: () => Ci,
    RD: () => iu,
    WD: () => uu,
    mD: () => Uu,
    lD: () => eu,
    vD: () => Ru,
    PD: () => Wu
  }), Ri(Object, "hasOwn", ((ii, ui) => Object.prototype.hasOwnProperty.call(ii, ui)));
  const Gi = Object.getPrototypeOf(Uint8Array.prototype);
  for (const se of [Array.prototype, Gi]) Ri(se, "at", Wi), Ri(se, "findLast", li), Ri(se, "findLastIndex", mi);
  Ri(String.prototype, "at", Wi), Ri(String.prototype, "toWellFormed", (function() {
    return String(this).replace(/[\uD800-\uDFFF]/gu, "\ufffd")
  }));
  var Ii = Ui(66114),
    vi = Ui.n(Ii);

  function Si(ii, ui, Ui) {
    const ei = function(ii) {
      return ii instanceof WebAssembly.RuntimeError ? /unreachable/i.test(ii.message) ? "unreachable" : /out of bounds/i.test(ii.message) ? "out_of_bounds" : "runtime_error" : (ii instanceof RangeError || ii instanceof Error && "InternalError" === ii.name) && /call stack|recursion/i.test(ii.message) ? "stack_overflow" : "js_error"
    }(ii);
    if ("unreachable" !== ei) return {
      kind: ei,
      panic: null,
      refusedBytes: 0
    };
    const Ri = ui(),
      Wi = Ui();
    return {
      kind: ei,
      panic: Wi > 0 ? null : Ri,
      refusedBytes: Wi
    }
  }
  class Pi {
    __destroy_into_raw() {
      const ii = this.__wbg_ptr;
      return this.__wbg_ptr = 0, lu.unregister(this), ii
    }
    free() {
      const ii = this.__destroy_into_raw();
      Eu.FIQ7(ii, 0)
    }
    encode(ii) {
      const ui = qu(ii, Eu.seLY, Eu.QaIP),
        Ui = fu;
      Eu.rDSo(this.__wbg_ptr, ui, Ui)
    }
    zD() {
      return Eu.Bhoc(this.__wbg_ptr) >>> 0
    }
    constructor() {
      const ii = Eu.VbuZ();
      return this.__wbg_ptr = ii, lu.register(this, this.__wbg_ptr, this), this
    }
    YD() {
      return Eu.U89N(this.__wbg_ptr) >>> 0
    }
    dD() {
      return Eu.V3KE(this.__wbg_ptr) >>> 0
    }
    QD() {
      return Eu.cwyE(this.__wbg_ptr) >>> 0
    }
  }
  Symbol.dispose && (Pi.prototype[Symbol.dispose] = Pi.prototype.free);
  class Di {
    __destroy_into_raw() {
      const ii = this.__wbg_ptr;
      return this.__wbg_ptr = 0, Gu.unregister(this), ii
    }
    free() {
      const ii = this.__destroy_into_raw();
      Eu.hJNI(ii, 0)
    }
    init(ii) {
      return Eu.Stwd(this.__wbg_ptr, ii) >>> 0
    }
    sD(ii) {
      return Eu.FR8V(this.__wbg_ptr, ii) >>> 0
    }
    constructor(ii) {
      const ui = Eu.uQBz(void 0 === (Ui = ii) || null === Ui ? Number.MAX_SAFE_INTEGER : ii >>> 0);
      var Ui;
      return this.__wbg_ptr = ui, Gu.register(this, this.__wbg_ptr, this), this
    }
    OD() {
      return Eu.ZpTy(this.__wbg_ptr) >>> 0
    }
    tD() {
      return Eu.dzxV(this.__wbg_ptr) >>> 0
    }
    run(ii) {
      return Eu.L2nT(this.__wbg_ptr, ii) >>> 0
    }
  }

  function Zi(ii, ui) {
    const Ui = qu(ii, Eu.seLY, Eu.QaIP),
      ei = fu,
      Ri = Eu.SlXv(Ui, ei, ui);
    if (Ri[1]) throw gu(Ri[0])
  }

  function Xi() {
    Eu.Vy7x()
  }

  function Qi() {
    return Eu.u73K() >>> 0
  }

  function zi(ii) {
    return 0 !== Eu.p4Wr(ii)
  }

  function Yi(ii) {
    return 0 !== Eu.NoZ1(ii)
  }

  function di(ii) {
    Eu.HmCv(ii)
  }

  function si() {
    return Eu.WUOI() >>> 0
  }

  function Oi() {
    return Eu.hSuU() >>> 0
  }

  function ti() {
    return 0 !== Eu.APv0()
  }

  function Ti() {
    return Eu.RVOr() >>> 0
  }

  function qi() {
    let ii, ui;
    try {
      const Ui = Eu.Zgw9();
      return ii = Ui[0], ui = Ui[1], Du(Ui[0], Ui[1])
    } finally {
      Eu.SMKn(ii, ui, 1)
    }
  }

  function gi(ii) {
    Eu.KQJi(Iu(ii))
  }

  function ri(ii) {
    const ui = Ou(ii, Eu.seLY),
      Ui = fu;
    return Eu.vrZv(ui, Ui) >>> 0
  }

  function ki(ii, ui, Ui) {
    return Eu.QY9e(ii, ui, Ui) >>> 0
  }

  function ji() {
    return Eu.ds9z() >>> 0
  }

  function ni(ii, ui, Ui, ei, Ri) {
    return Eu.BhNz(ii, ui, Ui, ei, Ri) >>> 0
  }

  function Vi() {
    return Eu.lvnv() >>> 0
  }

  function Hi() {
    return Eu.nXnv() >>> 0
  }

  function Ei(ii) {
    const ui = Tu(ii, Eu.seLY),
      Ui = fu;
    return Eu.RwdV(ui, Ui) >>> 0
  }

  function fi(ii, ui, Ui, ei) {
    return Eu.w8Gm(ii, ui, Ui, ei) >>> 0
  }

  function Ni(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi, Si, Pi) {
    const Di = Ou(ei, Eu.seLY),
      Zi = fu,
      Xi = Ou(Ri, Eu.seLY),
      Qi = fu,
      zi = Ou(Wi, Eu.seLY),
      Yi = fu,
      di = Ou(mi, Eu.seLY),
      si = fu,
      Oi = tu(li, Eu.seLY),
      ti = fu,
      Ti = Tu(Gi, Eu.seLY),
      qi = fu,
      gi = tu(Ii, Eu.seLY),
      ri = fu,
      ki = tu(vi, Eu.seLY),
      ji = fu;
    return Eu.sqdz(ii, ui, Ui, Di, Zi, Xi, Qi, zi, Yi, di, si, Oi, ti, Ti, qi, gi, ri, ki, ji, Si, Pi) >>> 0
  }

  function yi() {
    return Eu.cyo8() >>> 0
  }

  function Ki(ii, ui) {
    const Ui = Tu(ii, Eu.seLY),
      ei = fu,
      Ri = Ou(ui, Eu.seLY),
      Wi = fu;
    return Eu.k6Co(Ui, ei, Ri, Wi) >>> 0
  }

  function ci(ii, ui, Ui, ei, Ri) {
    return Eu.qPlp(ii, ui, Ui, ei, Ri) >>> 0
  }

  function oi() {
    return Eu.DB0q() >>> 0
  }

  function Fi(ii, ui, Ui, ei) {
    const Ri = Ou(ii, Eu.seLY),
      Wi = fu,
      mi = tu(ui, Eu.seLY),
      li = fu,
      Gi = Tu(Ui, Eu.seLY),
      Ii = fu,
      vi = Tu(ei, Eu.seLY),
      Si = fu;
    return Eu.XLxN(Ri, Wi, mi, li, Gi, Ii, vi, Si) >>> 0
  }

  function xi(ii, ui, Ui, ei, Ri, Wi, mi) {
    const li = Ou(ii, Eu.seLY),
      Gi = fu,
      Ii = tu(ui, Eu.seLY),
      vi = fu,
      Si = Tu(Ui, Eu.seLY),
      Pi = fu,
      Di = Tu(ei, Eu.seLY),
      Zi = fu,
      Xi = Tu(Ri, Eu.seLY),
      Qi = fu;
    return Eu.go3U(li, Gi, Ii, vi, Si, Pi, Di, Zi, Xi, Qi, Wi, mi) >>> 0
  }

  function ai(ii, ui, Ui) {
    return Eu.r5d7(ii, ui, Ui)
  }

  function Ai() {
    Eu.LqOA()
  }

  function Mi(ii, ui, Ui, ei, Ri) {
    const Wi = Ou(ii, Eu.seLY),
      mi = fu,
      li = Eu.vTzY(Wi, mi, ui, Ui, ei, Ri);
    let Gi;
    return 0 !== li[0] && (Gi = vu(li[0], li[1]).slice(), Eu.SMKn(li[0], 8 * li[1], 8)), Gi
  }

  function bi(ii, ui, Ui, ei, Ri, Wi, mi) {
    try {
      const li = Ou(ii, Eu.seLY),
        Gi = fu,
        Ii = Eu.DbGh(li, Gi, ui, Ui, ei, Ri, Wi, function(ii) {
          if (1 == hu) throw new Error("out of js stack");
          return du[--hu] = ii, hu
        }(mi));
      let vi;
      return 0 !== Ii[0] && (vi = vu(Ii[0], Ii[1]).slice(), Eu.SMKn(Ii[0], 8 * Ii[1], 8)), vi
    } finally {
      du[hu++] = void 0
    }
  }

  function Ji(ii, ui, Ui, ei, Ri, Wi, mi) {
    const li = Tu(ii, Eu.seLY),
      Gi = fu,
      Ii = Ou(ui, Eu.seLY),
      vi = fu,
      Si = Tu(ei, Eu.seLY),
      Pi = fu,
      Di = Ou(Ri, Eu.seLY),
      Zi = fu,
      Xi = Tu(Wi, Eu.seLY),
      Qi = fu,
      zi = Ou(mi, Eu.seLY),
      Yi = fu;
    return Eu.TFfN(li, Gi, Ii, vi, Ui, Si, Pi, Di, Zi, Xi, Qi, zi, Yi) >>> 0
  }

  function wi() {
    return Eu.q1Q2() >>> 0
  }

  function Bi() {
    return Eu.PEUm() >>> 0
  }

  function Li(ii, ui, Ui, ei) {
    return Eu.zNMn(ii, ui, Ui, ei) >>> 0
  }

  function Ci(ii, ui, Ui, ei, Ri, Wi) {
    return Eu.GPHR(ii, ui, Ui, ei, Ri, Wi) >>> 0
  }

  function iu() {
    return Eu.pbIn() >>> 0
  }

  function uu() {
    return Eu.Hqrb() >>> 0
  }

  function Uu() {
    return Eu.psmC() >>> 0
  }

  function eu() {
    return Eu.I2kJ() >>> 0
  }

  function Ru(ii, ui, Ui, ei) {
    return Eu.nFzD(ii, ui, Ui, ei) >>> 0
  }

  function Wu() {
    return Eu.VUv4() >>> 0
  }

  function mu() {
    return {
      __proto__: null,
      bWps: {
        __proto__: null,
        YdJV: function(ii, ui) {
          return Iu(Error(Du(ii, ui)))
        },
        IbUC: function(ii, ui) {
          throw new Error(Du(ii, ui))
        },
        FBX0: function(ii, ui, Ui, ei) {
          return Yu(ii).call(Yu(ui), Ui, ei)
        },
        gr11: function(ii) {
          Yu(ii).call()
        },
        fptj: function(ii, ui) {
          console.error(Du(ii, ui))
        },
        zFG8: function(ii) {
          gu(ii)
        }
      }
    }
  }
  Symbol.dispose && (Di.prototype[Symbol.dispose] = Di.prototype.free);
  const lu = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ii => Eu.FIQ7(ii, 1))),
    Gu = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ii => Eu.hJNI(ii, 1)));

  function Iu(ii) {
    su === du.length && du.push(du.length + 1);
    const ui = su;
    return su = du[ui], du[ui] = ii, ui
  }

  function vu(ii, ui) {
    return ii >>>= 0, Pu().subarray(ii / 8, ii / 8 + ui)
  }
  let Su = null;

  function Pu() {
    return null !== Su && 0 !== Su.byteLength || (Su = new Float64Array(Eu.memory.buffer)), Su
  }

  function Du(ii, ui) {
    return function(ii, ui) {
      ju += ui, ju >= ku && (ru = new TextDecoder("utf-8", {
        ignoreBOM: !0,
        fatal: !0
      }), ru.decode(), ju = ui);
      return ru.decode(zu().subarray(ii, ii + ui))
    }(ii >>> 0, ui)
  }
  let Zu = null;
  let Xu = null;
  let Qu = null;

  function zu() {
    return null !== Qu && 0 !== Qu.byteLength || (Qu = new Uint8Array(Eu.memory.buffer)), Qu
  }

  function Yu(ii) {
    return du[ii]
  }
  let du = new Array(1024).fill(void 0);
  du.push(void 0, null, !0, !1);
  let su = du.length;

  function Ou(ii, ui) {
    const Ui = ui(2 * ii.length, 2) >>> 0;
    return (null !== Zu && 0 !== Zu.byteLength || (Zu = new Uint16Array(Eu.memory.buffer)), Zu).set(ii, Ui / 2), fu = ii.length, Ui
  }

  function tu(ii, ui) {
    const Ui = ui(4 * ii.length, 4) >>> 0;
    return (null !== Xu && 0 !== Xu.byteLength || (Xu = new Uint32Array(Eu.memory.buffer)), Xu).set(ii, Ui / 4), fu = ii.length, Ui
  }

  function Tu(ii, ui) {
    const Ui = ui(8 * ii.length, 8) >>> 0;
    return Pu().set(ii, Ui / 8), fu = ii.length, Ui
  }

  function qu(ii, ui, Ui) {
    if (void 0 === Ui) {
      const Ui = nu.encode(ii),
        ei = ui(Ui.length, 1) >>> 0;
      return zu().subarray(ei, ei + Ui.length).set(Ui), fu = Ui.length, ei
    }
    let ei = ii.length,
      Ri = ui(ei, 1) >>> 0;
    const Wi = zu();
    let mi = 0;
    for (; mi < ei; mi++) {
      const ui = ii.charCodeAt(mi);
      if (ui > 127) break;
      Wi[Ri + mi] = ui
    }
    if (mi !== ei) {
      0 !== mi && (ii = ii.slice(mi)), Ri = Ui(Ri, ei, ei = mi + 3 * ii.length, 1) >>> 0;
      const ui = zu().subarray(Ri + mi, Ri + ei);
      mi += nu.encodeInto(ii, ui).written, Ri = Ui(Ri, ei, mi, 1) >>> 0
    }
    return fu = mi, Ri
  }
  let hu = 1024;

  function gu(ii) {
    const ui = Yu(ii);
    return function(ii) {
      ii < 1028 || (du[ii] = su, su = ii)
    }(ii), ui
  }
  let ru = new TextDecoder("utf-8", {
    ignoreBOM: !0,
    fatal: !0
  });
  ru.decode();
  const ku = 2146435072;
  let ju = 0;
  const nu = new TextEncoder;
  "encodeInto" in nu || (nu.encodeInto = function(ii, ui) {
    const Ui = nu.encode(ii);
    return ui.set(Ui), {
      read: ii.length,
      written: Ui.length
    }
  });
  let Vu, Hu, Eu, fu = 0;

  function Nu(ii, ui) {
    return Hu = ii, Eu = ii.exports, Vu = ui, Su = null, Zu = null, Xu = null, Qu = null, Eu.AH8l(), Eu
  }

  function yu(ii) {
    if (void 0 !== Eu) return Eu;
    void 0 !== ii && (Object.getPrototypeOf(ii) === Object.prototype ? ({
      module: ii
    } = ii) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
    const ui = mu();
    ii instanceof WebAssembly.Module || (ii = new WebAssembly.Module(ii));
    return Nu(new WebAssembly.Instance(ii, ui), ii)
  }
  async function Ku(ii) {
    if (void 0 !== Eu) return Eu;
    void 0 !== ii && (Object.getPrototypeOf(ii) === Object.prototype ? ({
      module_or_path: ii
    } = ii) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
    const ui = mu();
    ("string" === typeof ii || "function" === typeof Request && ii instanceof Request || "function" === typeof URL && ii instanceof URL) && (ii = fetch(ii));
    const {
      instance: Ui,
      module: ei
    } = await async function(ii, ui) {
      if ("function" === typeof Response && ii instanceof Response) {
        if (!ii.ok) throw new Error(`failed to fetch Wasm: ${ii.status} ${ii.statusText} fetching '${ii.url}'`);
        if ("function" === typeof WebAssembly.instantiateStreaming) try {
          return await WebAssembly.instantiateStreaming(ii, ui)
        } catch (Ui) {
          if (! function(ii) {
              switch (ii) {
                case "basic":
                case "cors":
                case "default":
                  return !0
              }
              return !1
            }(ii.type) || "application/wasm" === ii.headers.get("Content-Type")) throw Ui;
          console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Ui)
        }
        const ei = await ii.arrayBuffer();
        return await WebAssembly.instantiate(ei, ui)
      } {
        const Ui = await WebAssembly.instantiate(ii, ui);
        return Ui instanceof WebAssembly.Instance ? {
          instance: Ui,
          module: ii
        } : Ui
      }
    }(await ii, ui);
    return Nu(Ui, ei)
  }
  class cu extends Error {
    retryable;
    constructor(ii, ui, Ui) {
      super(ii, Ui), this.retryable = ui
    }
  }
  class ou extends cu {
    linkAlive;
    constructor(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      super(ii, ui), this.linkAlive = Ui
    }
  }
  class Fu extends Error {}
  globalThis.crypto, globalThis.isSecureContext, Reflect.apply, Object.defineProperty, "undefined" === typeof Response || Response.prototype.arrayBuffer, Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get, "undefined" === typeof Response || Response.prototype.clone, "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "body"), "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "type"), "undefined" === typeof ReadableStream || ReadableStream.prototype.getReader, "undefined" === typeof ReadableStreamDefaultReader || ReadableStreamDefaultReader.prototype.read, Uint8Array.prototype.set, "undefined" === typeof fetch || fetch, "undefined" === typeof WebAssembly || WebAssembly, Array.from({
    length: 256
  }, ((ii, ui) => ui.toString(16).padStart(2, "0"))), new Set;
  let xu = "unloaded",
    au = null,
    Au = null,
    Mu = !1,
    bu = null,
    Ju = null;
  const wu = new Set;
  new Set;
  let Bu = null,
    pu = null,
    Lu = null,
    Cu = !1,
    iU = 0;

  function uU() {
    return "ready" === xu
  }

  function UU() {
    return xu
  }

  function eU() {
    return null === au ? "not failed" : `${au}: ${(ii=Au)instanceof Error?`${ii.name}: ${ii.message}`:String(ii)}`;
    var ii
  }

  function RU() {
    if (!uU()) throw new Error(`Bloxd wasm is not ready (${UU()}): check isBloxdWasmReady() first`);
    return Bu
  }

  function WU() {
    return Lu
  }

  function mU() {
    if (!Ju || 0 === iU) return 0;
    const ii = new Uint32Array(Ju.buffer, iU, 1),
      ui = ii[0] ?? 0;
    return ii[0] = 0, ui
  }

  function lU() {
    if (!Ju) throw new Error("Bloxd wasm has not been instantiated");
    return Ju
  }

  function GU(ii, ui) {
    let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    if (IU()) {
      let Ri;
      try {
        Ri = ii()
      } catch (ei) {
        return SU(ei, function(ii) {
          return ii instanceof Fu ? "integrity" : ii instanceof ou ? "timeout" : ii instanceof cu ? "fetch" : "compile"
        }(ei)), !1
      }
      try {
        vU(Ui, ui, Ri, ui.initSync({
          module: Ri
        }))
      } catch (ei) {
        SU(ei, "instantiate")
      }
    }
    return uU()
  }

  function IU() {
    return "unloaded" === xu && (xu = "loading", !0)
  }

  function vU(ii, ui, Ui, ei) {
    pu = ii, Bu = ui, bu = Ui, Ju = ei.memory;
    const {
      hP: Ri
    } = ui;
    iU = "function" === typeof Ri ? Ri() : 0, xu = "ready",
      function() {
        if (Cu) return;
        Cu = !0;
        const ii = console.error;
        console.error = function() {
          for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
          const [Ri] = Ui;
          "string" === typeof Ri && Ri.startsWith("panicked at") && (Lu = Ri, mU()), ii.apply(console, Ui)
        }
      }()
  }

  function SU(ii, ui) {
    xu = "failed", au = ui, Au = ii, Mu = !1, console.error(`Bloxd wasm failed (${ui}):`, ii);
    const Ui = [...wu];
    wu.clear();
    for (const ei of Ui) PU(ei)
  }

  function PU(ii) {
    try {
      ii()
    } catch (ui) {
      console.error("A Bloxd wasm failure listener threw:", ui)
    }
  }

  function DU() {
    return function(ii, ui) {
      if (!uU()) throw new Error(`Bloxd wasm is not ready (${UU()}): check isBloxdWasmReady() first`);
      if (Bu !== ii) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${ui}`)
    }(ei, "the wasm client's workers' exports"), ei
  }
  const ZU = ["none", "idle", "now"];

  function XU() {
    const ii = () => RU();
    return {
      memoryBytes: () => lU().buffer.byteLength,
      reserveUpFront: ui => ii().sP(ui),
      reserveAhead: ui => ii().dP(ui),
      setCeiling: ui => {
        ii().OP(ui)
      },
      lowWater: () => ZU[ii().YP()] ?? "none",
      stats: () => function(ii) {
        const ui = new Uint32Array(lU().buffer, ii, 17),
          Ui = ii => ui[ii] ?? 0,
          ei = ii => ({
            upFront: Ui(ii),
            ahead: Ui(ii + 1),
            onDemandInFrame: Ui(ii + 2),
            onDemand: Ui(ii + 3)
          });
        return {
          memoryBytes: Ui(0),
          initialBytes: Ui(1),
          liveBytes: Ui(2),
          peakLiveBytes: Ui(3),
          headroomBytes: Ui(4),
          unusedBytes: Ui(5),
          ceilingBytes: Ui(6),
          reservesRefused: Ui(7),
          grows: ei(8),
          grownBytes: ei(12),
          allocationsRefused: Ui(16)
        }
      }(ii().tP()),
      takeBallast: () => ii().TP(),
      takePressure: () => ii().qP()
    }
  }
  var QU = Ui(66153),
    zU = Ui(458);
  class YU {
    constructor(ii, ui, ei, Ri, Wi, mi, li, Gi, Ii) {
      var vi, Si;
      let Pi = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : {
        yu: !1
      };
      this.defaultGenerator = void 0, this.layerEntries = void 0;
      const {
        yu: Di
      } = Pi, {
        WorldGenerator: Zi
      } = Ui(66250), Xi = function(ii, ui, Ui) {
        if (null === ii) return null;
        for (const li of ii.fu) qU(li, Ui);
        const ei = ii.terrain;
        if (null === ei) return {
          fu: ii.fu,
          buildBiomes: null
        };
        const Ri = Object.hasOwn(ui, ei.name) ? ui[ei.name] : void 0;
        if (void 0 === Ri) {
          const ii = Object.keys(ui);
          throw new Error(`Custom world-gen terrain "${ei.name}" is not in this generator's catalogue (${ii.length>0?ii.join(", "):"empty"})`)
        }
        const Wi = Ri(),
          mi = function(ii, ui) {
            if (!ui.parseOptions) {
              if (null !== ii.Eu) throw new Error(`Custom world-gen terrain "${ii.name}" takes no options`);
              return null
            }
            let Ui = null;
            if (null !== ii.Eu) try {
              Ui = JSON.parse(ii.Eu)
            } catch (ei) {
              throw new Error(`Custom world-gen terrain "${ii.name}" has invalid optionsJson: ${String(ei)}`, {
                cause: ei
              })
            }
            return ui.parseOptions(Ui)
          }(ei, Wi);
        return {
          fu: ii.fu,
          buildBiomes: ii => Wi.buildBiomes(ii, mi)
        }
      }(null !== (vi = null === li || void 0 === li ? void 0 : li.nu) && void 0 !== vi ? vi : null, Gi, ui);
      this.defaultGenerator = new Zi(ii, ui, ei, Ri, Wi, mi, null, Xi, Ii, Di);
      const Qi = null !== (Si = null === li || void 0 === li ? void 0 : li.layers) && void 0 !== Si ? Si : [];
      ! function(ii, ui) {
        for (const ei of ii) dU(ei, ui);
        const Ui = [...ii].sort(((ii, ui) => ii.iu - ui.iu));
        for (let ei = 1; ei < Ui.length; ei++)
          if (Ui[ei].iu < Ui[ei - 1].uu) throw new Error(`Custom world-gen layers overlap: [${Ui[ei-1].iu}, ${Ui[ei-1].uu}) and [${Ui[ei].iu}, ${Ui[ei].uu})`)
      }(Qi, ui), this.layerEntries = Qi.map((Ui => ({
        layer: Ui,
        generator: new Zi(ii, ui, ei, Ri, Wi, mi, Ui, null, Ii, Di)
      })))
    }
    getChunk(ii, ui, Ui, ei) {
      for (const {
          layer: Ri,
          generator: Wi
        }
        of this.layerEntries)
        if (Ui >= Ri.iu && Ui < Ri.uu) return Wi.getChunk(ii, ui, Ui - Ri.Uu, ei);
      return this.defaultGenerator.getChunk(ii, ui, Ui, ei)
    }
    getBiomeSelector() {
      return this.defaultGenerator.biomeSelector
    }
    getPrefabLootChests(ii, ui, Ui, ei, Ri) {
      return this.defaultGenerator.getPrefabLootChests(ii, ui, Ui, ei, Ri)
    }
    getTreeGenerator() {
      return this.defaultGenerator.treeGenerator
    }
    getOresForChunkColumn(ii, ui) {
      return this.defaultGenerator.getOresForChunkColumn(ii, ui)
    }
  }

  function dU(ii, ui) {
    if (ii.iu >= ii.uu) throw new Error(`Custom world-gen layer has minY (${ii.iu}) >= maxY (${ii.uu})`);
    if (ii.iu % zU.w !== 0 || ii.uu % zU.w !== 0 || ii.Uu % zU.w !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${zU.w}); got minY=${ii.iu}, maxY=${ii.uu}, groundY=${ii.Uu}`);
    if (function(ii, ui) {
        if (void 0 === (0, zU.B)(ii.mu, ui)) throw new Error(`Custom world-gen caves lavaPitBlock "${ii.mu}" not found in blockMetadata`);
        if (ii.lu)
          for (const Ui of ii.lu) sU(Ui, ui)
      }(ii.Ru, ui), 0 === ii.su.length) throw new Error("Custom world-gen layer must have at least one biome");
    let Ui = 0;
    for (const ei of ii.su) TU(ei, ui), Ui += ei.frequency;
    if (Ui <= 0) throw new Error("Custom world-gen layer biome frequencies must sum to > 0");
    for (const ei of ii.gu) qU(ei, ui)
  }

  function sU(ii, ui) {
    const {
      blockName: Ui,
      Iu: ei,
      vu: Ri,
      Su: Wi
    } = ii;
    if (void 0 === (0, zU.B)(Ui, ui)) throw new Error(`Custom world-gen cave decoration blockName "${Ui}" not found in blockMetadata`);
    if (!ei && !Ri && !Wi) throw new Error(`Custom world-gen cave decoration "${Ui}" must allow at least one of floor/walls/ceiling anchoring`);
    if (Ri)
      for (const mi of ["meta|rot1|side", "meta|rot2|side", "meta|rot3|side", "meta|rot4|side"]) OU(Ui, mi, ui);
    if (Wi && OU(Ui, "meta|rot1|top", ui), tU(ii.Pu, Ui, "Pu"), tU(ii.Du, Ui, "Du"), !Number.isInteger(ii.Zu) || ii.Zu < 0) throw new Error(`Custom world-gen cave decoration "${Ui}" minPlacements must be a non-negative integer, got ${ii.Zu}`);
    if (!(0, zU.C)(ii.Xu) && (tU(ii.Xu.zu, Ui, "depthRamp.deepClusterChance"), ii.Xu.Yu <= ii.Xu.du)) throw new Error(`Custom world-gen cave decoration "${Ui}" deepY must be strictly smaller than shallowY, but ${ii.Xu.Yu} <= ${ii.Xu.du} `)
  }

  function OU(ii, ui, Ui) {
    const ei = `${ii}|${ui}`;
    if (void 0 === (0, zU.B)(ei, Ui)) throw new Error(`Custom world-gen cave decoration "${ii}" is missing directional variant "${ei}" required for wall/ceiling anchoring`)
  }

  function tU(ii, ui, Ui) {
    if (ii < 0 || ii > 1) throw new Error(`Custom world-gen cave decoration "${ui}" ${Ui} must be in [0, 1], got ${ii}`)
  }

  function TU(ii, ui) {
    if (ii.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${ii.frequency}`);
    if (void 0 === (0, zU.B)(ii.tu, ui)) throw new Error(`Custom world-gen biome topsoilBlock "${ii.tu}" not found in blockMetadata`);
    if (void 0 === (0, zU.B)(ii.Tu, ui)) throw new Error(`Custom world-gen biome lowsoilBlock "${ii.Tu}" not found in blockMetadata`);
    if (0 === ii.qu.length) throw new Error("Custom world-gen biome must have at least one stoneType");
    for (const Ui of ii.qu) {
      if (Ui.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${Ui.frequency}`);
      if (void 0 === (0, zU.B)(Ui.blockName, ui)) throw new Error(`Custom world-gen biome stoneType blockName "${Ui.blockName}" not found in blockMetadata`)
    }
  }

  function qU(ii, ui) {
    if (void 0 === (0, zU.B)(ii.blockName, ui)) throw new Error(`Custom world-gen ore blockName "${ii.blockName}" not found in blockMetadata`);
    if (ii.radius < 0) throw new Error(`Custom world-gen ore "${ii.blockName}" radius must be >= 0, got ${ii.radius}`);
    if (ii.ku <= 0) throw new Error(`Custom world-gen ore "${ii.blockName}" minDistBetweenDeposits must be > 0, got ${ii.ku}`);
    if (ii.iu > ii.uu) throw new Error(`Custom world-gen ore "${ii.blockName}" minY (${ii.iu}) must be <= maxY (${ii.uu})`);
    if (ii.ju < 0 || ii.ju > 1) throw new Error(`Custom world-gen ore "${ii.blockName}" spawnChance must be in [0, 1], got ${ii.ju}`)
  }
  const hU = "buildAFactory2/wasteland",
    gU = {
      blockName: "Uranium Ore",
      radius: 2,
      ku: 10,
      iu: -98,
      uu: -78,
      ju: .4
    },
    rU = [{
      blockName: "Copper Ore",
      radius: 2,
      ku: 6,
      iu: -40,
      uu: 20,
      ju: .6
    }, {
      blockName: "Voltite Ore",
      radius: 2,
      ku: 10,
      iu: -75,
      uu: -55,
      ju: .4
    }],
    kU = {
      name: hU,
      Eu: null
    };
  const jU = {
    [hU]: () => Ui(66131).d
  };
  Math.round(29.999999999999996);
  const nU = 0,
    VU = 1,
    HU = 2,
    EU = 32;
  const fU = "1336701983750492191";

  function NU() {
    {
      if ("undefined" === typeof window) return !1;
      const ii = window.location.hostname;
      return ii.includes("preprod") || ii.includes(fU)
    }
  }
  const yU = [8, 11, 15, 16, 17, 18, 19],
    KU = [];
  for (let se = 0; se <= 30; se++) yU.includes(se) || KU.push(10 * se);
  const cU = KU;
  cU.filter((ii => 0 !== ii));
  const oU = function(ii) {
      if (void 0 === ii || "" === ii) return 0;
      const ui = Number(ii);
      if (!cU.includes(ui)) throw new Error(`Invalid port offset "${ii}". Must be one of: ${cU.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
      return ui
    }("0"),
    FU = 4500;

  function xU(ii, ui) {
    const Ui = {};
    for (const ei of Object.keys(ii)) Ui[ei] = ii[ei] + ui;
    return Ui
  }
  const aU = {
      1: 6585,
      2: 6586,
      3: 6587
    },
    AU = {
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
    MU = {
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
  ! function(ii) {
    const ui = NU() ? aU : AU;
    xU(ui, ii), xU(MU, ii)
  }(oU);
  const bU = {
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
  !0 === bU.offlineMode && (console.log("Booting in offline mode..."), !1 === bU.useLocalDatabase && console.log("useLocalDatabase is false in offline mode. Setting useLocalDatabase to true."), bU.useLocalDatabase = !0, !0 === bU.greenlightChecksEnabled && console.log("greenlightChecksEnabled is true in offline mode. Setting greenlightChecksEnabled to false."), bU.greenlightChecksEnabled = !1, bU.useBillingSandbox = !0);
  const JU = 10,
    wU = 3,
    BU = (bU.greenlightChecksEnabled, bU.greenlightChecksEnabled, {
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
  const pU = new Set;
  for (const se in BU) {
    const ii = BU[se].code;
    if (pU.has(ii)) throw new Error(`Duplicate leave code: ${ii}`);
    pU.add(ii)
  }! function() {
    const ii = CU(JU + 1, wU + 1);
    let ui = ii;
    for (; LU(ui) < ii;) ui++
  }();

  function LU(ii) {
    return ii - Math.floor(ii / 6)
  }

  function CU(ii, ui) {
    const Ui = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && ui >= 2 && ii >= 2.5,
      ei = Math.max(ii, ui);
    let Ri = 0;
    for (let Wi = -ei; Wi <= ei; Wi++)
      for (let mi = -ei; mi <= ei; mi++)
        for (let li = -ei; li <= ei; li++) ie(ii, ui, Wi, Ui && 1 === Math.abs(mi) ? 0 : mi, li) && Ri++;
    return Ri
  }

  function ie(ii, ui, Ui, ei, Ri) {
    const Wi = Ui * Ui + Ri * Ri;
    return ii === ui ? Wi + ei * ei <= ii * ii : ii > ui ? Math.abs(ei) <= ui && Wi + ei * ei <= ii * ii : Wi <= ii * ii && Wi + ei * ei <= ui * ui
  }
  const ue = 65536;
  ! function(ii) {
    const ui = 6815744 + (Ui = ii, Math.floor(33554432 * Ui / 6144)) + 135680 * ii;
    var Ui;
    Math.ceil((85983232 + ui) / ue)
  }(6144);
  const Ue = 67108864;
  const ee = "the block and item tables did not load";

  function Re(ii, ui, Ui) {
    return new ii(lU().buffer, ui, Ui)
  }
  class We {
    type;
    ptr;
    length;
    currentView;
    constructor(ii, ui, Ui) {
      this.type = ii, this.ptr = ui, this.length = Ui, this.currentView = Re(ii, ui, Ui)
    }
    view() {
      return this.currentView.length !== this.length && (this.currentView = Re(this.type, this.ptr, this.length)), this.currentView
    }
  }
  class me {
    constructor() {
      this.numbers = [], this.units = []
    }
    f() {
      for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
      for (const ei of ui) this.numbers.push(ei)
    }
    bool(ii) {
      this.numbers.push(ii ? 1 : 0)
    }
    str(ii) {
      this.numbers.push(ii.length);
      for (let ui = 0; ui < ii.length; ui++) this.units.push(ii.charCodeAt(ui))
    }
    octaves(ii) {
      this.numbers.push(ii.seeds.length), ii.seeds.forEach(((ui, Ui) => {
        this.str(ui), this.f(ii.amplitudes[Ui], ii.frequencies[Ui])
      }))
    }
    points(ii) {
      this.str(ii.seed), this.f(ii.gridSize, ii.minDistance, ii.shapeSize)
    }
    jitter(ii) {
      this.str(ii.seed), this.f(ii.gridSize, ii.minDistance)
    }
    jv(ii) {
      this.f(ii.cumulative.length, ...ii.cumulative)
    }
    encoded() {
      return [Float64Array.from(this.numbers), Uint16Array.from(this.units)]
    }
  }

  function le(ii, ui) {
    const Ui = new Error(ui);
    throw ii(Ui), Ui
  }

  function Ge(ii, ui) {
    const Ui = ii.yP;
    let ei = null;
    const Ri = ii => le(ui, `world-gen fill has no fill ${ii}`),
      Wi = ii => {
        try {
          return ii()
        } catch (Ui) {
          throw ui(Ui), Ui
        }
      };
    return {
      addFill: ui => {
        const Ui = function(ii) {
          const ui = new me;
          ui.f(ii.su.length);
          for (const Ui of ii.su) "snow" in Ui ? (ui.bool(!0), ui.f(Ui.snow, Ui.stone, Ui.grass, Ui.rockyDirt, Ui.dirt)) : (ui.bool(!1), ui.f(Ui.topsoil, Ui.lowsoil));
          ui.f(ii.Ru.length);
          for (const Ui of ii.Ru) "jv" in Ui ? (ui.bool(!0), ui.jv(Ui.jv), ui.f(...Ui.values)) : (ui.bool(!1), ui.f(Ui.block));
          return ui.f(ii.priority.length, ...ii.priority), ui.f(ii.bedrock, ii.dirt, ii.grass), ui.encoded()[0]
        }(ui);
        return Wi((() => ii.fP(Ui)))
      },
      fillColumn: (ui, Ui, ei, mi) => {
        const li = Wi((() => ii.cP(ui, Ui, ei, mi.heightmap, mi.biomeIds, mi.stoneIds, mi.Ru, mi.gu, mi.lu, mi.banks, mi.flora, mi.minTerrainHeight, mi.maxTerrainHeight)));
        return 3 === li && Ri(ui), li === QU.f
      },
      fillBase: (ii, ei, Wi, mi) => {
        let li;
        try {
          li = Ui(ii, ei, Wi, mi)
        } catch (Gi) {
          throw ui(Gi), Gi
        }
        return li === QU.f || li === QU.h || li === QU.l ? li : Ri(ii)
      },
      fillOut: () => Wi((() => (ei ??= new We(Uint16Array, ii.oP(), 32768), ei.view())))
    }
  }

  function Ie(ii, ui) {
    ii.f(ui.multiplier, ui.offset)
  }

  function ve(ii) {
    const ui = new me;
    return ui.str(ii.seed),
      function(ii, ui) {
        ii.f(ui.slots, ui.qualities.length);
        for (const Ui of ui.qualities) {
          ii.f(Ui.categories.length);
          for (const ui of Ui.categories) {
            Ie(ii, ui.numItems), ii.jv(ui.jv), ii.f(ui.items.length);
            for (const Ui of ui.items) {
              ii.str(Ui.name), ii.bool(null !== Ui.amount), null !== Ui.amount && Ie(ii, Ui.amount), ii.bool(null !== Ui.mob), null !== Ui.mob && ii.str(Ui.mob), ii.f(Ui.perks.length);
              for (const ui of Ui.perks) ii.str(ui)
            }
          }
          ii.f(Ui.enchantProbability), ii.str(Ui.tier), ii.f(Ui.enchantments)
        }
        ii.jv(ui.adjectives), ii.f(ui.adjectiveNames.length);
        for (const Ui of ui.adjectiveNames) ii.str(Ui);
        ii.str(ui.alphabet)
      }(ui, ii), ui.encoded()
  }
  const Se = new Float64Array(0),
    Pe = new Uint16Array(0);
  const De = new WeakMap;

  function Ze(ii, ui) {
    var Ui;
    const ei = ii.wP,
      Ri = ii.VP;
    let Wi = null;
    const mi = () => (Wi ??= {
        heights: new We(Float64Array, ii.EP(), 2048),
        chunk: new We(Int16Array, ii.nP(), 32768),
        column: new We(Float64Array, ii.HP(), 32)
      }, Wi),
      li = (ii, Ui) => 1 === ii || 0 !== ii && le(ui, `world-gen caves has no generator ${Ui}`);
    let Gi = null;
    const Ii = () => (Gi ??= {
        fixed: new We(Float64Array, ii.WD(), 5 * QU.o),
        heightmap: new We(Int16Array, ii.mD(), 4096),
        biomeIds: new We(Int16Array, ii.iD(), 1024),
        stoneIds: new We(Int16Array, ii.lD(), 1024),
        Ru: new We(Int16Array, ii.uD(), 32768),
        column: new We(Float64Array, ii.RD(), 6)
      }, Gi),
      vi = (ii, ui) => {
        if (0 === ui.length) return;
        const Ui = ii.fixed.view();
        ui.forEach(((ii, ui) => {
          const ei = 5 * ui;
          Ui[ei] = ii.bottomLeftX, Ui[ei + 1] = ii.bottomLeftZ, Ui[ei + 2] = ii.topRightX, Ui[ei + 3] = ii.topRightZ, Ui[ei + 4] = ii.floorY
        }))
      },
      Si = ii => le(ui, `world-gen terrain has no generator ${ii}`),
      Pi = (ii, ui) => 1 === ii || 3 === ii || 0 === ii ? ii : Si(ui),
      Di = ii.eD,
      Zi = ii.vD;
    let Xi = null,
      Qi = null;
    const zi = new TextDecoder,
      Yi = ii => {
        try {
          return ii()
        } catch (Ui) {
          throw ui(Ui), Ui
        }
      },
      di = ii.BP,
      si = null !== (Ui = De.get(di)) && void 0 !== Ui ? Ui : {
        value: 0
      };
    return De.set(di, si), {
      ...Ge(ii, ui),
      get generation() {
        return si.value
      },
      reset: () => {
        si.value++, Yi((() => {
          di()
        }))
      },
      addOctaves: (ui, Ui, ei) => {
        const [Ri, Wi] = Qe(ui);
        return Yi((() => ii.AP(Ri, Wi, Float64Array.from(Ui), Float64Array.from(ei))))
      },
      addThreshold: (ui, Ui, ei, Ri, Wi, mi) => {
        const [li, Gi] = Qe(ui);
        return Yi((() => ii.bP(li, Gi, Float64Array.from(Ui), Float64Array.from(ei), Float64Array.from(Ri), Wi, mi)))
      },
      octaves: (ii, Ui, Ri) => {
        let Wi;
        try {
          Wi = ei(ii, Ui, Ri)
        } catch (mi) {
          throw ui(mi), mi
        }
        return Wi !== Wi && Ui - Ui === 0 && Ri - Ri === 0 ? le(ui, `world-gen noise has no octaves ${ii}`) : Wi
      },
      poissonCell: (ui, Ui, ei, Ri, Wi) => {
        var mi;
        const li = Xe(ui);
        return null !== (mi = Yi((() => ii.pP(li, Ui, ei, Ri, Wi)))) && void 0 !== mi ? mi : null
      },
      poissonCellVariable: (ui, Ui, ei, Ri, Wi, mi, li) => {
        const Gi = Xe(ui),
          Ii = {
            threw: !1,
            error: void 0
          },
          vi = (ii, ui) => {
            try {
              return li(ii, ui)
            } catch (Ui) {
              return Ii.threw = !0, Ii.error = Ui, NaN
            }
          },
          Si = Yi((() => ii.LP(Gi, Ui, ei, Ri, Wi, mi, vi)));
        if (Ii.threw) throw Ii.error;
        return null !== Si && void 0 !== Si ? Si : null
      },
      addCaves: ui => {
        const Ui = Xe(ui);
        return Yi((() => ii.kP(Ui)))
      },
      cavesChunk: (ui, Ui, ei, Ri) => {
        const Wi = Yi((() => (mi().heights.view().set(Ri), ii.jP(ui, Ui, ei))));
        return li(Wi, ui) ? mi().chunk.view().slice() : null
      },
      cavesColumn: (ii, Ui, ei, Wi, Gi) => {
        let Ii, vi;
        try {
          vi = mi().column, Ii = Ri(ii, Ui, ei, Wi, Gi)
        } catch (Si) {
          throw ui(Si), Si
        }
        return li(Ii, ii) ? vi.view() : null
      },
      addTerrain: (ui, Ui, ei, Ri) => {
        const [Wi, mi] = function(ii) {
          const ui = new me;
          ui.str(ii.seed), ui.f(ii.su.length);
          for (const Ri of ii.su) {
            const {
              height: ii
            } = Ri;
            "octaves" === ii.kind ? (ui.f(0), ui.octaves(ii.octaves)) : (ui.f(1, ii.ridgedAmplitude), ui.octaves(ii.ridged1), ui.octaves(ii.ridged2), ui.octaves(ii.nonRidged)), ui.f(Ri.offsettedHeight), ui.bool(Ri.hasScatteredLakes), ui.f(Ri.minDistanceFromOrigin, Ri.waterKept)
          }
          ui.f(ii.entries.length);
          for (const Ri of ii.entries) ui.f(Ri.biome, Ri.frequency, Ri.altEntry, Ri.stoneIds.length, ...Ri.stoneIds, ...Ri.stoneFrequencies, Ri.stonesTotalFrequency);
          ui.f(ii.biomesTotalFrequency), ui.points(ii.biomePoints), ui.octaves(ii.biomeOffset), ui.f(ii.biomeOffsetBound), ui.octaves(ii.globalOffset), ui.octaves(ii.perturb), ui.bool(ii.eu);
          const {
            water: Ui
          } = ii;
          ui.str(Ui.seed), ui.f(Ui.gridSize, Ui.cellCenterMaxOffset, Ui.riverMaxWidth, Ui.riverMaxWidthAtFlux, Ui.lakeMinRadius, Ui.lakeMaxRadius, Ui.lakeMaxRadiusAtFlux, Ui.noLakeFluxCutoff, Ui.widthOffset, Ui.needOutsideWaterDist), ui.octaves(Ui.lakeRadiusNoise), ui.f(Ui.lakeRadiusNoiseAmplitude);
          const ei = ii.scatteredLakes;
          return ui.str(ei.seed), ui.points(ei.points), ui.f(ei.minRadius, ei.maxRadius, ei.minGapFromHydrologyWater, ei.needOutsideWaterDist), ui.octaves(ei.lakeRadiusNoise), ui.f(ei.lakeRadiusNoiseAmplitude), ui.encoded()
        }(ui), [li, Gi] = null === ei ? [Se, Pe] : function(ii) {
          const ui = new me;
          ui.str(ii.seed), ui.f(ii.gu.length);
          for (const ei of ii.gu) ui.f(ei.ov, ei.radius, ei.iu, ei.uu, ei.ju), ui.jitter(ei.points);
          const {
            lu: Ui
          } = ii;
          ui.jitter(Ui.points), ui.f(Ui.configs.length);
          for (const ei of Ui.configs) {
            ui.f(ei.anchors.length);
            for (const ii of ei.anchors) ui.f(...ii.offset, ii.ov), ui.bool(ii.below);
            ui.f(ei.clusterBoxSize, ei.Du, ei.Zu, ei.Pu), ui.bool(null !== ei.ramp), null !== ei.ramp && ui.f(...ei.ramp)
          }
          ui.f(Ui.maxHalfBox, Ui.air.length);
          for (const ei of Ui.air) ui.bool(ei);
          ui.f(ii.floras.length);
          for (const ei of ii.floras) {
            ui.str(ei.seed), ui.f(...ei.chances, ...ei.ids, ei.cactusChance, ei.maxCactusHeight);
            const {
              flowers: ii
            } = ei;
            if (ui.bool(null !== ii), null !== ii) {
              ui.points(ii.points), ui.f(ii.flowers.length);
              for (const Ui of ii.flowers) ui.f(Ui.patchChance, Ui.insidePatchSpawnChance, Ui.patchRadius, Ui.ov);
              ui.f(ii.maxPatchRadius, ii.totalPatchChance)
            }
          }
          ui.f(ii.su.length);
          for (const ei of ii.su) ui.f(ei.topwaterBlock), ui.bool(ei.hasScatteredLakes), ui.f(ei.maxFloraHeight, ei.flora);
          return ui.f(ii.baseFlora, ii.lilyPadId), ui.encoded()
        }(ei), [Ii, vi] = null === Ri ? [Se, Pe] : function(ii) {
          const ui = new me;
          ui.str(ii.seed), ui.f(ii.prefabRadius, ii.qE.length);
          for (const Ui of ii.qE) ui.f(Ui.prefabType, Ui.density), ui.jitter(Ui.points);
          ui.jv(ii.rotation), ui.jv(ii.mirror), ui.f(ii.rotationValues.length, ...ii.rotationValues), ui.f(ii.mirrorValues.length);
          for (const Ui of ii.mirrorValues) ui.bool(Ui);
          ui.f(ii.prefabs.length);
          for (const Ui of ii.prefabs) {
            ui.f(...Ui.dims), ui.bool(Ui.centreGrounding), ui.f(Ui.groundingPoints.length);
            for (const ii of Ui.groundingPoints) ui.f(...ii);
            ui.f(Ui.groundingRadius), ui.bool(null !== Ui.underground), null !== Ui.underground && ui.f(...Ui.underground), ui.f(Ui.yOffset), ui.bool(Ui.transformations), ui.f(Ui.clearingRadiusSq);
            for (const ii of [Ui.chests, Ui.spawners]) {
              ui.f(ii.length);
              for (const Ui of ii) ui.f(...Ui.local), ui.jv(Ui.jv)
            }
          }
          ui.f(ii.su.length);
          for (const Ui of ii.su) {
            for (const ii of Ui.tables) ui.bool(null !== ii), null !== ii && (ui.f(ii.density), ui.jv(ii.jv), ui.f(ii.prefabs.length, ...ii.prefabs));
            for (const ii of [Ui.lakeEdgeMax, Ui.maxRelief, Ui.treeMinDist]) ui.bool(null !== ii), null !== ii && ui.f(ii);
            ui.f(Ui.densityDist, Ui.treeChances.length);
            for (const ii of Ui.treeChances) ui.f(...ii);
            ui.f(Ui.totalTreeChance)
          }
          ui.points(ii.treePoints), ui.f(ii.treeMin, ii.treeMax, ii.maxTreeRadius, ii.treeInfos.length);
          for (const Ui of ii.treeInfos) ui.f(Ui.minHeight, Ui.maxHeight, Ui.vineProbability);
          return ui.f(ii.fallenLogType), ui.encoded()
        }(Ri);
        return Yi((() => ii.CP(Wi, mi, null !== Ui && void 0 !== Ui ? Ui : 4294967295, li, Gi, Ii, vi)))
      },
      terrainChunk: (ui, Ui, ei, Ri) => {
        const Wi = Yi(Ii),
          mi = Yi((() => (vi(Wi, Ri), ii.UD(ui, Ui, ei, Ri.length))));
        return 0 === Pi(mi, ui) ? null : {
          heightmap: Wi.heightmap.view(),
          biomeIds: Wi.biomeIds.view(),
          stoneIds: Wi.stoneIds.view(),
          Ru: 1 === mi ? Wi.Ru.view() : null
        }
      },
      terrainColumn: (ii, Ui, ei, Ri, Wi, mi) => {
        let li, Gi;
        try {
          const ui = Ii();
          Gi = ui.column, vi(ui, mi), li = Di(ii, Ui, ei, Ri, Wi, mi.length)
        } catch (Si) {
          throw ui(Si), Si
        }
        return 1 === Pi(li, ii) ? Gi.view() : null
      },
      terrainSurface: (ui, Ui, ei, Ri) => 1 !== ((ii, ui) => 1 === ii || 0 === ii ? ii : Si(ui))(Yi((() => Zi(ui, Ui, ei, Ri))), ui) ? null : Yi((() => (Xi ??= new We(Float64Array, ii.PD(), 15), function(ii, ui) {
        const [Ui, ei, Ri, Wi, mi, li, Gi, Ii] = ii, vi = ii[8], Si = ii[9], Pi = 1 === ii[10], Di = Re(Int32Array, Ui, Ri + Wi + mi + li + Gi);
        let Zi = 0;
        const Xi = ii => {
            const ui = Di.slice(Zi, Zi + ii);
            return Zi += ii, ui
          },
          Qi = Xi(Ri),
          zi = Xi(Wi),
          Yi = Xi(mi),
          di = Xi(li),
          si = Xi(Gi);
        let Oi = null;
        if (ui & QU.K) {
          const ii = Re(Float64Array, ei, Ii);
          Oi = [];
          for (let ui = 0; ui + 3 < ii.length; ui += 4) Oi.push({
            x: ii[ui],
            y: ii[ui + 1],
            z: ii[ui + 2],
            ov: ii[ui + 3]
          })
        }
        const [ti, Ti, qi, gi] = ii.subarray(11, 15), ri = 0 === gi ? null : Re(Float64Array, ti, Ti + qi);
        return {
          gu: ui & QU.L ? Qi : null,
          lu: Oi,
          surface: ui & QU.M ? {
            minTerrainHeight: vi,
            maxTerrainHeight: Si,
            hasWater: Pi,
            water: zi,
            banks: Yi,
            flora: di,
            lilyPads: si
          } : null,
          prefabs: null !== ri && gi & QU.D ? ri.slice(0, Ti) : null,
          trees: null !== ri && gi & QU.H ? ri.slice(Ti, Ti + qi) : null
        }
      }(Xi.view(), Ri)))),
      addLoot: ui => {
        const [Ui, ei] = ve(ui);
        return Yi((() => ii.FP(Ui, ei)))
      },
      lootChest: (Ui, ei, Ri, Wi, mi) => {
        let li, Gi = null;
        try {
          if (li = ii.xP(Ui, ei, Ri, Wi, mi), 1 === li) {
            Qi ??= new We(Float64Array, ii.aP(), 2);
            const [ui, Ui] = Qi.view();
            Gi = zi.decode(Re(Uint8Array, ui, Ui))
          }
        } catch (Ii) {
          throw ui(Ii), Ii
        }
        return 1 === li || 0 === li ? Gi : le(ui, `world-gen loot has no generator ${Ui}`)
      }
    }
  }

  function Xe(ii) {
    const ui = new Uint16Array(ii.length);
    return ze(ii, ui, 0), ui
  }

  function Qe(ii) {
    let ui = 0;
    for (const Wi of ii) ui += Wi.length;
    const Ui = new Uint16Array(ui),
      ei = new Uint32Array(ii.length);
    let Ri = 0;
    return ii.forEach(((ii, ui) => {
      Ri = ze(ii, Ui, Ri), ei[ui] = ii.length
    })), [Ui, ei]
  }

  function ze(ii, ui, Ui) {
    for (let ei = 0; ei < ii.length; ei++) ui[Ui + ei] = ii.charCodeAt(ei);
    return Ui + ii.length
  }

  function Ye(ii) {
    return function(ii) {
      return GU((() => ii), ei)
    }(ii)
  }
  const de = globalThis.WorkerGlobalScope;
  if (void 0 !== de && globalThis instanceof de) {
    const ii = Promise.all([Ui.e(101), Ui.e(103), Ui.e(102), Ui.e(104), Ui.e(100), Ui.e(96)]).then((() => Ui(68068))).then((ii => {
      let {
        worldGenMetadata: ui
      } = ii;
      return ui
    }));
    ii.catch((() => {})),
      function(ii, ui) {
        let {
          initWasm: Ui = Ye,
          terrains: ei,
          loadTables: Ri,
          now: Wi,
          loadNoise: mi = DU
        } = ui, li = 0, Gi = null, Ii = null, Pi = null, Di = null, Zi = new Uint16Array(0), Xi = !1, Qi = null;
        const zi = ii => (Qi ??= function(ii) {
            return {
              ...Si(ii, WU, mU),
              memoryBytes: lU().buffer.byteLength
            }
          }(ii), Qi),
          Yi = function(ii, ui, Ui) {
            let ei = 0,
              Ri = -1,
              Wi = !1;
            const mi = () => {
              if (Wi) return;
              let mi;
              ei = 0;
              try {
                mi = ii.stats()
              } catch (li) {
                return Wi = !0, void Ui(li)
              }
              Ri = mi.memoryBytes, ui(mi)
            };
            return {
              now: mi,
              afterJob: () => {
                ei++, (ei >= 64 || ii.memoryBytes() !== Ri) && mi()
              }
            }
          }(XU(), (ui => {
            ii.postMessage({
              type: "memory",
              stats: ui
            })
          }), (ui => {
            Ii = null, ii.postMessage({
              type: "lost",
              reason: `its memory stats trapped (${String(ui)})`,
              trap: zi(ui)
            })
          })),
          di = (ii, ui) => {
            if (!Ii) throw new Error("no encoder");
            try {
              const Ui = Ii.QD();
              new Uint16Array(lU().buffer, Ui, ii.length).set(ii), Ii.encode(ui);
              const ei = function(ii) {
                return String.fromCharCode(...new Uint8Array(lU().buffer, ii.zD(), 32))
              }(Ii);
              return Xi = !0, ei
            } catch (Ui) {
              throw zi(Ui), Ui
            }
          };
        ii.onmessage = ui => {
          let {
            data: Si
          } = ui;
          switch (Si.type) {
            case "start":
              li = Si.HS, Zi = new Uint16Array(li * li * li),
                function(ui) {
                  if (32 === li)
                    if (Ui(ui)) {
                      try {
                        XU().setCeiling(Ue)
                      } catch (ei) {
                        return void ii.postMessage({
                          type: "lost",
                          reason: `the memory ceiling was not set (${String(ei)})`
                        })
                      }
                      try {
                        Pi = Ze(mi(), zi)
                      } catch (ei) {
                        return void ii.postMessage({
                          type: "lost",
                          reason: `world-gen noise did not start (${String(ei)})`
                        })
                      }
                      try {
                        Ii = new(DU().QP)
                      } catch (ei) {
                        return void ii.postMessage({
                          type: "lost",
                          reason: `GeneratedChunkEncoder did not start (${String(ei)})`
                        })
                      }
                      Ri().then((ui => {
                        Gi = ui, ii.postMessage({
                          type: "started"
                        }), Yi.now()
                      }), (ui => {
                        ii.postMessage({
                          type: "lost",
                          reason: `${ee} (${String(ui)})`
                        })
                      }))
                    } else ii.postMessage({
                      type: "lost",
                      reason: `wasm did not start (${eU()})`
                    });
                  else ii.postMessage({
                    type: "lost",
                    reason: `chunk size ${li} is not the encoder's 32`
                  })
                }(Si.module);
              break;
            case "seed": {
              const {
                settings: ii
              } = Si;
              if (Di = null, null === ii) break;
              if (null === Gi || null === Pi) throw new Error("a map's seed before the worker started");
              try {
                Pi.reset();
                const ui = Gi;
                Di = (0, QU.ab)(Pi, (() => new YU(li, ui.blockMetadata, ui.itemMetadata, ii.bi, !1, ii.Ji, ii.Bi, ei, di, {
                  yu: ii.yu
                })))
              } catch (si) {
                console.error("[bloxd-wasm-client] the map's world generator did not start", si)
              }
              break
            }
            case "generate":
              ! function(ui, Ui, ei, Ri, mi) {
                var Gi;
                if (null !== Qi || !Ii) return void ii.postMessage({
                  type: "result",
                  ticket: ui,
                  status: HU,
                  workerUs: 0,
                  bytes: mi,
                  len: 0,
                  trap: null !== (Gi = Qi) && void 0 !== Gi ? Gi : zi(new Error("no encoder"))
                }, [mi]);
                Xi = !1;
                const Si = Wi();
                let di = !1;
                if (Di && Pi) {
                  Zi.fill(0);
                  const ii = Di;
                  di = void 0 !== (0, QU.ab)(Pi, (() => ii.getChunk(vi()(Zi, [li, li, li]), Ui, ei, Ri)))
                }
                const Oi = (ti = Si, Ti = Wi(), Math.min(4294967295, Math.max(0, Math.round(1e3 * (Ti - ti)))));
                var ti, Ti;
                let qi = null;
                if (null === Qi && di && Xi) try {
                  qi = function(ii, ui) {
                    const Ui = ii.YD(),
                      ei = EU + Ui,
                      Ri = ui.byteLength >= ei ? ui : new ArrayBuffer(ei),
                      Wi = lU().buffer,
                      mi = new Uint8Array(Ri, 0, ei);
                    return mi.set(new Uint8Array(Wi, ii.zD(), EU)), mi.set(new Uint8Array(Wi, ii.dD(), Ui), EU), {
                      bytes: Ri,
                      len: ei
                    }
                  }(Ii, mi)
                } catch (si) {
                  zi(si)
                }
                null !== Qi ? (Ii = null, ii.postMessage({
                  type: "result",
                  ticket: ui,
                  status: HU,
                  workerUs: Oi,
                  bytes: mi,
                  len: 0,
                  trap: Qi
                }, [mi])) : null === qi ? ii.postMessage({
                  type: "result",
                  ticket: ui,
                  status: VU,
                  workerUs: Oi,
                  bytes: mi,
                  len: 0
                }, [mi]) : qi.bytes === mi ? ii.postMessage({
                  type: "result",
                  ticket: ui,
                  status: nU,
                  workerUs: Oi,
                  bytes: mi,
                  len: qi.len
                }, [mi]) : ii.postMessage({
                  type: "result",
                  ticket: ui,
                  status: nU,
                  workerUs: Oi,
                  bytes: qi.bytes,
                  len: qi.len,
                  spare: mi
                }, [qi.bytes, mi]), null === Qi && Yi.afterJob()
              }(Si.ticket, Si.x, Si.y, Si.z, Si.bytes)
          }
        }
      }(globalThis, {
        terrains: jU,
        loadTables: () => ii,
        now: () => performance.now()
      })
  }
})();