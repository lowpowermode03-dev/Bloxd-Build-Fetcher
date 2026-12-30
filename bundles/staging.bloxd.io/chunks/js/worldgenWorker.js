/*! For license information please see damc28.worldgenWorker.299469cf.chunk.js.LICENSE.txt */
(() => {
  var ww = {
      66401: (ww, dw, xw) => {
        xw.d(dw, {
          e: () => Wd
        });
        var sw = xw(66514),
          Kw = xw(66436),
          ow = xw(66558);

        function vw(ww) {
          let dw = 2166136261;
          for (let xw = 0; xw < ww.length; xw++) dw = Math.imul(dw ^ ww.charCodeAt(xw), 16777619);
          return dw
        }

        function Ow(ww, dw, xw) {
          let sw = Math.imul(ww, 668265261) ^ Math.imul(dw, 374761393) ^ xw;
          return sw = Math.imul(sw ^ sw >>> 15, 2246822507), sw = Math.imul(sw ^ sw >>> 13, 3266489909), sw ^= sw >>> 16, (sw >>> 0) / 4294967296
        }

        function Ww(ww, dw, xw, sw) {
          return Ow(ww, xw, sw ^ Math.imul(dw, 1540483477))
        }
        const Sw = {
          dustFlats: 30,
          scorchedMesa: 18,
          shatteredHighlands: 14,
          ruinFields: 12,
          saltFlats: 7,
          survivorGrove: 5
        };
        const Cw = .3,
          Hw = 528734635,
          bw = {
            dustFlats: .75,
            scorchedMesa: Cw,
            shatteredHighlands: Cw,
            ruinFields: Cw,
            saltFlats: Cw,
            survivorGrove: 0
          };

        function mw(ww, dw, xw) {
          return Ow(ww, dw, xw ^ Hw)
        }

        function Dw(ww, dw, xw, sw) {
          return 36 * (1 === sw ? ww : dw) + 2 + Math.floor(32 * Ow(ww, dw, xw ^ Hw ^ sw))
        }
        var Yw = xw(66409);
        const tw = 160,
          Mw = 10,
          nw = 3 * (Math.ceil(50 / 6) + 1) + 2 + Mw,
          Vw = .9238795325112867,
          Iw = .7071067811865476,
          Nw = .3826834323650898,
          Pw = [
            [1, 0],
            [Vw, Nw],
            [Iw, Iw],
            [Nw, Vw]
          ].flatMap((ww => {
            let [dw, xw] = ww;
            return [
              [dw, xw],
              [-xw, dw],
              [-dw, -xw],
              [xw, -dw]
            ]
          }));

        function yw(ww, dw, xw) {
          let {
            salt: sw,
            globalHeight: Kw
          } = ww;
          const ow = 625341585 ^ sw,
            vw = tw - 2 * nw,
            Ww = dw * tw + nw + Math.floor(Ow(dw, xw, 1 ^ ow) * vw),
            Sw = xw * tw + nw + Math.floor(Ow(dw, xw, 2 ^ ow) * vw),
            Cw = Math.round(-8 + Kw.getOctaves(Ww, Sw)),
            Hw = -46 + Math.floor(7 * Ow(dw, xw, 3 ^ ow)),
            bw = Cw - Hw;
          if (bw < 20 || bw > 50) return null;
          const mw = Math.ceil(bw / 6);
          return {
            x: Ww,
            z: Sw,
            topY: Cw,
            floorY: Hw,
            turns: mw,
            pitch: bw / mw,
            radius: 3 * (mw + 1) + 2
          }
        }

        function Ew(ww, dw, xw, sw) {
          const Kw = yw(ww, dw, xw);
          if (!Kw || "saltFlats" !== sw(Kw.x, Kw.z)) return null;
          const ow = Kw.radius + Mw + 2;
          for (const [vw, Ow] of Pw)
            for (const ww of [ow, ow / 2])
              if ("saltFlats" !== sw(Math.round(Kw.x + vw * ww), Math.round(Kw.z + Ow * ww))) return null;
          return Kw
        }

        function fw(ww, dw, xw, sw) {
          const Kw = dw - ww.x,
            ow = xw - ww.z,
            vw = Math.sqrt(Kw * Kw + ow * ow);
          if (vw >= ww.radius + Mw) return null;
          if (vw >= ww.radius) {
            const dw = vw - ww.radius,
              xw = Math.floor(dw),
              Kw = Math.min(Math.max(sw, ww.topY - xw), ww.topY + xw);
            return Kw + Math.round((sw - Kw) * dw / Mw)
          }
          const Ow = function(ww, dw) {
              const xw = Math.abs(ww),
                sw = Math.abs(dw);
              if (0 === xw && 0 === sw) return 0;
              const Kw = Math.min(xw, sw) / Math.max(xw, sw);
              let ow = Kw * (Math.PI / 4 + .273 * (1 - Kw)) / (2 * Math.PI);
              return sw > xw && (ow = .25 - ow), ww < 0 && (ow = .5 - ow), dw < 0 ? 1 - ow : ow
            }(Kw, ow),
            Ww = (ww.radius - vw) / 3 - Ow,
            Sw = Math.floor(Ww);
          if (Sw < 0) return ww.topY;
          if (Sw >= ww.turns) return ww.floorY;
          const Cw = 3 * (Ww - Sw) >= 2 ? 1 : 0;
          return Math.round(ww.topY - ww.pitch * (Sw + Ow)) + Cw
        }

        function Jw(ww, dw, xw) {
          const sw = ww.radius + Mw,
            Kw = dw - ww.x,
            ow = xw - ww.z;
          return Kw * Kw + ow * ow < sw * sw
        }
        const pw = ["White Baked Clay", "Clay", "Sand", "Light Gray Baked Clay", "Clay", "White Baked Clay", "Andesite", "Light Gray Baked Clay", "Stone", "Andesite", "Stone"],
          Tw = ["Chalk", "Sand", "Clay"],
          Uw = -40,
          iw = -20,
          aw = .05;
        class Aw {
          constructor(ww, dw, xw, sw) {
            this.source = ww, this.fine = xw, this.lookAt = sw, this.cells = new Map, this.lastCellX = NaN, this.lastCellZ = NaN, this.lastHole = null, this.upperBandIds = void 0, this.bandIds = void 0, this.copperId = void 0, this.clayId = void 0, this.gravelId = void 0;
            const Kw = ww => dw[ww].id;
            this.upperBandIds = Tw.map(Kw), this.bandIds = pw.map(Kw), this.copperId = Kw("Copper Ore"), this.clayId = Kw("Clay"), this.gravelId = Kw("Gravel")
          }
          carveGround(ww, dw, xw) {
            const sw = this.cellHole(ww, dw);
            return sw ? fw(sw, ww, dw, xw) : null
          }
          taking(ww, dw) {
            const xw = this.cellHole(ww, dw);
            return xw && Jw(xw, ww, dw) ? xw : null
          }
          clearsPrefab(ww, dw, xw, sw, Kw) {
            const ow = xw + nw;
            for (let vw = Math.floor((ww - ow) / tw); vw <= Math.floor((ww + ow) / tw); vw++)
              for (let Ow = Math.floor((dw - ow) / tw); Ow <= Math.floor((dw + ow) / tw); Ow++) {
                const ow = this.holeIn(vw, Ow);
                if (ow && Kw >= ow.floorY - Yw.e && sw <= ow.topY + Mw) {
                  const sw = ow.radius + Mw + xw;
                  if ((ow.x - ww) ** 2 + (ow.z - dw) ** 2 < sw * sw) return !1
                }
              }
            return !0
          }
          wallBlock(ww, dw, xw, sw) {
            const Kw = this.taking(ww, xw);
            if (!Kw || sw >= Kw.topY) return 0;
            if (dw === sw && dw <= Kw.floorY) return this.fine(ww, xw) > .2 ? this.clayId : this.gravelId;
            if (dw >= Uw && dw <= iw && Ww(ww, dw, xw, 1779033703 ^ this.source.salt) < aw) return this.copperId;
            const ow = Math.floor((-10 - dw - Math.round(this.fine(ww, xw))) / 3);
            return ow < 0 ? this.upperBandIds[-ow % this.upperBandIds.length] : this.bandIds[Math.min(ow, this.bandIds.length - 1)]
          }
          cellHole(ww, dw) {
            return this.holeIn(Math.floor(ww / tw), Math.floor(dw / tw))
          }
          holeIn(ww, dw) {
            if (ww === this.lastCellX && dw === this.lastCellZ) return this.lastHole;
            const xw = 65536 * ww + dw;
            let sw = this.cells.get(xw);
            return void 0 === sw && (this.cells.size >= 4096 && this.cells.clear(), sw = Ew(this.source, ww, dw, this.lookAt), this.cells.set(xw, sw)), this.lastCellX = ww, this.lastCellZ = dw, this.lastHole = sw, sw
          }
        }
        var jw = xw(66503),
          hw = xw(66418);
        const qw = new Set(["rock", "rubble", "dryCactus", "bone"]);
        class uw {
          constructor(ww, dw, xw, sw, Kw, ow) {
            this.Ub = dw, this.chances = Kw, this.mound = ow, this.ids = void 0, this.salt = void 0, this.sinkholes = void 0, this.salt = xw.salt ^ vw(sw), this.sinkholes = xw.sinkholes;
            const Ow = dw => ww[dw].id;
            this.ids = {
              deadBush: Ow("Dead Bush"),
              rock1: Ow("Andesite"),
              rock2: Ow("Stone"),
              rock3: Ow("Messy Stone"),
              rubble1: Ow("Mossy Messy Stone"),
              rubble2: Ow("Cracked Stone Bricks"),
              rubble3: Ow("Messy Stone"),
              dryCactus: Ow("Dry Fat Cactus"),
              bone: Ow("Bone Block"),
              grass: Ow("Grass"),
              tallGrass: Ow("Tall Grass"),
              tallGrassTop: Ow("Tall Grass|Top")
            }
          }
          addBiomeFloraToColumn(ww, dw, xw, sw, Kw, ow, vw) {
            const Ww = this.mound(sw, ow);
            if (Ww) {
              const Ow = vw + 1 - Kw;
              for (let Kw = 0; Kw < Ww.height && Ow + Kw < this.Ub; Kw++) Ow + Kw >= 0 && ww.set(sw - dw, Ow + Kw, ow - xw, Ww.block);
              return
            }
            const Sw = Ow(sw, ow, this.salt);
            let Cw = 0;
            for (const bw of hw.c) {
              var Hw;
              if (Cw += null !== (Hw = this.chances[bw]) && void 0 !== Hw ? Hw : 0, Sw < Cw) return void(qw.has(bw) && this.sinkholes.taking(sw, ow) || this.place(ww, sw - dw, vw + 1 - Kw, ow - xw, bw, Ow(sw, ow, 1540483477 ^ this.salt)))
            }
          }
          place(ww, dw, xw, sw, Kw, ow) {
            const vw = (Kw, ow) => {
                xw + Kw >= 0 && xw + Kw < this.Ub && ww.set(dw, xw + Kw, sw, ow)
              },
              Ow = this.ids;
            if ("rock" === Kw) {
              const ww = ow < .5 ? Ow.rock1 : ow < .8 ? Ow.rock2 : Ow.rock3;
              vw(0, ww), ow < .3 && vw(1, ww)
            } else "rubble" === Kw ? vw(0, ow < .55 ? Ow.rubble1 : ow < .75 ? Ow.rubble2 : Ow.rubble3) : "dryCactus" === Kw ? (vw(0, Ow.dryCactus), ow < .5 && vw(1, Ow.dryCactus)) : "tallGrass" === Kw ? (vw(0, Ow.tallGrass), vw(1, Ow.tallGrassTop)) : vw(0, Ow[Kw])
          }
        }
        class rw extends jw.l {
          constructor(ww, dw, xw, sw, Kw, ow) {
            super(ww, dw, xw, sw, Kw, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null), this.noise = ow, this.key = void 0, this.grassChance = 0, this.tallGrassChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = null, this.maxFloraHeight = 3, this.waterKept = .25, this.maxSurfacePrefabRelief = 6, this.floraChances = void 0, this.canyonStrength = 1, this.canyonDepth = 26, this.outcropChance = void 0, this.ids = void 0, this.floraSalt = 0;
            const vw = {};
            for (const Ow of ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "Brown Baked Clay", "Red Baked Clay", "Yellow Baked Clay", "Light Gray Baked Clay", "White Baked Clay", "Copper Ore", "Gold Ore", "Coal Ore", "Iron Ore"]) vw[Ow] = dw[Ow].id;
            this.ids = vw, this.lowsoilBlockType = vw.Dirt
          }
          init() {
            super.init();
            const ww = new uw(this.blockMetadata, this.Ub, this.noise, this.seed, this.floraChances, ((ww, dw) => this.mound(ww, dw)));
            this.floraGenerator = ww, this.floraSalt = ww.salt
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
          getHeightmapVal(ww, dw) {
            const xw = this.getGroundHeight(ww, dw);
            return this.canyonStrength > 0 ? xw - this.canyonStrength * this.canyonDepth * this.noise.canyonDepth(ww, dw) : xw
          }
          carveGround(ww, dw, xw) {
            return this.noise.sinkholes.carveGround(ww, dw, xw)
          }
          allowsPrefab(ww, dw, xw, sw, Kw) {
            return this.noise.sinkholes.clearsPrefab(ww, dw, xw, sw, Kw)
          }
          getTopsoilBlock(ww, dw, xw) {
            const sw = this.noise.sinkholes.wallBlock(ww, dw, xw, dw);
            return sw || (this.outcropDistance(ww, xw) <= 2 ? function(ww, dw, xw, sw) {
              return Ww(ww, dw, xw, sw ^ Hw) < .85
            }(ww, dw, xw, this.noise.salt) ? this.ids["Copper Ore"] : this.ids.Andesite : this.soilTop(ww, dw, xw))
          }
          soilTop(ww, dw, xw) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(ww, dw, xw, sw) {
            const Kw = this.noise.sinkholes.wallBlock(ww, dw, xw, sw);
            return Kw || (dw >= sw - 2 && this.outcropDistance(ww, xw) <= 1 ? this.ids["Copper Ore"] : this.soilBelow(ww, dw, xw, sw))
          }
          soilBelow(ww, dw, xw, sw) {
            return this.copperSeam(ww, dw, xw) || this.lowsoilBlockType
          }
          outcropDistance(ww, dw) {
            const xw = function(ww, dw, xw, sw) {
              const Kw = Math.floor(ww / 36),
                ow = Math.floor(dw / 36);
              return mw(Kw, ow, xw) >= sw ? 1 / 0 : Math.abs(ww - Dw(Kw, ow, xw, 1)) + Math.abs(dw - Dw(Kw, ow, xw, 2))
            }(ww, dw, this.noise.salt, this.outcropChance);
            return xw <= 2 && this.noise.sinkholes.taking(ww, dw) ? 1 / 0 : xw
          }
          mound(ww, dw) {
            const xw = function(ww, dw, xw, sw) {
              return 0 === sw || 1 === sw && Ow(ww, dw, xw ^ Hw ^ 3) < .5 ? 2 - sw : 0
            }(ww, dw, this.noise.salt, this.outcropDistance(ww, dw));
            return xw > 0 ? {
              block: this.ids["Copper Ore"],
              height: xw
            } : null
          }
          copperSeam(ww, dw, xw) {
            return function(ww, dw, xw, sw, Kw) {
              const ow = 1013904242 ^ sw;
              if ((7 & dw) !== (7 & ow) || Ww(ww >> 3, dw, xw >> 3, ow) >= .5) return !1;
              const vw = Kw(ww, xw);
              return vw > .05 && vw < .95 && Ww(ww, dw, xw, ow) < .75
            }(ww, dw, xw, this.noise.salt, ((ww, dw) => this.noise.canyonDepth(ww, dw))) ? this.ids["Copper Ore"] : 0
          }
          getDryBedBlock(ww, dw, xw) {
            const sw = this.noise.patch(ww + 900, xw);
            return sw > .45 ? this.ids.Sand : sw < -.6 ? this.ids.Clay : this.ids.Gravel
          }
        }
        var lw = xw(66541);

        function kw(ww) {
          return ww < 0 ? 0 : ww > 1 ? 1 : ww
        }
        class Qw {
          constructor(ww, dw, xw) {
            this.salt = void 0, this.sinkholes = void 0, this.canyon = void 0, this.canyonWarp = void 0, this.canyonMask = void 0, this.patchNoise = void 0, this.fineNoise = void 0, this.shared = void 0, this.canyonAtX = NaN, this.canyonAtZ = NaN, this.canyonAt = 0, this.salt = function(ww) {
              return vw(`${ww}Wasteland`)
            }(ww);
            const sw = (0, lw.j)(ww);
            this.sinkholes = new Aw({
              salt: this.salt,
              globalHeight: sw
            }, dw, ((ww, dw) => this.fine(ww, dw)), ((ww, dw) => {
              return sw = xw(ww, dw), Object.hasOwn(Sw, sw.key) ? sw.key : null;
              var sw
            })), this.canyon = new Kw.j([{
              amplitude: 1,
              frequency: 1 / 260
            }], `${ww}WastelandCanyon`), this.canyonWarp = new Kw.j([{
              amplitude: 28,
              frequency: 1 / 90
            }], `${ww}WastelandCanyonWarp`), this.canyonMask = new Kw.j([{
              amplitude: 1,
              frequency: 1 / 650
            }], `${ww}WastelandCanyonMask`), this.patchNoise = new Kw.j([{
              amplitude: 1,
              frequency: 1 / 48
            }, {
              amplitude: .4,
              frequency: 1 / 14
            }], `${ww}WastelandPatch`), this.fineNoise = new Kw.j([{
              amplitude: .75,
              frequency: 1 / 16
            }, {
              amplitude: .25,
              frequency: .2
            }], `${ww}WastelandFine`), this.shared = {
              salt: this.salt,
              globalHeight: sw,
              canyon: this.canyon,
              canyonWarp: this.canyonWarp,
              canyonMask: this.canyonMask,
              patch: this.patchNoise,
              fine: this.fineNoise
            }
          }
          canyonDepth(ww, dw) {
            if (ww === this.canyonAtX && dw === this.canyonAtZ) return this.canyonAt;
            let xw = 0;
            const sw = kw(2.5 * (this.canyonMask.getOctaves(ww, dw) + .15));
            if (sw > 0) {
              const Kw = Math.abs(this.canyon.getOctaves(ww + this.canyonWarp.getOctaves(ww, dw), dw + this.canyonWarp.getOctaves(ww + 311, dw - 173))),
                ow = .09 * sw;
              if (Kw < ow) {
                const ww = kw((ow - Kw) / (.45 * ow));
                xw = ww * ww * (3 - 2 * ww)
              }
            }
            return this.canyonAtX = ww, this.canyonAtZ = dw, this.canyonAt = xw, xw
          }
          patch(ww, dw) {
            return this.patchNoise.getOctaves(ww, dw)
          }
          fine(ww, dw) {
            return this.fineNoise.getOctaves(ww, dw)
          }
        }
        var Rw = xw(4778),
          zw = xw(476),
          ew = xw(66524),
          Gw = xw(66517);
        const Fw = "oldWorks";

        function Zw(ww) {
          return Uint8Array.from(atob(ww), (ww => ww.charCodeAt(0)))
        }
        let Xw = null;

        function Bw() {
          return Xw ??= function() {
            const ww = new ew.d;
            return ww.set(0, 0, 0, Zw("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")), ww.set(0, 1, 0, Zw("isgBAAOAAR0AA4ABHQADgAEdAAOAAR0AAYABAlYdAAJWAYABHQADVh4AAYABngYAAYABAX8BgAEdAAGAAQF/AYABHQABgAEBfwGAAR0AAYABAX8BgAEdAAGAAQF/AVYdAAFWAX8BgAEdAAFWAX8eAAFWAX8BVp0GAAOAAR0AA4ABHQADgAEdAAOAAR0AA1YdAAGAAQJWHQADgAEeAAFWlCYA")), new Gw.d(Fw, {
              x: 0,
              y: 0,
              z: 0
            }, {
              x: 29,
              y: 40,
              z: 29
            }, ww)
          }(), Xw
        }
        const Lw = 3,
          gw = 6,
          wd = {
            name: Fw,
            get schematic() {
              return Bw()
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
              qualityDistribution: new Rw.e([{
                value: zw.g.UNCOMMON,
                weight: 1
              }, {
                value: zw.g.RARE,
                weight: 2
              }, {
                value: zw.g.EPIC,
                weight: 1
              }])
            }],
            spawnerBlockLocations: [{
              localX: 10,
              localY: 2,
              localZ: 16,
              mobTypeDistribution: new Rw.e([{
                value: "Draugr Zombie",
                weight: 1
              }])
            }]
          };

        function dd(ww, dw, xw) {
          return (0, jw.ib)(ww, [{
            prefab: wd,
            frequency: xw
          }, ...jw.h.map((ww => ({
            prefab: ww,
            frequency: dw
          })))])
        }
        class xd extends rw {
          constructor(ww, dw, xw, ow, vw, Ow) {
            super(ww, dw, xw, `${ow}DustFlats`, vw, Ow, dd(sw.m.MEDIUM, 1.25, Lw)), this.key = "dustFlats", this.floraChances = {
              deadBush: .012,
              rock: .0015,
              bone: 2e-4
            }, this.deadTreeChance = 3, this.fallenLogChance = 1, this.outcropChance = bw.dustFlats, this.height = void 0, this.treeMinDist = 20, this.topsoilBlockType = this.ids["Dry Grass Block"], this.height = new Kw.j([{
              amplitude: 5,
              frequency: 1 / 90
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${ow}DustFlatsHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(ww, dw) {
            return -2 + this.height.getOctaves(ww, dw)
          }
          soilTop(ww, dw, xw) {
            const sw = this.noise.patch(ww, xw);
            if (sw > .45) return this.ids.Gravel;
            if (sw < -.55) return this.ids.Sand;
            const Kw = this.noise.fine(ww, xw);
            return Kw > .3 ? this.ids["Messy Dirt"] : Kw < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
        }
        class sd extends rw {
          constructor(ww, dw, xw, sw, ow, vw) {
            super(ww, dw, xw, `${sw}ScorchedMesa`, ow, vw), this.key = "scorchedMesa", this.floraChances = {
              deadBush: .015,
              dryCactus: .0012,
              rock: 8e-4
            }, this.outcropChance = bw.scorchedMesa, this.deadTreeChance = 1, this.strataDepth = 90, this.canyonStrength = 1.3, this.height = void 0, this.bandPalette = void 0, this.treeMinDist = 45, this.topsoilBlockType = this.ids["Red Sand"], this.lowsoilBlockType = this.ids["Orange Baked Clay"], this.height = new Kw.j([{
              amplitude: 40,
              frequency: 1 / 300
            }, {
              amplitude: 12,
              frequency: 1 / 80
            }], `${sw}ScorchedMesaHeight`);
            const Ow = this.ids;
            this.bandPalette = [Ow["Orange Baked Clay"], Ow["Baked Clay"], Ow["Orange Baked Clay"], Ow["Brown Baked Clay"], Ow["Red Baked Clay"], Ow["Orange Baked Clay"], Ow["Yellow Baked Clay"], Ow["Baked Clay"], Ow["Light Gray Baked Clay"], Ow["Red Baked Clay"], Ow["White Baked Clay"], Ow["Brown Baked Clay"]]
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(ww, dw) {
            const xw = this.height.getOctaves(ww, dw) + 8;
            if (xw <= 6) return .6 * xw;
            const sw = (xw - 6) / 9,
              Kw = Math.floor(sw);
            return 3.6 + 9 * (Kw + kw((sw - Kw - .7) / .3)) * 1.5
          }
          soilTop(ww, dw, xw) {
            return dw >= 12 ? this.ids["Red Sand"] : this.noise.fine(ww, xw) > .45 ? this.ids["Messy Dirt"] : this.ids["Red Sand"]
          }
          soilBelow(ww, dw, xw, sw) {
            return dw >= sw - 1 ? this.ids["Red Sand"] : this.getStrataBlock(ww, dw, xw, sw) || this.lowsoilBlockType
          }
          getStrataBlock(ww, dw, xw, sw) {
            if (dw < -8) return 0;
            const Kw = this.noise.patch(.25 * ww, .25 * xw),
              ow = Math.floor((dw + 4 * Kw) / 3);
            return function(ww, dw, xw, sw, Kw, ow, vw) {
              const Sw = 1541459225 ^ sw;
              return Kw > .15 && dw >= vw - 16 && Ow(ow, 1, Sw) < .25 && Ww(ww, dw, xw, Sw) < .06
            }(ww, dw, xw, this.noise.salt, Kw, ow, sw) ? this.ids["Gold Ore"] : this.bandPalette[Math.floor(Ow(ow, 0, this.noise.salt) * this.bandPalette.length)]
          }
          getDryBedBlock(ww, dw, xw) {
            return this.ids["Red Sand"]
          }
        }
        class Kd extends rw {
          constructor(ww, dw, xw, sw, ow, vw) {
            super(ww, dw, xw, `${sw}ShatteredHighlands`, ow, vw), this.key = "shatteredHighlands", this.floraChances = {
              deadBush: .006,
              rock: .004
            }, this.outcropChance = bw.shatteredHighlands, this.deadTreeChance = 2, this.fallenLogChance = 1, this.strataDepth = 24, this.canyonStrength = .3, this.ridge1 = void 0, this.ridge2 = void 0, this.bumps = void 0, this.treeMinDist = 30, this.topsoilBlockType = this.ids["Rocky Dirt"], this.ridge1 = new Kw.j([{
              amplitude: 60,
              frequency: 1 / 240
            }], `${sw}HighlandsRidge1`), this.ridge2 = new Kw.j([{
              amplitude: 25,
              frequency: 1 / 110
            }], `${sw}HighlandsRidge2`), this.bumps = new Kw.j([{
              amplitude: 6,
              frequency: .02
            }], `${sw}HighlandsBumps`)
          }
          heightNoises() {
            return [this.ridge1, this.ridge2, this.bumps]
          }
          getGroundHeight(ww, dw) {
            return 1.2 * (85 - Math.abs(this.ridge1.getOctaves(ww, dw)) - Math.abs(this.ridge2.getOctaves(ww, dw))) - 25 + this.bumps.getOctaves(ww, dw)
          }
          soilTop(ww, dw, xw) {
            const sw = this.noise.fine(ww, xw);
            return dw > 58 ? sw > .35 ? this.ids.Gravel : sw < -.4 ? this.ids.Andesite : this.ids.Stone : dw > 36 ? sw > .25 ? this.ids.Gravel : sw < -.45 ? this.ids.Stone : this.ids["Rocky Dirt"] : sw > .3 ? this.ids["Messy Dirt"] : sw < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
          soilBelow(ww, dw, xw, sw) {
            const Kw = this.peakSeam(ww, dw, xw);
            return 0 !== Kw ? Kw : dw > 50 ? this.ids.Stone : dw > 34 ? this.ids["Rocky Dirt"] : this.ids.Dirt
          }
          getStrataBlock(ww, dw, xw, sw) {
            return this.peakSeam(ww, dw, xw)
          }
          peakSeam(ww, dw, xw) {
            const sw = function(ww, dw, xw, sw) {
              if (dw <= 40 || dw % 3 !== 0) return null;
              const Kw = 2600822924 ^ sw,
                ow = Ow(dw, 0, Kw),
                vw = ow < .4 ? "Coal Ore" : ow < .7 ? "Iron Ore" : null;
              return null === vw || Ww(ww >> 2, dw, xw >> 2, Kw) >= .25 ? null : Ww(ww, dw, xw, Kw) < .65 ? vw : null
            }(ww, dw, xw, this.noise.salt);
            return sw ? this.ids[sw] : 0
          }
        }
        class od extends rw {
          constructor(ww, dw, xw, ow, vw, Ow) {
            super(ww, dw, xw, `${ow}RuinFields`, vw, Ow, dd(sw.m.HIGH, 2.25, gw)), this.key = "ruinFields", this.floraChances = {
              deadBush: .02,
              rubble: .008,
              rock: .001,
              bone: 3e-4
            }, this.outcropChance = bw.ruinFields, this.deadTreeChance = 3, this.fallenLogChance = 2, this.canyonStrength = .45, this.height = void 0, this.treeMinDist = 12, this.topsoilBlockType = this.ids["Overgrown Dry Grass Block"], this.height = new Kw.j([{
              amplitude: 3,
              frequency: 1 / 80
            }, {
              amplitude: 1.5,
              frequency: .04
            }], `${ow}RuinFieldsHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(ww, dw) {
            return -3 + this.height.getOctaves(ww, dw)
          }
          soilTop(ww, dw, xw) {
            const sw = Ow(ww, xw, 461845907 ^ this.noise.salt);
            return sw < .05 ? this.ids["Mossy Messy Stone"] : sw < .08 ? this.ids["Messy Stone"] : sw < .09 ? this.ids["Cracked Stone Bricks"] : this.noise.fine(ww, xw) > -.1 ? this.ids["Overgrown Dry Grass Block"] : this.ids["Dry Grass Block"]
          }
        }
        class vd extends rw {
          constructor(ww, dw, xw, sw, ow, vw) {
            super(ww, dw, xw, `${sw}SaltFlats`, ow, vw), this.key = "saltFlats", this.floraChances = {
              deadBush: .002,
              bone: 6e-4
            }, this.outcropChance = bw.saltFlats, this.canyonStrength = 0, this.strataDepth = 6, this.height = void 0, this.treeMinDist = null, this.topsoilBlockType = this.ids.Chalk, this.lowsoilBlockType = this.ids.Sand, this.height = new Kw.j([{
              amplitude: 1.5,
              frequency: 1 / 120
            }, {
              amplitude: .6,
              frequency: .05
            }], `${sw}SaltFlatsHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(ww, dw) {
            return -8 + this.height.getOctaves(ww, dw)
          }
          soilTop(ww, dw, xw) {
            const sw = this.noise.patch(ww, xw);
            return sw > .5 ? this.ids.Sand : sw < -.55 ? this.ids.Clay : this.ids.Chalk
          }
          soilBelow(ww, dw, xw, sw) {
            return dw >= sw - 2 ? this.ids.Sand : this.ids.Clay
          }
          getStrataBlock(ww, dw, xw, sw) {
            return this.noise.sinkholes.wallBlock(ww, dw, xw, sw)
          }
        }
        class Od extends rw {
          constructor(ww, dw, xw, sw, ow, vw) {
            super(ww, dw, xw, `${sw}SurvivorGrove`, ow, vw), this.key = "survivorGrove", this.floraChances = {
              grass: .12,
              tallGrass: .015,
              deadBush: .004
            }, this.mapleTreeChance = 6, this.deadTreeChance = 1, this.canyonStrength = .3, this.outcropChance = bw.survivorGrove, this.height = void 0, this.treeMinDist = 9, this.topsoilBlockType = this.ids["Grass Block"], this.height = new Kw.j([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${sw}SurvivorGroveHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(ww, dw) {
            return -3 + this.height.getOctaves(ww, dw)
          }
          soilTop(ww, dw, xw) {
            return this.noise.fine(ww, xw) < -.6 ? this.ids["Dry Grass Block"] : this.ids["Grass Block"]
          }
          getDryBedBlock(ww, dw, xw) {
            return this.ids.Dirt
          }
        }
        const Wd = {
          buildBiomes: function(ww) {
            let {
              Ub: dw,
              blockMetadata: xw,
              worldGenerator: sw,
              seed: Kw,
              biomeOpts: vw,
              biomeAt: Ow
            } = ww;
            const Ww = [dw, xw, sw, Kw, vw, new Qw(Kw, xw, Ow)],
              Cw = {
                dustFlats: new xd(...Ww),
                scorchedMesa: new sd(...Ww),
                shatteredHighlands: new Kd(...Ww),
                ruinFields: new od(...Ww),
                saltFlats: new vd(...Ww),
                survivorGrove: new Od(...Ww)
              },
              Hw = (0, ow.m)(xw);
            return Object.keys(Sw).map((ww => ({
              biome: Cw[ww],
              frequency: Sw[ww],
              altBiome: null,
              ...Hw
            })))
          }
        }
      },
      441: (ww, dw, xw) => {
        xw.d(dw, {
          b: () => sw
        });
        class sw {
          constructor(ww, dw) {
            this.keyToValueTable = ww, this.valueToKeyTable = void 0;
            const xw = {};
            for (const sw in this.keyToValueTable) {
              const ww = this.keyToValueTable[sw];
              if (void 0 !== xw[ww]) throw new Error(`Duplicate value found in bi-directional table: ${String(ww)}`);
              xw[ww] = "string" === dw ? sw : Number(sw)
            }
            this.valueToKeyTable = xw
          }
          get(ww) {
            return this.keyToValueTable[ww]
          }
          entries() {
            return Object.keys(this.keyToValueTable).map((ww => {
              const dw = this.keyToValueTable[ww];
              return [this.valueToKeyTable[dw], dw]
            }))
          }
          reverseGet(ww) {
            return this.valueToKeyTable[ww]
          }
        }
      },
      66517: (ww, dw, xw) => {
        xw.d(dw, {
          d: () => Kw
        });
        var sw = xw(66524);
        class Kw {
          constructor(ww, dw, xw, Kw) {
            let ow = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new sw.d,
              vw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {
                x: 0,
                y: 0,
                z: 0
              },
              Ow = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              Ww = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
            this.name = ww, this.startOffset = dw, this.dimensions = xw, this.rleChunkStorage = Kw, this.blockData = ow, this.pasteOffset = vw, this.lobbyCode = Ow, this.disjoint = Ww
          }
          getRLEChunk(ww, dw, xw) {
            return this.rleChunkStorage.get(ww, dw, xw)
          }
          getNumRLEChunks() {
            return this.rleChunkStorage.getNumItems()
          }* getRLECoords() {
            const ww = [0, 0, 0];
            for (const {
                x: dw,
                y: xw,
                z: sw
              }
              of this.rleChunkStorage) ww[0] = dw, ww[1] = xw, ww[2] = sw, yield ww
          }
        }
      },
      66524: (ww, dw, xw) => {
        xw.d(dw, {
          d: () => sw
        });
        class sw {
          constructor() {
            this.storage = new Map, this.zeroStorage = new Map, this.mutationCountMask = 2147483647, this.mutationCount = 0, this.itemCount = 0, this.hasBoxes = !1
          }
          set(ww, dw, xw, sw) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const Kw = 1023 & ww | (1023 & dw) << 10 | (1023 & xw) << 20;
            let ow = sw;
            if (Ww(ww) && Ww(dw) && Ww(xw) || (ow = new Sw(ww, dw, xw, sw), this.hasBoxes = !0), Math.abs(ww) < 512 && Math.abs(dw) < 512 && Math.abs(xw) < 512) {
              const ww = this.unbox(this.zeroStorage.get(Kw));
              return this.zeroStorage.has(Kw) || this.itemCount++, this.zeroStorage.set(Kw, ow), ww
            }
            const vw = ww >> 10 & 1023 | (dw >> 10 & 1023) << 10 | (xw >> 10 & 1023) << 20;
            let Ow = this.storage.get(vw);
            Ow || (Ow = new Map, this.storage.set(vw, Ow));
            const Cw = this.unbox(Ow.get(Kw));
            return Ow.has(Kw) || this.itemCount++, Ow.set(Kw, ow), Cw
          }
          get(ww, dw, xw) {
            var sw;
            const Kw = 1023 & ww | (1023 & dw) << 10 | (1023 & xw) << 20;
            if (Math.abs(ww) < 512 && Math.abs(dw) < 512 && Math.abs(xw) < 512) return this.unbox(this.zeroStorage.get(Kw));
            const ow = ww >> 10 & 1023 | (dw >> 10 & 1023) << 10 | (xw >> 10 & 1023) << 20;
            return this.unbox(null === (sw = this.storage.get(ow)) || void 0 === sw ? void 0 : sw.get(Kw))
          }
          remove(ww, dw, xw) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const sw = 1023 & ww | (1023 & dw) << 10 | (1023 & xw) << 20;
            if (Math.abs(ww) < 512 && Math.abs(dw) < 512 && Math.abs(xw) < 512) return void(this.zeroStorage.delete(sw) && this.itemCount--);
            const Kw = ww >> 10 & 1023 | (dw >> 10 & 1023) << 10 | (xw >> 10 & 1023) << 20,
              ow = this.storage.get(Kw);
            ow && ow.delete(sw) && this.itemCount--
          }
          removeBy(ww) {
            for (const {
                x: dw,
                y: xw,
                z: sw,
                val: Kw
              }
              of this.iterate(!0)) {
              ww(dw, xw, sw, Kw) && this.remove(dw, xw, sw)
            }
          }
          unbox(ww) {
            return this.hasBoxes && Hw(ww) ? ww.val : ww
          }* iterate(ww) {
            let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mw;
            const xw = this.mutationCount;
            for (const sw of dw(this.zeroStorage)) {
              if (!this.zeroStorage.has(sw)) continue;
              const dw = this.zeroStorage.get(sw);
              if (this.hasBoxes && Hw(dw) ? yield {
                  x: dw.x,
                  y: dw.y,
                  z: dw.z,
                  val: dw.val
                } : yield {
                  x: Kw(sw),
                  y: ow(sw),
                  z: vw(sw),
                  val: dw
                }, !ww && xw !== this.mutationCount) throw new Dw
            }
            for (const sw of dw(this.storage)) {
              const Kw = this.storage.get(sw);
              if (Kw)
                for (const ow of dw(Kw)) {
                  if (!Kw.has(ow)) continue;
                  const dw = Kw.get(ow);
                  if (this.hasBoxes && Hw(dw) ? yield {
                      x: dw.x,
                      y: dw.y,
                      z: dw.z,
                      val: dw.val
                    } : yield {
                      x: Ow(sw, ow, 0),
                      y: Ow(sw, ow, 10),
                      z: Ow(sw, ow, 20),
                      val: dw
                    }, !ww && xw !== this.mutationCount) throw new Dw
                }
            }
          }
          entries() {
            return Array.from(this.iterate(!0))
          }
          iterateUnorderedAllowingMutation() {
            return this.iterate(!0, bw)
          }
          forEachUnordered(ww) {
            this.zeroStorage.forEach(((dw, xw) => {
              this.hasBoxes && Hw(dw) ? ww(dw.x, dw.y, dw.z, dw.val) : ww(Kw(xw), ow(xw), vw(xw), dw)
            })), this.storage.forEach(((dw, xw) => {
              dw.forEach(((dw, sw) => {
                this.hasBoxes && Hw(dw) ? ww(dw.x, dw.y, dw.z, dw.val) : ww(Ow(xw, sw, 0), Ow(xw, sw, 10), Ow(xw, sw, 20), dw)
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
            let ww = 0;
            for (const dw of this.storage.values()) ww += dw.size;
            return ww += this.zeroStorage.size, ww
          }
        }

        function Kw(ww) {
          return ww << 22 >> 22
        }

        function ow(ww) {
          return ww << 12 >> 22
        }

        function vw(ww) {
          return ww << 2 >> 22
        }

        function Ow(ww, dw, xw) {
          return ((ww >> xw & 1023) << 10 | dw >> xw & 1023) << 12 >> 12
        }

        function Ww(ww) {
          return ww << 12 >> 12 === ww && (0 !== ww || 1 / ww > 0)
        }
        class Sw {
          constructor(ww, dw, xw, sw) {
            this.x = ww, this.y = dw, this.z = xw, this.val = sw, Cw.add(this)
          }
        }
        const Cw = new WeakSet;

        function Hw(ww) {
          return "object" === typeof ww && null !== ww && Cw.has(ww)
        }

        function bw(ww) {
          return ww.keys()
        }

        function mw(ww) {
          return Array.from(ww.keys()).sort(((ww, dw) => ww - dw))
        }
        class Dw extends Error {
          constructor() {
            super(`${sw.name} has been mutated during iteration`)
          }
        }
      },
      66498: (ww, dw, xw) => {
        xw.d(dw, {
          d: () => sw,
          h: () => vw
        });
        class sw {
          constructor(ww, dw, xw) {
            var sw;
            this.name = ww, this.max = dw, this.Vk = xw, this.head = new Ow(0, null, null), this.size = 0, this.epoch = 0, this.epochStartMs = Date.now(), this.hits = 0, this.misses = 0;
            const Kw = setInterval((() => {
              this.dropIdleEntriesIfDue(Date.now())
            }), xw);
            null === (sw = Kw.unref) || void 0 === sw || sw.call(Kw)
          }
          setMax(ww) {
            for (this.max = ww; this.size > ww;) this.drop(this.head.prev)
          }
          partition() {
            return new Kw(this)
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
          recordLookup(ww) {
            if (void 0 !== ww) return this.hits++, ww.epoch = this.epoch, this.head.next !== ww && (Ww(ww), this.linkFirst(ww)), ww.value;
            this.misses++
          }
          add(ww) {
            this.dropIdleEntriesIfDue(Date.now()), ww.epoch = this.epoch, this.linkFirst(ww), this.size++, this.size > this.max && this.drop(this.head.prev)
          }
          replace(ww, dw) {
            Ww(ww), this.size--, this.add(dw)
          }
          dropIdleEntriesIfDue(ww) {
            ww - this.epochStartMs >= this.Vk && (this.dropEntriesIdleSince(this.epoch - 1), this.epoch++, this.epochStartMs = ww)
          }
          dropEntriesIdleSince(ww) {
            for (; this.size > 0 && this.head.prev.epoch < ww;) this.drop(this.head.prev)
          }
          drop(ww) {
            Ww(ww), ww.entries.delete(ww.key), this.size--
          }
          linkFirst(ww) {
            const dw = this.head.next;
            ww.prev = this.head, ww.next = dw, dw.prev = ww, this.head.next = ww
          }
        }
        class Kw {
          constructor(ww) {
            this.partitioner = ww, this.entries = new Map
          }
          get(ww, dw) {
            return this.partitioner.recordLookup(this.entries.get(vw(ww, dw)))
          }
          set(ww, dw, xw) {
            const sw = vw(ww, dw),
              Kw = new Ow(sw, xw, this.entries),
              ow = this.entries.get(sw);
            this.entries.set(sw, Kw), void 0 === ow ? this.partitioner.add(Kw) : this.partitioner.replace(ow, Kw)
          }
        }
        const ow = 2 ** 25;

        function vw(ww, dw) {
          return ww > -ow && ww < ow && dw > -ow && dw < ow ? ww * (2 * ow) + dw : `${ww}|${dw}`
        }
        class Ow {
          constructor(ww, dw, xw) {
            this.key = ww, this.value = dw, this.entries = xw, this.prev = this, this.next = this, this.epoch = 0
          }
        }

        function Ww(ww) {
          ww.prev.next = ww.next, ww.next.prev = ww.prev
        }
      },
      66533: (ww, dw, xw) => {
        function sw(ww) {
          const dw = atob(ww),
            xw = new Uint8Array(dw.length);
          for (let sw = 0; sw < dw.length; sw++) xw[sw] = dw.charCodeAt(sw);
          return xw
        }
        xw.d(dw, {
          b: () => sw
        })
      },
      66503: (ww, dw, xw) => {
        xw.d(dw, {
          e: () => Qw,
          h: () => fw,
          l: () => Tw,
          n: () => Gw,
          p: () => Fw,
          q: () => gw,
          r: () => Uw,
          s: () => rw,
          v: () => Lw,
          x: () => Bw,
          y: () => Rw,
          z: () => iw,
          B: () => qw,
          D: () => aw,
          F: () => kw,
          J: () => zw,
          L: () => jw,
          N: () => lw,
          Q: () => Aw,
          U: () => Zw,
          Y: () => Xw,
          ab: () => ew,
          db: () => uw,
          fb: () => hw,
          ib: () => pw
        });
        var sw = xw(66436),
          Kw = xw(476),
          ow = xw(66510),
          vw = xw(66514),
          Ow = xw(66517),
          Ww = xw(66524),
          Sw = xw(66533);

        function Cw(ww, dw, xw) {
          const sw = new Ww.d;
          for (const ow of xw) {
            const ww = sw.get(ow.chunkX, ow.chunkY, ow.chunkZ);
            if (!(0, Kw.J)(ww)) throw new Error(`Duplicate chunk at ${ow.chunkX}, ${ow.chunkY}, ${ow.chunkZ}`);
            sw.set(ow.chunkX, ow.chunkY, ow.chunkZ, ow.rle)
          }
          return new Ow.d(ww, {
            x: 0,
            y: 0,
            z: 0
          }, dw, sw)
        }
        const Hw = {
          treeJungleLarge1: Cw("treeJungleLarge1", {
            x: 31,
            y: 33,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Sw.b)("gIACAA==")
          }]),
          treeJungleLarge2: Cw("treeJungleLarge2", {
            x: 28,
            y: 35,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Sw.b)("gIACAA==")
          }]),
          treeMapleLarge1: Cw("treeMapleLarge1", {
            x: 24,
            y: 27,
            z: 24
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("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")
          }]),
          treeMapleLarge2: Cw("treeMapleLarge2", {
            x: 32,
            y: 34,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("iB4AAdIBAgAB0gEdAAHSAQEAAdIBHAAB0gGeBwAB0gEeAATSAQIAAdIBGQAB4w8BAALSAQIAAdIBGQAG0gEeAAHSAeoFAAHSAQIAAeMPAQAC0gEaAAHSAQIAAdIBAQAB0gEZAAHSARkAAdIBBAAB4w8B0gEZAAHSAQQAAdIBEQAB0gEDAAHSARwABdIBGQAB0gEBAAXSARoACNIBGQAB0gEBAAHSAQEAAtIBHAAB0gEBAAHSAY0FAALSAR0AAdIBAgAB0gEYAAHSAQEAAdIBAQAE0gEXAAjSARMAAtIBAgAB0gECAAHSAQQAAtIBEgAB0gEBAAHSAQMAA9IBAwAB0gETAAHSAQoAAdIBDAAD0gECAAHSAQEAAdIBGAAD0gEBAATSARkAAtIBAeMPAdIBAQAD0gEWAAHSAQEAAtIBBQAB4w8YAAHjDwHSAQEAAdIBHwAB0gEBAAHSAaoFAAHSAQIAAdIBAQAB0gEOAAHSAQYAAdIBAwAB0gECAALSAQHjDw0AAdIBBAAC0gEEAAHSAQIAA9IBAQAC0gENAAHSAQQAAeMPAQAB0gEBAAfSARQABNIBAQAC0gEBAAPSAQEAAtIBFAAC0gECAAPSAQEAAdIBAQAB0gEMAAHSAQEAAdIBAeMPAdIBAwAB0gEBAAHSAQMAAdIBEQAB0gECAAHSAQHjDwEAAtIBFgAD0gEBAAHSAQMAAtIBFgAB0gECAALSAQEAAdIBGQAB0gEFAALSAQEAAdIBHAAD0gEdAAHSAR8AAdIB3QQAAdIBAQAB0gEGAAHSAQUAAQkDAAHSAQwAA9IBBAAB0gEBAALSAQMAAdIBAQAB0gEBAAHSAQ4AAtIBBAAB0gEBAAHSAQMAAuMPAQAB0gEB4w8B0gEB4w8MAAHSAQUAAdIBAQAB0gECAAHSAQEABdIBFAAB0gEBAAHSAQMABdIBAgAB4w8UAAHSAQIAAtIBAQAD0gEPAAHjDwcAAdIBBAAC0gEQAALSAQEAAtIBAQAB0gEXAAHjDwEABdIBAQAB0gEYAAHSAQHjDwHSAQEAAtIBAQAC0gEWAAXSAQIAAdIBGgAC0gEfAAHSAQIAAdIBAQAB0gEdAAHSAb0DAAHSAQIAAdIBHQAB0gF9AALSAQEAAdIBBgAC0gEBAAHSAQEAAQkBAAHSAQ0AAdIBAgABCQHSAQQAAtIBAQAB0gEBAAHSAQMAAtIBDgAC0gEGAALSAQIAAtIBAgAB0gENAAHSAQEAAdIBAQAB0gECAAEJAtIBAQAB0gECAAHSAQEAAtIBAQAB0gEMAAHSAQcAAdIBAwAG0gEVAAHSAQQAA9IBAQAB4w8B0gEcAAHjDwLSAQ4AAtIBAeMPAQAB0gEBCQIAAtIBFgAE0gEBAAHSAQEAA9IBFwAB0gEBAAPSAQEAAdIBAQAB0gEWAALSAQEABNIBGQAB0gEBAAXSARkAAdIBAQAC0gEBAAPSARsAAdIBAgAB4w+9AwAC0gEdAAPSAQEAAdIBHAAB0gFgAALSAQMAAQkB0gEBAAHSAQIAAgkDAAHSAQsAAdIBAQkB0gEBCQYABtIBAQABCQEAA9IBCQAB0gEBAAXSAQQABNIBAeMPBAAB4w8B0gEMAAHjDwHSAQEAAtIBAgkD0gEDAAHSAQYAAdIBCwAB0gEFAAHSAQEJBAAC0gEBAAHSAQQAAdIBEQAD0gEDAAPSAREAAtIBAQkDAAHSAQEAAdIBBQAC0gENAAHSAQEAAtIBAgABCQHSAQEAAdIBFgAB0gEB4w8G0gEBAAHSAQEAAdIBFQAC0gECAAPSAQEAAdIBFwAC0gEBAATSARkAAtIBAQAG0gEYAAHSAQEABNIBGwAB4w8BAAHSAQEAAdIBvAMAAdIBAQAD0gEbAAPSAR4AAtIBAeMPSQAB0gERAALSAQIJBAABCQMAAgkB4w8DAAHSAQwAAtIBAQkB0gEBAAHSAQEJBAAB0gEDAALSAQIAAeMPAdIBDgAD0gEBCQMAAdIBAwAC0gECAAHSAQEAAtIBCgAB0gEBAATSAQIAA9IBAgAC0gEB4w8BAAHSAQEABNIBCwAB0gELAAHSAQIAAdIBAgAB4w8C0gERAAHjDwLSAQMAAdIBAgAB0gEBAALSAQ0AAdIBAQkBAAHjDwIAAdIBAeMPAwAB4w8B0gEQAALSAQEABdIBAeMPAQAB0gEVAALSAQMABdIBGgAC0gEB4w8B0gECAAHSARUAAdIBAwAB0gEBAALSARkAAeMPAdIBAeMPAdIBAQAB0gEcAAXSARsABNIBHgAB4w+eAwAB0gEBCQHSAR0AAdIBAQAC0gEbAALSAQEAAdIBHQAB0gEFAAEJHwADCQQAAdIBEQAB0gEBAAEJBwABCQEAAdIBAQAB0gEQAAPSAQEAAdIBAQkHAAHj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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Sw.b)("gIACAA==")
          }]),
          treePalmLarge1: Cw("treePalmLarge1", {
            x: 11,
            y: 14,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("xQoAAeYP/gcAA/ADnQgAA/AD2wcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AOdBQAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMbAAHmDwHwAwIAAfYDAgAB8AMB5g8ZAAXwAx0AAfADvAcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AP8BwAD8APdBwAD8AP+BwAB5g+6tQEA")
          }]),
          treePalmLarge2: Cw("treePalmLarge2", {
            x: 13,
            y: 16,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("hgsAAeYP/gcAA/ADnQgAA/AD/QcAA/AD2gcAAfADBwAB8AMYAALwAwEAAfADAQAC8APcBAAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDGgAB5g8B8AMDAAH2AwMAAfADAeYPFwAH8AMcAAHwA7sHAAHwAwcAAfADGAAC8AMBAAHwAwEAAvAD+wcAA/AD/QcAA/AD3QcAA/AD/gcAAeYP+aQBAA==")
          }]),
          treePineLarge1: Cw("treePineLarge1", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Sw.b)("zUgAA9AB/AcAAdABAagNBNABGwAD0AGdBwAB0AEgAALQARsAAeQPBtABGgAD0AEBCgHQAR0AAtABHgAC0AEfAAHkD7wGAALQAQIKHQAB0AECCgHQARsAAtABAgoC0AEBqA0ZAAHQAQMKAtABGwAC0AEBCgHQAR0AAdABAQoB0AEdAAPQAR4AAeQPnQYAAdABAgoB0AEbAAHQAQHkDwIKAtABGQAD0AECCgPQARkAAtABAwoB0AEcAAPQAR4AAtABHgAB0AEfAAHQAb0GAAHQAQEAAagNAdABGgAD0AEB5A8E0AEaAAHQAQEKA9ABHAAD0AG7BwAG0AEcAAHQAQEAAdABj4cBAA==")
          }]),
          treePineLarge2: Cw("treePineLarge2", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Sw.b)("y1AAA9ABvAcAAtABAagNPAABqA0F0AEbAAHkDwLQAZwHAAPQAQHkDx4AAtABGwAG0AEbAAHQAQHkDwHQAQEKAdABHAAD0AH7BgAD0AECCh0AAdABAgoB0AEaAAHkDwLQAQIKAtABGgAB0AEDCgLQARoAAtABAgoB0AEcAAPQAR4AAdABHwAB0AGcBgAB0AEB5A8B0AECCgHQAQGoDRsAAdABAgoB0AEaAAPQAQIKA9ABGQAC0AEDCgHQARoAAdABAwoB0AEcAAHQAQEKAdABHQAB0AEB5A8B0AEdAALQAZwGAAfQARwAAdABHAAC0AEB5A8F0AEZAALQAQEKAdABAeQPAtABGgAB0AEB5A8BCgHQAR0AAtAB2wYAB9ABOgAC0AEB5A8C0AEdAAHQAQHkDwLQAR0AAdAB/QYAA9ABAeQP8ncA")
          }]),
          treeSpectralLarge1: Cw("treeSpectralLarge1", {
            x: 37,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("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AuAMAv8MAwAD/wwTAAH/DAEAA+AMBQAC4AwB/wwTAAH/DAEAA+AMBAAF/wwHAAL/DAkAAv8MAuAMAf8MAQAB/wwCAAH/DAHgDAEAAeAMCAAD/wwDAAHgDAQAAf8MAgAB4AwFAAT/DAgABP8MAQAD4AwDAAH/DAEAAf8MAQAB/wwEAAHdDALgDAH/DAcABv8MA+AMAwAB/wwBAAHgDAH/DAEAAeAMBwAB/wwFAALgDAP/DAMAAuAMCAAB/wwLAAH/DAEAAf8MAuAMBQAB/wwXAAHgDAL/DBsAAf8MAgAB/wwB4AwB/wwGAATgDAQAAf8MDgAB4AwBAAH/DAYABOAMBAAB/wwSAAPgDAMABv8MAQAB/wwNAAH/DAHgDAIAA+AMAf8MAgAH/wwBAAH/DMcDAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAC/wwB4AwB/wwUAALgDAH/DAUAAf8MAuAMAv8MEgAE4AwFAAb/DBEAA+AMAQAB/wwFAAHgDAb/DAMAAv8MCAAB/wwD4AwD/wwDAAHgDAMAAf8MAwAC4AwCAAP/DAMAAuAMAgAD4AwBAAHgDAH/DAHgDAQAAf8MBgAC/wwC4AwD/wwB4AwCAATgDAEAAf8MAwAB/wwLAAP/DAEAAuAMBQAD4AwCAAH/DAMAAf8MDgAB4AwD/wwFAAHgDBcAAf8MAeAMAf8MBgAB4AwUAAH/DAHgDAH/DAcAA+AMDAAB/wwIAAHgDAQAAeAMAf8MAQAB3QwD4AwCAAH/DAgAAf8MAwAB/wwIAAPgDAIAAd0MA/8MAQAB/wwIAAH/DAMAAf8MAwAB/wwB4AwB/wwCAALgDAL/DAEABv8MiQUAAuAMFAAC4AwGAAL/DAPgDAEAAf8MDwAD4AwIAAT/DALgDA4AB+AMBAAB/wwBAAL/DAEAAv8MAuAMAf8MAQAC4AwBAAHgDAMABuAMAv8MAQAB/wwBAAH/DAQAAf8MAeAMAwAC4AwBAAbgDAEABuAMAQAB/wwOAAL/DAEAA+AMAQAH4AwDAAH/DBEAAf8MAuAMAf8MBQAB4AwFAAP/DAEAAf8MDQAB/wwGAAPgDAQAA/8MAQAB/wwMAAL/DAUABOAMBAAD/wwBAAH/DAwAAf8MAwAB/wwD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/wwCAAL/DAHgDAH/DAkAAv8MAgAB/wwDAAL/DAEAAf8MAuAMAQAB/wwBAAHgDAEAAeAMAf8MAeAMAf8MCQAD/wwFAAHgDAEAAv8MAQAC4AwB/wwB4AwB/wwCAAHgDAL/DAwAAv8MBAAB/wwB4AwD/wwBAAL/DAEAAf8MAQAD/wwJAAL/DAHdDAYAAf8MAQAB3QwBAALgDAL/DAEAA/8MVgAH4AwaAAXgDPgDAAHgDB8AAuAMIAAB4AwyAAH/DAEAAf8MHwAB4AwdAAH/DAEAAv8MAQAB/wwbAAP/DAHgDAoAAuAMEAAB4AwBAAH/DAgAAv8MBOAMBQAB/wwUAAH/DAEAAf8MBuAMAf8MAgAB/wwSAAn/DAHgDAEAA+AMEgAB/wwBAAL/DAHgDAEAAf8MAeAMAQAC/wwB3QwUAAH/DAMAAd0MAf8MAd0MAf8MAQAB3QwB/wxYAAXgDJAEAAH/DB8AAf8MEgAB/wwMAAH/DBIAAf8MDAAB/wwKAAH/DAcAAf8MCwAB/wwB4AwKAAH/DAcAAf8MCwAB4AwB/wwBAAH/DAgAAf8MBwAB/wwLAAL/DAoAAf8MBwAB/wwOAAH/DAgAAf8MAeAMBgAB/wwNAAH/DAcAAf8MAQAG4AwB/wwB4AwB/wwYAAH/DAfgDBcAAeAMAv8MA+AMAv8MAQAC/wwVAAHgDAH/DAEAA/8MAQAD/wwYAAL/DAHdDAH/DAHgDJkGAAH/DBMAAf8MAQAB4AwJAAH/DBMAAeAMCwAB/wwfAAL/DAMAA+AMAf8MFAAC4AwBAAP/DAbgDAH/DBMAAv8MAQAC4AwD/wwD4AwC/wwUAAv/DBkAA/8MAd0MAf8MAeAMAf8M2gUAAf8MHwAB/wwCAAH/DBMAAf8MCAAB/wwCAAH/DAIAAf8MEAAB/wwIAAH/DAIAAf8MAgAB/wwQAAH/DAcAAf8MAeAMAgAB/wwCAAH/DBAAAf8MAQAD/wwHAAH/DAEAAv8MDwAB/wwC4AwD/wwB4AwBAAH/DAEAAf8MAQAD4AwBAAH/DA8ABv8MAuAMAgAB/wwB4AwB/wwC4AwC/wwRAAH/DAEAAv8MAeAMAf8MAeAMBP8MAeAMAQAB4AwB/wwRAAHdDAL/DAHdDAIAAd0MAf8MAt0MAQAD/wyvBgAB/wwfAAH/DAMAA/8MAwAB/wwVAAH/DAIABf8MAgAB/wwEAAH/DBAAAf8MAQAB4AwF/wwB4AwBAAH/DAIAAf8MAgAB/wwQAAf/DALgDAH/DAHgDAX/DBEAAf8MAQAD/wwC4AwD/wwCAAHdDAH/DAHdDBIABf8MAgAB3QzZBQAB/wwfAAH/DB8AAf8MCwAB/wwTAAH/DAsAAf8MEgAB4AwD/wwJAAH/DBEABv8MCAAB4AwQAAH/DAHgDAX/DALgDAQAAv8MAeAMEAAH/wwF4AwBAAHgDAH/DBEAAd0MBv8MA+AMAf8MBAAB/wwRAAHdDAH/DALdDAL/DAHdDAL/DEgA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Sw.b)("w18AAf8M3wcAAf8MPAAB/wzBBgAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MHQAB4AwBAAH/DL0HAAH/DAHgDAEAAf8MHQAD4AwB/wwbAAX/DPsFAAH/DB8AAf8MYAAB/ww/AAPgDAH/DBsABeAMHAAD4AycBwAB/wwfAALgDAP/DBsABOAMHAAC4AwD/wybBgAB/wwfAAH/DCIAAf8MHAAB/wwB4AwBAAH/DBwAAf8MAQAC/wwcAAHgDAIAAf8MHAAD4AwB/wwcAAHgDAP/DJwFAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MXwAB/wwfAAHgDAH/DB4AAf8MHwAC/wwBAAHgDBwABP8MnAYAAf8MfwAB/wwfAAH/DB8AAf8MAeAMAf8MHQAB/wygDwAB/wwfAAH/DB8AAf8MHwAB/wzeDgAB/ww/AAH/DL8IAAH/DB8AAf8M3wYAAf8MHwAB/wwfAAHgDP8wAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Sw.b)("EgAB/wwfAAH/DN8HAALgDAH/DB0AAeAMAd0M3QcAAf8MA+AMAf8MHAAB/wwB4AwC3QwcAAH/DAHgDB4AAd0MngcAAf8MA+AMAf8MGwAC/wwB4AwB/wwcAAH/DALgDAL/DBsAAf8MnQcAAeAMAQAE4AwB/wwEAAL/DBQAAv8MAuAMBQAB4AwXAAH/DAHgDAL/DAUAAd0MAf8MFQAD/wwB3QwdAAH/DP0GAAH/DAPgDAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAC/wwB4AwBAAHgDAQAAd0MAuAMEwAB4AwD/wwB4AwB/wwFAAL/DBUAAf8MAQAB3QwB/wwGAAH/DBQAAf8MAd0M/QYAAf8MAeAMA/8MAwAD/wwC4AwB/wwB4AwQAAH/DAEABP8MBAAC/wwB4AwC/wwRAAb/DAQABP8MFAAC/wwJAAHdDBQAAv8M/QYAAeAMBf8MBAAC4AwTAAf/DAMAAuAMA/8MEQAH/wwDAAHdDAIAAf8MEwAE/wwB3QwcAAHdDPwGAAH/DALgDAX/DAEAAeAMBP8MAQAC4AwPAAL/DAHgDAX/DAIAAv8MAt0MAf8MEQAB/wwB4AwG/wwKAAH/DA8AAf8MAd0MA/8MCwAB/wwPAAH/DA8AAf8M5gYAAv8MBgAC4AwF/wwB4AwBAAX/DAsAAf8MBQAB/wwBAAHgDAX/DAMAAv8MAd0MDAAB3QwFAAHgDAEABv8MEAAB/wwIAAH/DAHdDAEAAf8MAd0MAf8MGgAB/wz2BgAB/wwHAAH/DALgDAEAA/8MAQAH/wwDAAH/DAQAAv8MAuAMBAAC/wwB4AwB/wwBAAP/DAEAAv8MAd0MA/8MBAAB/wwEAAH/DAHgDAHdDAL/DAIAA/8MAuAMAQAD/wwLAAH/DAQAAv8MBwAB4AwB/wwB3QwBAAH/DAwAAv8MHwAB/wzmBgAB4AwBAAL/DAMAAf8MAuAMAf8MAeAMAgAI/wwJAAL/DALgDAQABP8MAwAH/wwKAAP/DAQAAv8MAeAMAf8MBQAB3QwC/wwEAAL/DALgDAYAAf8MBQAC4AwD/wwMAAPgDA0AAd0MEAAC3QzpBgAC4AwB/wwBAAH/DAEAAeAMAf8MAwAH/wwBAAH/DAsAAeAMAf8MAQAB/wwBAAL/DAHgDAH/DAMABf8MAwAB/wwB4AwB/wwIAAP/DAMAAf8MAd0MAv8MBAAD/wwB3QwB/wwCAALgDAEAAf8MBwAC/wwDAAH/DAIAAt0MCAAB/wwDAAH/DAEAAf8MHwAB/wziBgAB/wwDAAH/DAEAAf8MAQAD/wwDAAH/DAHdDAH/DAEABv8MAQAB4AwGAAL/DAIAAv8MAQAE/wwB4AwB/wwB4AwB/wwDAAb/DAIAAuAMBAAC/wwCAAf/DAHdDAP/DAQACP8MBgAB/wwBAAL/DAkAAf8MCAAB3QwC/wwIAAP/DBMAAv8MCQAB/wwB3QwUAAH/DAHdDMwGAAX/DAEAAv8MAeAMAwAE/wwE4AwBAAH/DAMAAf8MAeAMAf8MBOAMBf8MAuAMAf8MBAAE/wwCAALgDAQAAf8MAQAB/wwC4AwI/wwBAAHdDAH/DAUAAd0MAv8MAQAC4AwB/wwB4AwEAAb/DAIAA/8MCgAD/wwB4AwC/wwGAAX/DBEAAf8MAd0MAeAMAQAC/wwEAAHdDAEAA/8MEwAB3QwIAAL/DBYAAf8MpgYAAf8MAQAE4AwF/wwBAAH/DAEAAf8MBgAF4AwBAAL/DAIAAeAMAf8MBOAMBv8MAQAC4AwGAAH/DAEABeAMBQAE4AwH/wwJAAH/DAEAAf8MAQAE4AwCAAHgDAH/DAPgDAL/DAHdDAH/DAHdDAL/DAoAAf8MAgAC/wwBAAHgDAH/DAMAAv8MAQAB/wwBAAH/DBAAAv8MAQAC/wwB4AwBAAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAF/wwEAAHdDAH/DBUAAv8MAd0MqAYAA+AMBf8MCQAB/wwE4AwBAAH/DAEAAf8MAwAB/wwBAATgDAX/DAkAAeAMBP8MA+AMAf8MAgAC/wwC4AwBAAf/DAkAAd0MBP8MA+AMAgAB/wwCAAH/DAHgDAL/DAHgDAHdDAL/DAHdDAsAAf8MAeAMA/8MA+AMAQAB3QwBAAT/DAHgDAH/DBAAAd0MAQAB/wwBAAP/DAIAAv8MAwAC/wwRAAH/DAHdDAIAAf8MAeAMBAAB/wwC3QwVAAL/DKgGAAH/DAPgDAf/DAcACP8MBgAH/wwBAAP/DAYABv8MAQAC4AwEAAL/DAMABP8MCwAC/wwB3QwB/wwE4AwDAAb/DBIAAf8MBOAMBAAB4AwB/wwBAAHgDAL/DBEAAeAMAf8MAuAMAf8MBAAB/wwB3QwC/wwB3QwSAAL/DAHgDAH/DAcAAd0MFQAC/wwB3QwB/wypBgAB/wwB3QwB/wwBAAX/DAcABP8MAQAB4AwB/wwGAAL/DAUABf8MBgAB/wwB3QwB/wwB4AwCAAHgDAgAAv8MBQAB/wwB3QwB/wwKAAL/DAPgDAYAA/8MEgAC/wwD4AwGAAHgDAH/DBMAAf8MAeAMA/8MBgAC/wwTAAHdDAP/DB4AAv8MqgYAAd0MAgAG/wwIAAHgDAEAAeAMAf8MAeAMAf8MDQAD/wwB3QwB/wwIAAP/DAEAAuAMDgAC/wwLAAL/DAPgDBwAAf8MA+AMHAAD/wweAAHdDAH/DAHdDMwGAAb/DAcAAv8MAgAB/wwQAAL/DAoAAd0MAv8MAQAB/wwB4AwOAAHdDA0AAv8MAuAMHQAC/wwB4AwcAAH/DAHdDAH/DAHgDB4AAv8MzgYAAv8MAd0MCQAB/wwBAAH/DCIAAeAMHgAC4AwdAAL/DAHgDBwAAf8MAQAC/wweAAHdDP8GAAL/DB8AAeAMHQAC/wwB4AwfAAHgDP4GAAH/DB8AAf8MHwAB4AwgAAH/DB4AAv8M3wcAAf8MgD8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Sw.b)("oDgAAf8MHwAB/wwfAAHgDB8AAv8M3gcAAeAMAf8MHgAB4AwB3QyfBwAB/wwfAAH/DB4AAeAMAf8MHgAB/wwB4Ay+BwAB4AwfAAHgDAH/DJ4PAAH/DP8HAAH/DAIAAv8MHAAB/wwB3QzdBwAC/wwBAAH/DAHgDBwAAd0MAeAMAd0M3AcAA+AMAv8MGwAB3QwB/wwB3QwC/wzbBwAE/wwB4AwbAAHdDAL/DAHgDNwHAAL/DAHgDAH/DBwAAf8MAd0MAf8MAd0MHAAB/wwfAAH/DD8AAf8M3wYAAf8MAeAMAv8MHAAB4AwC/wxdAAH/DP8GAAH/DAIAAf8MHAAD/wwdAAHgDAH/DAHdDB0AAeAMHwAB/wwfAAHdDOAGAAH/DB4AAv8MHgAB4AwB/wwfAAH/DB4AAf8MHwAB/wzgBgAB/wweAAL/DB4AAeAMAv8MHQAC/wwfAAH/DB4AAd0MgAcAAf8MPgAC/wweAAH/DL8HAAH/DB8AAf8MAQAB/wweAAH/DP4GAAH/DB8AAf8MHwAB/wwgAAH/DB4AAf8M/z4A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("zgQAAf8MHwAB/wwfAAH/DB8AAeAMHQAC/wwB4AwFAAH/DBcAAv8MAQAB/wwEAAH/DBcAA/8MAgAE/wwYAALgDAEABf8MGQAH/wwBAALgDAEAAf8MAgAC/wwRAAb/DALgDAEAAf8MAeAMFgAB3QwE/wwBAAHgDB0AAd0MAeAMAf8MAeAM9QUAA/8MHQAC4AwB/wwdAAT/DBsAAf8MAeAMAQAB4AwcAAT/DAEAA/8MGQAB4AwB3QwB/wwBAAP/DBwABP8MAgAB4AwdAAH/DAEAAf8MAeAMHgAB3QwB/wzYBAAB/wwcAAH/DAIAAf8MHAAB/wwCAAH/DBwAAf8MAgAB/wwcAAH/DAIAAf8MHAAC/wwB4AwB/wwcAAH/DALgDAL/DBsABv8MGgAB/wwB4AwG/wwXAAHgDAH/DAHdDAEAAf8MAwAC4AwXAAH/DAYAAv8MAeAMHAAD/wwB3QwB4AwfAAH/DB8AAf8MlwYAAuAMHAAC/wwD4AwBAAH/DBoABP8MAuAMGgAB3QwC/wwBAAL/DALgDAH/DBgAAf8MAeAMAwAC4AwB/wwdAAHdDAH/DAHdDAHgDB8AAf8MvgUAAf8MFgAB/wwIAAH/DBYAAf8MCAAB/wwWAAH/DAgAAf8MFgAB/wwBAAHgDAL/DAQAAf8MFgAB/wwB4AwB/wwBAAL/DAMAAf8MFwAB/wwC4AwB/wwB4AwC/wwBAAH/DBgAAf8MAeAMAf8MAQAB4AwD/wwZAAHdDAIAAd0MAf8MAd0MqtkBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Sw.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Sw.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Sw.b)("gIACAA==")
          }]),
          treeSpectralLarge2: Cw("treeSpectralLarge2", {
            x: 34,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Sw.b)("4EcAAf8MwR4AAf8MHwAB/wwfAAH/DB8AAf8MHQAB/wwBAAH/DP0GAAL/DB4AAv8MHgAC/wweAALgDAH/DB0AAf8MHwAB4AwBAAH/DB0AAf8MAQAB/wyABgAB/wwcAAL/DAEAAf8MHAAE/wwcAAT/DBwABP8MHAAC/wwB4AwB/wwcAAPgDAH/DBwAA/8MHQAC/wyeBgAC/wweAAP/DB0AA/8MHQAD/wwdAAL/DB4AAeAMAv8MHQAB/wwCAAH/DBwAAf8MwAUAAf8MHwAB/wwfAAH/DB4AAv8MHgAD/wwdAAP/DB0AA/8MHQAC/wweAAP/DB0AAv8MHgAD/wz/BQAB/wwfAAL/DBwABP8MHAAC/wwB3QwdAAL/DB4AAv8MHgAB/wwfAAHgDAH/DB4AAv8MoAYAAuAMHAAD/wwdAAL/DB4AAf8MAd0MHgAB/wwfAAH/DB8AAf8MHwAB/wyBBgAB/wwfAAL/DBwAA+AMHgAB4AweAAH/DL8HAAH/DAEAAf8MHQAC/wy+WQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Sw.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Sw.b)("gEAAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DL8HAAHgDB8AAeAMHwAB4AwfAAH/DP8GAAHgDB8AAuAMHgAB4AwfAAL/DB4AAf8M4AYAAf8MHwAB/wweAAHgDAH/DB4AAv8MHgAB/wwB3QzeBwAB/wwfAAH/DN8WAAL/DP4HAAHdDAH/DP4HAAH/DP93AA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("7wMAAf8MHwAB/wwfAAH/DB8AAf8MHAAB4AwCAAH/DBsAAf8MAuAMAv8MHAAB/wwC4AwcAAT/DAHgDBsABP8MHQAD3QydBgAB/wwfAAH/DB8AAf8MHwAB/wwgAAH/DEAAAf8MHQAD/wzx8QEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Sw.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Sw.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Sw.b)("gIACAA==")
          }])
        };

        function bw(ww, dw, xw) {
          const sw = new Ww.d;
          for (const ow of xw) {
            const ww = sw.get(ow.chunkX, ow.chunkY, ow.chunkZ);
            if (!(0, Kw.J)(ww)) throw new Error(`Duplicate chunk at ${ow.chunkX}, ${ow.chunkY}, ${ow.chunkZ}`);
            sw.set(ow.chunkX, ow.chunkY, ow.chunkZ, ow.rle)
          }
          return new Ow.d(ww, {
            x: 0,
            y: 0,
            z: 0
          }, dw, sw)
        }
        const mw = {
          rockJungleLarge1: bw("rockJungleLarge1", {
            x: 30,
            y: 19,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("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")
          }]),
          rockJungleLarge2: bw("rockJungleLarge2", {
            x: 29,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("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")
          }]),
          rockJungleLarge3: bw("rockJungleLarge3", {
            x: 29,
            y: 22,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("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")
          }]),
          rockJungleLarge4: bw("rockJungleLarge4", {
            x: 29,
            y: 24,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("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")
          }]),
          rockJungleLarge5: bw("rockJungleLarge5", {
            x: 32,
            y: 25,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Sw.b)("gIACAA==")
          }]),
          rockJungleLarge6: bw("rockJungleLarge6", {
            x: 30,
            y: 28,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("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")
          }]),
          rockSnowLarge1: bw("rockSnowLarge1", {
            x: 36,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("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AR0LHBQAAR0KHAEdFAAB3QwBHQkcAdUMFQACHQHVDAccAd0MFQAB3QwDHQYcFwAC3QwBHQYcGQAB3QwFHAEdGgABHQQcAdUMGgACHQIcAdUMAd0MGgAB3QwBHQEcAdUMAR0SABMcBh0GHAEAExwE3QwCHQYcAQATHAQAAt0MBhwBAAEdERwBHQYABhwBAAEdERwBHQYABhwBAAHdDBEcAd0MBgAGHAIAERwHAAYcAgARHAcABhwCABEcBwABHQUcAgABHQ8cAdUMBwABHQUcAgABHQ8cAR0HAAHdDAUcAgAB3QwPHAHdDAgABRwDAA8cCQAFHAMADxwJAAUcAwAPHAkAAR0EHAMAAdUMDRwBHQkAAdUMBBwDAAEdDRwBHQkAAd0MBBwDAAHdDA0cAd0MCgADHAHVDAQADRwLAAIcAh0EAA0cCwACHAEdAd0MBAABHQwcCwABHAEdAd0MBQABHQwcCwACHQYAAd0MDBwLAAEdAd0MBwAMHAsAAd0MCAABHQocAR0UAAEdChwBHRQAAd0MAR0JHAHdDBUAAdUMCRwWAAHdDAEdBxwBHRcAAh0GHAEdFwAB3QwBHQYcAd0MGAAB3QwB1QwEHAEdEgATHAMdAdUMAh0GHAEAExwF3QwB1QwGHAEAExwFAAHdDAYcAQATHAYABhwBAAEdERwBHQYABhwBAAHVDBEcAR0GAAYcAQAB3QwRHAHdDAYABhwCABEcBwABHQUcAgARHAcAAR0FHAIAERwHAAHdDAUcAgARHAgABRwCAAEdDxwB1QwIAAUcAgAB1QwPHAEdCAAFHAIAAd0MDxwB3QwIAAUcAwAPHAkAAdUMAxwBHQMADxwJAAEdAxwBHQMAAR0NHAHVDAkAAd0MAxwB3QwDAAEdDRwB1QwKAAMcBAAB3QwNHAHdDAoAAdUMARwB1QwFAA0cCwABHQHVDAEdBQANHAsAAd0MAR0B3QwFAAEdDBwMAAHdDAYAAR0MHBMAAd0MDBwUAAscAR0UAAEdChwBHRQAAR0KHAHdDBQAAd0MAR0JHBYAAR0IHAHVDBYAAd0MAdUMBxwBHRcAAdUMBhwBHQHdDBcAAd0MBhwBHRIAExwB3QwBHQLVDAIdBhwBABMcAQAE3QwBHQYcAQATHAUAAd0MAR0FHAEAExwGAAEdBRwBABMcBgAB3QwFHAEAAR0RHAEdBwAFHAEAAR0RHAEdBwAFHAEAAd0MERwB3QwHAAUcAgARHAgABRwCABEcCAAFHAIAAR0QHAgAAR0DHAEdAgABHQ8cAR0IAAEdAxwBHQIAAd0MDxwBHQgAAd0MAxwB3QwDAA8cAd0MCQADHAQADxwKAAHVDAEcAR0EAA8cCgABHQEcAdUMBAAPHAoAAd0MAdUMAd0MBAABHQ0cAR0LAAEdBQABHQ0cAR0LAAHdDAUAAd0MDRwB3QwSAA0cEwANHBMAAR0LHAEdEwABHQscAR0TAAHdDAEdChwB3QwUAAEdChwVAAHdDAocFgABHQkcFgABHQgcAR0WAAHdDAgcAR0XAAccAR0B3QwXAAHVDAYcAR0SABMcAR0B3QwCHQHVDAEdBhwBABMcAd0MAQAE3QwBHQUcAQATHAYAAh0DHAEdAQATHAYAAd0MAR0DHAEdAQABHREcAR0HAAHdDAMcAd0MAQAB1QwRHAEdCAADHAIAAd0MERwB3QwIAAMcAwARHAkAAR0BHAEdAwARHAkAAx0DAAEdEBwJAAHdDAEdAd0MAwABHRAcCgAB3QwEAAHdDA8cAR0QAA8cAR0QAA8cAd0MEAAPHBEADxwRAAEdDRwB1QwRAAEdDRwB1QwRAAHdDA0cAd0MEgABHQwcEwABHQwcEwAB3QwLHAEdFAALHAEdFAAB1QwKHAHdDBQAAdUMChwVAAHdDAEdCBwBHRYAAR0IHAHVDBYAAd0MCBwB3QwXAAgcGAAHHAEdGAABHQYcAR0YAAEdBRwBHQHdDBIAAR0SHAcdBRwBAAHdDBIcAh0E3QwFHQEcAgASHALdDAQAAd0MAx0B1QwBHQIAERwB1QwHAATdDAEdAgARHAEdCwAB3QwCABEcAd0MDgARHA8AERwPAAEdEBwPAAEdDxwBHQ8AAd0MDxwBHRAADxwB3QwQAAEdDhwRAAEdDhwRAAHdDA4cEgANHAEdEgANHAEdEgAB1QwMHAHdDBIAAR0MHBMAAd0MDBwUAAscAR0UAAscAR0UAAIdCRwB3QwUAAIdCRwVAALdDAgcAR0XAAgcAR0XAAEdBxwB3QwXAAEdBxwYAAHdDAYcAR0ZAAYcAR0ZAAUcAR0B3QwZAAEdBBwBHRMAAd0MFBwFHQHVDAQcAgAUHAXdDAEdBBwCABIcAR0B1QwFAAHdDAEdAxwCABIcAR0B1QwGAAEdAxwCABIcAt0MBgAB3QwDHAIAAR0RHAkAAxwCAAHVDBEcCQADHAIAAd0MERwJAAMcAwAPHAHVDAEcCQABHQIcAwABHQ4cAdUMARwJAAEdAhwDAAEdDhwB3QwBHAkAAd0MAh0DAAHdDA4cAQABHQoAAh0EAA4cAQAB1QwKAALdDAQADRwB1QwBAAHdDBAAAR0MHAEdEgABHQwcAd0MEgAB3QwMHBQADBwUAAscAR0UAAMdCBwBHRQAAx0IHAHdDBQAA90MCBwYAAccAR0YAAccAR0YAAEdBhwB3QwYAAEdBhwZAAHdDAUcAR0aAAUcAR0aAAQcAdUMAd0MGgAEHAHVDBsAAR0CHAEdAd0MGwABHQEcAh0VABQcAdUMBR0EHAIAFBwBHQXdDAQcAgAUHAHdDAUABBwCAAEdEhwBHQYABBwCAAEdEhwB1QwGAAQcAgAB3QwBHQ4cAR0CHAHdDAYABBwDAAEdDhwBHQIcBwABHQMcAwAB3QwOHAHdDAIcBwABHQMcBAAOHAEAAhwHAAHdDAMcBAABHQ0cAQACHAgAAxwEAAIdDBwBAAEcAR0IAAEdARwBHQQAAd0MAdUMCxwBHQEAARwBHQgAAR0BHAHVDAUAAd0MCxwBHQEAARwB3QwIAAHdDAHVDAHdDAYACxwB3QwBAAEcCgABHQcACxwCAAEcCgAB3QwHAAscAgABHBIAChwBHQIAAdUMEgABHQkcAdUMAgABHRIAAh0IHAHdDAIAAd0MEgAB3QwB1QwBHQccFwAB3QwBHQYcAdUMGAAB3QwBHQUcAR0ZAAEdBRwB3QwZAAHdDAQcAR0bAAQcAR0bAAMcAR0B3QwbAAEdAhwB1QwcAAEdARwBHQHdDBwAAd0MARwBHR4AAR0B3QweAAEdHwAB3QwWAAHVDBQcBB0B1QwEHAIAAR0THAIdBN0MBBwCAAHdDBMcAR0B3QwEAAQcAwATHAHdDAUABBwDAAEdEhwGAAQcAwABHRIcBgAEHAMAAd0MEhwGAAQcBAAB1QwMHAEdAxwB1QwGAAEdAxwEAAEdDBwB1QwDHAHVDAYAAR0DHAQAAd0MAR0LHAHdDAMcAd0MBgAB3QwDHAUAAR0LHAEAAxwIAAMcBQAB3QwLHAEAAxwIAAMcBgABHQkcAR0BAAMcCAABHQEcAdUMBgACHQgcAR0BAAMcCAABHQEcAR0GAAHdDAHVDAgcAd0MAQACHAEdCAAB3QwBHQHdDAcAAd0MCBwCAAIcAR0JAAEdCQAHHAEdAgACHAHdDAkAAd0MCQABHQYcAR0CAAIcFAAB1QwBHQUcAd0MAgACHBQAAd0MAh0EHAMAARwBHRUAAd0MAR0DHAEdAwABHAEdFgAB3QwDHAEdAwABHAHdDBcAAx0B3QwDAAEcGAABHQLVDAQAAR0YAAPdDAQAAR0fAAHdDM8BAAHdDBUcAdUMAx0EHAMAAR0SHAEdAdUMAR0C3QwBHQQcAwABHRIcAh0B3QwCAAHdDAQcAwAB3QwNHAEdBBwC3QwEAAQcBAABHQwcAR0EHAYABBwEAAHVDAwcAd0MBBwGAAEdAxwEAAHdDAwcAQAEHAYAAR0DHAUAAR0LHAEABBwGAAHdDAMcBQABHQocAR0BAAMcAR0HAAMcBQAB3QwKHAEdAQADHAEdBwADHAYAAR0JHAHdDAEAAxwB3QwHAAHVDAEcAR0GAAHVDAkcAgADHAgAAR0BHAEdBgAB3QwBHQccAR0CAAMcCAAB3QwBHQHdDAcAAR0HHAEdAgADHAkAAR0IAAHdDAccAd0MAgADHAkAAd0MCQABHQYcAwADHBMAAR0FHAHVDAMAAhwB1QwTAAHdDAHVDAQcAR0DAAIcAdUMFAABHQHVDAIcAR0B3QwDAAIcAd0MFAAB3QwB1QwCHAEdBAACHBYAAd0MAh0B3QwEAAEcAR0XAAIdBQABHAEdFwAC3QwFAAEcAd0MHgABHR8AAR0fAAHdDNABAAHdDBUcBB0DHAQAAR0SHAIdAt0MAh0DHAQAAR0RHAMdAgAC3QwDHAQAAd0MCxwB1QwFHAEdAt0MBAADHAUAAR0KHAEdBRwB3QwGAAMcBQABHQocAd0MBRwHAAEdAhwFAAHdDAocAQAFHAcAAR0BHAEdBgAJHAIdBRwHAAHdDAIdBgABHQgcAh0EHAEdCAABHQHdDAYAAR0IHALdDAQcAR0IAAHdDAcAAd0MAR0HHAIABBwB3QwRAAEdBhwBHQIABBwSAAHdDAEdBRwBHQIABBwTAAEdBBwB1QwB3QwCAAQcEwAB3QwB1QwDHAEdAwADHAEdFAABHQIcAR0B3QwDAAMcAR0UAAHdDAMdBAADHAHdDBUAAh0B3QwEAAMcFgAC3QwFAAMcHQACHAEdHQABHQHVDAEdHQACHQHdDB0AAt0MsgIAFxwCAAIcBQAXHAIAAR0BHAUAAR0WHAIAAh0FAAEdFRwBHQIAAd0MAR0FAAHdDBUcAR0DAAHdDAYAAdUMFBwB3QwKAAEdDxwB1QwDHAEdCwAB3QwBHQYcAh0FHAHVDAEdAhwCHQwAAR0FHAEdAdUMAR0FHAEdAd0MAtUMAR0B3QwMAAHdDAEdAxwC1QwC3QwFHAHdDAEAAh0B3QwOAAEdAxwBHQHdDAIABBwBHQIAAt0MDwAB3QwB1QwCHQHdDAMAAR0DHAEdFAADHQQAAR0DHAHdDBQAA90MBAAB3QwDHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MswMAAR0OHAEABxwB1QwCHAYAAd0MFhwB3QwCHAcAAR0VHAEAAhwHAAHVDAEdExwBHQEAAh0HAAHdDAIdARwEHQ0cAR0BAAIdCAAB3QwDHQLVDAIdDBwB3QwBAALdDAkAAd0MAR0E3QwBHQwcDgAB3QwEAAHdDAEdBBwB1QwGHBQAAR0C1QwEHQUcFAAB3QwBHQLVDAEdAd0MAdUMBRwVAATdDAEAAd0MBRwbAAUcGwAB1QwEHBsAAR0EHBsAAd0MBBwcAAQcHAAEHBwAAR0CHAEdHAABHQIcAR0cAAHdDAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AARwfAAEcHwABHR8AAR0fAAHdDKsBAAEdGRwGAAEdGRwGAAHdDAHVDBgcBwADHRMcAR0CHAcAAd0MAx0B1QwCHQ8cAdUMAhwIAALdDAEdAtUMAR0B1QwOHAHdDAIcCgAE3QwBHQHVDAwcAR0BAAIcDgAB3QwB1QwMHAEdAQABHQEcDwAB3QwEHAIdAdUMBRwB3QwBAAEdARwQAAEdAxwDHQUcAgAB3QwBHRAAAR0DHAPdDAUcAwAB1QwQAAHdDAMcAwAFHAMAAd0MEQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwBHQHdDAMABRwWAAEdBAAFHBYAAd0MBAAFHBsAAR0EHBsAAdUMBBwbAAHdDAQcHAAEHBwABBwcAAEdAhwB1QwcAAEdAhwBHRwAAd0MAR0BHAHdDB0AAR0BHB4AAd0MARwfAAEdHwABHR8AAd0MSAAB3QwcHAQAHBwEAAQcAR0XHAQABBwCHRYcBAADHAEdAd0MAdUMAR0VHAQAAR0BHALVDAEAAd0MAdUMEhwBHQIcBAABHQEcAR0B3QwCAAHdDAMcAdUMAR0NHAEdAhwEAAHdDAEdAd0MBAABHQEcAdUMAh0FHAEdBhwBHQHdDAIcBQAB1QwFAAEdARwB1QwC3QwFHAEdBhwBHQEAAhwFAAHdDAUAAd0MAR0B3QwCAAUcAd0MBhwB3QwBAAHVDAEcDAABHQMABRwBAAEdBRwCAALVDAwAAd0MAwAFHAEAAR0FHAIAAd0MAR0QAAEdAxwBHQEAAd0MBRwDAAHdDBAAAR0DHAEdAgAFHBQAAd0MAxwB3QwCAAUcFQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwB1QwB3QwDAAUcFgABHQQABRwWAAHdDAQAAR0DHAHVDBsAAdUMAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MiQEAHRwDAB0cAwAFHAIdFhwDAAUcAdUMAR0THAHVDAIcAwAFHALdDAEdEhwB1QwCHAMAAR0DHAEdAgABHRIcAd0MAhwDAAEdAxwBHQIAAd0MAxwCHQUcAR0GHAHVDAEAAhwDAAHdDAMcAd0MAwADHALVDAUcAR0GHAHVDAEAAR0BHAQAAxwEAAMcAt0MBRwB3QwBHQUcAd0MAQABHQEcBAADHAQAAR0BHAEdAgAFHAEAAR0FHAIAAd0MAdUMBAAB1QwBHAEdBAADHQIABRwBAAHdDAUcAwABHQQAAR0BHAEdBAAB3QwBHQHdDAIABRwCAAUcAwAB3QwEAAHdDAEdAd0MBQAB3QwDAAUcAgAFHAkAAR0KAAEdAxwB1QwCAAUcCQAB3QwKAAEdAxwBHQIABRwUAAHdDAMcAd0MAgAFHBUAAxwDAAUcFQABHQEcAdUMAwABHQMcAR0VAAMdAwAB1QwDHAHVDBUAAd0MAR0B3QwDAAHdDAMcAd0MFgAB3QwFAAMcHQADHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MqQEAHRwDAB0cAwAFHAEdAdUMFhwDAAUcAdUMAR0THAIdARwDAAUcAt0MAR0DHAEdDRwEHQMABRwCAAEdAxwBHQYcAh0FHAEdAt0MAdUMAwAFHAIAAd0MAxwB3QwBHQUcAh0FHAHdDAIAAd0MAwABHQMcAR0DAAMcAQABHQUcAt0MBRwHAAHVDAMcAdUMAwABHQEcAR0BAAHdDAUcAgAFHAcAAd0MAxwB3QwDAAMdAgAFHAIABRwIAAMcBAAB3QwB1QwB3QwCAAUcAgAFHAgAAxwFAAHdDAMABRwCAAQcAR0IAAEdAhwJAAEdAxwB1QwCAAEdAxwB1QwIAAHVDAIcCQAB1QwDHAHVDAIAAR0DHAHdDAgAAd0MARwBHQkAAd0MAxwB3QwCAAHdDAMcCgABHAHVDAoAAdUMARwBHQQAAxwKAAEdAd0MCgABHQEcAR0EAAMcCgAB1QwLAAHdDAEdAd0MBAABHQEcAR0KAAHdDAwAAR0FAAEdARwBHRcAAd0MBQAB3QwBHQHdDB4AAR0fAAHdDMkCAB0cAwAdHAMABhwBHRQcAR0B1QwDAAUcAx0DHAHVDAEdDBwB1QwDHQMABRwBHQHdDAHVDAEdAdUMAx0FHAEdAdUMBBwB1QwCHQLdDAMAAR0DHAEdAd0MAQAB3QwC1QwBHQLdDAUcAx0DHAEdAt0MBQABHQMcAR0DAAPdDAIABRwC3QwBHQMcAd0MBwAB3QwDHAHdDAgABRwCAAHdDAMcCQADHAkAAR0DHAEdAwAB1QwBHAEdCQADHAkAAR0DHAEdAwABHQEcAdUMCQAC1QwBHAkAAd0MAxwB3QwDAAHdDAEdAd0MCQAC1QwBHAoAAxwFAAEdCgAC3QwBHQoAAdUMARwBHQUAAd0MDAAB1QwKAAHVDAIdEgAB3QwKAAHdDAEdAd0MHgAB3QyQBAAB3QwGHAIAFBwEAAYcAR0BAAEdCxwBHQccBAAFHAIdAdUMAx0B1QwHHAEdAtUMBhwEAAQcAh0D3QwE1QwEHAMdAd0MAdUMBRwBHQQABBwB1QwB3QwDAAPdDAEdBBwCHQHdDAEAAd0MAh0DHAEdBAAB1QwDHAHdDAcAAd0MAR0BHAIdAt0MAwAB1QwBHQIcAdUMAd0MBAAB1QwCHAHVDAkABB0FAALdDAEdARwBHQUAAd0MAdUMARwBHQkAAd0MAdUMAt0MBwACHQHdDAYAAR0BHAHdDAoAAd0MCQAB3QwBHQcAAd0MARwWAAHdDAgAAR0fAAEdHwAB3Qz+BAAFHAEdDRwBHQccBQAFHAHdDAUcAR0B1QwBHQUcAR0HHAUABRwBAAQcAR0B1QwCHQHVDAIcAh0B3QwHHAUABBwBHQEAAxwB1QwBHQPdDAIdAdUMAh0BAAEdBhwFAAEdAxwBHQEAAxwBHQHdDAMAAd0MAdUMAR0C3QwBAAEdBhwFAAEdAxwB3QwBAAMcAd0MBQAC3QwDAAHdDAYcBQAB3QwDHAIAAdUMARwBHQwABhwGAAHVDAEcAR0CAAMdDAAB1QwFHAYAAR0BHAEdAgAB3QwB1QwB3QwMAAHVDAUcBgAB3QwB1QwB3QwDAAHdDA0AAd0MBRwHAAEdEwAFHAcAAd0MEwAFHBsAAR0DHAEdGwABHQMcAdUMGwAB3QwBHQEcAR0B3QwcAAMdHQAB3QwBHQHdDB4AAd0MxwMACxwCHQ4cBQAKHAEdAdUMAx0MHAUAChwB1QwC3QwB1QwBHQwcBQAKHAHdDAIAAt0MAR0LHAUAAR0DHAEdBRwFAAEdCxwFAAEdAxwB1QwFHAUAAd0MAR0KHAUAAd0MAxwB3QwB1QwDHAEdBgABHQocBgADHAEAAR0DHAHVDAYAAd0MAR0CHAEdBhwGAAMcAQAB3QwDHAHdDAcAAh0BHAEdBhwGAAEdARwBHQIAAxwIAAHdDAHVDAEdAd0MBhwGAAMdAgABHQEcAR0JAAHdDAEdAQAGHAYAAd0MAR0B3QwCAAEdARwBHQoAAd0MAQAGHAcAAd0MAwAB3QwBHQHdDAwABhwMAAEdDQABHQUcDAAB3QwNAAHVDAUcGgAB3QwFHBsABRwbAAUcGwABHQMcAR0bAAHVDAMcAdUMGwAB3QwBHQEcAR0B3QwcAAEdAdUMAR0dAAHdDAHVDAHdDB4AAd0MhwIACxwDHQ0cBQAKHAEdAdUMAh0B1QwMHAUAChwBHQPdDAEdDBwFAAEdCRwB3QwDAAHdDAwcBQAB1QwDHAHVDAUcBQAB1QwLHAUAAd0MAxwB1QwFHAUAAR0LHAYAAxwB3QwFHAUAAd0MCxwGAAEdARwBHQEAAdUMAxwBHQYACxwGAAMdAQABHQMcAR0GAAscBgAB3QwB1QwB3QwBAAHdDAMcAd0MBgALHAcAAd0MAwADHAcAAdUMChwLAAEdAhwHAAEdChwLAAEdARwBHQcAAd0MAhwCHQYcCwAB3QwCHQgAAhwB1QwBHQYcDAABHQHdDAgAAR0BHALdDAYcDAAB3QwJAAEdARwCAAYcFgAB3QwBHQIABhwXAAEdAgAGHBcAAd0MAgABHQUcGgABHQUcGgAB3QwEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAR0BHAEdHQACHQHVDB0AAd0MAR0B3QweAAHdDGYAAd0MAdUMChwCHQHVDAEdDBwFAAHdDAMcAR0FHAIdAdUMAd0MAdUMDBwGAAMcAR0FHAEdAt0MAQAB3QwMHAYAAR0BHAEdAd0MBRwB3QwEAAwcBgADHQEABRwFAAwcBgAB3QwBHQHdDAEAAR0DHAEdBQAMHAcAAd0MAgABHQMcAdUMBQAEHAEdBxwKAAHdDAMcAd0MBQABHQMcAR0HHAsAAxwGAAEdAxwB3QwHHAsAAR0CHAYAAd0MAxwBAAccCwABHQEcAR0HAAscCwAB3QwCHQcACxwMAAHVDAHdDAcACxwMAAHdDAgAAxwBHQccFQAB1QwCHAIdBhwVAAEdAhwB3QwBHQYcFQAB3QwCHAEAAd0MBhwWAAIcAgAGHBYAAhwCAAYcFgABHQEcAgAGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwB1QwbAAHVDAMcAd0MGwAB3QwBHQEcAR0dAALVDAEdHQAB3QwBHQHdDB4AAd0MJgAC3QwBAAPdDAEdBxwBHQHVDAwcCgABHQYcAR0C3QwMHAoAAd0MBhwBHQIADBwLAAYcAd0MAgAMHAsABhwDAAwcCwABHQEcAR0CHAEdAwAMHAsAAR0BHAHVDAIcAR0DAAwcCwAB3QwBHQHdDAIdAd0MAwAMHAwAAR0BAAIdBAABHQscDAAB3QwBAALdDAQAAR0LHBQAAd0MCxwVAAMcAR0HHBUAAxwBHQccFQADHAHdDAccFQADHAEABxwVAAMcAQABHQYcFQABHQIcAQABHQYcFQABHQIcAQAB3QwGHBUAAd0MAhwCAAYcFgACHAIABhwWAAEdARwCAAYcFgAB1QwBHAIAAdUMBRwWAAHdDAEcAgABHQUcFwABHQIAAd0MBRwXAAHVDAMABRwXAAHdDAMABBwBHRsAAR0DHAHVDBsAAR0DHAHdDBsAAd0MAR0BHAEdHQADHR0AAd0MAR0B3QweAAHdDAMAAt0MAR0DHAEdAwABHQYcAt0MDBwDAAHdDAMcAd0MAwAB3QwGHAIADBwEAAMcBQABHQUcAgAMHAQAAxwFAAEdBRwCAAwcBAADHAUAAd0MBRwCAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAAB3QwB1QwB3QwGAAHdDAMcAd0MAgABHQscBQABHQgAAxwDAAEdCxwFAAHdDAgAAxwDAAHdDAscDgABHQEcAR0EAAMcAR0HHA4AAR0BHAEdBAADHAEdBxwOAAHdDAEdAd0MBAADHAHdDAccDwABHQUAAxwBAAccDwAB3QwFAAEdAhwBAAccFQAB1QwCHAEABxwVAAHdDAIcAQAHHBYAAhwBAAEdBhwWAAIcAQABHQYcFgABHQEcAQAB3QwGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwBHRsAAR0DHAHdDBsAAd0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MIgAC3QwB1QwFHAMAAR0GHALdDAwcAgAB3QwFHAMAAdUMBhwCAAwcAwAFHAMAAd0MAR0FHAIAAR0LHAMABRwEAAHVDAUcAgABHQscAwAFHAQAAd0MBRwCAAHdDAMcAR0HHAMAAdUMAxwBHQUABRwDAAMcAdUMBxwDAAEdAxwBHQUABRwDAAMcAd0MBxwDAAHdDAMcAd0MBQAEHAEdAwADHAEABxwEAAMcBgAEHAHVDAMAAxwBAAccBAADHAYABBwB3QwDAAMcAQAHHAQAAdUMARwBHQYAAR0DHAQAAR0CHAEABxwEAAEdARwBHQYAAR0DHAQAAR0CHAEABxwEAAHdDAEcAd0MBgAB3QwBHQEcAR0EAAHdDAIcAQAHHAUAAR0IAAEdARwBHQUAAhwBAAccBQABHQgAAd0MAR0B3QwFAAEdARwBAAccBQAB3QwJAAEdBgABHQEcAQAHHA8AAd0MBgAB3QwBHQEAAR0GHBcAAR0BAAEdBhwXAAHdDAEAAd0MAR0FHBoAAR0EHAEdGgAB3QwEHAHVDBsABBwB3QwbAAEdAxwcAAEdAxwcAAHdDAIcAR0dAAMdHQACHQHdDB0AAt0MggEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Sw.b)("gCgAARwfAAEcHwAB1QwfAAEdHwAB3Qz/BgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8FAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB3QzfBQABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAR0dAAEcAdUMAR0dAAEdAdUMAd0MHQABHQHdDB4AAd0M/wYAAhwBHQHdDBwAAhwB1QwdAAHVDAEdAd0MHQACHR4AAt0M/gYAAhwBHQHdDBwAARwBHQHVDB0AAh0B3QwdAAEdAd0MHgAB3Qz/BgABHAEdAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8EAAEcAdUMAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/BAACHAEdAd0MHAABHAIdHQABHAEdAd0MHQABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MvwUAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAEdAd0MHgAB3QzfBgACHAEdAd0MHAABHAIdHQAB1QwBHQHdDB0AAdUMAd0MHgAB3Qz/BgACHAHdDB0AARwBHR4AAR0B1QweAAEdAd0MHgAB3Qz/BgABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M3wUAAhwB3QwdAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MnwUAARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8GAAEdHwAB1QwfAAHdDL8HAAEcAd0MHgAB1QwfAAEdHwAB3QyfBwABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAdUMHwAB3Qz/BQACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwAB1QwfAAHdDJ8EAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3QyfAwADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDP8CAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAHVDB0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwB1QweAAEcAd0MHgABHB8AAR0fAAEdHwAB3QzfAgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAHVDB0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwAB1QwfAAEdHwAB3QyfAgADHB0AAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3Qz/AQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Sw.b)("jigAAd0M/AcAAd0MAR0B1QwB3QwdAAEdAd0MHgAB3Qy8BwAB1QwBHAEdAhwBHRoAAd0MBB0B3QwbAAEdAd0MAh0cAAHdDAEAAt0MmgcAAR0FHAHdDBkAAh0BHAEdAdUMAR0aAAHdDAEdAdUMAx0bAAHdDAHVDAPdDBwAAd0M/AYAAR0B1QwFHAHdDBgAAd0MAh0DHAEdGgAB3QwBHQMcAR0bAAHdDAIcAR0B3QwcAAEcAh0dAAHVDAEdAd0MHQABHQHdDB4AAd0MnAYAAd0MAdUMBBwBHRoAAh0CHAEdAd0MGgAB3QwCHQEcAR0cAAHdDALVDAHdDB0AAd0MAR0fAAHdDNwGAAMdARwBHQHdDBoAAd0MAx0B1QwcAALdDAEdAd0MHgAB3QydBwAB3QwCHQHdDB0AAR0B3QweAAHdDLWfAQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Sw.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("AQAB3QwBHQUcAgAB3QwBHQYcAwALHAIAAd0MBRwDAAEdBhwDAAscAwAFHAMAAd0MAR0FHAMAAdUMChwDAAUcBAABHQUcAwABHQocAwAFHAQAAd0MBRwDAAHdDAocAwAFHAUABBwBHQQAChwDAAUcBQAEHAEdBAAKHAMABBwBHQUABBwB3QwEAAEdAhwBHQYcAwAEHAEdBQAEHAUAAh0BHAHVDAYcAwAEHAHdDAUAAR0DHAUAAd0MAR0B1QwB3QwGHAMAAdUMAxwGAAHVDAEdAhwGAAHdDAEdAQAGHAMAAdUMAxwGAAHdDAEdARwBHQcAAd0MAQAGHAMAAd0MAR0BHAEdBwAB3QwCHQkABhwEAAEdARwBHQgAAR0B3QwJAAYcBAAB3QwBHQHdDAgAAd0MCgAGHAUAAdUMFAAGHAUAAd0MFAAGHBoABhwaAAIdBBwaAAEdAdUMBBwaAALdDAEdARwBHQEcHAADHQEcHAAB3QwBHQHdDAHVDB0AAd0MAQAB1QwfAAHdDOIBAAHdDAUcAd0MAQAB3QwB1QwGHAcAAR0GHAMABRwDAAIdBRwHAAHVDAYcAwAFHAMAAd0MAR0EHAEdBwAB3QwGHAMABRwEAAHdDAQcAR0IAAYcAwAFHAUAAdUMAxwB3QwIAAYcAwAEHAEdBQABHQMcCQAGHAMABBwB1QwFAAHdDAMcCQAGHAMABBwB3QwGAAMcCQABHQUcAwAEHAcAAxwJAAEdBRwDAAEdAxwHAAIcAR0JAAHdDAUcAwABHQIcAR0HAAHVDAIdCgAFHAMAAd0MAhwBHQcAAh0B3QwKAAUcBAABHAEdAd0MBwAC3QwLAAUcBAABHAEdFQAFHAQAARwB3QwVAAUcBAABHRYABRwEAAHVDBYAAdUMBBwEAAHdDBYAAR0BHAHVDAIcGwAB3QwCHQIcHAABHQHdDAIcHAAB3QwBAAEdARweAAHVDAEdHgAB3QwBHR8AAd0MggIAAd0MBRwB3QwBAALdDAMdAd0MCgAB3QwFHAMAAR0DHAEdBAADHQwABRwDAAEdAxwBHQQAA90MDAAFHAMAAd0MAxwB3QwTAAUcBAADHBQAAR0EHAQAAxwUAAHVDAQcBAADHBQAAd0MBBwEAAMcFQABHQMcBAACHAEdFQABHQMcBAACHAEdFQAB3QwDHQQAAhwB3QwWAAMdBAABHAEdFwAD3QwEAAIdHgABHQHdDB4AAd0MvgQAAt0MAR0B1QwBHQMAA90MFwAB3QwC1QweAALdDLjnAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Sw.b)("AxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AARwB1QweAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M/wEAAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwAB1QwfAAHVDB8AAd0MnwUAARwfAAEdHwAB1QwfAAHdDJ/vAQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Sw.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Sw.b)("gIACAA==")
          }]),
          rockSnowLarge2: bw("rockSnowLarge2", {
            x: 36,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("BgACHAHVDAHdDBwAAR0BHAEdHQABHQHVDAHdDB0AAd0MAR0fAAH6Cf4GAAUcAR0GAATdDAcAAR0CHAYABRwB3QwRAAHdDAIcBgAFHBMAAhwGAAUcEwACHAYAAR0EHBMAAdUMARwGAAIdAhwBHRMAAdUMARwGAAHdDAHVDAIcAR0TAAHdDAEdBwAB3QwBHQEcAd0MFAAB1QwIAAHVDAEcFQAB3QwIAAHdDAEdHwAB1QwfAAHdDJwFAAEdBRwEAAccAd0MBAAB3QwDHAYAAR0FHAQAAR0GHAYAAxwGAAHdDAUcBAABHQYcBgADHAcABRwEAAHdDAUcAR0GAAMcBwAEHAEdBQADHAEdARwB1QwGAAHVDAIcBwAEHAEdBQABHQEcAh0BHAHdDAYAAdUMAhwHAAQcAd0MBQADHQHdDAEdBwAB3QwCHAcAAR0DHAYAAfoJAR0B3QwBAAEdCAACHAcAAR0DHAcAAd0MAgAB+gkIAAIcBwAB+gkBHQEcAR0TAAEdARwIAAMdEwAB1QwBHQgAAd0MAR0B3QwTAAHdDAEdCQAB3QwVAAHdDOYEAAHdDAUcAwAIHAHdDAQAAd0MAxwHAAUcAwAB1QwHHAYAAxwHAAUcAwABHQccBgADHAcABRwDAAHdDAccBgADHAcABRwEAAccBgADHAcABRwEAAccBgADHAcAAdUMAxwBHQQABhwBHQYAAR0CHAcAAR0DHAHVDAQAAR0DHAMdBgABHQIcBwAB3QwDHAHdDAQAAR0DHAIdAd0MBgAB3QwCHAgAAxwFAAHdDAMcAt0MCAACHAgAAdUMARwBHQYAAxwKAAEdARwIAAEdARwBHQYAAxwKAAEdARwIAAHdDAEdAd0MBgADHAoAAd0MAR0JAAHVDAcAAxwLAAEdCQAB+gkHAAMcCwAB3QwRAAMcCwAB3gwRAAMcCwAB3gwRAAIcAR0LAAHeDBEAARwCHR0AARwBHQH6CR0AAR0B3QweAAEdHwAB+gmvAgAB3QwFAAUcAwAIHAHdDAUAAxwHAAUcAwAIHAYAAxwHAAUcAwAIHAYAAxwHAAUcAwAHHAEdBgADHAcAAR0DHAEdAwAHHAEdBgABHQIcBwABHQMcAR0DAAHVDAUcAR0B3QwGAAEdAhwHAAHdDAMcAd0MAwABHQUcAR0HAAHdDAIcCAADHAQAAd0MBRwB3QwIAAIcCAADHAUABRwJAAIcCAABHQEcAR0FAAUcCQABHQEcCAACHQHVDAUABRwJAAIdCAAB3QwBHQHdDAUAAR0BHAEtAhwJAAHdDAEdCQAB3QwGAAEdARwBLQIcCgAB3QwQAAHdDAEcAS0CHBwAAxwBHRwAAxwBHRwAARwBHQHVDAHdDBwAAx0dAAHVDALdDB0AAd0MjgMAAR0BHAEdAd0MAwABHQMcAR0BAALdDAccAd0MBgABHQIcAdUMARwB1QwEAAHdDAMcAd0MAwAHHAcAAd0MAhwB3QwBHQHdDAUAAxwEAAccCAACHAEAAR0GAAMcBAAHHAgAAhwBAAH6CQYAAdUMARwBHQQABxwIAAEdARwIAAEdARwBHQQABxwIAAEdARwIAAHdDAEdAd0MBAABHQUcAR0IAAHdDAHVDAkAAR0FAAEdBRwBHQkAAR0JAAHdDAUAAd0MBRwB3QwJAAHdDBAABRwbAAUcGwAFHBsAAR0DHAHVDBsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAHVDAEcAdUMHQAC1QwBHR0AAd0MAR0B3QweAAHdDI0DAAUcAR0DAAHdDAEAAd0MAR0BHAEdBxwCAAH6CQEAAd0MBAAB+gkFHAHdDAYAAh0B1QwHHAoAAR0EHAcAAd0MAdUMAd0MBxwKAAEdBBwIAAHdDAEABxwKAAHdDAEcAR0BHAEdCgAHHAsAAh0BHAHVDAoAAR0FHAHVDAsAAR0B3QwBHQH6CQoAAR0FHAHVDAsAAd0MAQAB1QwLAAHdDAUcAd0MDQAB3QwMAAUcGwAFHBsABRwbAAHVDAMcAR0bAAEdAxwB1QwbAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAR0B+gkeAAHdDK0DAAEdBRwDAA0cAgAB3QwB1QwBHAEdBAABHQUcAwAFHAIdBRwBHQMAAdUMARwB1QwEAAH6CQUcAwAFHAIdBRwB1QwDAAHdDAEdAd0MBQAFHAMAAR0DHAEdAt0MBRwB3QwEAAEdBgABHQMcAR0DAAEdAxwBHQIABRwFAAHdDAYAAdUMAxwB1QwDAAHdDAMcAd0MAgAFHAwAAd0MAxwB3QwEAAMcAwAFHA0AAxwFAAMcAwAB1QwDHAEdDQADHAUAAxwDAAEdAxwBHQ0AAR0BHAEdBQADHAMAAd0MAxwB3QwNAAEdARwBHQUAAR0CHAQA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GgABHQUcGgAB3QwB1QwDHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAdUMAd0MHgAB3QxyAAHdDAEdAd0MAwAB+gkMHAHdDAEAAfoJAd0MBAABHAUAAR0FAAEdCxwIAAEcBQAB3QwFAAEdCxwIAAEcCwAB3QwLHAgAARwMAAscCAABHAwAAR0JHAEdCAABHAwAAdUMCRwB1QwIAAEcDAAB3QwJHAHdDAgAARwNAAkcCQABHA0ACRwJAAEdDQAJHAkAAR0NAAkcCQAB3QwNAAkcFwAJHBcAAR0HHAHVDBcAAdUMBxwBHRcAAd0MBxwB3QwYAAccGQAHHBkABxwZAAccGQABHQUcAdUMGQAB1QwFHAHVDBkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAEdBBwbAAIdAxwbAAHdDAEdAdUMAhwbAAHeDAHdDAMdHQAB3QwCHRAABRwCAAHdDAwcAR0GAAEcBAAB1QwDHAEdAwAMHAEdBgABHAQAAdUMAxwBHQMACxwBHQHdDAYAARwEAAHdDAMcAd0MAwALHAEdBwABHAUAAxwEAAscAd0MBwABHAUAAR0BHAEdBAALHAgAARwFAAMdBAALHAgAARwFAAHdDAHVDAHdDAQACxwIAAEcBgAB3QwFAAEdCRwBHQgAARwMAAEdCRwBHQgAARwMAAHdDAkcAd0MCAABHQ0ACRwJAAEdDQAJHAkAAd0MDQAJHBcACRwXAAkcFwAJHBcAAR0HHAEdFwABHQccAR0XAAHdDAccAd0MGAAHHBkABxwZAAccGQAHHBkABxwZAAEdBhwZAAEdBhwZAAHdDAYcGgAGHBoABhwaAAEdAxwBHQEcGgAB1QwDHAEdAdUMDgAHHAEAAd0MDRwB3QwDAAH6CQHdDAEcAwABHQUcAR0CAA0cBgABHAMAAR0FHAEdAgAMHAHVDAYAARwDAAHdDAUcAd0MAgAMHAHVDAYAARwEAAUcAwALHAEdAd0MBgABHAQABRwDAAscAdUMBwABHAQABRwDAAscAd0MBwABHAQAAR0DHAHVDAMACxwIAAEcBAAB1QwDHAEdAwALHAgAARwEAAHdDAMcAd0MAwABHQkcAR0IAAEdBQADHAQAAR0JHAEdCAAB1QwFAAEdARwBHQQAAd0MCRwB3QwIAAHdDAUAAR0B1QwBHQUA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AR0EAAEdBRwQAAUcAR0EAAHdDAEdBBwQAAEdBBwB3QwFAAEdBBwQAAHVDAMcAR0GAAHdDAQcEAAB3QwDHAHVDAcABBwRAAMcAd0MBwAEHBEAAhwBHQgAAR0CHAEdEQADHQgAAR0CHAEdEQAB1QwBHQH6CQgAAd0MARwB1QwB3QwRAAHdDAH6CQoAAdUMAR0eAAEdAd0MHgAB3Qz7AgABHQccBQAB3QwB1QwB3QwGAAccAgABHAHdDAccBgAB3QwHAAHVDAUcAR0CAAEdAQAHHA4AAR0FHAEdAgABHQEABxwOAAHdDAUcAfoJAgAB3QwBAAccDwAFHAUABxwPAAUcBQAHHA8ABRwFAAccDwABHQQcBQAHHA8AAdUMBBwFAAHVDAUcAR0PAAHdDAQcBQABHQUcAR0QAAEdAxwFAAHdDAUcAd0MEAACHQHVDAEcBgAFHBEAAd0MAh0BHAYABRwSAALdDAHVDAYABRwUAAEdBgAB1QwEHBQAAd0MBgABHQQcGwAB3QwEHBwAAxwB1QwcAAMcAR0cAAMcAd0MHAAB1QwCHB0AAdUMAhwdAAHdDAEcAR0eAAIdHgABHQHdDB4AAd0MuwEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Sw.b)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Sw.b)("kYABAAHeDAHdDAH6CfsHAAHdDAIcAR0B3QwBHRsAAR0BHAEdAQAB3QwbAAEdARwB3QwBAAHeDBsAAfoJAR0CAAHeDBwAAR0CAAHeDBwAAd0MHwAB3gy9BgABHQEcAfoJARwB1QwBHRoAAd0MARwBLQEcAt0MGwAB1QwBLQEdHQABHQEtAR0dAAHdDAEtAd0MHgABLR8AAR0fAAHdDJ0GAAHdDAIcAdUMAd0MHAAB1QwBHAH6CQHeDBwAAR0BHB4AAd0MARwfAAHVDB8AAR0fAAH6Cb0GAAEcAd0MAR0B3QwcAAEdAQAB3QwdAAEdAQAB3gwdAAHdDB8AAd4MHwAB3gwfAAHeDLBeAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Sw.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("AR0HHA8ABRwB3QwDAAEdBxwPAAEdAxwBHQQAAd0MBxwPAAHVDAMcAR0FAAccDwAB+gkDHAHdDAUABxwQAAMcBgAHHBAAAR0CHAYABxwQAALVDAEcBgAHHBAAAd0MAR0BHAYABxwRAAHdDAEdBgABHQYcEgABHQYAAR0FHAEdEgAB3QwGAAHdDAUcAdUMGgAFHAHdDBoABRwbAAUcGwAFHBsABRwbAAEdBBwbAAEdAxwBHRsAAd0MAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAEdAhwdAAEdARwBHR0AAd0MARwBHR4AAR0B3QweAAEdAd4MHgAB3QwB3gwfAAHeDDoAAR0HHBgAAd0MBxwZAAccGQAHHBkABxwZAAccGQAHHBkABxwZAAccGQABHQUcAR0ZAAEdBRwB1QwZAAHdDAUcAd0MGgAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAMcHQADHB0AAdUMARwBHR0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDJsBAAHdDAccGQAHHBkABxwZAAEdBRwBHRkAAR0FHAEdGQAB3QwFHAHdDBoABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAEdARwBHR0AAx0dAAHdDAHVDAHdDB4AAd0M/QIABRwB3QwaAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAMcHQADHB0AAdUMAhwdAAEdAhwdAAHdDAIcHgACHB4AAhweAAHVDAEdHgAB1QwBHR4AAt0M2uMBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Sw.b)("AhwBHQHdDBwAAhwB1QwdAAIcAd0MHQACHB4AAhweAAIdHgAC1QweAAHdDAH6CZ8GAALdDP33AQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Sw.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Sw.b)("gIACAA==")
          }]),
          rockSnowLarge3: bw("rockSnowLarge3", {
            x: 38,
            y: 40,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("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AR0ZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAh0DHBsAAh0DHBsAAt0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MjAEAAd0MChwBHQHVDAwcCAABHQHVDAEdBBwCHQHVDAIdDBwIAAMdAdUMARwEHQHVDALdDAwcCAAD3QwBHQHVDAIdA90MAgAMHAsAAd0MAR0C3QwFAAscAdUMDAAB3QwHAAEdChwBHRQAAdUMChwB3QwUAAHdDAocFgAKHBYACRwBHRYACRwBHRYACRwB3QwWAAHVDAgcFwABHQgcFwAB3QwIHBgACBwYAAccAdUMGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAdUMBBwB1QwaAAEdBBwB1QwaAAHdDAEdAxwB3QwbAAEdAxwcAAHdDAIcAdUMHQABHQEcAR0dAAEdAdUMAd0MHQAB3QwBHQ8AAR0HHAIdDBwKAAHVDAEdBhwCHQwcCgAB3QwBHQYcAt0MDBwLAAHdDAUcAR0CAAwcDAAEHAIdAgAMHAwAAhwBHQHVDAEdAd0MAgABHQscDAAEHQHdDAMAAR0KHAEdDAABHQHVDALdDAQAAd0MChwBHQwAAt0MBwAKHAHdDBUACRwBHRYACRwBHRYACRwB3QwWAAkcFwABHQgcFwABHQgcFwAB3QwIHBgACBwYAAgcGAAHHAEdGAAHHAHVDBgAAR0GHAHdDBgAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAR0EHAEdGgABHQQcAR0aAAHdDAQcAd0MGwABHQMcHAABHQMcHAAB3QwCHAEdHQABHQEcAR0OAAEdBxwCHQwcCgAB3QwHHALdDAwcCwAHHAIADBwLAAccAgAMHAsAAR0FHAEdAgAMHAsAAR0EHAIdAgAB1QwLHAsAAd0MAdUMAR0BHAIdAd0MAgAB1QwKHAHVDAwABB0B3QwDAAHdDAocAR0MAALdDAEdAd0MBQAKHAHdDA4AAd0MBgAKHBYAChwWAAkcAR0WAAEdCBwBHRYAAR0IHAHdDBYAAd0MCBwYAAgcGAAIHBgACBwYAAgcGAABHQccGAABHQYcAR0YAAHdDAYcAdUMGQAGHAHdDBkAAR0FHBoAAR0EHAEdGgAB3QwEHAEdGwAEHAHdDBsAAR0DHBwAAR0DHBwAAd0MAR0BHAHVDB0AAR0BHAHVDB0AAd0MAR0B3QwNAAIdBxwCHQwcCQAB3QwBHQccAt0MDBwKAAHdDAccAgAMHAsABxwCAAEdCxwLAAEdBhwCAAHVDAscCwABHQUcAR0CAAHdDAscCwAB3QwB1QwDHALVDAMAChwBHQwAAh0CHAEdAd0MAwAKHAEdDAAB3QwBHQEcAR0B3QwEAAocAd0MDQAB3QwBHAEdBQAKHA8AARwB3QwFAAEdCBwBHQ8AAdUMBgABHQgcAR0PAAEdBgAB3QwIHAHdDA8AAd0MBwAIHBgACBwYAAHVDAccGAABHQccGAAB3QwHHBkABhwBHRkABhwB1QwZAAYcAd0MGQABHQUcGgAB1QwEHAEdGgAB3QwBHQMcAR0bAAEdAxwB3QwbAAHdDAMcHQABHQEcAR0dAAEdARwBHR0AAd0MAR0B3QweAAHVDB8AAd0MLQACHQgcAR0B1QwMHAgAAd0MAh0HHALdDAwcCQAB3QwBHQccAgAB1QwLHAoAAd0MBxwCAAEdCxwLAAccAgAB3QwKHAEdCwABHQUcAdUMAwAKHAEdCwABHQUcAR0DAAHVDAkcAd0MCwAB3QwB1QwDHAEdAd0MAwAB1QwJHA0AAR0DHAEdBAAB3QwJHA0AAd0MAxwB3QwFAAgcAdUMDgADHAYACBwBHQ4AAdUMARwBHQYAAR0HHAHdDA4AAh0B1QwGAAEdBxwPAAHdDAEdAd0MBgAB3QwHHBAAAd0MCAAHHBkABxwZAAEdBhwZAAEdBRwB1QwZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAR0EHBsAAh0CHAEdGwAB3QwB1QwCHAEdHAAB3QwCHQHdDB0AAh0eAALdDKcBAAHVDA4cAh0LHAHVDAMAAd0MDhwC3QwLHAHdDAQABRwC1QwGHAHVDAIAAdUMChwFAAEdBBwBHQHVDAYcAR0CAAHVDAEdCRwFAAHVDAMcAR0C3QwGHAHdDAIAAd0MAdUMCRwFAAHdDAEdAhwB1QwCAAYcBAAB3QwJHAYAAdUMAR0B1QwB3QwCAAEdBBwBHQUACBwBHQYAAd0MAdUMAR0DAAEdBBwBHQUACBwBHQcAAt0MAwAB3QwBHQMcAd0MBQABHQccAd0MDQABHQMcBgAB1QwGHAEdDgAB3QwBHQEcAR0GAAHdDAYcAdUMDwAC1QwBHQcAAdUMBRwB3QwPAAHdDAEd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CxwB3QwMAAEdAxwBHQMACxwNAAHdDAEdARwB1QwB3QwDAAscDgAB1QwCHQQACxwOAAHdDAHVDAHdDAQACxwPAAHdDAUACxwVAAscFQABHQkcAR0VAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwAJHBcAAdUMCBwXAAEdCBwXAAHdDAgcGAAHHAEdGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBRwBHRoABRwBHRoAAR0EHAHdDBYADRwBAAccAx0GHAEdAQANHAEAAR0GHAPdDAYcAR0BAA0cAQAB1QwBHQQcAR0DAAYcAd0MAQANHAEAAd0MAdUMBBwB1QwDAAYcAgANHAIAAd0MBBwB3QwDAAYcAgANHAMABBwEAAEdBRwCAAEdCxwBHQMAAxwBHQQAAR0FHAIAAR0LHAEdAwADHAEdBAAB3QwFHAIAAd0MCxwB3QwDAAEdARwBHQHdDAUABRwDAAscBAADHQYAAR0DHAEdAwALHAQAAd0MAR0B3QwGAAHVDAMcAR0DAAscBQAB3QwHAAHdDAEdARwBHQHdDAMACxwOAAHVDAIdBAALHA4AAd0MAR0B3QwEAAscDwAB3QwFAAEdCRwB1QwVAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwABHQgcFwABHQccAdUMFwAB3QwHHAEdGAABHQYcAd0MGAACHQUcGQAB3QwBHQUcGgAB3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwXAA0cAQAHHAMdBhwBHQEADBwB1QwBAAEdBhwD3QwGHAHdDAEADBwBHQEAAR0GHAMABhwCAAEdCxwB3QwBAAHdDAUcAR0DAAYcAgABHQscAwAFHAEdAwABHQUcAgAB3QwLHAMABRwB3QwDAAEdBRwDAAscAwAFHAQAAd0MBRwDAAscAwAFHAUABRwDAAscAwABHQIcAh0FAAEdAxwB1QwDAAscAwABHQIcAdUMAR0FAAEdAxwB1QwDAAscAwAB3QwBHQHVDALdDAUAAd0MAR0BHAHVDAHdDAMAChwBHQQAAR0B1QwIAAMdBAAKHAEdBAAC3QwIAAHdDAEdAd0MBAAB1QwJHAHdDA8AAd0MBQABHQkcFgAB3QwJHBcACRwXAAkcFwABHQccAR0XAAHVDAccAdUMFwAB3QwHHAHdDBgABhwBHRkAAx0DHAEdGQADHQMcAd0MGQAD3QwDHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAR0BHB4AAh0YAAEdCxwDHQYcAR0B3QwBAAYcAgAB3QwLHALdDAEdBhwB3QwBAAHdDAYcAwALHAIAAd0MBhwDAAEdBRwDAAscAwAGHAMAAdUMBRwDAAscAwAFHAEdAwAB3QwFHAMAAR0KHAMABRwBHQQABBwBHQMAAR0KHAMABRwB3QwEAAEdAxwBHQMAAd0MChwDAAQcAR0FAAEdAxwB3QwEAAocAwAEHAEdBQAB3QwBHQEcAdUMBQAJHAEdAwABHQIcAR0B3QwGAAMdBQAJHAHVDAMAAR0B1QwBHAHVDAcAAd0MAR0B3QwFAAkcAd0MAwAB3QwBHQEcAd0MCAAB3QwGAAgcAR0FAAHdDAHVDBAACBwB1QwGAAEdEAAIHAHdDAYAAd0MEAAIHBgAAdUMBxwYAAEdBxwYAAHdDAYcAR0ZAAEdBRwB1QwZAAMdAxwB3QwZAAHdDAIdAhwBHRsAAt0MAhwBHR0AAdUMAR0B3QwdAAIdHgAC3QzZAQALHAEAAd0MAR0HHAMABBwEAAEdCRwBHQIAAd0MBxwDAAQcBAABHQkcAR0DAAEdBhwDAAEdAxwEAAHdDAkcAd0MAwABHQQcAR0BHAMAAR0DHAUACRwEAAHdDAQcAR0B3QwDAAIdARwBHQUACRwFAAQcAd0MBAAEHQUACRwFAAQcBQABHQHdDAHVDAHdDAUAAR0IHAUAAxwBHQUAAd0MAQAB3QwGAAEdCBwFAAIcAh0OAAHdDAgcBQACHAHVDAHdDA8ABxwBHQUAAhwB3QwQAAccAdUMBQABHAEdEQAB1QwFHAEdAd0MBQABHAEdEQABHQUcAR0GAAEdAd0MEQAB3QwFHAHdDAYAAR0TAAUcBwAB3QwTAAUcGwAFHBsAAh0CHAEdGwACHQIcAR0bAALdDAIcAd0MHQABHQEcHgAB1QwBHR4AAd0MAdUMHwAB3Qz6AQAB1QwIHAMAAd0MAR0JHAEAAx0FAAEdCBwEAAEdCRwBAAPdDAUAAd0MCBwEAAHdDAHVDAIcAR0B3QwEHAoABxwBHQUAAR0CHAHdDAEABBwKAAccAdUMBQAB3QwCHAIABBwKAAccAd0MBgACHAIABBwKAAccBwACHAIABBwKAAccBwAB1QwBHQIABBwKAAccBwAB1QwBHQIABBwKAAEdBRwBHQcAAt0MAgAEHAoAAR0FHAEdCwABHQMcCgAB3QwCHQMcAd0MCwABHQMcCwAB1QwBHQMcDAAB3QwDHAsAAt0MAhwBHQ0AAxwNAAIcAdUMDQADHA0AARwBHQHdDA0AAxwNAAIdDgADHA0AAR0B3QwOAAMcDQAB3QwPAAMcHQACHAEdHQABHQEcAR0dAALVDAHdDB0AAd0MAR0fAAHdDIgCAA==")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Sw.b)("gHAAARwfAAHVDB8AAR0fAAHdDJ8HAAEcHwABHB8AAdUMHwABHR8AAd0M/wYAARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wYAARwfAAEcHwABHR8AAdUMHwAB3Qz/BgABHR8AAR0fAAHdDL9vAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Sw.b)("mngAAd0M/gcAAh0B3QwdAAHdDAEdHwAB3Qy/BwAB1QwfAAHdDMo3AAMcAd0MHAABHQEcAR0dAAHVDAIdHQAB3QwBHQHdDB4AAd0M/QYAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAABHQEcAR0dAAIdAdUMHQAB3QwBHQHdDB4AAd0MvQYAAR0EHBsAAd0MAxwBHRwAAxwBHRwAAxwB3QwcAAHVDAEcAR0dAAMdHQAB3QwBHQHdDB4AAd0MngYAAxwB1QwcAAEdAhwBHRwAAR0CHAHdDBwAAd0MARwBHR4AAh0eAAEdAd0MHgAB3Qy/BgAB3QwB1QwfAAHdDNgfAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Sw.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("AwABHQUcAR0EAAHdDAIdAdUMAx0EHAoAAd0MBRwB3QwFAALdDAQdBBwLAAHVDAQcCAAE3QwEHAsAAR0DHAHVDAwABBwLAAHdDAQdDAAEHAwAAdUMAh0B3QwMAAQcDAAD3QwNAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwB1QwdAAHVDAEcAd0MHQACHR4AAd0MAR0fAAHdDLYBAAHdDAUcAR0EHBYABRwB1QwEHBYAAR0DHAEdAd0MBBwWAAEdAxwBHQEABBwWAAHdDAMcAd0MAQAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAhwBHQIAAR0DHBcAAR0BHAHVDAIAAR0DHBcAAdUMARwB3QwCAAHdDAMcFwAB3QwBHQQAAxwYAAEdBAADHBgAAd0MBAADHB0AAhwB1QwdAAIcAR0dAAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AAR0fAAEdHwAB3Qz2AQABHQUcAR0EHBUAAd0MBRwB3QwEHBYABRwBAAQcFgAFHAEAAR0DHBYABRwBAAEdAxwWAAUcAQAB3QwDHBYABRwCAAMcFgAFHAIAAxwWAAUcAgACHAEdFgAEHAHVDAIAAhwBHRYABBwBHQIAARwBHQHdDBYABBwB3QwCAAIdFwAEHAMAAR0B3QwXAAQcAwAB3QwYAAEdAxwcAAHVDAMcHAAB3QwDHB0AAxwdAAMcHQADHB0AAR0CHB0AAR0BHAEdHQAB3QwBHAEdHgABHQHdDB4AAR0fAAHdDNsBAAHdDAEdBRwEHQEcFQAB3QwFHATdDBcABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwcAAQcHAAEHBwABBwcAAEdAxwcAAEdAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAR0BHAHVDB0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDHsAAd0MAR0FHAMdAd0MFgAB3QwFHAPdDBgABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsABBwcAAQcHAAEHBwABBwcAAQcHAAB1QwDHBwAAR0DHBwAAd0MAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHQABHQEcAdUMHQAB3QwBHAEdHgAB1QwB3QweAAEdHwAB3QybAQAC3QwFHAHVDAHdDBkABRwB3QwaAAEdAxwB1QwbAAEdAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAR0BHAHVDB0AAR0B1QwB3QwdAAHdDAEdHwAB3Qyu1AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Sw.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Sw.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Sw.b)("gIACAA==")
          }])
        };

        function Dw(ww, dw, xw) {
          const sw = new Ww.d;
          for (const ow of xw) {
            const ww = sw.get(ow.chunkX, ow.chunkY, ow.chunkZ);
            if (!(0, Kw.J)(ww)) throw new Error(`Duplicate chunk at ${ow.chunkX}, ${ow.chunkY}, ${ow.chunkZ}`);
            sw.set(ow.chunkX, ow.chunkY, ow.chunkZ, ow.rle)
          }
          return new Ow.d(ww, {
            x: 0,
            y: 0,
            z: 0
          }, dw, sw)
        }
        const Yw = {
          ruinSnowLarge1: Dw("ruinSnowLarge1", {
            x: 37,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Sw.b)("gBAAAd0M/wcAAR0B3QweAAEdHwAB+gm/BwABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAdUMAd0MHAACHAEdHQAB1QwBHQHdDB0AAh0eAALdDP4GAAMcAR0cAAIcAh0cAAIcAR0B3QwcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0M/wQAASIfAAEiHwABIh8AASIfAAEiHwABIh8ABBwBHRsABBwB3QwbAAMcAR0cAAIcAh0cAAIcAR0B+gkcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0MnwQAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIeAAQcAR0bAAQcAdUMGwAEHAHdDBsAAxwBHRwAAhwCHRwAAhwB1QwB3QwcAAEcAR0B3QwdAAIdHgABHQHdDB4AAd0MvwMAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4ABRwB3QwaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAhwCHRwAAhwBHQHVDBwAAtUMAt0MHAACHR4AAt0M/gIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAyIeAAIiHgACIh4AASIB3QweAAEiHgAFHAEdGgAFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAAEHRwAAR0B1QwBHQHdDBwAA90M/QIAASIfAAIiHgACIh4AAiIeAAMiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAGHBoABhwaAAUcAR0aAAUcAR0aAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAABHAMdHAABHAEdAdUMAd0MHAAB1QwC3QwdAAEdHwAB3QyfAQABIh8AASIfAAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIfAAEiHwABIh8AASIeAAIiHQAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAEHAEdAd0MGgAEHAEdGwADHAEdAd0MGwADHAEdHAABHAHVDAEdAd0MHAABHAIdHQABHQLdDB0AAR0fAAHdDH8AASIfAAIiHgACIh4AAiIeAAIiHgADIh4AAiIeAAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAEHAHVDAH6CRoABBwBHRsAAxwBHQHdDBsAAhwC1QwcAAEcAh0B3QwcAAIdAd0MHQABHQHdDB4AAd0MfwABIh8AAiIeAAIiHgACIh4AAyIdAAHdDAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwB1QwaAAUcAfoJGgAEHAEdGwADHAIdGwADHAEdAfoJGwACHAEdAd0MHAABHAIdHQABHAHVDAHdDB0AAR0B3QweAAEdHwAB3QxfAAIiHgADIh0AAyIdAAMiHQAB3QwCIh4AAd0MAiIeAAIiHgACIh4AAiIeAAIiHgACIh8AASIfAAHdDDwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAFHAHdDBoABBwBHRsABBwBHRsAAxwBHQH6CRsAAxwBHRwAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAHVDAHdDB4AAd0MPwACIh4AAyIdAAMiHQADIh0AAd0MAyIdAAHdDAIiHgACIh4AAd0MASIfAAEiHwABIh8AAd0MfAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAACHAHVDAHdDBwAAhwBHR0AASIBHAHdDB0AASIBHB4AAiIeAAIiHgADIh0AAyIdAAEiAd0MAiIcAALdDAIiHgACIh4AAiIeAAHdDAEiHwABIh8AASIfAAHdDJwBAAYcGgAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAFHAHdDBoABRwbAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAASIBHAHVDAHdDBwAAiIBHR0AAiIB3QwdAAIiHgACIh4AAyIdAAQiHAAEIhwAAt0MAiIeAAIiHgAB3QwBIh8AASIfAAEiHwABIh8AAd0MnAEABhwaAAYcGgAGHBoABhwaAAUcAdUMGgAFHAEdGgAFHAHdDBoABBwBHRsABBwBHRsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAABIgEcAR0dAAIiAR0dAAIiAd0MHQABHAEiHgABHAIiHQABHAIiHQABHQMiHAABHQMiHAAB3QwDIh0AAt0MASIfAAEiHwABIh8AASIfAAIiHgAC3QybAQAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAH6CRwAAhwBHR0AASIBHAHVDB0AAiIB3QwdAAIiHgADIh0AAyIdAAMiHQAEIhwAAd0MAyIdAALdDAEiHwABIh8AASIfAAEiHwACIh4AAiIeAAEiAd0MHgAB3QxcAAYcGgAGHBoABRwBHRoABRwBHRoABRwB+gkaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAAxwB3QwcAAIcAR0dAAIcAR0dAAEiARwB3QwdAAIiHgACIh4AAiIeAAMiHQADIh0AAyIdAAQiHAAC3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AASIB3QweAAHdDDwABhwaAAUcAR0aAAUcAR0aAAUcAd0MGgAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAADHAEdHAADHAHVDBwAAxwB3QwcAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAEiARweAAIiHgACIh4AAiIeAAMiHQADIh0ABCIcAAHdDAMiHQAB3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AAiIeAAEiAd0MGwAFHAEdGgAFHAHVDBoABRwB3QwaAAQcAdUMGwAEHAHVDBsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAADHB0AAxwdAAIcAR0dAAIcAR0dAAEcAR0B+gkdAAEcAR0eAAEcAd0MHgABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQAEIhwABCIdAAMiHgACIh4AAiIfAAEiHwABIh8AAiIeAAEiAd0MHgABIhwABRwBHRoABRwB1QwaAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAADHAHdDBwAAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AARwBHR4AARwBHR4AARwB3QweAAEiHwABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQADIh0AASIBAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAR0cAAMcAd0MHAACHAHVDB0AAhwB1QwdAAIcAd0MHQACHB4AAhweAAEcAR0eAAEcAR0eAAHVDAHdDB4AAR0fAAHdDD8AASIfAAEiHwACIh4AAyIdAAMiHQADIh0AAyIeAAIiHwACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAEHAEdGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAHdDBwAAhwB1QwdAAIcAR0dAAIcAfoJHQABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHR8AAdUMHwAB3Qx/AAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAEHAEdGwAEHAH6CRsAAxwB1QwcAAMcAR0cAAIcAR0B3QwcAAIcAR0dAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0M3wEAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIfAAEiHwACIh4AAiIeAAIiHQADIh0ABBwBHRsAAxwBHQHdDBsAAhwCHRwAAhwB1QwB3QwcAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgADHAEdHAACHAIdHAACHAEdAd0MHAABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDL8DAAEiHwABIh8AASIfAAEiHwABIh8AASIfAAEiHwABIh8AAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AARwBHR4AARwB3QweAAEdHwABHR8AAd0MnwYAAhwB3QwdAAEcAR0eAAEcAR0eAAEdAd0MHgAB1QwfAAHdDN8GAAEcAd0MHgAB1QwfAAEdHwAB+gmfBwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Sw.b)("DgAC3QwJIgLdDBUACd0M0wcAAd0MDyIB3QwQAA8iEQAC3QwLIgLdDBMAC90MoAcABCIPABAiAd0MDwAPIgHdDBAAA90MCSID3QwUAAciAt0MFwAH3QzRBgACIhIAAyIJAAHdDAIiEAADIgHdDAoAAd0MAyILAAUiAd0MDAAB3QwRIgHdDA4AAt0MBiID3QwEIgLdDBEADd0MzQYAAd0MAiITAAIiCQADIhEAAyIJAAHdDAMiDwADIgHdDAoAAd0MBiICAAsiAd0MDAAC3QwBIgPdDAIiB90MAiIC3QwPAAXdDAEiCd0MEwAL3QyuBgACIhUAAiIHAAMiEwADIgcAAd0MAyIRAAMiAd0MCAAB3QwHIgcAByIB3QwKAAHdDAIiBN0MByIF3QwBIgHdDAwAB90MASIL3QwPAA/dDKsGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAHdDAYiCwAGIgHdDAgAAd0MAyIC3QwLIgTdDAEiAd0MCgAC3QwBIgXdDAEiDN0MDQAR3QwVAAXdDI8GAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwCIhUAAiIHAAQiEAAFIgcAAd0MByIJAAMiAt0MAiIB3QwIAALdDAIiA90MCSIH3QwLABPdDBEAC90MjAYAAiIeAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwDIhIABCIHAAHdDAYiCwADIgHdDAIiAd0MCAAB3QwCIgPdDAsiBN0MASIB3QwKABXdDA8ADd0MiwYAAiIeAAIiHgAB3QwCIhcAASIGAAUiEgADIgYAAd0MASID3QwBIg8ABSIHAAXdDAMiCQADIgLdDAEiAt0MCQAG3QwJIgbdDA4AD90MiQYAAiIeAAHdDAIiHgADIhcAASIFAAHdDAQiEwADIgYABN0MAiIPAAIiAt0MASIHAAXdDAIiCwACIgXdDAgABt0MCyIG3QwMABHdDIgGAAIiHgADIh0AAd0MAiIeAAQiFQACIgUAAd0MASIC3QwCIhEAAiIC3QwGAAXdDAIiDQACIgTdDAcABt0MBCIFAAQiBt0MCwAG3QwFAAbdDIcGAAMiHQAB3QwCIh4AAyIdAAHdDAQiFQACIgUAAd0MASIC3QwBIhMAASIC3QwGAATdDAIiDwACIgPdDAcABd0MBCIHAAQiBd0MCAAI3QwHAAXdDIcGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGAABIgUAAd0MBCITAAIiAd0MBgAE3QwCIg8AAiID3QwHAAXdDAMiCQADIgXdDAgAB90MCQAF3QyGBgACIh4AAiIeAAHdDAIiHgADIhgAASIEAAHdDAUiEwADIgUAAd0MAyIB3QwCIg8AAiID3QwGAALdDAEiA90MAiILAAIiBd0MCAAG3QwLAAXdDIUGAAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAEiHwACIh4AAyIdAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAHdDAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MBCIVAAIiBQAB3QwCIgHdDAIiEQACIgLdDAYABd0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAIiHgACIh4AAyIdAAHdDAIiGQABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAIiEQACIgLdDAYABd0MAyILAAMiBN0MBwAH3QwLAAXdDIUGAAIiHgACIh4AAd0MAiIeAAMiGAABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAMiDwADIgLdDAYABt0MAiILAAIiBd0MBwAH3QwLAAXdDIUGAAIiHgAB3QwCIh4AAiIeAAMiGAABIgQAAd0MBSITAAIiAd0MBQAB3QwBIgPdDAIiDwACIgPdDAYABt0MAyIJAAMiBd0MCgAF3QwJAAXdDIcGAAIiHgACIh4AAyIdAAHdDAMiFgACIgUAAd0MBSIRAAIiAt0MBgAB3QwBIgPdDAIiDQACIgTdDAcABt0MDSIG3QwKABPdDIcGAAHdDAIiHgACIh4AAyIXAAEiBQAB3QwCIhUAAyIGAAHdDAUiDwACIgLdDAEiBwAB3QwBIgPdDAMiCQADIgXdDAgAB90MCSIH3QwMABHdDIkGAAMiFwABIgUAAyIXAAEiBQAB3QwDIhUAAiIGAAHdDAIiEwAEIgcAByIMAAIiA90MASIHAAHdDAEiBd0MDCIG3QwIABfdDKcGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAQiDwAGIgcAAd0MCyICAAUiBt0MCAAB3QwBIgndDAIiA90MAiIF3QwKABXdDKkGAAMiEwADIgcABCIRAAQiBwAB3QwEIg8ABCIB3QwIAAoiAwAKIgkAAt0MAiIF3QwKIgTdDAsAAd0MASIF3QwJIgPdDA4AEd0MrAYABiILAAYiCQAB3QwIIgUACCIB3QwKABUiCwAB3QwTIgHdDAwAAt0MASID3QwLIgLdDA8AD90M0AYAESIB3QwOABEiDwAC3QwNIgLdDBEAAd0MCyIB3QwUAAvdDOcGAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Sw.b)("gDAAASIfAAHdDN8HAAEiAd0MHgABIh8AAd0MvwcAAiIeAAEiAd0MHgABIh8AAd0MnwcAAiIeAAIiHgABIgHdDB4AASIfAAHdDIAHAAIiHQACIgHdDB0AAiIeAAEiAd0MHgAB3QyABwACIh0AAyIdAAIiAd0MHQACIh4AASIB3QweAAHdDOAGAAIiAd0MHQACIh0AAyIdAAIiAd0MHQABIgHdDB4AAd0M4QYAASIB3QwdAAIiHgACIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh8AASIeAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh4AAiIdAAMiHQACIgHdDB0AAt0MHgAB3QyABwACIh0AAyIdAAHdDAEiAd0MHQAC3QweAAHdDIAHAAIiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAASIfAAEiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAAiIeAAEiAd0MHAADIh0AA90MHQAC3QweAAHdDOEGAAIiHgACIhwAAyIB3QwcAAPdDB0AAt0MHgAB3QzCBgABIh4AAiIeAAIiHAADIgHdDBwAA90MHQAC3QweAAHdDMEGAAIiHgACIh0AAyIcAAMiAd0MHAAB3QwBIgHdDB0AAt0MHgAB3QzBBgACIh4AAiIdAAIiAd0MHAADIh0AAiIB3QwdAAEiAd0MHgAB3QzBBgACIh0AAiIB3QwdAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzABgACIh4AAiIdAAMiHQACIgHdDB0AASIB3QweAAHdDN8GAAIiAd0MHQACIh4AAiIeAAEiAd0MHgAB3Qz/BgACIh4AAiIeAAEiAd0MHgAB3QyfBwABIh8AAd0M3x8A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("BwACHRYcAR0HAAHdDAEdFRwCHQgAAd0MFRwB1QwB3QwJAAEdExwBHQHdDAoAAdUMAR0B1QwRHAHVDAsAAd0MAx0PHAEdAd0MDAAC3QwBHQHVDA0cAh0PAAHdDAIdCxwBHQHVDAHdDBAAAd0MAdUMChwBHQHVDAHdDBIAAd0MAh0GHAMdAfoJFAADHQHVDAMcAh0B1QwB+gkVAALdDAMdAhwBHQLdDBgAAt0MAx0B3QwcAAHdDAIdHgAC3QyaAQAHIhYADSITAA4iEgAPIhEAAyIB3QwBAAPdDAciEQABIgLdDAUAAd0MByIQAAHdDAkAAd0MBSIZAAciFwAIIgHdDBYACSIWAAoiFAAMIhEADiIB3QwLAAH6CQEdFRwB1QwB3QwIAAHdDAEdExwCHQoAAR0B1QwBHRAcAdUMAR0B3QwKAAHdDAHVDAIdDxwBHQHdDAwAAt0MAh0NHAEdAfoJDwAB+gkCHQkcBB0RAAHdDAIdAdUMBxwCHQHVDAHdDBIAAd0MAx0FHAEdA90MFAAC3QwFHQHVDAEdGQAB3QwEHQHVDAHdDBoABd0MugIABSIaAAciGQAJIhcACiIWAAPdDAciGQAB3QwGIhoAAd0MBSIaAAUiAd0MGQAEIgLdDBoABCIcAAMiAd0MHAAB3QwBIgHdDBMAAh0RHAIdAfoJCgAC3QwCHQ4cAdUMAR0B3QwNAAEdAdUMAh0KHAMdAd0MDgAC3QwC1QwBHQgcAx0B3QwRAALdDAIdBhwBHQHVDALdDBQAAd0MAdUMBRwCHQHdDBcAAd0MAx0BHAHVDAEdAd0MGQABHQHVDAIdAdUMAd0MGgAB+gkC3QwB1QwB3QweAAHdDNYFAALVDAIdCxwCHQ8AA90MAh0IHAMdAd0MEgAB3QwCHQUcBB0B3QwUAAHdDAIdAdUMAhwDHQLdDBYAAd0MBR0C3QwZAALdDAIdAd0MHQAC3Qy4BgAB3QwDHQHVDAMcBB0B3QwUAAH6CQHdDAgdAd0MFwAC3QwDHQPdDBoAAvoJAd0Mi98BAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Sw.b)("Ad0M/wcAAfoJ//cBAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Sw.b)("DQANIgHdDBIAAd0MCyIB3QwUAAsiFQAL3QybBwAB3Qzr9wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Sw.b)("gIACAA==")
          }]),
          ruinSnowLarge2: Dw("ruinSnowLarge2", {
            x: 37,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("AgAFHBsABRwbAAUcGwABHQMcAdUMGwAB1QwDHAEdGwAB3QwDHAHdDBwAAxwdAAMcHQADHB0AAxwdAAMcHQABHQEcAR0dAAEdARwBHR0AAd0MAdUMAd0MHgABHR8AAd0MnAQABxwDAAH6CQYcAR0OAAccBAABHAEdBBwB1QwOAAccBAABHQHVDAQcAd0MDgABHQUcAR0EAAHVDAHdDAHVDAIcAR0PAAEdBRwBHQQAAd0MAQABHQIcAR0PAAHdDAUcAd0MBgAB3QwCHQH6CRAABRwIAAEdAdUMEQAFHAgAAt0MEQAFHBsABRwbAAHVDAQcGwABHQQcGwAB3QwEHBwABBwcAAQcHAAEHBwAAxwB1QwcAAMcAR0cAAMcAd0MHAADHB0AAxwdAAEdAhwdAAEdAhwdAAHdDAIcHgACHB4AAhweAAEcAR0eAAEcAR0eAAEdAd0MHgABHR8AAd0MPAAHHAH6CQIAAR0IHAH6CQwABxwDAAEdBxwBHQ0ABxwDAAHdDAccAdUMDQAHHAQAAR0GHAH6CQ0ABxwEAAHVDAYcDgAHHAQAAd0MBRwBHQ4ABxwFAAUcAR0OAAccBQAFHAHdDA4ABxwFAAEdBBwPAAccBQABHQMcAdUMDwAGHAEdBQAB3QwDHAEdDwABHQUcAR0GAAEdARwBHQHdDA8AAR0FHAHdDAYAAdUMAh0QAAHdDAUcBwAB3QwBHQH6CREABRwIAAHdDBIABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwABHQMcAR0bAAEdAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAxwdAAEdARwBHR0AAR0BHAEdHQAB3QwBHAHdDBsABxwBHQLdDAkcAR0MAAccAd0MAgAJHAHVDAwABxwDAAkcAfoJDAAHHAMAAR0IHA0ABxwDAAHVDAgcDQAHHAMAAd0MBxwBHQ0ABxwEAAccAR0NAAccBAAHHAHdDA0ABxwEAAEdBhwOAAccBAABHQYcDgAHHAQAAd0MBRwB1QwOAAYcAR0FAAEdBBwBHQ4ABhwB1QwFAAEdBBwB3QwOAAEdBRwB3QwFAAHdDAEdAxwPAAEdBRwHAAEdAhwBHQ8AAd0MBRwHAAHdDAIcAdUMEAAFHAgAAR0B1QwB3QwQAAUcCAACHREABRwIAAH6CQHdDBEABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABBwBHRsAAR0DHAHVDBsAAR0DHAHdDBsAAd0MAxwdAAMcHQADHB0AAR0CHBoAAfoJBxwCHQscDAAHHALVDAscDAAHHALdDAEdCRwB1QwMAAccAgABHQkcAR0MAAccAgAB3QwJHAHdDAwABxwDAAkcDQAHHAMACRwNAAccAwABHQgcDQACHQUcAwABHQgcDQACHQUcAwAB3QwHHAHVDA0AAd0MBRwBHQQABxwB1QwOAAUcAR0EAAHVDAYcAd0MDgAFHAHdDAQAAR0GHA8ABRwFAAHdDAYcDwAFHAYABRwBHQ8ABRwGAAIdAxwBHQ8ABRwGAAUdAd0MDwAFHAYAAt0MAh0B1QwQAAUcCAAD3QwQAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwABHQMcAd0MGwAB1QwDHBwAAd0MAR0CHB0AAR0CHB0AAd0MARwBHR4AAh0eAAEdAd0MGwAUHAH6CQsABxwB1QwBHQscDAAHHAHVDAEdCxwMAAEdBhwC3QwLHAwAAR0FHAEdAgALHAwAAd0MBRwBHQIAAR0JHAEdDQAFHAHdDAIAAdUMCRwBHQ0ABRwDAAHdDAkcAfoJDQAFHAQACRwOAAUcBAABHQgcDgAB1QwEHAQAAR0IHA4AAR0EHAQAAd0MBxwBHQ4AAd0MBBwFAAccAR0PAAQcBQABHQYcAd0MDwAEHAUAAR0GHBAABBwFAAHdDAEdBRwQAAMcAR0GAAIdAxwB1QwQAAMcAdUMBgAB3QwBHQMcAR0QAAMcAd0MBwAB3QwBHQEcAdUMAd0MEAADHAkAAx0RAAMcCQAB3QwBHQHdDBEAAxwKAAHdDBIAAxwdAAMcHQADHB0AAtUMAR0dAAIdAdUMHQAD3QybAQAB+gkTHA0ABhwCHQscDQAFHAMdCxwNAAUcAR0B3QwB+gkLHA0AAdUMAxwBHQHdDAIACxwNAAHVDAMcAR0DAAHVDAkcAR0NAAHdDAMcAd0MAwABHQkcAR0OAAMcBAAB3QwJHAHdDA4AAxwFAAkcDwADHAUACRwPAAMcBQAJHA8AAR0BHAEdBQAB1QwIHA8AAR0BHAEdBQAB1QwHHAEdDwAB3QwBHQHdDAUAAd0MBxwBHRAAAR0HAAccAfoJEAAB3QwHAAHVDAEdBRwZAAHVDAEdBRwZAALdDAQcAdUMGwAB1QwDHAEdGwABHQIcAR0B3QwbAAHdDAIcAdUMHQABHQEcAd0MHQACHR4AAd0MAR0fAAH6CfIBABIcBAAB+gkJAAHVDAMcAdUMAR0B1QwLHA4ABR0B1QwBHQscDgAB3QwBHQHVDAEdA90MCxwPAALdDAH6CQMACxwVAAEdCRwBHRUAAR0JHAEdFQAB3QwJHAHdDBYACRwXAAkcFwAJHBcAAR0IHBcAAR0HHAHVDBcAAd0MBxwBHRgABxwB3QwYAAccGQACHQQcAR0ZAAIdBBwBHRkAAt0MBBwB3QwbAAEdAhwBHRwAAh0BHAEdHAAB3QwCHQHdDB0AAd0MAR0fAAHdDJECAAHdDBMcAdUMAfoJAQAGHAHVDAMABRwBHQ0cAd0MAgABHQUcAd0MAwAB1QwDHAIdDRwDAAEdBRwEAAHVDAQdAd0MDBwBHQMAAd0MBRwEAAHdDAMdAd0MAQABHQscAR0EAAEdAxwBHQUAA90MAgABHQscAd0MBAABHQHVDAIcAR0KAAHdDAgcAR0BHAHVDAUAAd0MAh0BHAHdDAsACBwDHQYAAd0MAh0MAAgcAdUMAR0B3QwHAAH6CQEdDAAIHAHVDAEdCQAB3QwMAAgcAR0B+gkWAAkcFwABHQHVDAccFwACHQccFwAC3QwBHQUcAdUMGQABHQUcAR0ZAAHdDAUcAd0MGgABHQQcGwACHQMcGwAB3QwBHQMcHAAB3QwCHQEcHQAB1QwBHQEcHQAC3QwBHB8AAR0fAAEdHwAB+gnPAQABHR4cAQAB+gkVHAIdBxwCABUcAh0HHAIAAdUMFBwC3QwHHAIAAR0FHAEdDhwCAAccAgAB3QwBHQQcAR0CHAHVDAscAgAHHAMAAh0DHAHdDAIcAR0LHAIAAdUMBhwDAAHdDAMdAdUMAQACHAHdDAQcAR0FHAEdAgABHQYcBAAB3QwDHQEAAR0BHAEABBwBHQUcAdUMAgAB3QwFHAEdBQAD3QwBAAEdBhwB3QwFHAH6CQMABRwBHQkAAd0MBhwBAAUcBAABHQQcAd0MCgALHAEdBAABHQQcCwABHAEdCRwBHQQAAd0MAR0CHAEdCwADHQccAR0B3QwFAAEdAhwBHQsAAdUMAd0MAh0CHAHVDAEcAx0GAAHdDAIdAd0MCwAB3QwBAAHdDAEdAhwEHQHdDAcAAR0B1QwPAAHdDAEdARwB3QwBHQHdDAH6CQgAAd0MAfoJEAABHQEcAQAB3QwcAAHdDAEcHwABHB8AARwfAAEdHwABHR8AAd0MkAIAAfoJHxwBAB8cAQAfHAEAAR0eHAEAAR0eHAEAAd0MAR0JHAEdExwCAAHVDAkcAdUMExwCAAHdDAHVDAQcAdUMAxwB3QwTHAMAAdUMAR0DHAEdAxwBAAscAR0HHAMAAd0MAR0B1QwCHAHdDA4cAdUMAR0HHAQAAfoJAR0B1QwBHAEADhwBHQHdDAccBQAB3QwBHQEcAQAB1QwNHAHdDAEAAR0GHAYAAd0MARwBAAEdDRwCAAEdBhwHAAEcAQAB3QwCHAEdARwB1QwIHAIAAd0MBhwHAAEdAgABHQEcBB0GHAEdAwAFHAHVDAcAAR0CAAEdARwB3QwBHQHdDAIdBRwBHQMABRwBHQcAAd0MAgAB3QwBHAEAAd0MAQAB3QwCHQMcAR0B3QwDAAEdBBwB3QwLAAEcBAAB3QwB1QwDHAEdBAABHQQcDAABHAUAAd0MAxwB3QwEAAHdDAQcDAABHQYAAR0BHAEdBgABHQIcAR0MAAEdBgADHQYAAR0CHAEdDAAB3QwGAAHdDAEdAd0MBgAB3QwB1QwBHAH6CRQAAd0MCAAB1QwBHR4AAd0MAdUMDQADIg8AAd0MDQAEIhsABiIZAAciGQAIIhgACCIYAAgiGAAHIgHdDA8AAdUMHxwB3QwfHAEAHxwBAB8cAQABHRUcAR0IHAEAAR0VHAEdCBwBAAHdDBUcAd0MCBwCAAEdFBwBAAgcAgABHQHVDBMcAQAIHAIAAd0MAh0DHAEdDhwBAAgcAwAB3QwBHQMcAR0OHAEACBwEAAHdDAMcAd0MFxwFAAEdAhwBABccBQAC1QwBHAEAAdUMBBwBHQgcAh0HHAUAAd0MAR0BHAEAAR0EHAIdBxwCHQccBgAB3QwBHQEAAd0MBBwB3QwBHQccAd0MAfoJBxwHAAEdAgABHQMcAQAB3QwBHQUcAR0CAAccBwAB3QwCAAEdAxwCAAEdBRwBHQIAAdUMBhwKAAHdDAHVDAIcAgAB3QwFHAHdDAIAAdUMBhwLAAHVDAIcAwAFHAMAAd0MBRwBHQsAAd0MAhwDAAHVDAMcAR0EAAUcAR0MAAIcAwABHQMcAR0EAAEdBBwB3QwFAAIiBAAEIgIAAd0MAxwB+gkEAAIdAxwGAAsiAgABHQEcAR0FAAH6CQHVDAEdAhwGAAHdDAoiAgADHQYAAd0MAx0HAAHdDAoiAQAB3QwBHQHdDAcAAd0MAh0IAAHdDAQiASgFIgEAAfoJCQAB3QwB+gkIAAUiAgAEIhUABCIEAAMiFAAFIgQAAyIUAAQiBQADIhQABSIEAAMiDgAgHAEdHxwB1QwfHAHdDB8cAQAGHAEdGBwBAAYcAdUMGBwBAAHVDAUcAd0MGBwBAAEdBRwBABgcAQAB3QwBHQQcAQAYHAIAAh0DHAEAAR0XHAIAAd0MAR0B1QwCHAEAAR0XHAMAAd0MAR0CHAEAAd0MFxwEAAHdDAIcAgAXHAUAAhwCAAUcAR0RHAUAAhwCAAEdBBwCHRAcBQACHQIAAR0EHAHdDAHVDAccAR0B1QwHHAUAAR0B1QwCAAHdDAQcAQAB3QwHHAHVDAEdBxwFAAHdDAH6CQMAAR0DHAIABxwC3QwHHAoAAR0DHAIABxwCAAccCgAB3QwDHAIAAdUMBRwB1QwCAAEdBhwLAAMcAgABHQUcAR0CAAEdBhwFAAEiBQAEIgEAAd0MBRwB3QwCAAHdDAYcBAADIgMABiIBAAUcBAABHQQcAR0EAA0iBBwBHQQAAR0EHAEdBAADIgEABCICKAEAAyIDHAEdBAAB3QwB1QwDHAHdDAQAByIBKAMAAyICHAHVDAHdDAUAAR0DHAUABiIGAAMiAdUMAR0GAAHdDALVDAEdBAAGIggAAiIBHQHdDAcAAh0B1QwEAAUiAfoJCAACIgHdDAgAA90MBAAC3QwDIgkAAiISAAIiCgACIhIAAiIKAAIiDQBAHAEdHxwB1QwfHAHdDB8cAQAfHAEAHxwBAAHVDB4cAQAB1QweHAEAAd0MAR0dHAIAAdUMAR0cHAIAAd0MAR0EHAEdFxwDAAH6CQQcAR0XHAQABBwB3QwFHAEdERwEAAQcAQABHQQcAh0QHAQAAx0B1QwBAAEdBBwB3QwBHQccAR0IHAQAAR0B1QwBHQHVDAEAAd0MBBwBAAHdDAccAR0B1QwHHAQAAd0MAfoJAt0MAgABHAIiARwCAAccAd0MAdUMBxwJAAQiARwCAAccAQAB3QwHHAkABCIBHAIABxwCAAccCQAEIgEcAgAHHAIAAR0GHAQAASIEAAYiAQAGHAHVDAIAAR0GHAMAAyICAAQiASgEIgUcAR0CAAHdDAYcAwADIgEABSIBAAH6CQEoAyIEHAHdDAMABRwBHQMAAiIB0QMFIgEoAwABKAMiAhwBHQQAAR0EHAEdAwACIgHRAwMiAfoJBgADIgIcAR0EAAEdBBwB3QwDAAUiCQADIgEdAd0MBAAB3QwBHQIcAR0DAAYiCgACIgEdBgAB1QwCHAEdAwAFIgsAAiIB3QwGAAH6CQEcAR0B+gkDAAHdDAMiAfoJCwACIggAAh0FAAMiDAACIggAAR0B3QwFAAMiDAACIggAAd0MAwAgHAEdHxwB1QwfHAHdDB8cAQAGHAEdGBwBAAYcAdUMGBwBAAYcAd0MBhwBHREcAQABHQUcAQAGHAHVDBEcAQABHQUcAQAGHAHdDBEcAQAB+gkBHQscAQARHAIAAtUMBBwBHRccAgAB3QwBHQMcAh0XHAMAAd0MAxwBHQHdDBccBAAB1QwCHAHdDAEAFxwEAAEdARwBHQIABRwC1QwQHAQAAd0MAh0EIgMcAh0HHAIdBxwFAAEdAd0MBSICHALdDAccAdUMAR0HHAUAAd0MAQAFIgEcAR0CAAccAt0MBxwHAAYiAR0CAAccAgAHHAgABSIB3QwCAAYcAR0CAAccBwAGIgMABhwBHQIABxwDAAIiAgAIIgEABhwB3QwCAAEdBhwCAAMiAgALIgQcAwAB1QwFHAEdAgADIgIABSIB+gkCAAQiAxwDAAHdDAUcAR0DAAHdDAgiBAAB+gkDIgEcAR0EAAHVDAQcAd0MBAAB3QwB0QMCIgkAAd0MAiIBHAEdBAAB1QwEHAUAAd0MAdEDASILAAMiAd0MBAAB3QwBHQIcAR0DAAQiAfoJCwAB3QwCIgYAAR0BHAHVDAEdAwACIgH6CQ4AAiIGAAHdDAIdAd0MAwACIg8AAiIHAAEdAd0MBAACIg8AAiIHAAHdDAUAAyIOAAIiCwABHR8cAR0fHAHdDB8cAQAfHAEABxwBHRccAQABHQYcAdUMFxwBAAEdBhwB3QwXHAEAAd0MBhwBABccAgAGHAEAFxwCAAEdHRwCAAEdAdUMHBwCAAH6CQHVDBwcAwAB3QwcHAQAARwDIhgcBAAFIgscAh0B1QwBHQgcBQAFIgUcAR0EHAEdAdUMAx0HHAYABSIBHAHVDAEdARwBHQQcA90MAfoJAR0HHAYAAd0MBCIBHAMdAd0MAdUMAxwEAAHdDAccBwAFIgLdDAEdAQABHQMcBQAHHAgABCICAAHdDAEAAd0MAxwFAAEdBRwBHQMAAiIDAAQiBQADHAUAAR0FHAEdAgADIgMAASICAAEiAgACIgEAAxwFAAHdDAUcAd0MAgAEIgQACCICHAYABRwDAAsiAwADIgEcBgAFHAQAAd0MByIGAAMiBgABHQMcAR0FAALdDAEiCwADIgUAAR0DHAEdBQAC3QwBIgsAAR0CIgUAAd0MAR0BHAEdAd0MAwAEIgwAAd0MAR0BIgYAAdUMAR0B1QwDAAMiDwAB1QwBIgYAAd0MAR0B3QwDAAIiEAAB3QwBIgcAAd0MBAAB3QwBIhEAASINAAIiDwACIgsAAd0MHxwBAB8cAQABHR4cAQABHR4cAQAB3QwEHAEdAhwBHRYcAgAEHAEdAhwB1QwWHAIAAR0DHAHdDAIcAd0MFhwCAAEdAxwBAAIcAQAWHAIAAd0MAxwBAAIcAQAWHAMAAdUMAhwBABkcAwABHRwcAwAB3QwcHAQAAyIZHAQABCICHAEdFRwDAAYiARwDHQEcAx0BHAEdARwBHQHVDAEdAdUMAR0GHAEdAwABIgEAAt0MAiIBHAHdDAYdARwB+gkCHQHVDAIdAtUMBRwB1QwDAAH6CQIABCIBAAHdDAH6CQEdA90MARwBAAEdBd0MAR0FHAHdDAYABCIDAAHdDAMAARwBAAHdDAUAAd0MBRwEAAIiAgADIgcAARwIAAUcAwAFIgIAASIHAAEcCAABHQMcAR0DAAYiCQABHAgAAR0DHAHVDAMABiIJAAEcCAAB3QwDHAHdDAMAByICAAgiCAABHQEcAdUMBAALIgQAAyIHAAHVDAEdAdUMBQAC3QwHIgUAAfoJAyIGAAHdDAEdAd0MBgAC3QwBKAH6CQEAAdEMCQACIgcAAd0MBwAC3QwBIg0AAiIMAAUiDQACIgsABSIOAAIiCwACIhEAAiILAAHdDAEiEQACIgwAASIRAAEiAd0MCwAB+gkeHAIAAR0dHAIAAR0dHAIAAd0MHRwDAAkcAR0THAMAAR0IHAEdExwDAAEdCBwB3QwTHAMAAd0MAR0BHAEdBRwBABMcBAABHQEcAR0FHAEAEhwBHQQAAd0MARwB3QwYHAEdBQABHAEAGBwB3QwEAAIiAQAYHAQABCIXHAEdBAAEIgccAvoJAdUMDRwBHQMABiIB1QwFHAIAAh0B1QwGHAIdAxwB3QwDAAH6CQIAA90MAR0FHAIAAd0MAR0B+gkGHAIdAdUMARwBHQoAAd0MAxwB1QwBHAMAAd0MAQAB1QwDHAIdAt0MAdUMAh0DAAEiBwADHAHVDAEdBQABHQMcAh0CAAHdDAEdAd0MAwAEIgQAAR0CHAHdDAEdBQAB3QwDHALdDAMAAd0MBAAGIgIAAR0B1QwBHAEAAd0MBgAB1QwBHAEdCgAHIgIAAR0BHAgAAx0LAAIiAQAEIgIAARwBIgIAASIEAAHdDAEdAd0MCwACIgIAAyICAAMiAQAEIgIAAd0MDAABIgIAByIGAAGeCAEiDgAKIgcAAiINAAQiASgMAAMiDAAEIgEoDAAB3gwCIgsABiIOAAEiCwAEIhAAASILAAEiEgACIgsAAiIRAAIiCwAB3QwBIhEAAiINAAHdDAEdGxwEAAEdGxwEAAHdDBocBgAaHAYAGhwGABkcAR0GABkcAdUMBgAZHAHdDAYAGRwHAAEcAR0WHAEdBwABHAEdFhwBHQHdDAQAAyIBHRYcAd0MBAAEIgEdBxwCHQscAh0FAAUiAR0GHAQdCBwCHQHVDAQABSIB3QwBHQYcAt0MAh0HHAEdAdUMAt0MBAABIgUAAd0MBRwB1QwCAALdDAccAR0B3QwGAAH6CQYAAR0EHAHVDAQAAR0FHAEdAd0MDwADHAEdAd0MBAABHQUcAR0IAAIiBwABHQEcAR0FAAHdDAUcAd0MCAACIggAARwB3QwGAAUcCQAGIgQAARwHAAQcAR0JAAEiAd0MBSIDAAIiAgACIgIABBwB1QwLAAHdDAUiAgAFIgHXAwIiBBwB3QwLAAHdDAUiAgABIgH6CQUAAZQIASICHAEdCwABIgIABSIJAAIiARwBHQsABCIBKAwAAc4BAiIB3QwKAAQiASgOAAIiCwAEIgH6CQ8AASILAAEiEwABIgsAASISAAIiCwACIhEAAiILAAIiEQACIg0AAfoJAd0MGxwFABscBQAbHAUAFhwBAAQcBQAbHAUAGxwFABscBQAbHAUAGhwBHQUAARwBHRccAR0B1QwFAAEcAR0WHAIdAd0MAwACIgEcAR0WHAEdAd0MAwAEIgHVDAccAR0B1QwMHAEdAd0MAwAGIgccAfoJAdUMAR0KHAHVDAEdBAAEIgLdDAEdBRwBHQEAAd0MAdUMAR0HHAHVDAIdAd0MBAAB+gkFAAEdBRwB1QwCAAHdDAEdBxwB1QwBHQHdDAwABRwB+gkDAAHdDAccAt0MBgABIgcAAxwBHQUABxwIAAIiBwAB+gkCHQUABxwIAAIiCAABHQEcBQAGHAEdCAAFIgUAASIB+gkFAAYcAR0IAAEiAd0MBCIEAAEiAwACIgEABhwB3QwJAAYiAgABjggBIgEABiIFHAsAAd0MBSIBAAGOCAEiAgAB+gkDAAGUCAEiAxwBHQsAAt0MBCIKAAIiAhwBHQoABCIB+gkMAAHdDAIiAR0B3QwJAAQiDwACIgEdCgABIgHPAQIiDwAB3QwBIgHdDAoAASIBAAH6CREAASILAAIiEgABIgsAAiIRAAIiCwACIhEAAiIMAALdDBwcBAAcHAQAHBwEAAEdGxwEAAEdGxwEAAHdDBscBQAbHAUAGxwFABscBQABHAEdGRwFAAEcAR0ZHAMAAyIBHRkcAgAEIgEdBxwCHRAcAgAFIgEdBRwBHQHVDAL6CQ8cAQAFIgHdDAEdBRwB1QwB3QwCAAHVDAgcAx0DHAEAASIFAAHdDAUcAd0MAwABHQccBB0DHAEAAfoJBgABHQQcBAAB3QwHHAEdA90MAxwJAAQcBQAHHAHdDAMAAR0BHAEdAQACIgcAAdUMAhwFAAccBAAB1QwBHQHVDAEAAiIIAAIcBQAHHAQAAd0MAR0B3QwBAAYiBAACHAUABhwBHQUAAd0MAgABIgHdDAUiAwACIgUABhwBHQoAAd0MBSICAAQiAQADIgUcAd0MCgAB3QwFIgIAASIHAAEiBBwKAAEiAgAFIgkAAiICHAEdCgAFIgwAAR0CIgEcAR0JAAUiAfoJDAAB3QwCIgHVDAHdDAkABCIPAAHdDAEiAdUMCgADIhEAASIB3QwKAAEiEgACIgsAAiIRAAIiCwACIhEAAiIMAAHdDB0cAwAdHAMAHRwDAAEdHBwDAAEdHBwDAAHdDAEdGxwEAAEdGxwEAAHdDAEcAR0ZHAUAARwBHRkcBQABHAHdDBkcBQABHAEAGRwEAAIiAQAEHAEdFBwDAAQiBBwDHQLVDBAcAwADIgHVDAQcAd0MAdUMAx0B1QwPHAIABiIBHQIcAQAE3QwCHQgcAR0FHAIAAfoJAgAD3QwBHQIcBQAB3QwBHQgcAR0FHAgAAd0MAdUMARwGAAHdDAccAR0B3QwBHQQcAQABIgcAAR0BHAcABxwB1QwBAAHVDAQcAQAEIgUAARwHAAccAd0MAQAB3QwEHAEABiIDAAEdBwAGHAEdAwAEHAEAByICAAHVDAcABhwB1QwDAAQcAgACIgEABCIDAAEiAQACIgIABhwB3QwDAAEdAxwCAAIiAgADIgIACCIFHAQAAR0CHAHVDAIAASICAAgiBQACIgMcAR0EAAHdDAIcAR0CAAoiBgAB+gkCIgIcAR0FAAEdARwB3QwCAAUiAfoJCwADIgEdAd0MBQACHQMABSIMAAH6CQIiAR0GAAHdDAHVDAIABiINAAHdDAEiAd0MBwAB3QwCAAQiEAABIgsAASISAAIiCwACIhEAAiILAAIiEQACIgsAAfoJHhwCAB4cAgAeHAIAAR0dHAIAAR0DHAHVDBkcAgAB3QwDHAEdEhwBHQYcAwABHQIcAd0MEhwBHQYcAwABHQIcAQASHAHdDAYcAwAB3QwCHAHVDBIcAQAGHAQAAhwBHRkcBAACHAHdDBkcBAACHAEABBwB1QwUHAQAAyIDHAIdFBwEAAQiAhwBHQHdDBQcAwAGIgEcAfoJAQAB1QwEHAHVDAccAR0GHAMAASIBAALdDAIiARwCAAEdBBwBHQccAh0FHAMAAfoJAgAEIgIAAd0MAR0BHAEdARwB3QwGHAEdAd0MAR0FHAYABCIDAAMdARwBAAHVDAUcAR0BAAHdDAUcAwACIgIAAyIDAAHdDAEdAd0MARwBAAHVDAUcAd0MAgAFHAIABSICAAEiBAAB3QwBAAEcAQAB3QwFHAMABRwCAAYiCAABHAIABBwB1QwDAAUcAgAGIggAARwCAAQcAR0DAAEdBBwCAAciAgAIIgQcAd0MAwABHQQcAgALIgQAAyICHAEdBAAB3QwEHAMAAt0MByIGAAMiARwBHQUABBwEAALdDAIiAfoJCgACIgEcAd0MBQAEHAQAAt0MASINAAIiBgABHQMcAgAFIg0AAiIGAAEdAxwBAAMiEAACIgYAAd0MAxwBAAIiEQACIgcAAR0BHAEdAQACIhEAAiIHAAIdAdUMAQAB3QwBIhEAASIB3QwHAAHdDAEdAd0MAQAB1QweHAEAAdUMHhwBAAHdDB4cAgAeHAIAHhwCAAEdHRwCAAHVDB0cAgAB+gkOHAEdDhwDAA4cAR0OHAMAAR0NHAHdDA4cAwABHQ0cAQAOHAMAAd0MHBwEAAYcAR0VHAQAARwDIgIcAR0OHAEdBhwEAAUiARwB3QwBHQwcAdUMAR0GHAQAAfoJBSIBAAEdBRwBHQYcAR0B3QwGHAYABSIB3QwFHAHVDAEdBBwB1QwB3QwBAAYcBgAB3QwEIgEAAR0EHAHdDAEdAdUMAxwBHQIAAR0FHAcABSIBHQQcAQAB3QwBHQMcAd0MAgABHQUcCAAEIgHdDAQcAgAB3QwBHQEcAdUMAwAB3QwFHAMAAiIDAAQiAQAEHAMAAR0B1QwBHQQABRwCAAMiAwABIgIAASIBAAEcAiIBHAMAAd0MAR0B3QwEAAUcAgAEIgQACCIDAAHdDAUABRwCAAsiAgAB+gkDIggABRwDAAHdDAciBgADIgcAAR0EHAQAAd0MAdEDAyIIAAH6CQMiBgABHQQcBAAC3QwCIgsAAiIGAAHdDAQcAgAFIg0AASIHAAQcAQADIgEtAfoJDgABIgcABBwBAAIiAS0QAAEiBwABHQMcAQAB3QwBIgEtEAABIgcAAdUMAxwCAAIiDwACIgcAAd0MAxwBAB8cAQAfHAEAAR0eHAEAAR0eHAEAAd0MHhwCAB4cAgAeHAIAAdUMHRwCAAEdHRwCAAHdDB0cAwAB1QwcHAMAAR0cHAMAAfoJFBwBHQHVDAYcBAABHRIcAdUMAR0B1QwGHAQAAh0OHAEdAdUMAh0C3QwGHAQAAd0MAR0B1QwEIggcAdUMAx0B3QwCAAYcBQAB3QwBHQUiBhwCHQPdDAMABhwGAAHdDAUiBhwB1QwB3QwGAAYcBwAGIgUcAfoJBwAB1QwFHAgABSIFHAgAAR0FHAcABiIFHAgAAd0MBRwDAAIiAgAIIgMcCQAFHAIAAyICAAsiCQAFHAIAAyICAAUiAQAB+gkBHQQiCAAFHAMAAd0MCCIDAAEiASgDIgcABRwEAAHdDAEAAiIJAAEoAiIHAAEdBBwEAAHdDAHRAwEiAfoJCgADIgYAAR0EHAIABSIMAAIiBgAB3QwEHAIAAiICLQ0AAiIHAAQcAgABIgEtDwACIgcABBwCAAIiDwACIgcAAdUMAhwB1QwCAAIiDwACIgcAAR0CHAEdAQAfHAEAAR0WHAEdBxwBAAEdFhwB1QwHHAEAAfoJFhwB3QwHHAIAAdUMFRwBAAccAgAB1QwVHAEABxwCAAHdDAYcAR0OHAEABxwDAAYcAR0WHAMABhwB3QwWHAMABhwBABYcAwABHQUcAQAWHAMAAR0FHAHVDA4cAdUMAR0GHAMAAd0MBRwCHQwcAx0GHAQAAR0EHAHdDAEdCRwEHQLdDAYcBAABHQMcAR0BAAHdDAgcAh0B1QwBHQHdDAIABhwEAAHdDAQdAgAIHAEdAd0MAfoJAd0MAwAGHAUAAx0B3QwCAAccAR0B3QwGAAYcBQAB+gkC3QwDAAIiBBwCHQcAAdUMBRwJAAQiBBwBHQHdDAcAAR0FHAkABCIEHAHdDAgAAd0MBRwJAAQiBBwKAAUcBAABIgQABiICHAoABRwDAAMiAgAEIgEoBCIKAAUcAwADIgEABSIBAAEoAR0B+gkCIgkABRwDAAIiAdEDBiICAAEdAQADIggAAR0EHAMAAiIB0QMDIgUAAd0MAQADIggAAR0EHAMABSIIAAEoAyIHAAHdDAQcAgAGIgoAAiIIAAQcAgAFIgsAAiIIAAEdAxwCAAHdDAMiDAACIggAAR0CHAEdAwADIgwAAiIIAAHdDAIcAdUMAwADIgwAAiIJAAEcAR0B+gkBAAHVDB4cAQABHR4cAQAB3QweHAIAAR0dHAIAAdUMHRwCAAHdDAYcAR0WHAMABhwBHRYcAwAGHAHdDBYcAwABHQUcAQAWHAMAAdUMBRwBABYcAwAB3QwFHAEADxwBHQYcBAAFHAEAAdUMDRwCHQYcBAAFHAEAAR0NHAEdAd0MBhwEAAEdAxwBHQEAAd0MCRwCHQLVDAHdDAEABhwEAALVDAEcAR0B1QwCAAgcAR0B1QwDHQIAAdUMBRwEAAHdDAMdAd0MAgABHQYcAh0E3QwCAAEdBRwFAAHdDAEdAd0MAwABHQYcAR0B3QwGAAHdDAUcBgAB3QwEAAHdDAEdBRwB3QwIAAUcDAABHQUcCQAFHAwAAd0MAxwCHQkABRwNAAMcAdUMAR0JAAUcBQABIgUABCIBHALdDAkAAR0EHAQAAyIDAAYiCwABHQQcBAANIgoAAd0MBBwEAAMiAQAEIgIoBCIKAAQcBAAHIgEoAt0MAigCIgoAAR0DHAQABiIGAAMiCQAB1QwDHAMABiIIAAIiCQAB3QwBHQEcAdUMAwAFIgH6CQgAAiIKAAMdAwAC3QwDIgkAAiIKAAHdDAEdAd0MBQACIgoAAiILAAHdDAYAAiIKAAIiDgABHR4cAQAB3QwBHR0cAgABHR0cAgAB+gkB1QwcHAMAAdUMHBwDAAHdDBwcBAAcHAQAHBwEABwcBAABHRscBAABHQUcAR0VHAQAAd0MAxwB1QwBHAEdDRwCHQHVDAUcBQADHAIdAd0MDRwCHQHVDAUcBQABHQHVDAEdAd0MAR0BAAHVDAUcAR0B1QwFHAPdDAUcBQAB1QwCHQEAAd0MAQABHQUcAR0B1QwEHAEdAwAFHAUAAfoJAt0MAwAB3QwBHQQcAt0MAR0DHAEdAwAFHAwAAdUMBBwCAAHVDAEdARwBHQHdDAMAAR0EHAwAAd0MAR0DHAIAAd0MAR0C1QwEAAHVDAQcDQABHQHVDAIcAwAB3QwB1QwB3QwEAAHdDAQcDQAB3QwCHQHVDAQAAd0MBgAEHA4AAd0MAh0LAAQcDwAC3QwLAAEdAhwBHQUAAiIEAAQiDQABHQIcAR0FAAsiDAAB3QwBHAEdAd0MBQAB3QwKIg0AAh0HAAHdDAoiDAAB1QwB3QwIAAHdDAQiAQAFIgsAAfoJCQAFIgIABCIVAAQiBAADIhQABSIEAAMiFAAEIgUAAyIUAAHdDAQiBAAEIg4AAd0MAR0dHAIAAd0MHRwDAAEdHBwDAAEdHBwDAAHdDBwcBAABHRscBAACHQIcAh0WHAQAAd0MAR0CHAEdAtUMFRwFAAHdDAEdARwC3QwBHRUcBgACHQIAAd0MAR0OHAIdBBwGAAHdDAEdAwABHQ0cAx0EHAcAAd0MAwAB3QwNHAEdAt0MBBwMAAEdDBwB3QwCAAQcDAAB1QwBHQMcAR0HHAMABBwMAAHdDAEdAxwBHQYcAR0DAAEdAxwNAAHdDAEdAhwB3QwB1QwFHAEdAwACHQEcAR0OAAIdARwBAAEdBRwB3QwDAAHdDAMdDgAB3QwBHQEcAQAB3QwBHQMcAR0FAAH6CQEdAd0MDwAB3QwBHAIAAR0DHAEdBgAB+gkRAAEdAgAB3QwB1QwBHAHVDAHdDBgAAR0DAAHVDAEdAdUMGQAB3QwDAAHdDAEdAd0MHgAB3Qw1AAMiHQAEIhsABiIZAAciGQAIIhgACCIYAAgiGAAIIhEAAh0XHAEdBBwCAALdDAHVDBYcAR0EHAQAAR0WHAHdDAQcBAAB3QwWHAEABBwFABYcAQAEHAUAAdUMARwB1QwBHAHVDAYcAR0JHAEdAQABHQMcBQAFHQYcAR0JHAEdAQAB1QwCHAHVDAUAAd0MAR0B3QwBHQHdDAEdAdUMBBwB3QwJHAHdDAEAAd0MAx0GAAH6CQEAAd0MAQAB1QwCHQMcAQAJHAMAAdUMAR0B3QwKAALdDAIdAhwBAAkcAwAB+gkB3QwNAAHdDAEdAdUMARwBAAkcEwAB3QwCHQkcAR0UAAHdDAHVDAIdBxwBHRUAAd0MAtUMBxwB3QwWAALdDAccGQAHHBkAAR0FHAEdGQABHQUcAR0ZAAHdDAUcAd0MGgABHQMcAR0bAAEdAxwB1QwbAAHdDAHVDAEcAR0B3QwcAAMdHQAB3QwBHQH6CR4AAfoJ7QEAAd0MAdUMFhwB+gkD3QwB+gkEAAHdDAEdFRwKAAEdFRwKAAH6CRUcCwACHQYcAR0MHAsAAh0FHAMdAdUMCRwB1QwLAALdDAUcAR0B3QwCHQkcAR0NAAQcAR0B3QwBAAHdDAH6CQkcAd0MDQADHAEdAdUMBAAJHA4AAxwBHQHdDAQACRwOAAMcAd0MBQAJHA4AAhwB1QwGAAkcDgACHAEdBgABHQccAR0OAAIcAd0MBgABHQccAdUMDgACHQcAAd0MBxwB3QwOAALVDAgABxwPAALdDAgABxwZAAEdBRwBHRkAAdUMBRwBHRkAAd0MAR0DHAEdAd0MGgABHQIcAh0bAAHdDAEcAtUMAd0MHAAB1QwBHQHdDB0AAR0B+gkeAAHdDO8BAAH6CQHVDAkcAd0MCxwB3QwJAAHVDAgcAdUMAQALHAoAAd0MCBwBHQEACxwLAAccAR0B3QwBAAEdChwLAAEdBhwBHQIAAR0KHAsAAdUMBhwB3QwCAAHdDAkcAR0LAAHdDAUcAR0EAAkcAR0MAAUcAdUMBAAJHAH6CQwABRwB3QwEAAkcDQAFHAUACRwNAAUcBQABHQccAR0NAAUcBQAB1QwHHAHVDA0ABRwFAAHdDAccAd0MDQAFHAYABxwOAAUcBgAHHA4ABRwGAAYcAdUMDgABHQMcAR0GAAEdBRwBHQ4AAR0DHAEdBgABHQUcAd0MDgAB3QwDHAHdDAYAAd0MBBwBHRAAAR0CHAgAAdUMAhwBHQHVDBAAAdUMAh0IAAEdARwCHQHdDBAAAd0MAdUMAR0IAAHdDAIdAd0MEgAC3QwJAAEdAd0MHgAB+gmLAgA=")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Sw.b)("gEgAARwfAAHVDB8AAR0fAAHdDJ8HAAIcHgACHB4AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BAACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wMAAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAH6CR4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8DAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDN8DAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8EAAIcHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQABHB8AAR0fAAEdHwAB+gmfBwAB+gn/BwABHAEdAfoJHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDJ8GAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDP8DAAQcHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8CAAQcHAAEHBwABBwcAAQcHAAEHBwAAxwBHRwAAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAEcAdUMHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDL8CAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAMcAR0cAAMcAR0cAAMcAfoJHAADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgABHAHVDB4AARwB1QweAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MPwAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAEcAR0eAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAHVDB8AAR0fAAHdDD8ABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAH6CR0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AAR0fAAEdHwAB3QxfAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgAB1QwB3QweAAEdHwAB3Qz/AQADHAEdHAADHAEdHAACHAEdAd0MHAACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAAhwBHQH6CRwAAhwBHR0AARwB1QwB3QwdAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/AwABHAEdAfoJHQABHAHdDB4AAR0fAAEdHwAB3Qz/FgA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Sw.b)("hBAAAR0fAAHVDB8AAd0MvgcAAR0BHAEdHQAB+gkBHAEdHgABHQHdDB4AAR0fAAH6Cf8GAAHdDIQwAAYiAd0MGQAC3QwEIhwABN0MtwcABiIDAAEiAt0MFAAC3QwHIgHdDBgAAt0MBSIbAAXdDJYHAAMiCQAC3QwSAAUiGwAB3QwKIhYAAt0MCCIYAAjdDPMGAAQiCwACIg8AAd0MBCIKAALdDBAACCIYAALdDAoiFgAC3QwIIhgACN0M0gYAAd0MAyINAAEiAd0MDgAEIgEtCwAB3QwPAAkiFwAC3QwMIhQAAt0MCSIB3QwWAAndDNIGAAMiDgACIg0ABCICAAEtCgABIgHdDA0AAd0MBiIBLQkAAd0MDwAB3QwJIgQAASISAALdDAwiFAAC3QwHIgPdDBYAB90MswYAAiIPAAIiDQADIg4AASIB3QwNAAHdDAUiAS0KAAHdDA8AAd0MBiIaAALdDAwiFAAC3QwJIgHdDBYACd0MsQYAASIRAAEiAd0MDAACIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAEiAd0MEAAC3QwNIhMAAd0MCiIC3QwUAArdDLAGAAHdDAEiEQABIgHdDAwAAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCQACIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QyvBgAB3QwBIhEAASIB3QwMAAIiDwACIg0AAd0MBCIMAAEiAd0MDgAB3QwFIgkAAiIQAALdDA0iAd0MEgAB3QwLIgHdDBQAC90MrwYAAiIRAAEiAd0MCwAB3QwCIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAIiEAAC3QwNIgHdDBIAAd0MCyIB3QwUAAvdDK8GAAIiEQABIgHdDAsAAd0MAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCAADIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QywBgACIg8AAiIJAAHdDAMAAiIPAAIiDQAB3QwEIgsAAiIB3QwOAAHdDAUiBQAGIhAAAt0MDSIB3QwSAAHdDAoiAt0MFAAK3QyxBgACIg8AAiIHAAHdDAMdAgAB3QwCIg4AASIB3QwIAAMdAwAEIgsAAiIJAAH6CQLdDAMAAd0MByIBAAciAd0MEAAC3QwNIhMABN0MByIC3QwXAAfdDLEGAAHdDAIiDgABIgHdDAcAAd0MAhwB3QwDAAIiDQACIgkAAR0BHAQAAd0MAyIJAAQiCQACHQUAAt0MDSIB3QwJAAHdDAHVDAcAAd0MCyIB3QwLAAHdDAgAC90M0QYAAd0MASIB3QwMAAIiCQAB1QwBHQUAAd0MDQACIgkAAR0B3QwRAAMiAd0MCQAB3QwLAAkiAd0MFgAC3QwGIgHdDBkABt0M1AYAAt0MCgACIh0AAyIXAAgiAd0MFwAHIgHdDBgAB90M9gYAAt0MAyIDAAQiFgAC3QwHIgHdDBgABiIB3QwZAAbdDJgHAAgiGAAC3QwFIgHdDBoABd0MsB8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Sw.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("BQABHQccAd0MAfoJAQALHAHdDAkAAd0MBxwDAAHVDAkcAR0LAAccAwABHQkcAdUMCwAHHAMAAd0MCRwB3QwLAAccBAAJHAwABxwEAAgcAR0MAAccBAAIHAHVDAwABxwEAAgcAd0MDAAHHAQAAR0HHA0ABxwEAAHVDAccDQAB1QwGHAQAAd0MBxwNAAEdBRwBHQUABxwNAAHdDAUcAR0FAAccDgAFHAHdDAUABhwBHQ4ABRwGAAHVDAUcAdUMDgAFHAYAAR0EHAEdAd0MDgAFHAYAAd0MAxwCHQ8ABRwHAAIdARwBHQHdDA8ABRwHAAHVDAIdAfoJEAAFHAcAAt0MAR0RAAEdBBwJAAHdDBEAAR0EHBsAAd0MBBwcAAMcAR0cAAMcAR0cAAMcAd0MHAABHQIcHQABHQIcHQAB3QwCHB4AAh0eAAEdAdUMHgAB+gkB3QwaAAHdDAccAfoJAgAJHALVDAH6CQoABxwDAAHVDAgcAR0B3QwLAAccAwACHQccAd0MDAAHHAMAAd0MAR0HHA0ABxwEAAHdDAYcAR0NAAccBQAGHAEdDQAHHAUABhwB3QwNAAccBQAGHA4ABxwFAAEdBRwOAAccBQABHQUcDgAHHAUAAfoJBRwOAAccBgAEHAEdDgAHHAYABBwBHQ4AAR0FHAEdBgAEHAHdDA4AAR0FHAHVDAYAAh0BHAEdDwAB3QwFHAHdDAYAAx0B1QwQAAUcBwAC3QwBHQHdDBAABRwJAAHdDBEABRwbAAUcGwAFHBsABRwbAAUcGwABHQQcGwABHQMcAR0bAAHdDAMcAR0cAAMcAd0MHAADHB0AAdUMAhwdAAEdAhwdAAHdDAEdARweAAHVDAEcGgAB+gkHHAQAAdUMBhwCHQwABxwEAAH6CQYcAR0B3QwMAAccBQABHQUcAfoJDQAHHAUAAdUMBRwOAAccBQAB3QwEHAHVDA4ABxwGAAMcAh0OAAccBgADHAEdAd0MDgAHHAYAAxwB3QwPAAccBgABHQIcEAAHHAYAAx0QAAccBgAB3QwB1QwBHRAAAR0FHAEdBwAB+gkB3QwQAAEdBRwBHRkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAh0CHAEdGwAB+gkBHQIcAd0MHAAB3QwCHB4AAhweAAIcHgACHR4AAh0eAAHdDAH6CRsABxwFAAHdDAHVDAMcAR0B3QwB+gkMAAccBgABHQIcAR0B3QwOAAccBgAB3QwCHAEdDwAHHAcAAhwB3QwPAAEdBRwBHQcAAh0QAAEdBRwB1QwHAAIdEAAB3QwFHAHdDAcAAt0MEQAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAxwdAAMcHQABHQEcAdUMHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MnAEABhwaAAEdBRwaAAEdBRwaAAHdDAUcGwAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAEdARwBHR0AAdUMARwBHR0AAd0MAR0B3QweAAEdHwAB3QyW3AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Sw.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Sw.b)("iQgAAd0MAR0fAAEdHwAB3Qy19wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Sw.b)("gIACAA==")
          }]),
          ruinSnowMedium1: Dw("ruinSnowMedium1", {
            x: 13,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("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")
          }]),
          ruinSnowMedium2: Dw("ruinSnowMedium2", {
            x: 34,
            y: 21,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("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")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("gIACAA==")
          }]),
          ruinSnowSmall1: Dw("ruinSnowSmall1", {
            x: 12,
            y: 7,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("gQgAASIBhgEGAAEiGAAB3gzeBwABjAUBIgEABd0MAQABIgGMBRUAASMJAAEjFQABgQEJAAGBAR8AAYYBHwAB3gz2BgABIgXdDAECAd0MGgAF3QwdAAHfDLsHAAPdDAECAd0MAwIB3QwYAALdDAGMBQHdDAGMBQLdDBwAAdAFugcAAd0MAgIBzgEC3QwEAgHdDBYAAt0MAYwFAt0MAowFAt0MGgABzwUBjAUBzQUBAAHfDBwAAdEFmgcAAd0MAwIC3QwEAgHdDBYAAt0MAQIB3QwBzwEBAgPdDBcAAd8MAgABzwUB0QwBzQUeAAHRBZoHAAHdDAUCAd0MAwIB3QwWAAPdDAKMBQLdDAECAd0MGQAB3wwBzwUBjAUBzQUeAAHRBZsHAAHdDAICAd0MAQIB3QwCAgHdDBgAA90MAYwFAd0MAQIB3QwcAAHOBQIAAd8MtwcAAiIH3QwaAAXdDBwAAd8MuwcAAYwFAQABIgXdDAIAAYwFFQABIwkAASMVAAGBAQkAAYEBFQABhgEfAAHeDIAHAAEiBgACIvWnAQA=")
          }]),
          ruinSnowSmall2: Dw("ruinSnowSmall2", {
            x: 14,
            y: 19,
            z: 14
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("gQgABd0MAx0F3QwYAAHdDAHVDAH6CR4AAd0MuQcAAt0MAx0FHAPdDBUACB0CAAHfDBUAAfoJAt0MAdUMAx0B1QwbAAEdA90MAR0bAAGIAQEAAdEMAd8MAYEBGwABgQEDAAGIARsAAYEBAwABiAEbAAGIAQMAAYEBGwABiAEDAAGBARsAAoEBAQACgQEcAAKIAQGBAbcFAAHdDAEdCRwC3QwUAAHdDAMdBBwCHRcAAx0C1QwEHRcAA90MAR0C1QwBHQLdDJUHAAHdDAEdCRwBHQHdDBQAAR0B1QwHHAEdAfoJFQAB3QwFHQHVDAMdFwAB3QwBHQHVDAQdAdUMAd0MGAAB+gkC3QwDHAHdDAHfDPUGAAHdDAEdCRwBHQHdDBQAAh0HHAIdFQAB3QwCHQHVDAIdAdUMAx0B3QwVAAHfDAHdDAcdAd0MGAAD3QwDHAHdDBsAAd8MAxwB3wwdAAHPAbgGAAEdAdUMCRwB1QwB3QwTAAHdDAHVDAkcAR0VAAHdDAHVDAgdAd0MFgAEHQLVDAMdFwAD3QwEHAHVDAH6CRgAAd8MAQAEHAHdDBsAARwB3gwBHAHeDBwAAhwB3gwBHRwAAR0B3gwBHAHeDBwAAR0BHAHeDAHVDBwAAd0MAd4MAdUMAR0dAAIdAd0MHQABHQHdDB4AAd0M2QQAAh0JHAEdAd0MEwAB3QwBHQkcAR0VAAHdDAQdAdUMBB0B3QwWAALVDAUdAtUMAd8MFgAD3QwFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwACHAHMAQEcHAACHAIdHAACHAIdHAABHAEdAt0MHAACHR4AAR0B+gkeAAHdDJoEAAEdAdUMCRwBHQHdDBMAAd0MAR0JHAEdFQAB3QwFHQHVDAMdAd0MFgAC1QwCHQHVDAQdFwAB+gkC3QwFHAHdDBkAAd8MBRwbAAUcGwAEHAEdGwAEHAHVDBsABBwB3QwbAAEcAR0BHAEdHAABHAMdHAABHQHdDAEdAd0MHAABHQEAAd0MHQAB3Qy6BAABHQHVDAkcAR0B3QwTAAHdDAEdAdUMBxwCHQHfDBQAAd0MAR0B1QwBHQHVDAUdAd0MFQAB3wwB3QwDHQPVDAEdAd0MGAAC3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAABHQEcAh0cAAEdARwBHQHdDBwAAfoJAR0B3QweAAEdHwAB3Qy5BAAB1QwBHQkcAdUMAd0MEwAB+gkBHQHVDAccAtUMFQAB3QwJHQH6CRYAAd0MBx0B3QwYAALdDAHVDAMcAR0B3wwYAAHfDAEAAdUMAxwB3QwbAAHdDAEdARwBHR0AAh0B1QwdAAHdDAHVDAHdDB4AAfoJ2AUAAd0MAdUMCRwBHQHdDBQAAd0MAh0EHAQdFgADHQLVDAQdAd0MFgAB+gkB3QwEHQPdDBkAAt0MAvoJAQAB3wz2BgAC3QwBHQccAh0B3QwVAAcdAdUMAR0B3QwWAAHdDAMdAtUMAh0B+gkYAAHdDAH6CQXdDBwAAd8M+QYAA90MCB0C3QwWAAHdDAIdBd0MGQAC3Qy5lwEA")
          }]),
          ruinSnowSmall3: Dw("ruinSnowSmall3", {
            x: 13,
            y: 14,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("BAAC3Qz7BwAD3QwB1QwDHQLVDBoAAfoJBd0M1gcAAt0MAdUMBR0C1QwBHQHdDBYAAh0B1QwBHQXdDBcAAfoJA90MugcAAt0MAdUMAR0DAgHVDAEdAdUMAh0WAAEdAdUMAwIDHQLdDBYAAt0MAR0BLgHVDAHdDAH6CQHdDBsAAYEBHwABiAEfAAGBAR8AAYYBHgABgQECiAEeAAGIAfoFAAHdDAHVDAMCAdUMAwIB1QwBHQHVDBUAAd0MAwIBHQMCAh0B3QwWAAEdAdUMAR0B3QwBgQEBHQECAt0MFwABiAEBzQEEAAGIARkAAYEBBQABiAEZAAGBAQUAAYgBGQABhgEFAAGGARkAAYgBAYEBAwABgQEBiAEZAAGBAQUAAYgB9wUAAd0MAdUMAQIB1QwDAgEdAQIBHQHVDAEdFQAB1QwBAgEdAwIBHQECAh0B3QwVAAHdDAEdAd0MA+MHAd0MAR0B3QwB+gmXAQABiAEFAAGBAZcGAAHdDAcCAdUMAQICHRUAAR0GAgEdAQIBHQHdDBUAAR0B1QwF4wcB3QwBHQHdDBYAAYEBfwABiAEHAAGBAZYGAAHdDAcCAR0BAgEdAd0MFQABHQYCAdUMAQIBHRYAAR0B1QwC4wcB0QwC4wcB3QwBAgHdDBYAAYgBBwABgQEXAAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGIAQcAAYEBFwABiAEHAAGBAfYFAAHdDAECAR0HAgEdAd0MFQACHQcCAd0MFgAB1QwB3QwF4wcCHZcBAAGIAQcAAYEBlgYAAd0MAdUMBwICHRYAAd0MBwIB3QwB+gkXAAIdA+MHAdUMAR2ZAQABgQEFAAGBAZcGAAHdDAIdAQIBHQECAdUMAgIB3QwXAAH6CQHdDAECAR0BAgEdAQIBHRkAAh0B3QwBHQHdDAHVDAEdGQABiAEFAAGBARkAAYgBBQABgQEZAAGIAQUAAYEBGQABhgECAAGBAQIAAYYBGQACgQEBAAHPAQEAAYEBAYgBGQABgQEFAAGIAfgFAAMdAdUMAR0B1QwBHQHdDBgAAt0MBB0B3QwbAAHdDAMdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGIAQKBAR4AAYgB/QUAAd0MAx0B3QwcAAHVDAH6CQHdDB0AAfoJu58BAA==")
          }]),
          ruinSnowSmall4: Dw("ruinSnowSmall4", {
            x: 11,
            y: 9,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("AwAH3Qz5BwABHAPdDAEdARwC3QwYAAEcAwAB3QwBHRoAARwEAAEdGgABHAQAAd0MGgABHP4GAAUdAxwBHQHdDBYAASID3QwCHQHVDAIdFwABIgMAAd0MAx0B3QwXAAEiBAAD3QwYAAEiBgABHfcGAAEiAdUMBB0CHAEdARwB3QwVAAEiAtUMBx0WAAEiBd0MAR0B1QwB3QwBHRYAASICAAHQBQIAAt0MAQIB3QwdAAEdAYwFAdUMHwAB0wXVBgAB3QwBHQHVDAMdAdUMAhwBHQEcAR0VAAHVDAIdAd0MAtUMAR0B1QwCHQHVDBUAA90MAYwFAt0MAdUMAR0BjAUBHQHdDBcAAc8FAYwFAc0FAd8MAt0MAYwFAd0MGQAB0QUDAAHVDAGMBQHVDB8AAdMF1QYAAd0MBB0B1QwBHQIcAdUMARwBHRUAAd0MAh0B3QwFHQHVDAEdFgAC3QwBzQEC3QwCHQHdDAEdAd0MFwABzwUB0QwBzQUBAALdDAECAd0MGQAB0QUDAAEdAYwFAR0fAAHTBdUGAAHdDAYdBBwB1QwVAAHdDAHVDAEdAd0MBx0VAAHfDALdDAGMBQLdDAHVDAEdAdUMAR0B3QwXAAHPBQGMBQHNBQEABN0MAd8MGAAB0QUEAAEd9wYABB0B1QwBHQQcAdUMFQAB3QwBHQHVDAYdAdUMAR0WAAXdDAQdAd0MGAABzgUBAAHfDATdDB0AAd8M+QYAAR0B1QwIHRYAAt0MBB0B1QwCHQHdDBgAB90MuAcAAdUMAR0C1QwEHQEiFwAI3QwBIhgAAd8MAgAB3wwDAAEcHwABHJkHAAXdDAEiHwABIh8AASK1rwEA")
          }]),
          ruinStoneLarge1: Dw("ruinStoneLarge1", {
            x: 26,
            y: 33,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("gQgAAQIWAAECCAABCgFkAWYBAAEKAWQBZgFkAQoBVAQAAVQBCgFkAWYBZAQAAQroBwABZKkDAAEcHgABiAGhBAABHBQAAWYSAAFkAwABZhsAAt4BHwAB3gEfAAHeAR8AAd4B9QEAARwfAAEcAYgBHQABiAEBVB0AAYgBHwABgQGoAQABMx4AAVQBMwFUHQABVAEzAVQdAAFUATMBVBsAAYEBAQABVAEzAVQbAAGBAQEAAVQBMwFUGwAFExsAAYEBBIgBGwABgQEBAAGIAQEAAYEBNwABAgIcBQABAg0AAWQCAAIKAwAD3gEDAALeAQIAAWQCCgIAAWQLAAEKAd4BAQAF3gEDAALeAQMAAWQBCg4AAQoB3gEBAAXeAQIAA94BAwAB7AMBCgHbAQ0AAQoB3gEBAAXeAQIAA94BAgABZAHsAwEKAdsBDQABCgHeAQEAAt4BAQAC3gECAALeAQMAAewDAQABCgHbAQ0AAQoE3gEBAALeAQIAAt4BAwABZQEAAQoOAAEKBN4BAQAC3gECAATeAQIAAewDAQoOAAEKBd4BBQAD3gECAAFmAQoOAAEKBd4BBQAD3gEBAAFkAQABCg4AAQoF3gEFAAPeAQEAAWQBAAEKDgABCgXeAQEAASMCAAEjA94BAWQCAAEKDgABCgLeAQEAAt4BAQABHAIAARwD3gEBZAIAAQoOAAEKAt4BAQAC3gEBAAQcA94BAwABCg4AAQoC3gEBAALeAQGIAQEcAoEBARwBgQEC3gEDAAEKDgABCgUTAYEBAVQCEwFUAYgBBRMBChMAAYEBBgABgQH+AQABiAEfAAGBAR4AAYgBAoEBHQABiAECgQEdAAETAYgBAYEBAQACgQEaAAaBAQIAAYgBFwABgQEHAAGBATMABRwCAgEAAxwBAgsAAQoCAAEKAR0DAAGzBwFUBAABVAEdAwABswcBCgIAAQoLAAHdAQGzBwMAAbMHAW8EAAFvAYEBAwABhwEPAAHdAQEjAwABIwFvBAABbwEjAwABIw8AAd0BAYEBAYcBAQACgQEGAAGBAQGIAQEAAYEBAYcBDwAB3QEBAAKHAQKBAQUAAeQHAQABiAECgQEBIw8AAd0BAQABhwEB5AcBiAEBgQEFAAHkBwOBAQGIAQGBAQ8AAd0BASMBhwEB5AcBiAEBIwJvAgACbwKBAQEAAYEBASMPAAHdAQGBAQGIAQEAAoEBAQADbwGHAQEAAYEBAYgBAeQHAoEBDwAB3QEBIwWBAQEjAmoBAAKBAQGIAQHkBwGIAQEjAdsBDgAB3QEBhwEDgQECiAEBIwJqASMDgQEBiAECgQEB2wEOAAHdAQEjAYcBAYgBAQABiAECgQECIwGBAQGIAQGBAQGIAQGBAQGIAQEjAdsBDgAB3QEBiAEBgQEB5AcBhwEDgQECIwGBAQGHAQGIAQGHAQHkBwGBAQGHAQHbAQ4AAd0BASMBhwEB5AcBhwEHgQECiAEB5AcBgQEBIwHbAQ4AAd0BAYEBAYcBAeQHAYcBCYEBAeQHAYEBAYgBAdsBDgABEwEjBYEBAVQCEwFUBYEBASMBEw8AAYEBAYgBAQACgQEBCgQAAQoCgQEBiAEBgQEBiAEQAAGIAQMAAYEBBgABIwKIAQEcASMbAAGBAQGIAQHkBwKIARsAASMBgQEBAAGBAQEjGwABgQEBiAEBAAKIARsAASMCiAEBgQEBIxsAAYgBAoEBAYgBAYEBGwABIwGBAQKIAQEjGwABgQEBiAEDgQEbAAKBAQGIAQGBAQEjGgAEgQEBiAEBgQEaAAGBAQGIAQGBAQGIAQKBARkAARMCgQEBiAEDgQEBiAEBExcAAYEBAYgBBAABgQEBAAGBAVMAAQIDHAECAQAGHAsAAWQIAAKHAQwAAWQOAAHaAT0AAYEBAwABiAEGAAGIAQMAAYcBEAABiAEDAAGBAQYAAYEBAwABiAEB2wEPAAGIAQMAAYEBBgABgQEDAAGBAQHbAQ4AAd0BBAABgQEGAAGBAQMAAYEBAdsBDgAB3QEBiAEDAAGBAQYAAYEBAwABgQEB2wEOAAHdAQGBAQMAAYEBBgABgQEDAAGBAQHbAQ4AAd0BAYcBAQAB2gEBAAKBAQQAAoEBAwABiAEB2wEOAAHdAQGBAQMAAoEBBAACgQEDAAGBAQHbAQ4AAd0BAYgBAwADgQECAAOBAQMAAYgBAdsBDgAB3QEBhwEDAAOBAQIAA4EBAwABiAEB2wEOAAHdAQGBAQMAB4EBBAABgQEB2wEOAAETAoEBAQABgQEBvQcBAAFUAhMBVAKBAQMAAYEBARMPAAGIAQ4AAYgBHwABgQEfAAGBAR8AAYEBGwABgQEDAAGBARsAAYEBAgACgQEbAAGBAQIAAc0BAYEBGQABVAUAAYgBGQABVAEAAYEBAwABgQEZAAFUAQABgQEDAAGIAQEAAVQXAAFUAQABgQEDAAGIAQEAAVQXAAFUAQABgQEDAAGBAQEAAVQXAAETAoEBAgABgQEBiAEBgQEBExcAAYEBAYgBBAACgQEBiAEXAAGBAQcAAYEBMAABAgEcAgAEHAECAhwBzgECHAwAAWYEAAHZAQGBAQHXAQkAAbMHBQABZg0AAdkBAYEBAdcBCQABiAECAAHbARAAAdkBAb0HAdcBCQABgQECAAHbARIAAdcBCQABgQECAAHbAQ8AAR0DAAGIAQYAAYgBAQABgQEBAAGBAQHbAQ8AAeQHAwABiAEGAAGIAQEAAYgBAgAB2wEPAAHkBwMAAYEBBgABiAEBAAGBAQEAAeQHAdsBDwAB5AcB2QEBgQEBAAGBAQYAAYEBAQABgQECAAHbAQ8AAeQHAQABgQEBAAGIAQYAAYEBAQABiAEBAAHkBwHbAQ8AAYEBAQABgQEBAAGBAQGIAQQAAoEBAQABgQEBAAGBAQHbAQ8AAYEBAQABgQEBAAKBAQQAAoEBAQABgQEBAAGBARAAAeQHAQABgQEBAAOBAQIAAYEBAQABgQEBAAGBAQEAAeQHEAAB5AcBAAGBAQEAA4EBAgABgQEBAAGBAQEAAYEBAQAB5AcQAAHkBwEAAYgBAdcBA4EBAYgBA4EBAgABgQEBAAHkBw8AARMBgQEBAAGIAQEAAYgBAYEBAVQCEwFUAYEBAgABgQEBAAGBAQETDwABgQEBAAFUCgABiAEBAAGBARAAAYEBDAABiAEBAAGIAR0AAYEBAQAB5AcfAAHkBx8AAeQHGwABgQEDAAGBARkAATMBAAGBAQMAAYgBGQABMwEAAYEBAwABgQEZAAEzBQABgQEBAAEzFwABMwEAAYEBAwABgQEBAAEzFwABMwEAAYgBAwABiAEBAAEzFwABMwHWAwGIAQMAAYgBAQABMxcAARMCgQEDAAKBAQETFwABgQEBiAEEAAOBAVAAARwBAgEcAQAJHBMAAdgBCwABswcEAAFkGgABswc8AAGIAQMAAYEBFAABiAEKAAGBAQHbAQ8AAR0KAAGBAQMAAYgBAdsBDwABiAEDAAGIAQYAAYgBAwABgQEB2wEPAAGIAQMAAYEBBgABiAEDAAGBAQHbAQ8AAYEBAwABgQEGAAKBAQIAAYgBAdsBDwABgQEDAAGBAQGIAQQAAoEBAwABgQEB2wEPAAGBAQMAAoEBBAABiAEBgQEDAAGIAQHbAQ8AAYcBAwACgQEBiAECAAGBAQEAAYEBAwABgQEB2wEPAAGIAQEAAdgBAQADgQECAAGBAQEAAYEBAwABgQEB2wEPAAGIAQQABoEBBAABgQEB2wEPAAKBAQEAAYEBAQABgQEEVAUAAYEBARMPAAGBAQ4AAYgBHwABgQEfAAGIAR8AAYEBHwABgQEbAAGIAQGBAQEAAoEBGwABiAEB0QwCAAGBARkAAVQBAAGBAQMAAYEBGQABVAEAAYgBAwABiAEZAAFUAQABiAEDAAGIARkAAVQCgQEDAAGBAQEAAVQXAAFUAQABgQEDAAGBAQEAAVQXAAETAYEBAYgBAwABgQEBiAEBExcAAYgBAYEBBQACgQEXAAGBAQcAAYEBLwABAgQcAQAGHAECBQABAggAAQoCAAHdAQGzBwQAASMEAAKIAQEAAbMHAS8BswcDAAEKCwAB3QEBhwEOAAGzBwMAAZYBDAABIw4AASMRAAGHAQoAAYEBAQACgQEPAAHdAQIAAYcBAYgBCAABgQECiAEBIw8AAd0BAgABiAEBgQEIAAGIAQOBAQHbAQ4AAd0BAgACgQEBIwYAASMBgQEBiAEBgQEBIwHbAQ4AAd0BAYgBBIEBBwABiAECgQEBiAEB2wEOAAHdAQOBAQKIAQUAA4EBAYgBAoEBAdsBDgAB3QEBiAEFgQEEAAGIAQSBAQGIAQHbAQ4AAd0BAYgBBoEBAwAFgQEBiAEB2wEOAAHdAQGIAQWBAQMAAYgBBoEBAdsBDgAB3QEBiAEPgQEB2wEOAAHdAQGIAQmBAQEABYEBAdsBDgABEwKBAQGIAQKBAQFUAYEBAlQBiAEBAAWBAQETDgACgQEKAAGHAQMABIEBAYgBDAABgQEKAAEjAwABIwEAAYEBAQABgQEXAAGIAQMAAYEBGwABIwGIAQEAAYgBASMbAASBAQGIARsAASMDgQEBIxsAAYEBAwABiAEbAAEjAwABiAEbAAGBAQMAAYEBGwACgQEBAAKBARoAB4EBGQABgQEEAAGBARkAARMBgQEeAAGIAVIAAQIFAAMcAgAFHAEAAwIMAAFUAwABVAUAAVQFAAKzBwGHAQFUAdsBAgABVAsAAd0BAW8NAAGzBwFvAdsBDgAB3QEBbw4AAW8B2wEOAAHdAQ8AAW8B2wEOAAHdAR8AAd0BHwAB3QEBbw4AAW8B2wEOAAHdAQEjDgABIwHbAQ0AAd4BAd0BAYEBCgABgQEDAAGIAQHbAQwAAt4BAd0BAoEBA4gBBwABgQEBiAECgQEB2wEMAALeAQHdAQOBAQKIAQYABYEBAdsBDAAC3gEB3QEBiAEBgQECAAKBAQQTBYEBAYcBAdsBDAAC3gEB3QEBiAEBgQECAAKBAQMAAYEBAQABMAOBAQGIAQHbAQ4AAYgBBoEBAYgBAgAHgQEBiAEOAAOBAQGIAQGBAQFUAYEBAgABbwEAAYgBAVQBAAGBAQGIAQKBAQGHAQGBAQ0AAQoOAAEKnQEAAYgBHgABgQEBAAGBAR0AAYEBAQABgQGTAgACHAEAAhwCAgQcAQIVAAGBAQIAAYEBAQABiAECAAGzBwGHARIAAd0BAdwBDwAB2wEOAAHdAQHcAQ8AAdsBDgAB3QEQAAHbAQ4AAd0BEAAB2wEOAAHdARAAAdsBDgAB3QEBbw8AAdsBDwABbw4AAW8B2wEPAAEjHwABIw4AASMPAAEjAYEBAwABiAEGAAGBAQMAAYcBDwABHASBAQEAARMEAAETAYEBAQABgQEBAAGBAQEcDAABIwIcAoEBAQACgQEGAAWBAQIcASMKAAMcBoEBBAAGgQEDHAwABVQBiAEBVAEAAW8BAAFvAVQBgQECVAEABFS6AQABiAEeAAGBAQEAAYcBsgIAARwBAgscAQISAAGHAQIAAVQCAAGBAQMAAYgBGwABzwEXAAHdARAAAdsBDgAB3QEQAAHbAQ4AAd0BEAAB2wEOAAHdARAAAdsBDgAB3QEQAAHbAQ4AAd0BAW8OAAFvAdsBLwABag4AAWoQAAEjDgABIxAAASMEAAETBAABEwQAASMPAAEcAYEBAwABiAEGAAGBAQMAAYEBARwLAAGIAQEAA4EBAQABiAECgQEGAAKBAQEABIEBAYgBCwADEwEAARMCVAEAAW8BAAJvAQABVAG9BwUTuwEAAYgBHgABiAEBAAGHAR0AAYEBAQABgQGRAgAKHAECBRwVAAFUAQABIwGHAQIAAYEBHAABiAEnAAHbAR8AAdsBDgAB3QEQAAHbAQ4AAd0BEAAB2wEOAAHdARAAAdsBDgAB3QEBbw4AAW8B2wEPAAFqDgABahAAAWofAAEjDgABIwsAAWQEAAEjBAABEwQAARMEAAEjCwABZAQAAYEBAwABiAEGAAGBAQMAAYEBARwKAAFkAYEBAocBBoEBBgACgQEBAAOBAQGHAQGBAQGIAQgACBMBVAVvAQACVAYTugEAAYEBHgABiAEBAAGBAR0AAYgBAQABgQGSAgAJHAEAAQIEHBMAAdEMBwABVIQBAAHbAR8AAdsBDwABbw4AAW8B2wEPAAFvDgABbxAAASMOAAEjHwABIw8AASMBgQEOAAGBAQEjDQABIwEcA4EBAYgBAYEBARMEAAETA4EBAYgBAYEBARwBIwkAAWQCAAIcBYEBBgAFgQECHAEjCQABIwMcA4EBAQACgQEEAAaBAQMcASMIAAdUAQABgQEBVAIAAW8BAAFUAYgBCFS5AQABhwEeAAGBAQEAAYEBrQIAAQIDAAscAQAFHAIAAQIIAAFUDAABiAEJAAFUCwAB3QEfAAHdAQFvHgAB3QEBbw4AAW8PAAHdAQFvDgABbx8AAW8QAAFvDgABbxAAASMOAAEjEAABgQEDAAGBAQoAAYgBEAACgQEBiAEBgQEIAAGIAQOBARAAAYgBA4EBAYgBBwADgQEBiAEQAAGIAQSBAQGIAQQTAYgBAYEBAgABgQEBiAEQAAGIAQWBAQHMAQMAAoEBAgABgQEBhwEPAAiBAQIAB4EBAYcBCwACiAEBhwEFgQEBVAGBAQFUAW8BAAFUAYEBAVQBiAEBgQEBiAECgQEBhwEBgQEBiAEJAAJkAQABCg4AAQqdAQABhwEeAAGBAQEAAYEBHQABgQEBAAGBAY0CAAECAgABAgwcAQADHAMAAQIIAAEKBQABhwEEAAEjAgABhwEBvQcBhwEGAAEKDAABhwEfAAEjDwAB2wEPAAGHAQGIAQoAAYEBAQACgQEB2wEPAAEjAogBCAABIwOBAQEjAdsBDwADgQEJAAKIAQGBAREAASMCgQEIAAEjAYEBAYgBAYEBASMQAAGIAQGBAQOIAQcAAYEBAYgBAoEBAdsBDwAFgQEBiAEEAAKBAQGIAQKBAQGIAQHbAQ8ABoEBBQABiAEEgQEB2wEPAAWBAQEAAYEBAgAHgQEB2wEPAAGIAQWBAQMABoEBAYcBAdsBDwAHgQEBiAEIgQEB2wEPABCBAQHbAQ0AAWQBEwSBAQGIAQFUAYEBAlQBgQEBVAWBAQETDgACgQEIAAHRDAEAAYEBAwAEgQENAAGBAQoAASMDAAEjAQABgQEZAAGIAQMAAYgBGwABgQEBiAEBAAKBARsABYEBGwADgQEBLwEjGwABgQEDAAGBARsAAYEBAwABgQGQAgABAgMcAQABAggcAQIBHA4AAWQB3QETAAFkCwAB3QEQAAHbAQ4AAd0BAgAB2gENAAHbAQ4AAd0BAYcBCgABgQEDAAGBAQHbAQ4AAd0BAYcBCgABgQEDAAGBAQHbAQ4AAd0BAYEBDgABgQEB2wEaAAGBAQQAAdsBDwABiAEDAAGBAQoAAYgBAdsBDwABgQEDAAGBAQYAAYEBAwABgQEB2wEPAAGBAQMAAoEBBAACgQEDAAGIAQHbAQ8AAYgBAwACgQEEAAKBAQMAAYEBAdsBDwABgQEDAAGBAQEAAYEBAgADgQEDAAGBAQHbAQ8AAYEBBQABgQECAAKBAQUAAdsBDwABgQEEAAaBAQQAAYEBAdsBDgABEwGIAQGBAQEAAYgBAQABgQEEVAGBAQEAAYEBAQACgQEBEw8AAYgBDgABgQEfAAGIATsAAYgBHwABgQEDAAGIARsAAYgBAgACgQEbAAGBAQMAAYEBsQIADxwBAg0AAWQCAAHZAQGzBwGHAQKzBwcAAbMHBQABZg4AAYgBAQACswcHAAGIARQAAYEBCgABgQETAAHZAQGBAQoAAYEBEgABhwEB2QEBgQEB1wEHAAGBAQEAAYEBAQABhwEB2wEPAAHkBwEAAYEBAQABgQEIAAGBAQEAAeQHAdsBEQABiAEBAAGBAQYAAYEBAQABiAECAAHbAQ8AAeQHAQABiAEBAAGBAQYAAYEBAQABgQEBAAHkBwHbAREAAYgBAQABgQEGAAGBAQEAAYgBAQAB5AcB2wEOAAFkAYEBAQABgQEBAAKBAQQAAoEBAQABgQEBAAGBAQHbAQ4AAWQBgQEBAAGIAQEAAoEBBAACgQEBAAGBAQEAAYEBAdsBDwAB5AcDAAGBAQEAAYEBAgADgQEBAAGBAQEAAeQHEAAB5AcDAAGBAQEAAYEBAgADgQEBAAGIARIAAeQHAwABgQEBAAGBAQEAAYgBA4EBAQABiAERAAETBAABiAEBvQcBVAEAARMBVAKBAQEAAYEBAQABgQEBEw8AAYEBDAABiAEBAAGIARAAAYEBDAABgQEfAAGBAR8AAYEBAQAB5AcbAAGIAQMAAeQHGwABgQEDAAGBARsAAYEBAwABgQEbAAGBAQMAAYEBkQIACRwBAgIAAxwOAAHsAwFkAgAB2AEDswcJAAGzBwMAAWQKAAFkAwAB2AECswc7AAGBAQMAAYgBBgABgQEDAAGHARAAAYgBAQAB2AEBAAGBAQYAAYEBAwABiAEPAAFkAYgBAwABgQEGAAGBAQMAAYEBAdsBDgABZAGBAQEAAdgBAQABgQEGAAGBAQMAAYEBAdsBDgABZAGBAQEAAdgBAQABgQEGAAGBAQMAAYgBAdsBDgABZAGBAQEAAdgBAQABgQEGAAGBAQMAAYEBAdsBDwABgQEDAAKBAQQAAoEBAwABgQEB2wEPAAGBAQMAAoEBBAACgQEDAAGBAQHbAQ8AAYEBAwADgQECAAOBAQQAAdsBDwABiAEDAAOBAQIAA4EBBAAB2wEPAAGIAQMABoEBAQABgQEDAAGBAQHbAQ4AARMBiAECAAGBAQKIAQFUAhMBVAKBAQIAAoEBARMPAAGBAQ4AAYgBWwABiAEDAAGIARsAAYgBAwABiAEbAAGIAQIAAoEBGwABgQEDAAGBAa8CAAECAgADHAIAARwBAAECBAABHA8AAewDAQoBHQMAAbMHAVQEAAFUAbMHAwABswcBvQcOAAFkAYgBAwABswcBbwQAAW8BswcDAAGzBwHbAQ4AAWYBIwMAASMBbwUAASMDAAEjAdsBDgABZgGBAQGHAQEAAYcBAR0FAAFvAR0BgQEBAAGHAQGIAQHbAQ4AAWYBIwKHAQEAAdwBAW8EAAFvASMBhwEBgQEBhwEBIwHbAQ8AAocBAeQHAYEBAdwBAW8EAAFvAYEBAYcBAeQHAYEBAYgBAdsBDwABIwGIAQHkBwGBAQEjAm8CAAJvASMBgQEBAAGHAQEjAdsBDwACgQEBAAGBAQIABG8BIwGBAQGIAQHkBwKBAQHbAQ8AASMBgQEB5AcBiAEBgQEDAAFqASMCiAEBgQEB5AcBhwEBIwHbAQ8AAoEBAYgBA4EBAQACagEjBIEBAYcBAYEBAdsBDwABIwGBAQKIAQGBAQGIAQGBAQIjAYgBAYEBAYcBAoEBAYgBASMB2wEPAAGBAQGIAQEAAYEBAYgBAoEBAiMBgQEBhwEBgQEBAAHkBwGBAQGIAQHbAQ8AASMBgQEBAAGIAQmBAQIAASMB2wEPAAKBAQEABoEBAQADgQEB5AcCgQEB2wEOAAETASMFgQEBVAITAQAFgQEBIwETDwABgQEBiAEDgQEBCgUAAoEBAogBAYEBEAABgQEBAAGBAQEAAYEBBgABIwGHAQKBAQEjHAABhwECgQEBiAEdAAKBAQEjHAAEgQEbAAEjA4EBASMcAASBAR4AAR8BgQGPAgABAgMAAQILAAECDgAB7AMBCgHcAQMAAdwBAQAB3AEIAAIKAgABZAsAAQoC3AECAAHcAQEAAtwBCAABCg4AAQoC3AECAAHcAQEAA9wBAwAB3AEDAAEKDgABCgLcAQQAA9wBAwAB3AEDAAEKDgABCgLcAQQAA9wBAwAB3AEDAAEKDgABCgLcAQQABNwBAgAB3AECAAHcAQEKDgABCgPcAQMABNwBAQAC3AECAAHcAQEKDgABCgPcAQMAB9wBAgAB3AEBCg4AAQoD3AEFAAXcAQEAAtwBAQoOAAEKBNwBBAAF3AEBAALcAQEKDgABCgTcAQIAASMBAAHcAQEjA9wBAQAC3AEBCg4AAQoC3AEBAAHcAQIAARwBAAHcAQEcA9wBAQAC3AEBCg4AAQoC3AEBAAHcAQIABBwD3AEBAALcAQEKDgABCgLcAQHbAQHcAQEAAYcBARwCgQEBHAGBAQLcAQEAAtwBAQoOAAEKBRMBgQEBVAITAVQBgQEFEwEKEwABgQEGAAGBAUEAATMeAAFUATMBVB0AAVQBMwFUHQABVAEzAVQeAAEzAVQeAAEzAVSwAgAB7AMTAAFm0gIAASMCAAEjHwABHB0AAYgBAYEBARwbAAGIAQIAARMBVAGBARkAAYgBBgABgQEYAAGBAQYAAYEBhwQAAWT1AgABIx8AARweAAETAVQBgQEgAAGBAYMEAAECDwABZAEKAWQBZgFkAQoBVAUAAQoBZAFmAQABCgFkAWYBAAEKlQMAASMgAAGIASAAAYgB7zsA")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Sw.b)("gIACAA==")
          }]),
          ruinStoneLarge2: Dw("ruinStoneLarge2", {
            x: 38,
            y: 31,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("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AAEjBgABHQGBAQEAAdwBAQABgQEGAgGBAQESAhgCEgGBAQYAAdwBBwABHQGBAQHcAQEAAYEBBgIBgQEFAAGBAQ8AAR0B3AEBAAGBAQYCAYEBBQABgQEQAAEdAoEBBgIBgQEFAAGBAREAAR0BiAEFEgECAYEBAQABGAISAQABgQETAAHdAQMAAaAIAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQGBAQEAAYgBA4EBAhICGAESAYEBGQABgQEFAAGBARkAAYEBBQABgQEZAAGIAQUAAYEBGQABgQEBAAESAQABEgEAAYcBGQABhwEFAAGHARkAAYEBBQABhwEZAAGIAQUAAYEBGQABhwECEgEAAhIBgQEZAAGBAQEwAgABiAEBAAGBARkAAYEBAogBAwABiAHGAQABAgEAAQIBAAYCAQAKAgIAAQIIAAGzBwuBAQEjAwIBgQECAgEjBIEBAbMHASMGAAEcBQIBgQEFAgEjARwDgQECHAEjAYEBAwABgQEBIwYAAR0FAgGBAQUdASMCgQEBHAOBAQEjAYEBAwABgQEBIwYAAYcBBQIBHAQAAdwBAbMHAYEBAYgBAoEBAYgBAYEBASMCgQEBAAGBAQGHAQEjBgABgQEFAgEdBAAB3AEBHQKIAQGBAQGIAQKBAQEjAYcBAYEBASMCgQEBIwYAA4EBAQABiAECgQEEAAHcAQGIAQaBAQEjA4cBAoEBASMGAAEjBgABHQMAAdwBAYEBBgIBgQEChwEDgQEBIwYAAYEBBwABHQIAAdwBARwGAgWBAQGIAQEjDwABHQEAAdwBAYEBBgICgQECiAECgQEBIxEAAdwBAYEBBgIGgQEBIxEAAR0BgQEDEgEYARIBAgaBAQEjEQAB3gEB3QEFAAOBAQGIAQGABAGIAQGBAQEjEgAB3QEFAAGBAQGIAQKBAQGIBAGIAQGBAQEjEgAB3QEFAAGIAQOBAQEjAoEBASMSAAHdAQOBAQEAAoEBASMFgQEBIxIAAd4BBgABIwGzBwMAAYcBASMZAAEjAYcBAwABhwEBIxkAASMBhwEBgQEBAAKBAQEjGQABIwGBAQGIAQEjAoEBASMZAAEjAoEBAYgBAYcBAYEBASMZAAEjA4EBAYcBAYEBASMZAAEjAYEBAYgBAYcBAogBASMZAAEjAYcBBIEBASMZAAEjAYEBAYgBAQACgQEBIxoAAYEBzAEAEwICAAECCQAUgQEBHAKBAQGIAQGzBwcAAbMHBQIBgQEFAgGBAQGeCAKSCAMAAYEBBAABswcB2wEGAAEcBQIBgQEFHQGBAQYAAYEBBAABhwEB2wEGAAGHAQUCAbMHBAAB3QEBHQYAAYEBBAABHQHbAQYAAYcBBQIBHAQAAd0BAYgBBgABgQEEAAGHAQHbAQYAA4EBAogBAoEBBAAB3QEBgQECiAEEgQEBhwEEAAGBAQHbAQYAASMFAAEjAYEBAwAB3QEBgQEGAgGHAQQAAYEBAdsBDQABIwGBAQIAAd0BAYEBBgIBIwQAAYEBAdsBDgABIwIAAd0BAYEBBgIBgQEEAgGBAQHbAREAAd0BAYEBBgIBgQEEAgGBAQHbAREAAoEBBBIBGAESARgBEgSBAQHbAREAASMBiAEIAAGGAQIAAYgBAdsBEQAB3QEJAAGBAQIAAYEBAdsBEQAB3QEJAAGBAQIAAoEBEQAB3QECgQEBiAEBhwEHgQEBhwEBgQEBHREAAd0BASMB2wELAAEj5gMAAQIBAAECAQAIAgEAAwIDAAUCCAABswcSgQEBHASBAQGzBwHbAQYAAbMHCwIBgQEGAAHkBwQAAbMHAdsBBgABswcLAgGBAQYAAeQHBAABhwEB2wEGAAGHAQUCAYEBBR0BgQEGAAHkBwQAAYcBAdsBBgABgQEFAgGIAQUAAYgBBgABgQEEAAGBAQHbAQYABoEBAR0FAAGIAQEAA4gBAoEBAYcBBAABHAHbAQYAASMLAAEcBgIBhwEEAAGBAQHbAQYAAYEBCwABgQEGAgGHAQQAAYEBAdsBEgABgQEGAgGHAQG9BwMAAYEBAdsBEgABgQEGAgEjBAIBiAEB2wESAAGBAQIYARIBGAQSAYEBAYgBAoEBAdsBEgABhwEIAAH+AwIAAYEBAdsBEgABhwEIAAGGBAIAAeQHAdsBEgABgQEIAAEjAgABgQEB2wESAAKBAQGIAQGBAQGHAQOBAQGIAQGBAQOHAQGBARIAASMHAAHRDAQAASMSAAGBAQwAAYEBxgMAAQICAAkCAQAFAgMAAQIBAAICBwABswcUgQEBiAECgQEBswcB2wEGAAGzBwsCAoEBCgABhwEB2wEGAAEdCwIBHQYAAeQHBAAB5AcB2wEGAAEcBQIBgQEGHQYAAeQHBAAB5AcB2wEGAAGHAQUCAbMHBQABHQYAAYEBBAABgQEB2wEIAAKBAQEAAYEBAYgBBQABiAEBswcBHQEAAogBAoEBBAABgQEB2wEGAAEjCwABHQGzBwECAR0DAgEdBAABgQEB2wESAAGBAQECAbMHAwIBAAGHAQQAAYEBAdsBEQABVAGBAQQCAgABhwEEAAGIAQHbAREAAVQBgQEGAgGHAQQCAYEBAdsBEQABVAGBAQMYAxICGASBAQHbAREAARMBgQEIAAGGAQIAAYEBAdsBEgABgQEIAAGIAQIAAYEBAdsBEgABhwEIAAGBAQIAAYgBAYEBEgAJgQEBiAEBgQEBhwEBiAEBHRIAASMMAAEj5gMAAQICAAUCAQACAgQABAIBAAICAQACAgcAArMHF4EBAdsBBQAB3QEBswcLAgEcAQABgQEEAAG9BwQAAR0B2wEFAAHdAQGHAQsCAYEBCwABhwEB2wEFAAHdAQGHAQsCAYEBCwABHAHbAQgABAIBgQEGHQYAAYEBBAABgQEB2wEIAAGBAQEcAYEBAQABiAEFAAGzBwIAAR0CiAECgQEEAAGBAQHbARIAAh0BAAQCAYEBBAABgQEB2wERAAEzAYEBAbMHAdYDAbMHAgIBAAGBAQQAAYEBAdsBEQABMwGBAQECAbMHAwIBAAGHAQQAAYEBAdsBEQABMwGBAQYCAYcBBAIBgQEB2wERAAEzAYEBA4gBAYEBAgIBIwICAYEBAogBAdsBEQABEwEjAYgBAwABhwECgQEBiAECgQEBAAGBAQHbARIAASMBgQEDAAKBAQGIAQOBAQEAAeQHAdsBEgABIwKBAQEAAYcBBoEBAQABiAEB2wESAAEjAYEBAYcBAoEBAogBAx0CgQEBiAEBgQESAAcjAwABIwIAASMSAAGBAQEAAYEBAQABgQEBAAGBAQMAAYEBAgABgQHHAwAEAgMAAgICAAICAQACAgEAAQIBAAICAQABAggAAbMHE4EBARwDgQEBhwEHAAGHAQsCARwBvQcFAAHkBwIAAdEMAQABhwEHAAEcCwIBgQEGAAHkBwQAAYcBCQAKAgEdBgAB5AcEAAGHAQkABAIBgQEFHQGBAQYAAYEBBAABhwEKAAOBAQGIAQUAAoEBAQACiAEDgQEEAAGBARMAARwBAgGzBwQCAYEBBAABgQETAAGBAQECAbMHAgIBAAECAYEBBAABgQESAAFUAYEBBgIBgQEEAAGBARIAAVQBgQEBAgEAAb0HAwIBHQQCAYgBEgABVAKBAQEdAQACgQEBAAMCA4EBEgABEwEjBQABhwEBgQEBAgKBAQEAAYEBGQAFgQEBAAGBARkAAYEBAYgBAh0BgQEBAAKBARgAAYEBAwADgQEBHRgAASMDAAEjAgABI+YDAAQCAwADAgEAAgICAAYCAgABAggAArMHFYEBAocBBgAB3QEBswcLAgGBAQIcAQABgQEBAAKBAQQAARwGAAHdAQGHAQEACgIBgQEBHAGBAQEdAQADgQEEAAHkBwcAAd4BAQAKAgGBAQIdBYEBBAAB5AcHAAHeAQIACQIBgQEBHQaBAQQAAYEBBwAB3gECAASBAQUdCIEBBAABgQEHAAHeAQsACIEBBAABgQETAAGIAQeBAQQAAYEBEwABiAEHgQEEAAGBARMAAYgBBoEBAR0EAgGIARMAAYEBAogBARwDgQEEAgGIAQGBARMAASMFAAGBAQIAAoEBAQABgQETAAGBAQgAAh0BAAHkBx0AAYEBAQABgQEdAAGHAQGIAQKBARwAASMCAAEjHAABgQECAAGBAcYDAAECAQABAgMAAQIBAAECAQADAgEAAQIBAAUCAQABAgEAAQIHAAGzBxSBAQGIAQKBAQGHAQYAAd0BAbMHCwIBHAYAAeQHBAABHQYAAd0BAYcBCwIBgQEGAAHkBwQAAYcBBgAB3QEBgQEB2wEKAgGBAQYAAeQHBAABgQEGAAHdAQEAAdsBAQAJAgGIAQYAAYEBBAABgQEGAAHdAQEAAdsBAQAHgQEBHAGIAQGBAQUdAoEBBAABgQEGAAHdAQEjAdsBCgAIgQEEAAGBARMAAYgBBoEBAR0EAAGIARQAAYgBBoEBBAABgQEUAAGIAQWBAQEdBAIBiAEUAAKBAQEcAYcBAR0EgQEBAgKBAR0AAR0BAAGBAR0AAR0BAAGIAR0AAYcBAQACgQEcAAGIAQGHAQGIAQEdHAABIwIAASPmAwABAgIAAQIBAAICAQACAgIAAQIBAAMCAQACAgIAAgIIAAGzBxOBAQEAAoEBAocBBwABswcLAgGIAQYAAeQHBAABHQcAAbMHCwIBgQEGAAHkBwQAARwGAAHdAQGHAQEACgIBgQEGAAHkBwQAAYEBBgAB3QEBgQEDAAgCAYEBBgABgQEEAAGBAQsAAoEBAYgBAQADiAECgQEBiAEGgQEEAAEdBwABIwsAB4EBAR0EAAGBAQcAAYEBDAABiAEGgQEEAAGIARUABoEBBAABgQEVAAGIAQWBAQQCAYEBFQABgQEBiAEBgQEBiAEEgQEBAgKBAR0AAR0BAAGBAR0AAYgBAQAB5AcdAAGBAQEAAYEBHQADhwEBgQEcAAEjAgABIxwAAYEBAgABgQHGAwABAgQAAQIBAAECAQADAgMABgIBAAICCAABswcTgQEBiAEDgQEBswcHAAGzBwsCAYEBBgAB5AcEAAGHAQcAAYcBCwIBgQEGAAHkBwQAAeQHBwABHQsCAYEBBgAB5AcEAAHkBwcAAYcBAQAKAgGBAQYAAYEBBAABHQHbAQYAAYEBAgACgQEBiAEBHAGIAQGBAQEcBYEBAR0CAAGBAQGIAQQAAYcBAdsBBgABIwcAASMDAASBAQICAoEBBAABgQEB2wESAAiBAQQAAYEBAdsBEwABiAEGgQEEAAGBAQHbARQABYEBBQIBgQEB2wEUAAKBAQGHAQGBAQEcBoEBAdsBEgABIwkAAR0BAAGHAQHbARwAAYEBAQABgQEB2wEcAAGIAQEAAoEBHAAChwEBgQEBHRwAASMCAAEj5gMAAgIBAAICAQABAgEAAgIDAAICAQACAgIAAQIBAAECAQABAgcAArMHE4EBAYgBARwBgQEBswcHAAGzBwsCAbMHBAABswcBAAHkBwQAAbMHAdsBBgABHAsCAYEBBgAB5AcEAAGHAQHbAQYAAYcBCwIBgQEGAAHkBwQAAR0B2wEGAAEcCwIBgQEGAAGIAQQAAYcBAdsBBgABgQEBAAKBAQOIAQiBAQEdAgABhwEBiAEEAAGHAQHbAQYAASMDAAHRDAMAAYEBAx0BswcDgQECAgKBAQQAAR0B2wEGAAGBAQcAASMDAAeBAQGHAQQAAYgBAdsBEwABiAEFgQEFAgGBAQHbARMABoEBBQIBgQEB2wETAAOBAQEdAYgBAYEBAYcBA4EBAogBAdsBEgABIwkAAYEBAQABhwEB2wESAAGBAQkAAYgBAQAB5AcdAAGIAQEAAYEBHQACgQEBhwEBgQEcAAEjAgABIxwAAYEBAgABgQHGAwABAgEAAwIBAAMCAwACAgEAAQIEAAQCBgABZAEAASMWgQECswcHAAEjAYEBCgIBiAEBnggCkggBzwEBswcBAAGIAQK9BwIAAbMHAQAC3gEEAAEdCwIBgQEEAAEdAQABgQEEAAGBAQLeAQMAAd4BAQABIwsCAYEBBgABgQEEAAGBAQLeAQMAAd4BAWQBIwGHAQoCAYEBBgABiAEEAAEdAt4BAwAB3gEBZAEjCoEBAbMHAoEBAR0CAAKHAQGBAQQAAYcBAd4BBAAC3gEBIwcAArMHAoEBAbMHBgIBhwEEAAGBAQHbAQQAAt4BCAABgQEDHQGzBwsCAYEBAdsBBAAC3gEIAAEjAwAIgQEEAgGIAQHbAQQAAt4BDAAFgQEBAgKBAQQCAYEBBQAC3gEMAAGIAQOBAQGIAQEAB4EBBQAC3gEMAAEjCQABgQEBAAGBAQUAAd4BFwABgQEBAAGHAR0AAYEBAQABhwEBgQEBZBsAAYgBAoEBAR0BZBsAASMCAAEjfgABgQEBAAGBAR0AAR0BgQEBHQGBARwABCMcAAGBAQEAAYgBhgIAAQIBAAQCAQADAgIAAQIBAAECAQACAgIAAwIBAAMCBAABswcLgQEBIwsCBLMHAgAB3QEBAAGHAQuBAQEjAogBA4EBAbMHAYEBAYgBAoEBAYgBA7MHAR0CAAHdAQEcDIEBASMIgQEBiAECgQEBhwEBswcBhwEBswcCAAHdAQEcDIEBASMEgQEBiAEBhwEDgQEBHAKBAQGHAQGBAQGHAQIAAd0BAocBC4EBASMBiAEBgQEEhwEBgQEBHAWBAQIdAgAB3QEBhwECgQEChwEBgQEBhwEDgQEBhwECgQEBIw2BAQKHAQEAAt0BAYcBAYEBAocBAwACgQEEswcBgQELAgOBAQGHAQEAAt0BAYcBAh0BgQEDAAGBAQEcAR0BhwEDgQELAgKBAQGIAQGBAQEAAd0BASMBgQEBHQGIAQKBAQEAAR0BHAKBAQMdBIEBAQIDgQEEAgSBAQEAAd0BASMHgQEBiAECgQEDAAOBAQICA4EBBAIEgQEBAAHdAQEjBYEBAYgBAYEBAYcBAoEBAwABgQEBHQGBAQIAAocBAR0BHAKBAQGIAQOBAQGIAQEAAd0BCyMDAAEjCQABHAEAAoEBAYgBAYEBAQAB3QEBgQEBAAGBAQEAAYEBAQABgQEBAAGBAQEAAYEBAwABgQEJAAGBAQEAAYcBAoEBAYcBGgABgQEBAAOBAQGHARoAAYcBA4EBAYgBAYEBGgABIwEAASMBgQECIxoAAYEBAQABgQEBhwECgQEcAAGBAQOHARwAAYcBAYEBAYcBAYEBGgAGgQEaAAEdBYEBGgACIx4AAYEBiQIAAgIBAAICAQABAgEACwIBAAECAQAFAgQAAbMHFgIDgQEBswcBgQEBswcCAAHdAQHcARQCBYEBAbMHAYEBAbMHAgAB3QEB3AEBABMCBYEBAYcBAYEBAYcBAgAB3QEBABQCCIEBAgAB3QEBABQCCIEBAgAB3QECGAESAxgDEgwCB4EBAYcBAgAB3QEBEwEvARMEAAG9BwHOAQGIAQsCCIEBAgAB3QEBnggCkggGAAGBAQsCCIEBAgAB3QEDEwYABIEBBAIBAAuBAQIAAd0BAZ4IApIIBgABiAEDHQGBAQMCAQAGgQEBLwSBAQIAAd0BAYEBAYgBAYEBAocBAYgBBIEBAwABgQEBHQGBAQIAAYEBAR0EgQEBvQcEgQEaAAEcAQAEgQEaAAGBAQEAA4EBAYgBGgABHAEAA4EBAYcBGgABHASBAQGHARoAAiMEgQEaAAGBAQGHAQKBARwAAYEBAYcBAYEBHQABhwEBgQEeAAGBAR4AAYEBBQABhwEZAAEjqAIABQIBAAECAQAEAgIAAgICAAECBAABAgEAAgIBAAECAwABswcWAgeBAQIAAd0BAbMHFAIIgQECAAHdAQEAFAIIgQECAAHdARUCCIEBAgAB3QEVAgiBAQIAAd0BBBIBGAISAhgMAgiBAQIAAYgBCQABiAELAgiBAQIAAeQHCQABiAELAgiBAQIAAeQHCQABgQEHAgyBAQIAAYcBCQAEgQEEAgyBAQIAAYgBAoEBAR0BAAGIAQGHAQKIAQKBAQMdAoEBAgAMgQECAAEjFQAB3gEBHAGBAQEABIEBAgABgQEVAAHeAQEcAYEBAQAEgQEYAAHeAQGHAQGBAQEAAoEBAYcBAYEBGAAB3gEBHQSBAQGHAQGIARgAAd4BASMFgQEBiAEYAAHeAQEdAQACgQEBiAEaAAHeAQGHAQEAAYEBAYcBGwAB3gEBgQEBiAEBgQEcAAOBAR0AAR0BgQEFAAGIARgAASMfAAGBAYkCAAICAgACAgMAAgIBAAECAQADAgEAAwICAAQCAgABAgIAAbMHFQIIgQECAAGzBxUCCIEBAgABHBUCCIEBAgABiAEVAgiBAQIAAYcBFQIIgQECAAGHAQkSDAIIgQECAAGHAQMTAwADEwGBAQsCCIEBAgABiAEBnggCkggDAAGeCAKSCAGBAQsCCIEBAgABgQEDEwMAAxMBgQEHAgGBAQICCYEBAgABgQEGAAGeCAKSCAGBAQMdBAIMgQECAAGBAQEdAYEBAwABiAEIgQEBAAOBAQEdCoEBAgABIxQAAd0BAYgBAoEBAYAEBIEBFwAB3QEBHQKBAQGIBASBARcAAd0BAR0DgQEBiAECgQEBhwEXAAHdAQGHAQKBAQKIAQKBAQEcFwAB3QEBIwGBAQQjAYEBAYcBFwAB3QEBHQKIAQOBARkAAd0BAYEBAYgBAoEBAYgBGgAB3QECgQEBhwEBgQEcAAKBAQGHARwAA4EBBQABgQEXAAEjqgIABAIBAAMCAwACAgEADQIBAAICAgABswcHgQENAgmBAQMAAbMHAYEBAYcBBIEBDQIJgQEDAAEcAocBBIEBDAIKgQEDAAEcAbMHARwBhwEDgQEMAgqBAQMAAYcBAYgBAbMHAYcBARwCgQEMAgqBAQMAAogBAYcBAYgBAbMHAoEBDAIKgQECAAEjAYcBAYgBA4cBBIEBCgIKgQECAAEjAYEBAYcBA4EBAYcBA4EBCAIMgQECAAEjA4EBAocBBIEBCAIMgQECAAEjAYgBCYEBBwIMgQECAAEjCIEBAQABgQEBhwEBHAKBAQEAARwBiAEBHAuBAQIACCMMAAHdAQGIAQKBAQMAAYgBAoEBAgABgQEBAAGBAQEAAYEBAQABgQENAAHdAQEdAYgBAYEBAwADgQEWAAHdAQOBAQQAAoEBFgAB3QEBHQKBAQQAAoEBFgAB3QEBIwGBAQEjHAAB3QEBHQGBAQGIARwAAd0BAYcBAYEBAogBAYEBGgAB3QEBgQECAAGIAQGBARoAAoEBAYcBBIEBGQABHQOBAQIAA4EBAYcBFgABIx8AAYEBkgIAAwIBAAUCAQABAgIABAICAAMCBAABgQECZAEAAmQCgQEKAguBAQMAAbMHAmQBHwJkAYEBCwILgQEGAANkAYEBDAIKgQEIAAFkAYEBDQIJgQEJAAGBAQ0CCYEBCAABZAGHAQwCCoEBCAABZAGHAQoCDIEBBwACZBeBAQcAAmQXgQEIAAFkAYgBFoEBCQABZAEdAYEBAhwBgQEBhwEBHQ+BAQkAAiMLAAHdAQGIAQKBAQMAAYgBAhIJAAGBAQwAAd0BA4EBBAACgQEWAAHdAQEcAoEBBAABgQEBHBYAAd0BARwCgQEcAAHdAQMjHAAB3QEBHAKBARwAAd0BAoEBAYcBHAAB3QEEgQEbAAeBARkAAoEBAYcBBIEBAYgBAoEBFgABI6wCAAICBAADAgIABQIDAAECAgABAgEAAwIBAAECAwABhwEBswcDAAFkAoEBCgILgQEHAAJkBIEBCAILgQEIAAFkA4EBCQILgQEJABeBAQgAAWQBhwEBAhWBAQgAAWQCiAEVgQEIAAFkF4EBCQAXgQEJAAGHARaBAQkAF4EBCQACgQEBHQGIAQSBAQEcDoEBCQABIwF+ASMJAAKBAQESAxgFEhUAAd0BAYEBBwABHAGBARUAAd0BAYEBHgAB3QEBgQEeAAHdAQEjHgAB3QEBgQEeAAHdAQGBAR4AAd0BAYcBA4EBGwAIgQEYAAEdA4EBAocBBYEBFQABIx8AAYEBjQIAAQIFAAICAQABAgEABQICAAICAgAFAgUAARwBAAGBAQMAF4EBCAABZAGzBxaBAQkAF4EBCAABZBeBAQgAAWQBhwEWgQEJAAEcA4EBAYcBEoEBCQADgQEBiAEQgQEBswcCgQEJAAGIAQOBAQGIAQ+BAQEdAoEBCQACgQEBhwEBgQEBhwEQgQEBMAGBAQkAAYEBAYcBAYgBAYcBAQIBiAECgQEBAg6BAQkAAYEBATABgQEBiAEBAAGIAQKBAQEAAoEBAYgBC4EBCQABIwF+ASMJAAGBAQESARgEEgEYAxIJAAGBAQwAAeQHAgAHnQgWAAHkBx4AAd0BAeQHHgAB3QEB5AceAAHdAQEjHQABVAHdAQGHAR0AAVQB3QEBiAECgQEbAAFUAd0BB4EBFwABVAKBAQGHAQMCAYcBAYEBAYcBAYEBAYgBFAABEwEjAgABuwKxAgACAgEABAIDAAECAQAKAgkAAbMHAoEBAYcBAYgBAYcBBIEBAocBC4EBCQABswcBiAEBgQEBiAEEgQEBhwEBswcBhwEMgQEJAAGzBwKIAQKHAQKBAQKHAQGBAQGHAQGBAQGHAQqBAQkAA4EBAYcBBIEBAYgBAYEBAYcBDIEBCQAChwEBiAEEgQECiAEChwEMgQEJAAGzBwGBAQGHAQWBAQKHAQEdDIEBCQABhwEIgQEChwEBHQeBAQGzBwGBAQGzBwGBAQkABoEBAYcBA4EBAR0BhwEBiAEGgQEBHAOBAQkABoEBAgIBhwEBgQECiAEIgQEBvQcBAAGBAQkAAoEBAYgBAYcBAoEBAh0BhwEBgQEBiAEJgQEBvQcCgQEJAAKBAQIdAYEBAx0MgQEBvQcCgQEJAAIjAwABVgYAAYEBAxIBAAISARgBAAESARgYAAGdCAEAA50IAQACnQg1AAHdAR8AAd0BAeQHHQABMwHdAQHkBx0AATMB3QEBIx0AATMB3QEBhwECgQEbAAEzCIEBFwABMwEdAoEBAwIDgQEBiAEVAAETASMBzAEDAAG7AhoAAYEBmAIAAgIBAAECAQACAgEABQICAAECAQABAgkACIEBArMHAocBAbMHCoEBCQABswcGgQEBhwECswcBHQIACoEBCAABZAKHAQaBAQGHAQGzBwGHAQIACoEBCAAB3QEChwEEgQEBhwEBgQEBAAGBAQFkAgABhwEIgQEBAggAAd0BARwChwEFgQEFAAmBAQECCAAB3QEDhwEFgQEDAAFkAQAKgQEIAAHdAQKHAQaBAQQAAWQHgQEBswcCgQEIAAHdAQGIAQeBAQQAAWQJgQEBiAEIAAHdAQGHAQWBAQGHARCBAQoAAYEBAYgBAoEBAQIRgQEJAAKBAQQdAYEBAx0NgQEJAAEjBgABpAEEAAGBAQEYARIBGAcSCQABgQELAAHdAQHkBwEAA50IAQACnQgXAAHdAQHkBx4AAd0BAeQHHgAB3QEB5AceAAHdAQEjHQABVAHdAQGIAR0AAVQB3QEBgQEBAAGBARsAAVQB3QEBgQEBAAWBARcAAVQCgQEBAAMCA4EBFgABEwEjAQABkggBAAK7Aq8CAAQCAQADAgMAAQICAAUCAQACAgkAAocBBYEBA7MHAgABhwEJgQEBAggAAWQBswcFgQEBhwEBgQEEAAFkAYcBCIEBAQIIAAFkBoEBAYcBAYEBBAABZAmBAQECCAAB3QEBswcGgQEBHQUAAYcBCIEBCQAB3QEDhwEDgQEBiAEBgQEFAAGHAQiBAQkAAd0BAYEBAocBA4EBAYgBAYEBBQABhwEJgQEIAAHdAQEcBYEBAocBBQAKgQEIAAHdAQiBAQUAAR0JgQEKAAeBAQQAAR0JgQEBiAEKAAGBAQGIAQGzBwGBAQGHAQKBAQQAAYEBAYcBCIEBAYgBCgABgQEDswcChwEQgQEJAAEjBbMHByMBgQECEgEYARICGAISCgABIwUAASMBgQEBAAGBAQEAAYEBAd0BAYEBEgABIwUAASMFAAHdAQGBARIABx8FAAHdAQGHAR4AAd0BASMeAAHdAQGBAR4AAd0BAYcBHgAB3QEDgQEcAAGBAQGHAQaBARgAAR0BgQEBhwEDAgGBAQGHAQGIARcAASMBqAEBkggdAAGBAZMCAAICAQABAgEAAwIGAAMCDgABZAGzBweBAQIAAdwBAgABZAWBAQGzBwGBAQICCQACswcGgQED3AECAAFkAYcBBoEBAbMHAR0JAAGzBwaBAQGHAQPcAQIAAWQBhwEFgQEBswcBAgoAAYcBB4EBA9wBAgABhwEIgQEKAAEcAYcBBIEBAYgBAR0D3AECAAGHAQiBAQoAAYcBBoEBAYcBA9wBAgABHQeBAQGIAQoAAYgBBYEBAYgBAYcBA9wBAgABHQGHAQeBAQoABoEBAYcBBNwBAgABgQEBhwEHgQELAAaBAQEAA9wBAgAJgQELAAGBAQKHAQOBAQEAA9wBAgAJgQELAAOBAQGzBwGHAQGBAQEAA9wBAwABhwEHgQELAAGzBwPXAwGzBwEjAQAD3AEDAAGBAQESARgFEgEYCgAB5AcDAAHkBwGBAQcAAYEBHwABhwESAAYfBwABgQEfAAEjHwABgQEfAAGBAR8AAoEBHQAGgQEBiAEZAAGBAQGHAQMCAYEBAYgBGQABIwGeCAG7AgEAAbsCrgIABAICAAECCQADAgIAAgIGAAFkAQABgQEBswcBgQEBswcEgQEBiAEGAASBAQWzBwgAAYEBAbMHBoEBAbMHAdsBBAABZAGHAQSBAQGzBwGBAQoAARwGgQEChwEB2wEFAAaBAQsAAR0CgQEBhwEEgQEBhwEB2wEEAAGHAQeBAQoAAd0BAYcBAoEBAYcBBIEBBQABswcHgQEKAAHdAQiBAQUACIEBAYgBCQAB3QEEgQEBhwECgQEGAAEcAYcBB4EBCQAB3QEBhwEGgQEBZAUAAYEBAYgBBYEBAogBCQAB3QEBhwEGgQEGAAGBAQGHAQeBAQkAAd0BAYEBAYcBBYEBBwAIgQELAAKBAQGHAQOBAQcACIEBCwAFswcBIwcAAYEBBBgBEgIYARIKAAXkBwgAAYEBEgAF5AcIAAGHARQABB8HAAGHAR8AASMfAAGBAR4AAWQCgQEeAAKBAR0ABYEBAYgBGgABHQGBAQGHAQGBAQKIARoAASMfAAGBAYkCAA==")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Sw.b)("gJUBAAGBAR8AAR0fAAEjHwABiAGfAgACAh4AA7MHAYEBHAABHQGzBwGHAR0AAh0BswcdAAGBAQEdAYcBHQABhwEBHR4AAocBHgABhwEBgQEeAAKBAR4AAoEBHgACgQEeAAKIAR4AAYgBHwABgQEfAAGHAR8AAYEBHwABIx8AAYgBHwABhwEBAAJkHAABgQEBAAJkHAADgQEBZBwAA4EBHgACIx8AAYEBnQIAAQIBAAICHAABgQEBswcBgQEBhwEcAAKBAQKHARwAAYEBAocBAR0cAAKBAQGzBx0AA4EBHQABhwECgQEdAAOBAR0AA4EBHQABgQEBiAEBgQEdAAOBAR0AAYEBAocBHQABgQEBhwEBgQEdAAKIAQGBAR0AAYcBAYEBAYgBHQABhwEBgQEBiAEdAAGHAQIjHgAChwEeAAGBAQGIAR4AAYgBAYEBHgACgQEBZBwAAYcBAYgBAoEBHwABI74CAAECHQAEgQEcAAOBAQGHARwAA4EBAYcBHAAEgQEcAAOBAQGzBxwABIEBHAADgQEBiAEcAAOBAQGIARwABIEBHAADgQEBiAEcAASBARwABIEBHAADgQEBhwEcAAGBAQKIAQGHARwAAYcBAYgBAYEBAYcBHAABiAEBgQEBAAEjHwABgQEfAAGHAR8AAYgBHwABgQEcAAGIAQGHAQGIAQGBAd4CAAICHAAEgQEcAASBARwAA4EBAYcBHAAEgQEcAASBARwABIEBHAAEgQEcAAOBAQGIARwABIEBHAADgQEdAASBARwAA4EBAYgBHAAEgQEcAAGBAQKIAQGBARwAARwBiAEeAAGHAQGIAZ4BAAGBAQGIAd4CAAECAQACAhwABIEBHAAEgQEcAAOBAR0AA4EBHQADgQEdAAKBAQGIAR0AA4EBHQAEgQEcAASBARwABIEBHAAEgQEcAAKBAQISHAABgQEBiAEeAAGHAQGIAR4AAYgBAYEBvgEAAYgB4QIAAQIdAAOBAQECHAACgQEBAgEdHAADgQEdAAKBAR4AAoEBHgACgQEeAAOBAR0ABIEBHAADgQEdAASBARwAA4EBAYgBHAACEgEYARIcAAGBAQGIAR4AARwBgQHeAQABiAHfAgABAgEAAgIcAAKBAQECAbMHHAABgQECAh0AAoEBAQIdAAKBAR4AAoEBHgACgQEeAAOBAR0AA4EBHQADgQEBiAEcAASBARwABIEBHAACEgEYARIcAAKBAf4BAAGBAd8CAAECAQACAhwAAYEBAgIBswccAAGBAQECAR0dAAGBAQGzBx4AAQIfAAGBAR8AAoEBHgABgQEBiAEBgQEdAAOBAQGIARwABIEBHAAEgQEcAASBARwAARIBGAISHAADnQjeBAACAh0AAYEBAQIBswcdAAGBAQGzBx4AAQIfAAEdPwABgQEfAAGBAR8AAYEBAYgBHgABiAEDgQEcAAOBAQGIARwAA4EBAYgBHAACEgEYARIcAAGdCN8EAAICHgACAgGzBx0AAQIBswceAAEdXwABgQG/AQABGAIS/QQAAwIdAAICAbMHHQACswe+AgABEv8EAAICHgACswfeDwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("CAACAgIABQIIAAMCCwABZAGzBwEjA7MHAoEBASMBHQYAAWQDgQEBswcMAAEdASMDswcCgQEBIwGzBwYAAWQDgQEBswcMAAEcASMBHQGzBwKIAQGBAQEjCAABiAEEgQELAAHdAQEjAYcBAYgBARwCgQEBIwcAAogBA4EBAYgBCwAB3QEBIwGBAQMcAYEBASMHAAGHAQWBAQsAAd0BASMCgQEBHAGIAQGHAQEjBgABHAaBAQsAAd0BASMCgQEBhwEBHAGHAQEjAWQFAAKHAQSBAQGIAQsAAd0BASMBgQEBhwEBiAEChwEBIwYAAYcBBoEBCwAB3QEBIwSBAQGIAQEjBgABHQaBAQsAAd0BASMFgQEBIwcAAYEBAYgBAYcBAoEBAYgBCwAB3QEBIwEABIEBASMIAAKHAQOBAQwAASMCAAQjCAABhwECEgEYAQACEgoAASMDAAGBAQEAASMIAAGIARAAASMFAAEjCAABiAEVAAIfCAABgQEeAAFkASMeAAFkAYEBHgABZAGHAR4AAWQBgQEfAAKBAR4AAoEBAogB0wIAAQIJAAMCDgAB3AEBAAHcAQEAAYcBAR0IAAFkAYEBArMHDgAB3AEBAALcAQGBAQGHAQcAAWQDgQEBswcNAALcAQEAAdwBCgABswcDgQEOAALcAQEAAdwBAWQJAAKzBwKBAQ4AAtwBAQAB3AEKAAGzBwGBAQGIAQGBAQ4AAtwBAQAB3AEKAAKHAQOBAQGIAQwAAtwBAQAB3AEKAAGHAQGBAQGHAQOBAQwAAtwBAQAC3AEBAAFkBwABhwEFgQEMAALcAQEAAtwBCgAEgQEBiAEMAALcAQEAAtwBCgAEhwEBgQEMAAHcAQIAAtwBCwABhwEDgQEPAALcAQsAAYcBAhIBGAESGgABZAGBAR4AAWQBhwEfAAGHAR8AASMeAAFkAYEBHwABgQEfAAGIAR4AAoEBgAMAAwIaAAJkAQABgQEBswcBgQERAAFkCQACZAKBAR4AAYEBAYcBHAABZAEAAocBHgABgQEBiAEdAAFkAoEBHgABHQGBAQGIAR0AAogBAYEBGwABhwEDgQEdAAFkAocBHgACgQEeAAKBAQESHQABhwEBgQEeAAGBAQGHAR4AAoEBHgACIx4AAocBHgABiAEBhwEeAAKIAbIDAAFkCAABZAQAAYcBGwABZAEAAWQBAAGzBx8AAbMHHwABgQEfAAEcHgABgQEfAAGBAT4AAWQfAAFkQQABhwEfAAGBAR8AAYcBHwABgQEfAAEjHwABhwEfAAGBAaPjAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Sw.b)("gIACAA==")
          }]),
          ruinStoneLarge3: Dw("ruinStoneLarge3", {
            x: 38,
            y: 39,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Sw.b)("gFEAARwfAAEcHwABhwEfAAGHAR8AAYcBHwABhwEfAAGHAb8NAAECHwABhwF/AAHbAR8AAdsBHwAB2wGhBgABAh0AAYcBArMHXQAB2wEfAAHbAR8AAdsBHwAB2wGgBgACAh0AAoEBAhwfAAEcngEAAYgBHwABHB8AARwfAAEcHwABiAEfAAGIAR8AAYgBHwABiAEfAAGIAR8AASP9AwABAgIAAQIcAAOHAQEcHQABHAKHAR0AA4cBHgABhwEfAAGHAR4AAocBHQACgQEBhwEdAAKBAQGIAQGBARwABIEBHAACgQEBiAEBgQEcAAKBAQEfAYEBHAAEgQEcAAKBAQGIAQGBARwAAoEBAYgBARwcAAOBAQEcHAABiAECgQEBIxwAAogBARwdAAGIAQGBAQEcHQADgQEdAAKBAQGIAR0AAYEBAogBHQACiAEBHB0AAYEBAYgBARwdAAIKARwfAAGIAR8AAYEBHwABiAEfAAGIAR4AAYYBAYgBHQABHwKIAR0AAYEBAYgBAeQHHgACAh0AARkBHAGHAR4AARwfAAEcHwABhwEfAAGHAR8AAYcBHwABgQEgAAGIAR8AARwfAAGBAR8AAYEBHwABiAEfAAGIAR8AAYgBHwABgQEfAAEcHwABgQEfAAFtHwABgQEfAAGBAR8AAYgBHwABgQEdAAITARwfAAEKnwEAAYYBHwABgQEfAAGBAR0AAQIfAAEZAocBXgABhwEfAAGHAR8AAYEBQAABiAEfAAGIAR8AARwfAAGBAR8AAYEBAWQeAAGIAR0AAhIBgQEfAAGBAR8AAYEBHwABbR8AAeIHHwABbR8AAYEBHwABgQEfAAEcHQACEwGBAR8AAQq/AQABHx8AAYEBHQABAgGsAR4AARkChwEeAAGHAQHbAR4AAYcBAdsBHgABhwEB2wEeAAGIAQHbAX8AAYgBHwABiAEfAAHiBx8AAeIHIAABZBwAARgBEgGBAQFkHAABgQEBLwEcHQABgQEBAAFtHQABgQEBAAHiBx0AAYEBAQAB4gcdAAGBAQEAAeIHHQABgQEBAAFtHQABgQEBAAGIAR0AAYEBAQABgQEdAAEZARMBgQEfAAEKXQABYx8AAWMfAAFjHwABYyEAAYYBHwABAh0AARkChwFeAAEcAdsBnwEAAYgBHwABgQEfAAGBAR8AAYEBHwABgQEdAAISAYEBHwABgQEfAAGBAR8AAW0fAAHiBx8AAW0fAAGIAR8AAYgBHwABiAEdAAIZAYEBHwABCr8BAAEfHwABgQEfAAECHQABEwGBAQGHAR4AAYcBAdsBHgABgQEB2wEeAAGIAQHbAR4AAYEBAdsBXwABHB8AAYgBHwABiAEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAW0fAAGIAR8AAYgBHwABiAEfAAGBAR0AAhkBgQEfAAEKnwEAAYYBHwABgQEfAAGBAR8AAgIcAAKBAQIcHQAChwEBHB0AA4cBHgABhwEfAAGBAR0AAdsBAQABgQEdAAHbAQEAAYEBAYgBHAACgQECiAEcAAKBAQKIARwAA4EBAYgBHAACgQEBHwGBARwABIEBHAAEgQEcAASBARwABIEBHAABiAECgQEBIxwAA4gBHQADiAEdAAKBAQGIAR0AAoEBAYgBHQABgQEBHAGBAR0AARwBgQEBHB0AAoEBARwdAAIKAYEBHwABgQEfAAGBAR8AAYEBHwABHB4AAYYBARwdAAEfAoEBHQACgQEB5Ac9AAOHAQEcfAAB2wEfAAHbAR8AAdsBIQABiAEfAAEcHwABgQEfAAGBAR8AARwfAAEcHwABHB8AARwfAAEjnQQAAYcBARwBswfdBwABAh8AAYcB/wcAAYcBHwAB3gEfAAHeAZ8HAAECHwABhwEB2wEeAAEcAdsBHgABswcfAAEcHwABhwEfAAGHAR8AAYcBHwABiAEfAAGIAR8AAYEB3wUAAbMHAdsB3icA")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Sw.b)("nXgAAuQHART8BwAB5AcDFB0AARQBAAEUHQAB5Ae+BwAB5AcBFAGzBx8AARoBswceAAEUARoeAAHkB50HAAEUARofAAEaAbMHHwABGgHWAx8AARQfAAHkBx8AAeQH3AYAAeQHARoBswcfAAEaAbMHHgACGh4AAeQHnQcAAeQHAxodAAEaAQABFB0AAeQHvwcAAuQHARTgVwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Sw.b)("gHgAAuQH/gcAAhQB5AceAAEUHwAB5Ae+BwABswcBFAHkBx0AARQfAAEUHwAB5AegBwACFB0AAbMHARQeAAEavwcAAbMHARQB5AcdAAEaHwABFB8AAeQHnwcAAhQB5AceAAEUHwAB5Ae+BwAC5Af+VwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("EgAFAgEAAQIWAAGzBwEcARMBGQUTAYcBAbMHAWQUAAGzBwEcAS8BAAQQAc4BARwXAAGzBwGSCAEABZIIAbMHFwABgQEHAAGHARcAAYEBBwABhwEXAAGHAQcAAYcBFwABgQEHAAGHARcAAYEBBwABgQEXAAGBAQcAAYEBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQcAAYEBHwABgQEeAAEUAYEBHQACGgGzBxwAAhodAAGBAQEaHgABswcfAAHkB5wDAAMCAQACAgEAAgIVAAeHAQEcAYEBAYcBARwVAAGHAQEcAoEBAocBARwBgQEDHBUAC7MHFQADgQECcAHuBwJwAYcBAhwVAAOHAQFvAeUHAe4HAeUHAW8BgQEBhwEBHBUAA4cBAW8B5QcB7gcB5QcBbwOHARUAA4cBAW8B5QcB7gcB5QcBbwGBAQKHARUAA4EBAW8B5QcB7gcB5QcBbwKBAQGHARUAARwCgQEBbwHlBwHuBwHlBwFvA4EBFQABHAKBAQFvAeUHAe4HAeUHAW8DhwEVAAGBAQIfAXAB5QcB7gcB5QcBcAIfAYcBFQADgQEBhgEBcAHuBwFwAYYBA4cBFwACgQEBHwHuBwEfBIEBGAACgQEBhgEFgQEZAASBAQEaAbMHASMaAAKBAQEaAQAB5AcbAAGBAQEaHgABswcfAAHkB5sDAAICAQABAgEAAQIBAAECFwABswcBhwECswcBHAKzBwEcAbMHARwWAAHdAQGHAQcAARwB2wEWAAGzBwcAAbMHAdsBFQAB3QEBhwEHAAGHAQHbARUAAd0BAYcBBwABhwEXAAGHAQHcAQYAAYcBFwABhwEB3AEEAALcAQGHARcAAYcBAdwBBAAC3AEBgQEXAAGBAQLcAQMAAtwBAYcBFwABgQEC3AECAAPcAQGHARcAAYEBAtwBAgAD3AEBhwEXAAGBAQPcAQEAA9wBAYcBGAABFAXcAQEUAYcBGQABFAPcAQEUAVgBgQEaAAEUAdwBARQBUAEUASMaAAFYARQBWAEaHQABUAEUHgAB5AfbAwAC3AEFAALcARcAAdwBBwAB3AEXAAHcAQcAAdwBFwAB3AEHAAHcARcAAdwBHwAB3AEfAAHcAQIAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AFfAAHcAR8AAdwBjOQBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Sw.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Sw.b)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Sw.b)("gIACAA==")
          }]),
          ruinStoneMedium1: Dw("ruinStoneMedium1", {
            x: 11,
            y: 16,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("BAABAgEAAgIBAAECAgABAhcAA7MHAYgBAQACswcBiAECswcBAAGHARUAArMHAYgBAwABiAEBHQGzBwEAAYcBFwABiAEDAAGBAQEAAR0BAAGIARcAAYEBAwABiAEDAAGHARcAAYcBAwABgQEDAAGBARcAAYEBBwABiAEXAAGHAQcAAYgBFwABhwH7BQAFAgEAAQICAAMCFAABiAEEIgGzBwUiArMHEwABhwEBHAMiAbMHAR0BswcDIgGzBxQAAYgBArMHARwCIgKzBwEiARwBIgEcFAABgQECHAGzBwEiARwBswcBHAEiAbMHARwBswcUAAGBAQEiARwCIgGzBwIcASIBswcCHBQAAYEBBSIBHAIiAhwVAAGIAQMAARwCIgGzBwMiHgACIvcFAAciAQICAAICEQABHQwiArMHEQABswcLIgEcAR0TAAEdCiIBHBQACyIBHBQADCIUAAEiARwBIgEECCIYAAEcASICBAQiHAABHAEEASL1BQAJIhYAAbMHBSIDswcEIgGzBxIAAR0FIgOzBwQiAR0SAAGzBwUiArMHARwEIgEdEgABHAUiARwBswcBHAMiAR0TAAIiAQQDIgIcAbMHAyIBHBYAAiIBswcBIgEcBSIZAAciHAABHAEEAiLyBQALIgEAAwIRAAGHAQQiAbMHAYgBA7MHAYEBAyIBiAERAAGHAQQiAbMHAYgBArMHAQABiAEDIgGIAREAAR0EIgGzBwGIAQMAAYgBAyIBiAERAAGBAQUiAYEBAwABgQEDIgGIAREAAYgBAiICBAGzBwGBAQMAAYgBAyIBiAERAAGIAQUAAYEBAwABgQEDIgGBAREAAYEBBQABiAEDAAGBAQMiAYEBFwABiAEDAAGHAQMiAYgBGwABhwECHAEiAYcBGwABiAEDAAGHARsAAYEBAwABhwEbAAGIAQMAAYcBHwABhwHSBAABAgIAAgICAAMiFQABswcDIgGBAQGzBwQAArMHAiIBHREAAR0DIgYAA7MHASIBswcRAAEdAyIBiAEGAAEcAiIBHREAASIBBAGzBwEiAYcBBgABswcBIgEcFgABhwEGAAEcASIBswcWAAGIAQYAAiIBHB0AAiIBHB0AAyIcAAGHAQEiAbMHASIBhwEbAAGHAQMAAYcBOwABgQEjAAGHAdAEAAICAgABAgEAAQICAAMiAQITAAGzBwUiAYgBBAACswcCIgGzBxEAAR0DIgHPAQGIAQQAArMHAiIBHREAAbMHBCIBgQEFAAGzBwIiAbMHEQAEIgEAAYcBBQABHAEiAR0dAAEcASIBHB0AARwCIh0AAyIdAAMiHQABIgHRDAEiHAABhwEDAAGBAbAFAAICAQACAgEAAgIBAAMiBAIQAAEdBiIBswcDAAWzBxAAArMHBiIEAAOzBwEdEQABHQEiAQQBswcBHAYAAbMHARwBswcSAAEiARwKAAEcAR0eAAGzBwEcHgACHB0AASIBHAEiHQADIhwAAYEBAyIBgQEbAAGBAQEAAc8BAQABgQGxBQABAgIAAQICAAICAyIBAgIAAS8RAAKzBwQiAYEBAiIBAAGIAQOzBwGIARIAAbMHAiIBswcBIgEcAwABhwEBAAKzBwGIARIAASIBBAEiBgABhwEDAAGIAR8AAYcBHwABhwEfAAGBAR8AAYEBGwABgQEDAAGBARsAAoEBAQABhwEBgQEbAAKBAQOHAR8AAYcBHgABgQEBiAEeAAGBAdQEAAQCAQABAgIAAbMHFwABiAEEswcCIhkAAYgBAbMHAiIcAAGHAR8AAYcBgwcAAQIfAAEiARzXrwEA")
          }]),
          ruinStoneMedium10: Dw("ruinStoneMedium10", {
            x: 13,
            y: 30,
            z: 28
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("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")
          }]),
          ruinStoneMedium11: Dw("ruinStoneMedium11", {
            x: 11,
            y: 20,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("KQAB3gECAAHeAQMAAd4BATAXAALeAQEAAd4BAwAC3gEBAAHeARQAA94BAQAC3gECAALeAQEAAd4BFAAD3gEBAALeAQIAAt4BAQAB3gEUAAPeAQIAAd4BBQAB3gEVAALeAQIAAd4BBQAB3gGzBgABAgIAAQIBAAECAQABAgEAAwIBAAICAgABAgEAAgIFAAKBAQIcAQABHAEdAhwDHQIcAR0CHAEdARwCHQIcAR0BAAIdBgABgQECAAEdARwBgQEBHAGBAQEdAhwBHQGBAQEcAR0BHAKBAQEdARwBHQGIAQEdARwBHQcAAYEBAxwCgQEBHQEcAQABHAKBAQIdAgABgQEBHQEcAh0BgQEBHAIdCAACgQEBHQIcAYEBAR0DgQEBHAGBAQEcAYEBAxwBgQEBHAGIAQEcAR0BAAHbAQoAAYEBAR0DgQECHQEAAYEBARwBgQEBHAGBAQEAAR0BHAEAARwBgQECAAHbAQkAAYEBARwBiAEBHAHeAQGBAQEcAYEBAR0BgQECHAGBAQIdAYEBAR0BHAEdARwCAAHbAQsAAYEBARwBgQECAAEdAYEBAQABiAEBgQEBiAEBHQGBAQEAAYgBAYEBAYgBAoEBARwB2wEMAAEcBIEBAYgBAoEBARwFgQEBHAGIAQEcAYEBAYgBCwAEiAEBHAiBAQEcA4gBAoEBAYgBCwABiAEBgQEBHAKBAQGIAQiBAQKIAQEcAYEBAogBAYEBCwADgQEBiAEDgQEBiAEDgQEBiAEHgQEBiAECgQEKAAGBAQGIAQaBAQEAAYEBAYgBAoEBAYgBAoEBAYgBA4EBAQABgQEKAAiBAQGIAQEABIEBAYgBBIEBAcwBDAABiAEBgQEBiAECgQEBiAECgQEBAAmBARAAB4EBAQACgQECAAaBAQ8AAYEBAogBAoEBBgADgQEBiAEEgQENAAGIAQEAAYEBAQABgQEGAAGBAQEAAYgBAQABgQEBAAGBAcwDAAECAgABAgwAAgINAAJCAQACQgwAAkIBAAJCCgABQgE/AUIBOwFCAQAC3AECAAEzBgABQgE7AUIBPwFCCwABQgE7AkIBAALcAQEAAVQCMwUAAkIBOwFCCwABQgE7AUIBOwEzAUIC3AECVAIzAVQDAAFCATMBOwFCATsBQgsAAkIDMwFCAdwBAlQCMwJUAQABQgMzAUIB3AEBQg0AAUIDMwFCAlQCMwJUAUIDMwFCAQAC3AEKAAQMAUICMwFCAlQCMwJUAUIBMwEvAUICDALcAQoAAoMBAQACgwEDQgJUAjMBvQcB3AEDQgWDAQoABwwBGgJUATMBvQcBAAHcAQEaBwwKAAaBAQEaAQwCVAIzAQAB3AEBDAEaA4EBA4gBCgAGVAEMARQCVAHNAQEzAVQB3AEBFAEMBFQBAAFUDAAGFAJUAjMCVAYUDwAFVAYfBVQXAAKBARwAAYEBAVQCFAFUAYEBGQABgQEGAAGIAfIDAAEUBAACFAEAARQBAAQUAQACFBoAAtwBBgAB3AENAAHcAQkAAtwBBgAC3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBFAAB3AEJAALcARQAAdwBCQAC3AEyAAGBAUEAAYgBIAABiAEgAAGIASAAAYEBBAACgQEaAAOBAQFUAhQBVAKBAQGIARcAAYgBAwAB0QwBAAHdAQGBAfEDAAEcAQABHAcAARwBAAIcAQACHAEAAhwWAAHRDJYCAAGIASAAAYgBIAABgQEgAAGBASAAAYgBBAACgQEEAAGIARUAAoEBAYgBAVQCFAEAAYgBAYEBAYgBFwABgQEFAAHdAQGBAfUDAAECAgABAgYAAQIVAAFUAgABgwEBvQcDAAGDAQEAAYMBAb0HAYMBAVQB2wERAAGBAQgAARwBAAGBAQEAARwB2wEQAAHdAQGBAQgAAdwBAwABgQEB2wEQAAHdAQEcCAAB3AEDAAGIAQHbARAAAd0BARwIAAHcAQMAARwB2wEQAAHdAQEcCAAB3AEVAAHdAQGIAQgAAdwBAwABiAERAAHdAQGIAQgAAdwBAwABiAEOAAGBAQIAAd0BAYgBCAAB3AEDAAGBAQ4AASMBgQEBAAHdAQGBAQgAAdwBAwABgQEPAAEjAYEBAd0BAYEBCAAB3AEDAAGBARAAASMCgQEIAAHcAQMAAoEBEAABIwGBAQgAAdwBAwABgQEBIxEAASMBgQEEAAKBAQEAAdwBAgABgQEBIxMAASMCgQEBiAEBVAEvARQBVAHcAQKBAQEjFQABIwGIAQUAAd0BAYEBASOfBAAB3AEfAALcAR8AAdwBEAAB3AEOAAHcARAAAdwBDgAB3AEQAALcAQ0AAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEQAB3AEBAAHcAQsAAdwBHwAB3AEfAAHcARkAAoEBBAAB3AEWAAGBAQGIAQFUAc8BARQBVAGIAQGBAR4AAd0BAYEBmwUAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBAYEBHAABgQEBAAIUAVQBiAEBgQEfAAGBAbsHAAKBAR0AAVQCFAFUAoEBHwABgQG7BwACgQEgAAFUj7QBAA==")
          }]),
          ruinStoneMedium2: Dw("ruinStoneMedium2", {
            x: 19,
            y: 15,
            z: 19
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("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")
          }]),
          ruinStoneMedium3: Dw("ruinStoneMedium3", {
            x: 16,
            y: 18,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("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")
          }]),
          ruinStoneMedium4: Dw("ruinStoneMedium4", {
            x: 20,
            y: 15,
            z: 23
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("NQABZAsAAd4BHwAB3gEfAAHeAQMAAWQbAAHeAQIAAWQcAAHeAQIAAWQcAAHeAZ8GAAECAQACAgEvAwADAgEAAwIBAAICDQAB3QEBiAEBswcBHAGzBwGIAQMAAYgBAbMHARwBswcBiAEBswcBHAGzBwGIAQEdARwBHQGIAQFkCQAB3QEBiAEDAAGBAQMAAYEBAwABiAEDAAGBAQMAAYgBCgAB3QEBgQEDAAGBAQMAAYEBAwABiAEDAAGIAQMAAYEBCgAB3QEBgQEDAAGBAQMAAYEBAwABgQEDAAGBAQMAAYEBCgAB3QEBhgEBgQEBAAGBAQGGAQGBAQEAAYEBAYYBAYEBAQABgQEBhgEBgQEBAAGBAQGGAQGBAQEAAYEBAYYBCgAB3QEVgQEKAAHdAQFkAgABZJ4GAAICBQACAgMABAIOAASzBwFkAwAB3QEJswcBHQKzBwFkCgAB3AEBHQEAAbMHAWQDAAHdAQEcAQACswcBHQEAArMHAR0BAAEdAWQKAAHdAQHcAQGzBwEAAR0B2wEDAAHdAQEdAQADswcBAAEcArMHAQABswcLAAHdAQEAARwBAAEdAbMHARwBAAEiArMHAQABHAGzBwEcAQACswcBHAEAAbMHCwAB3QEBgQEHHAEEARwBIgEcBCIBBAIcASIBgQEKAAHdAQGBAQJkEQABgQEKAAHdAQFknwYAAgIBAAECBQADAgEABAIBAAECDQABHAOzBwFkAwAB3QEBzgEKswcBHA0AArMHAdsBAwAB3QEBAASzBwEdA7MHAR0BZA4AAR0BswcB2wEDAAHdAQGzBwEdCLMHAWQOAAOzBwEcAQABIguzBw4AARwCBAEcAQQBIgIcAgQCHAIiAgQBHAEEASIMAAGBAQHPAQIAAdEMDwABgQELAAJkoAYAAgIFAAECAQABAgIABQIBAAECCwAEswcB2wEDAAFkDLMHDAABswcBAAEdAdsBAwABZAGzBwEAA7MHAQABHQSzBwFkDAABHAEAAbMHAdsBAwAB3QEBswcBAAEcArMHAQABHASzBw0AAbMHAQABHAGzBwEcAQABIgGzBwEcAQABIgGzBwEiAQAEswcBIgwAAYEBAyIBBAIcASIDHAQiARwBIgEEAhwBgQELAAGBAQFkEgABgQGrBgABAgcAAgIBAAcCAQACAgsAAYgBAbMHARwBswcBiAEDAAGIAQGzBwEcAbMHAYgBAbMHARwBswcBiAEDswcBiAELAAGIAQMAAYgBAwABgQECAAHcAQGIAQHcAQIAAYgBA7MHAYcBCwABgQEDAAGBAQMAAYEBAwABgQEB3AECAAGIAQOzBwGHAQsAAYEBAwABgQEDAAGIAQMAAYEBAwABgQEDswcBgQELAAGGAQGBAQEAAYcBAYYBAYEBAQABgQEBhgEBgQEBAAGBAQGGAQGBAQEAAYEBAYYBASIBHAEiAYYBCwABgQEBhwEBgQEEhwEIgQEChwEDAAGBAbsGAAECAQACAhwABbMHFwAB3AEEAAOzBxgAAdwBBAADswccAAHdAQKzBwEiHAABhwEDIgGBARsAAYcBAwABgQG8BgABAgEAAgIbAAEcA7MHARwcAAHcAQGzBwHbAR0AAdwBAbMHHgAB3AEBswceAAEiAQQBHBwAAYcBAwABgQG7BgAFAhsABbMHAdsBGwADswcB2wEcAAOzBwHbARwAARwBswcBHRwAAYEBARwBIgEcAYcBGwABhwEDAAGBAbsGAAMCHQABhwEDswcBiAEB2wEaAAGHAQOzBwGIAQHbARoAAYcBA7MHAYcBGwABiAEDswcBhwEbAAGGAQIcAQQBhgEbAAGBAQMAAYEBuwYAAgIeAAWzBxwAArMHAR0dAAEcArMHHQABHAGzBwEcHAABgQEDHAGBARsAAYEBAwABgQG8BgABAgEAAgIbAAEcA7MHARwdAAGzBx8AAbMHHwABswceAAEiAhwcAAGBAQMAAYEBuwYAAQIDAAECGAABZAIABLMHAR0bAAFkA7MHHAAB3gECswcBIhwAAd4BA7MHHAABgQECHAEiAYEBGwABgQEDAAGBAbsGAAICAQABAhkAA2QBiAEDswcBiAEZAAJkAYgBA7MHAYEBGgAB3QEBgQEDswcBgQEaAAHdAQGBAQOzBwGBARsAAYYBAwQBhgEbAAGBAQMAAYEBGwABgQEfAAGBAR8AAYcBHwABhwEfAAGHAZcFAAQCAQABAgEABAIBAAECEwABIgGzBwIcCLMHAR0WAAMcBbMHAR0YAAEiARwBIgEcBLMHGgAB3QEBHASzBxwAAhwBBAEcAYEBHwABgQF7AAGHAR8AAYcBlwUAAQIBAAQCAQABAgIAAwITAAEiArMHARwIswcBHBUAAhwHswcZAAEiAhwEswcbAAEiARwDswcBIhwAAxwBIh4AAdEMAQABgQGbAQABhwGZBQABAgEAAQICAAECAQAEAhQAAhwBAAmzBxUAARwBAAEcBbMHAWQBswcYAAEiAbMHARwCswcBIgEAAbMHGgABIgKzBwEcAQABIhwAAxwBIgGBAR8AAYEBewABgQEfAAGBAaAFAAECAgABLhsAAYgBAbMHAWQBswcBiAEbAAGIAQFkAQABZAGIARsAAYcBAWQCAAGIARsAAYcBAWQCAAGBARsAAYEBAYcBAQABgQEBhgEbAAGBAQKHAQFkAYEBGwABgQEDAAFkGwABgQEfAAGBAR8AAYEBHwABgQG/BQABZAIAAmR9AAFkHwABZN8GAAFkzGcA")
          }]),
          ruinStoneMedium5: Dw("ruinStoneMedium5", {
            x: 16,
            y: 24,
            z: 18
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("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")
          }]),
          ruinStoneMedium6: Dw("ruinStoneMedium6", {
            x: 21,
            y: 15,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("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")
          }]),
          ruinStoneMedium7: Dw("ruinStoneMedium7", {
            x: 16,
            y: 23,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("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")
          }]),
          ruinStoneMedium8: Dw("ruinStoneMedium8", {
            x: 14,
            y: 18,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("JAACZN4HAAMCHQABIgGBAQEiHwABgQG7BwABAgEAAwIaAAGBAQUiAYEBHAABIgEEASIeAAGWAZsHAAQCAQABAhkAAWQHIhkAAYgBASIBBAEiAgQBgQEbAAGWAQHRDF0AAbMHHwABswcBAAIcHAABswcBAAIcHAABswcBAAKzBxwAAbMHAQACHRwAAbMHAQACHR4AAh38BAACAgEAAwIZAAGHAQUiAYcBGgABBAIiAQQBIhsAAZYBAQAB3gEB1QgeAAHeAQHWCBwAAbMHAQAB3gEdAAGzBwEAAd4BHQABHQEAAhwcAAEdAQACHBwAAR0BAAKzBxwAAR0BAAIdHAABswcBAAIdHgACHfsEAAcCGAABZAciGQABgQEFIgGBARsAAd0BAhwcAAGzBwEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABswcBAAIdHAABHQEAAh0cAAGzBwEAAh0eAAIdHQAEHBwAAxwdAAIcnAQAAQICAAMCGgABhwEFIgGHARoABSIbAAGzBwEAAhwcAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwBzAEBAAEcugQAAQICAAMCGgAGIhoAAYgBAc4BAyIBBBsAAbMHAcwBAgABlgEbAAEdAdsBHgABHQHbAR4AAR0B2wEeAAGzBwEvArMHHAABHQHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwCAAEcugQAAQIBAAECAQABAhsAAYgBBSIbAAECAyIBBBsAAbMHAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHNoEAAICAQABAgEAAQIaAAYiGgABgQEFIhwAAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAEdAd0BArMHHAABHQHdAQKzBxwAAR0B3QECswccAAGzBwHdAQIdHAABHQHdAQIdHAABswcB3QECHR4AAh0dAAQcHgACHL0EAAICGgABZAGBAQUiAYcBGgABBAEiAQQBIgEEGwAB3AEfAAHcAR8AAbMHHwABswcfAAEdAQACHBwAAR0BAAIcHAABHQEAArMHHAABHQEAAh0cAAGzBwEAAh0eAAId/QQABQIZAAciGQABgQEBIgIEASIBBAGIARoAAdwBAQAB0QwBAAGWARsAAdwBHwAB3AEfAAGzBx8AAbMHAQACHBwAAbMHAQACHBwAAbMHAQACswccAAGzBwEAAh0cAAGzBwEAAh0eAAId+wQAAgIBAAMCGgABiAEFIgGIARoAASIBBAMiHAABlgGgBwACAhwAASIBgQEBIgGBAQEiGwABiAEBAAGBAQEAAYEBuZcBAA==")
          }]),
          ruinStoneMedium9: Dw("ruinStoneMedium9", {
            x: 14,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("AgACAh4AA7MHHQABswcBHQGBAR0AARwB4gceAAEdHwACgQEeAAGIAQGBAQGIAR0AAoEBAYgBHQABgQEB4gf+BQACAh0AAbMHARkBEwEAAYEBGwABgQEDAAEcGwABHAMAAYgBGwABiAEDAAGBARsAAR0DAAGBARsAAYEBAhMBAAGBARsAAYEBAcwBHgABiAH/BQACAh0AAbMHARkCEwEAARMBswcZAAGzBwG9BwQAARwZAAGIAQUAAR0ZAAGBAQUAAYgBHwABgQHcBgABAgIAAQIZAAGzBwETARkDEwGBARkAAYEBAgAB0QwCAAGIARkAAeIHBQABgQEfAAGBAfoGAAICAQACAgEAAgIBAAICFAABgQEBGQQTAQACgQEDHAGBARMAARwGAAOBARYAAYEBBgABiAGZBwABzQEKAAECFAABgQECAAETARkGAAGzBxQAAYEBHwABiAEfAAGIAR8AAYEBHwABgQHABgADAh0AAbMHAYEBARMHAAGBARUAAYEBARwIAAEcFQABHAGHAR4AAoEBHgABiAEBgQEfAAGBAcAGAAECBQABAgEAAQIXAAGHAQUAARMBGQGzBxYAAWQBgQEHAAGHARYAAZYBARwfAAGBAf8GAAMCAwADAhcAAYEBARkBEwEAAxMBGQGzBxcAAR0HAAGIARcAAYEBnwcABAICAAMCFwABswcFEwEZARMBswcXAAEdBAAB0QwCAAEcHwABgQGaBwAFAhgAAYcBAgAFEwGHAR4AAaAIARwfAAGBAR8AAYgB9wYAAQICAAICAgACAhcAAYcBAgACEwEZAhMBswccAAGkAQEAAc4BAYEBHwABgQEfAAGBAfcGAAQCAQACAgEAAQIXAAGzBwGHAQOzBwEdAbMHAh0ZAAGBAQMdAocBAR0ZAAGBAQGIAQGBAQLiBwEdARwbAAGBAQGIAQOBAR0AAoEBAYgB+wYAAmQfAAGWAbaXAQA=")
          }]),
          ruinStoneSmall1: Dw("ruinStoneSmall1", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("ghAAAQICAAGzBwEuAR0aAAGHAQMAAYgBHwABiAEfAAGBAR8AAYYBHgAChwEBgQEeAAGHAbsGAAICAbMHAYEBARwCHRkAAocBBQABiAEZAAGHAQUAAYcBHwABhwEfAAGGAR4AAYEBAYgBHwABgQG5BgABswcBzAED6AcBHAGzBxoAAYcB3QcAAR0BHAXoBwEdAQIXAAFkBwABgQF3AAGBAQcAAYcB2AYAARwF6AcBswcBAhYAAWQBiAEDAAHRDAMAAYgBFgABZAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQYAAWQBhwEXAAGBAQcAAYcBtwYAAbMHAR0F6AcBHAGzBxUAAmRIAAFkHwABZBcAAYEBBgABZAGHAR8AAWS4BgACHQPoBwEdAbMHmQEAAYcBBQABgQEBZB4AAWS5BgABAgGzBwEAAR0BHAEdGgABiAECAAHPAQIAAYgBGQABgQEFAAGIARkAAYEBBQABiAEZAAGGAQUAAYYBGQAChwEDAAKBARkAAYcBBQABgQG7BgABswcBAgEdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGHAQGBAdmuAQA=")
          }]),
          ruinStoneSmall2: Dw("ruinStoneSmall2", {
            x: 11,
            y: 8,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("AgACAgGzBwEdAgACAhcAAYgBAbMHAR0DAAGzBwEdAYgBAbMHFgABiAECIgMAARwBIgGIAQGzBxYAAocBBQABIgGBARcAAYYBBwABhgEfAAGBAdYGAAECBgABHQIAAbMHAS4UAAGzBwEcCQABhwEUAAEiAcwBCQABhwEUAAEiCgABgQGUBwABAgEAAR0IAAECFAABHQGzBwkAAYcBFAABswe/BwABswcEAAEd/gcAAbMHAQACHfsHAAMCAc8BAgIBswcZAAGzBwMdAbMHAYgBAmQZAAGzBwEcAiIBiAEdAAEingcAArMHAQACAhkAAbMHAYgBAdEMAgABHQGIAQFkGAABswcBiAEDAAGzBwGBAQFkGQABgQEDAAEiAYcBGgABhgEEAAGHARoAAYcB3wYAArMHAgABswcBAhgAAWQBswcBzQEEAAEiAmQXAAEcBQABswe5BwABAgIAAbMHGgACZAEdBQABswcYAAFkAbMHBQABHBkAASKfBwABswcBAh4AAWQCswceAAGzBwEcurcBAA==")
          }]),
          ruinStoneSmall3: Dw("ruinStoneSmall3", {
            x: 12,
            y: 9,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("BgADAh0AArMHAYgBHQABIgEAAYEBuAcAAQIBAAECAQABAgEdAQABswcYAAGHAQEAArMHAYcBAc0BGgABgQEBAAIiAYgBHQABIgEAAYEBnAcAAQICAAEdAbMHAR0aAAGHAQEcHgABiAEfAAGBAR8AAYYB/wYAAQIBswcCAAGzBxoAAWQBswcfAAEiwAcAAgIEAAECFgACZAKzBwEcBAABhwEBiAEXAAGzBwEiBQABhwG6BwABAgEdAwACAhcAAWQCswcEAAGHAQGzBxcAAWQBIgGzBwUAAbMHGQABIgUAASKYBwABAgHNAQGzBwEdAgABswcXAAJkAYEBARwFAAGzBxgAAYEBBgABIhgAAYgBBgABIhgAAYYBBgABIhgAAocBHwABhwHABgABswcCAAGzBwEdAQIXAAFkAbMHAdEMBQACHRcAASIHAAEiFwABIgcAASKZBwACAgIAAbMHAQIYAAFkArMHARwDAAEcAbMHGAABHAEiBQABswcfAAEimAcAAwIDAAGzBwECGAAChwEBgQEEAAGHARkAAocBBAABiAEfAAGBAR8AAYYB/wYAAS4eAAGIAQGHAV8AAYcB9K4BAA==")
          }]),
          ruinStoneSmall4: Dw("ruinStoneSmall4", {
            x: 9,
            y: 10,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("AgACAh4AASIBHR4AArMHHgABIp4HAAECHwABHQEcHgABIgHRDB4AASKeBwABAgHMAR4AARwBHR8AAbMHRAABZB4AAWQeAAJkuwYAAQIfAAGIAQMAAYgBGwABiAEDAAGIARsAAYEBAwABiAEBZBoAAYEBAwABgQEBZBoAAYYBAYcBAQABgQEBhgEbAAOHAQGBAQGIAR0AAmSgBgABAh8AAR0CZB0AAR0BZB4AASI8AAFkHwACZOAGAAEcAbMHAWQdAAHOAQEiHwABIpwHAAEuAQACAhwAAbMHAh0BHBwAARwBAAGzBx8AASKbzwEA")
          }]),
          ruinStoneSmall5: Dw("ruinStoneSmall5", {
            x: 13,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("JwABZBsAAd4BAwABlgEbAAHeAQYAAWQfAAFkIAABZNcGAAUCAQADAhUAAbMHAYEBAbMHAYEBA7MHAR0DswcVAAGBAQEdAoEBBB0BgQECHBUAAR0BgQEBHQGBAQEdAoEBA4gBARwBZBMAAd0BAYEBAYgBAQADgQEBiAECgQEBiAEBHRQAAd0BAYgBAwABiAEGgQEaAASBAQKIARoAAogBA4EBAYgBGwABgQEBAAGBAQEAAYEB9QUAAgIBAAMCAQAEAhUAAbMHAhUDDwMVAQ8BswcUAAHdAQEdAwABDwMAAc0BAQABHRQAAd0BAYEBBAABFQQAAR0UAAHdAQGBAQUAARUDAAGIARQAAd0BAYgBBgABDwIAAYEBHQACDwGIAR8AAYEBlQYAAQIBAAQCAQACAgEAAQIUAAFkARwCFQMPAhUBDwEVARwVAAGBAQMAARUFAAGBARUAAeIHBAABDwQAAeIHFQABiAEFAAEPAwABiAEcAAEPAgABgQEcAAG9BwEVAQ8BgQEfAAGBAR8AAYEB9QUAAgIBAAICAwABAhcAAR0BDwEVBA8CFQEPAR0VAAEdCQABHRUAAeIHCQAB4gcVAAGBAQkAAR0fAAGBARsABBUBgQEfAAGIAZUGAAcCAQABAhcAAbMHAw8BFQHMAQEPARUBDwEVAbMHFQABgQEBpAEBAAHeAQEAAQkEAAEdFQAB4gcCAAHeAQEAAQkEAAHiBxUAAYEBAgAB3gEBAAEJBAABgQEYAAHeAQEAAQkEAAGBARgAAd4BAQ8CFQEPARUBDwGIAR8AAYEBHwABgQH2BQACAgEAAwIBAAECAQABAhUAAbMHAQ8BFQMPARUBAAEVAQ8BswcVAAEdAQAB3QECAAGgCAQAAYEBFQABgQEBAAHdAQIAAaAIBAABgQEVAAGBAQEAAd0BBwABiAEXAAHdAQcAAYgBFwAB3QEBDwEVBA8BAAGBARkAAdEMAQABzwEDAAGBAZUGAAMCAgAFAhYAAbMHAQ8DFQEPBBUBHBUAAYEBBAABoAgEAAGzBxUAAYEBCQABHRcAAd0BBwABiAEXAAHdAQcAAYEBFwAB3QEBDwIVAg8CAAGIAR8AAYEBHwABgQH1BQABAgIABAICAAECFgABiAEDFQIPARUBAAEVAQ8BHRUAAR0JAAGIARUAAR0JAAGzBx8AAR0YAAHcAQYAAYEBGAAB3AEGAAGIAR8AAYgBlgYAAwIBAAECAwACAhYAAw8BAAEJAwABFQGzBxoAAQkEAAGzBxoAAQkEAAEdHwABHR8AAYEBHwABgQEfAAGBAR8AAYEB9gUAAQIfAAEVBwABFQGzBx8AAR0fAAGIAR8AAYEBHwABgQEfAAGBAb8GAAECHwABgQEfAAGIAR8AAYEBnwcAAQIfAAEdHwABgQG0nwEA")
          }]),
          ruinStoneSmall6: Dw("ruinStoneSmall6", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Sw.b)("JQAB3gEfAAHeAb4HAAECAQABAhwAAWQBswcBhwEBHRwAAZYBAYEBAYgBAYEBHQABgQEB4gcBiAEdAAGBAQHiBwGBAR4AAYgBAYEBHgABgQG9BgABAgMAAQIZAAHdAQGHAQGBAQEAAhQCswceAAGBAQEdHgABgQEBhgEeAAKBARwAARIBGAGBAQGIAR4AAYEBvQYAAgIBAAECGQABgQEBAAEUAhoBFAGBARgAAd4BBgABhwEYAAHeAQYAAYEBHwABgQEcAAEYAhIBgQEeAAHOAQGHAbcGAAICAgABAgEAAQIBAAICFgABswcBhwECAAEaAxQBGgEdFwABhwEB2wEEAAGgCAEAAYcBFwABgQEB2wEGAAGIAR0AAb0HAQABgQEXAAGBAQIAARIBGAESARgBEgGHAdcGAAECAgADAgEAAgIWAAGzBwGIAQEAARoDFAHOAQEUAbMHHAAB2QEBCwHPAQGIARwAAdkBAQsBAAGGARcAAYEBBQABCwEAAYEBFwABiAECAAISAd4EAhIBhwEfAAGHAbYGAAoCFgABswcBhwEDFAEaAxQBswcBZBYAAYcBBQABoAgBAAGBARcAAYcBBwABgQEXAAGBAQcAAYEBFwABgQECAAEYAxIBGAGHAdgGAAcCGQABhwEBGgIUARoBFAGBAR8AAYEBHwABgQEfAAGBARkAAYcBAQABGAESAhgBgQEZAAGHAQIAAdEMAgABgQG6BgACAgEAAQIbAAGHAQGzBwEaARQBGgKzBx4AAYEBAYgBHgABgQEBhgEeAAKBARoAAYcBAhIBGAGBAQGIARoAAYcBAwABgQG9BgACAhwAAWQBswcBhwEBswcBAAFkHQABgQEeAAHiBwGIAR0AAYEBAeIHAYEBHQABgQEBiAEBgQH+BgAC3AEeAALcAR0AA9wBHQAD3AEdAAPcAdmuAQA=")
          }])
        };
        var tw = xw(4778);

        function Mw(ww, dw, xw) {
          const sw = new Ww.d;
          for (const ow of xw) {
            const ww = sw.get(ow.chunkX, ow.chunkY, ow.chunkZ);
            if (!(0, Kw.J)(ww)) throw new Error(`Duplicate chunk at ${ow.chunkX}, ${ow.chunkY}, ${ow.chunkZ}`);
            sw.set(ow.chunkX, ow.chunkY, ow.chunkZ, ow.rle)
          }
          return new Ow.d(ww, {
            x: 0,
            y: 0,
            z: 0
          }, dw, sw)
        }
        const nw = {
            dungeonDraugrLarge1: Mw("dungeonDraugrLarge1", {
              x: 21,
              y: 14,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Sw.b)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Sw.b)("IAAEHBwABxwZAAEdBxwbAAEdHgACHRwAAR0BAAIdHAAEHZwGAAIcHgAGHBoACBwYAAgcGAACfwEfAR0cAAJ/AYEBAR0cAAJ/AYEBAR0cAAJ/AR8dAAMf/QUABRwbAAccGQAIHBgAAxwBHQQcGAADfwEdHAADfwEdHAADfx0AA38dAAIcAR/9BQAGHBoABxwZAAgcGAADHAEdBBwYAAN/AR0cAAN/AR0cAAN/AR0cAAN/HQACHAEf/QUABhwaAAgcGAAIHBgABBwCHQIcGAADfwIAAx0YAAN/AQAEHRgAA38CwgIDHRgAA38FHRkAARwBHx0ABB0cAAHCAgMdHgACHR8AAR0fAAEd3AQABhwaAAgcGAAIHBgACBwYAAJ/AR8DfwEfAR0YAAJ/AYEBA38BgQEBHRgAAn8BgQEDfwGBAQEdGAACfwEfA38BHwEdGAAHHxkAAn8BHwEdHAACfwGBAQEdHAACfwGBAQEdHAABfwG9BwEfAR0cAAMfAR3cBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/GQAHfwEdGAAHfwEdGAACfwEfAxwBHxkAA38BHRwAA38BHRwAAn8BvQcBHRwAAX8CvQcBHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/GQAHfxkAB38BHRgAAX8BvRMFfwEdGAABfwHJEwEfAQACHAEfAR0YAAN/AR0cAAN/AR0cAAN/AR0cAAJ/Ab0HAR0cAAIcAR8BHdwEAAccGQAIHBgACBwYAAccAR0YAAd/GQAHfwEdGAAHfwHCAhgAB38BHRgAAn8BHAMAAR8BHRgAA38dAAN/AR0cAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAHHAEdGAAHfwEdGAAHfwHCAhgAB38BwgIYAAd/GQACfwEcAwABHwEdGAADfx0AA38dAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAIHBgABn8BzgEBHRgAB38BwgIYAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfx0AA38BHRwAA38BHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfwEdHAADfwEdHAADfwEdHgABHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/AR0YAAd/GQACfwEfAQACHAEfGQADfwEdHAADfwEdHAADfwEdHAADfx8AAR/dBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/AR0YAAd/AR0YAAF/Ab0TBX8BwgIYAAF/AckTAR8DHAEfGQADfwHCAhwAA38BHRwAA38dAAN/HwABH90EAAccGQAIHBgACBwYAAgcGAAHfxkAB38ZAAd/AR0YAAd/AcICGAACfwEfAxwBHxkAA38BwgIcAAN/AcICHAADfx0AA38eAAEcAR/dBAAGHBoACBwYAAgcGAAIHBgAAn8BHwN/AR8ZAAJ/AYEBA38BgQEZAAJ/AYEBA38BgQEBHRgAAn8BHwN/AR8BHRgABx8ZAAJ/AR8BHRwAAn8BgQEBHRwAAn8BgQEBHRwAAn8BHx0AAx/dBAAGHBoACBwYAAgcGAAIHBgAA38BAALCAgEdGQADfwEAAR0BwgICHRgAA38FHRgAA38CHRwAARwBHz0AAR0CAAEdHAAEHRwAAR0BwgICHRwABB3cBAAGHBoABxwZAAgcGAAIHBgAA38dAAN/AR0cAAN/AR0cAAN/AR0cAAIcAR/9BQAFHBsABxwZAAgcGAAIHBgAA38BHRwAA38BHRwAA38BwgIcAAN/AcICHAACHAEf/QUAAhweAAYcGgAIHBgACBwYAAJ/AR8BHRwAAn8BgQEBHRwAAX8BvQcBgQEBHRwAAr0HAR8BHRwAAx+dBgAEHBwABxwZAAEcAx0EHBgAAsICAh0cAAEdAcICAh0cAAEdAgABHbxeAA==")
            }]),
            dungeonDraugrMedium1: Mw("dungeonDraugrMedium1", {
              x: 27,
              y: 14,
              z: 27
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Sw.b)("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")
            }]),
            dungeonDraugrSmall1: Mw("dungeonDraugrSmall1", {
              x: 11,
              y: 7,
              z: 11
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Sw.b)("AgAGHBoAAsICBgABHRYAAh0CwgICAAIdAQABHRUABR0BAAMdFwADHQMAAh0BwgIBHRYAAR0FAAEdAsICAR0dAAMdtwYACRwXAAEfB38BHwEdFQABHQGBAQd/AYEBAR0VAAEdAYEBB38BgQEBHRUAAR0BgQEHfwGBAQEdFQABHQGBAQd/AYEBFgABHQUfAhwCHwEdtgYACRwBHRYACX8BHRUAAR0JfwEdFQABHQG9Bwh/AcICFQABHQG9Bwh/AR0VAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYAChwBHRYACX8BHRUAAcICCX8BHRUAAcICCX8BwgIVAAEdAb0HCH8BwgIVAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYABBwDHwMcAR0WAAl/AR0WAAl/FgABwgIJfxYAAR0JfwHCAhYACX8BHRYAAR8BHAYAAR8BHbUGAAQcAx8EHBYABH8B0QwEfxcACX8XAAl/FwAJfxcACX8XAAEfBwABHLYGAAQcAx8EHBUAAR0JfwEdFQABHQl/AR0WAAl/FwAJfxcACX8XAAEfBgACHLYGAAEdCRwBHRUAAR0BzAEIfwHCAhUAAR0JfwEdFQABHQl/FwAJfwEdFgAJfwEdFgABHAQAAxwBHwEdtgYACRwBHRUAAcICCX8BwgIVAAEdCX8WAAEdCX8XAAh/Ab0HAR0WAAl/AR0WAAEfAwAEHAEfAR22BgAJHBYAAR0BHwd/AR8WAAEdAYEBB38BgQEXAAGBAQd/AYEBFwABgQEHfwGBARYAAR0BgQEHfwGBAQEdFQABHQYfARwCHwEdtwYAAx0DHBgABR0FAAEdFQADHQLCAgIAAh0ZAALCAgIABB0cAAIdAcICAR0WAAEdBQABHQLCAhcAAh0FAAMdtq4BAA==")
            }]),
            dungeonMagmaLarge1: Mw("dungeonMagmaLarge1", {
              x: 40,
              y: 23,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Sw.b)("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AdMLAtcDAdMLBdcDAhwFABl/BAAdfwMAHX8CAB9/AQAffwIAHn8CAB5/AgAefwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwYAGn8KABR/xQIAChwG1wMDHATXAwYcAQAJHAHXAwEAAdEDBtMLA9cDBNMLAdcDAQAC1wMLHAHXAxTTCwHXAwocAdcDFNMLAdcDChwB1wMU0wsB1wMLHAbXAwPTCwLXAwHTCwjXAwIcAwAJfwHRDA5/AdEMAn8EABx/BAAcfwQAHn8CAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BgAafwoAB38FAAh/xQIADBwC1wMPHAEAChwB1wMCAAHXAwLTCwzXAw0cAdcDEtMLAdcDCxwB1wMT0wsB1wMLHAHXAxTTCwHXAwscFNcDAhwDABt/BAAcfwQAHH8EAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BQAbfwYAGn8KAAV/CQAGf8UCAB0cAQALHAbXAwUcBdcDDxwB1wMG0wsF1wMF0wsB1wMNHALXAwfTCwPXAwfTCwHXAwwcAdcDEtMLAdcDDRwS1wMDHAMAGn8GABp/BgAafwUAHn8CAB5/AwAdfwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwQAHH8FABt/BgALfwMADH8LAAN/CwAFf8UCAB0cAQANHALXAxwcAtcDAtMLAtcDBRwF1wMQHAHXAwTTCwLXAwMcAtcDA9MLAtcDDhwC1wME0wsG1wME0wsC1wMQHATXAwYcBNcDBRwEAA9/BAAEfwkAEH8CAAV/CAAZfwcAHX8DAB1/AwAdfwMAHX8EABx/BAAcfwQAHH8EABx/BAAcfwUADn8CAAt/BQANfwQACn8GAAp/CAAIfxoAA3/GAgAdHAEALRwC1wMdHATXAwccA9cDEhwF1wMFHATXAyUcBQANfxIADn8SAA9/EQAcfwQAHH8EABx/BAAcfwQAHH8EAA9/AgALfwQAD38DAAp/BQANfwQACn8FAA1/BAAKfwUADH8GAAl/BQAMfwYACX8HAAl/CQAHf+ACAA==")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Sw.b)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Sw.b)("AwAdHAEAnwEcBQAJfwQABBwPAA1/BBwPAA1/BBwPAA1/BBwKfwQAD38DHAp/BAAPfwMcCn8EAA9/AhwBAAp/BQANfwQACn8FAA1/BAAKfwUADX8EAAp/BQANfwQACn8GAAt/BgAJfwYAC38GAAl/BgAKfwcACX8JAAZ/CgAHf+QCABwcAQCfARwGAAF/Ac8BBX8FAAQcDwANfwQcDwANfwQcDwANfwQcCn8FAA1/BBwKfwUADX8EHAp/BQANfwEAAhwBAAp/BQANfwQACn8FAA1/BAAKfwYADH8EAAp/BgALfwUACn8GAAt/BgAJfwcACn8GAAl/CAAIfwcACX8LAAN/DAAEf+YCABwcAgCeARwIAAN/BwAEHBEAC38EHBAADH8EHBAADH8EHAp/BgAMfwQcCn8GAAx/AxwLfwYADH8BAAIcC38HAAt/AwALfwcAC38EAAp/BwALfwQACn8IAAl/BQAKfwgACX8FAAp/CQAHfwcACX8KAAZ/CAAIf4UDABscAgAeHAEAfxwSAAQcEwAHfwIABBwTAAl/BBwSAAp/AxwLfwgACn8DHAt/CAALfwIcC38IAAt/AgALfwgAC38CAAt/CQAKfwIAC38JAAl/AwALfwkACX8DAAt/CgAHfwUACn8LAAN/CQAIfxsAA3+KAwAZHAIAHhwCAH4cLAADfxwACX8XABN/DAAUfwwAFH8MABV/CwAVfwwAFH8MABN/DgAHfwIACX8PAAN/BgAHfxsABH/HAwAdHAIAfhwuAAF/HwAFfxoADn8SAA9/EQAPfxEAD38SAA1/EwANfxQAC38XAAJ/AgADf40EABscAgAeHAIAHhwBAD8cTwAEfxwACX8XAAl/FwAIfxkAB38bAAR/kAUAGhwDAB0cAQAfHAEAHxzAxgEA")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Sw.b)("BRwbAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AA38dAAN/HQADfx0AA38dAAN/HQACfx4AAn8eAAJ/ngMABBwcAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/ngMABBwcAAccGQAHHBkACBwYAAgcGAAIHHgAAX8fAAF/HwACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgABfx8AAX+/AwADHB0ABhwaAAccGQAIHBgACBwYAAgceAABfx8AAX8fAAF/HwABfx8AAX8fAAF/HwABf58EAAEcHwAGHBoABxwZAAgcGAAIHBgACBz4BgAFHBsABxwZAAccGQAIHBgACBz4BgACHB4ABBwcAAYcGgAIHBgACByYBwADHB0ABhwaAAYcGgAHHNnGAQA=")
            }])
          },
          Vw = {
            treeMapleLarge1: {
              schematic: Hw.treeMapleLarge1,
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
              schematic: Hw.treeMapleLarge2,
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
              schematic: Hw.treeSpectralLarge1,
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
              schematic: Hw.treeSpectralLarge2,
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
              schematic: Hw.treePineLarge1,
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
              schematic: Hw.treePineLarge2,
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
              schematic: Hw.treeJungleLarge1,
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
              schematic: Hw.treeJungleLarge2,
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
              schematic: Hw.treePalmLarge1,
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
              schematic: Hw.treePalmLarge2,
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
              schematic: mw.rockSnowLarge1,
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
              schematic: mw.rockSnowLarge2,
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
              schematic: mw.rockSnowLarge3,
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
              schematic: mw.rockJungleLarge1,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 4,
                localZ: 13,
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 16,
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 22,
                localY: 4,
                localZ: 9,
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge2: {
              schematic: mw.rockJungleLarge2,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge3: {
              schematic: mw.rockJungleLarge3,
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
              schematic: mw.rockJungleLarge4,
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
              schematic: mw.rockJungleLarge5,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge6: {
              schematic: mw.rockJungleLarge6,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            ruinSnowSmall1: {
              schematic: Yw.ruinSnowSmall1,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 6,
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 2,
                localZ: 6,
                mobTypeDistribution: new tw.e([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall2: {
              schematic: Yw.ruinSnowSmall2,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 9,
                localZ: 8,
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 2,
                localY: 4,
                localZ: 8,
                mobTypeDistribution: new tw.e([{
                  value: "Frost Golem",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall3: {
              schematic: Yw.ruinSnowSmall3,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 10,
                localY: 7,
                localZ: 5,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 2,
                localZ: 5,
                mobTypeDistribution: new tw.e([{
                  value: "Frost Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall4: {
              schematic: Yw.ruinSnowSmall4,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new tw.e([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium1: {
              schematic: Yw.ruinSnowMedium1,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 4,
                localZ: 21,
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 6,
                localZ: 8,
                mobTypeDistribution: new tw.e([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium2: {
              schematic: Yw.ruinSnowMedium2,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 6,
                localZ: 3,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 6,
                localZ: 13,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 15,
                localY: 2,
                localZ: 8,
                mobTypeDistribution: new tw.e([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge1: {
              schematic: Yw.ruinSnowLarge1,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 21,
                localY: 20,
                localZ: 27,
                qualityDistribution: new tw.e([{
                  value: Kw.g.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 21,
                localY: 20,
                localZ: 14,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge2: {
              schematic: Yw.ruinSnowLarge2,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 27,
                localZ: 2,
                qualityDistribution: new tw.e([{
                  value: Kw.g.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 16,
                localY: 25,
                localZ: 9,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall1: {
              schematic: Yw.ruinStoneSmall1,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 0,
                localZ: 4,
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 6,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall2: {
              schematic: Yw.ruinStoneSmall2,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 1,
                localZ: 4,
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 6,
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall3: {
              schematic: Yw.ruinStoneSmall3,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 0,
                localZ: 4,
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 1,
                localZ: 4,
                mobTypeDistribution: new tw.e([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall4: {
              schematic: Yw.ruinStoneSmall4,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 0,
                localZ: 1,
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 1,
                localY: 2,
                localZ: 2,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall5: {
              schematic: Yw.ruinStoneSmall5,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 7,
                localZ: 7,
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 6,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 7,
                localZ: 5,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall6: {
              schematic: Yw.ruinStoneSmall6,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 8,
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 7,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium1: {
              schematic: Yw.ruinStoneMedium1,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 2,
                localZ: 5,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 9,
                localZ: 13,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium2: {
              schematic: Yw.ruinStoneMedium2,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 16,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 0,
                localZ: 9,
                mobTypeDistribution: new tw.e([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 7,
                localZ: 10,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium3: {
              schematic: Yw.ruinStoneMedium3,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 5,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 6,
                localZ: 25,
                mobTypeDistribution: new tw.e([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium4: {
              schematic: Yw.ruinStoneMedium4,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }])
              }, {
                localX: 3,
                localY: 1,
                localZ: 10,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 6,
                localZ: 19,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium5: {
              schematic: Yw.ruinStoneMedium5,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 4,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium6: {
              schematic: Yw.ruinStoneMedium6,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 3,
                localZ: 20,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 12,
                qualityDistribution: new tw.e([{
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 9,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 16,
                mobTypeDistribution: new tw.e([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium7: {
              schematic: Yw.ruinStoneMedium7,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 18,
                localZ: 9,
                qualityDistribution: new tw.e([{
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 5,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium8: {
              schematic: Yw.ruinStoneMedium8,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 6,
                localY: 14,
                localZ: 4,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 2,
                localZ: 2,
                qualityDistribution: new tw.e([{
                  value: Kw.g.RARE,
                  weight: 1
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new tw.e([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium9: {
              schematic: Yw.ruinStoneMedium9,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 2,
                localZ: 11,
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 1,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 2,
                localZ: 3,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 2,
                localZ: 9,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium10: {
              schematic: Yw.ruinStoneMedium10,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 11,
                localZ: 13,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 23,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 19,
                localZ: 23,
                qualityDistribution: new tw.e([{
                  value: Kw.g.RARE,
                  weight: 1
                }, {
                  value: Kw.g.EPIC,
                  weight: 2
                }, {
                  value: Kw.g.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 15,
                localZ: 23,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 20,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 3,
                localZ: 2,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium11: {
              schematic: Yw.ruinStoneMedium11,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 11,
                localZ: 14,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 14,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 16,
                localZ: 15,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 1,
                localZ: 14,
                mobTypeDistribution: new tw.e([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge1: {
              schematic: Yw.ruinStoneLarge1,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 13,
                localZ: 11,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 22,
                localZ: 19,
                qualityDistribution: new tw.e([{
                  value: Kw.g.RARE,
                  weight: 1
                }, {
                  value: Kw.g.EPIC,
                  weight: 2
                }, {
                  value: Kw.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 18,
                qualityDistribution: new tw.e([{
                  value: Kw.g.RARE,
                  weight: 1
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 22,
                localZ: 17,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 14,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 16,
                localZ: 14,
                mobTypeDistribution: new tw.e([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge2: {
              schematic: Yw.ruinStoneLarge2,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 13,
                localZ: 21,
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 22,
                localZ: 22,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 23,
                localZ: 30,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 20,
                qualityDistribution: new tw.e([{
                  value: Kw.g.EPIC,
                  weight: 1
                }, {
                  value: Kw.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 11,
                localZ: 26,
                qualityDistribution: new tw.e([{
                  value: Kw.g.RARE,
                  weight: 1
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 25,
                localZ: 26,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 16,
                localZ: 24,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 2,
                localZ: 26,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 7,
                localZ: 8,
                mobTypeDistribution: new tw.e([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge3: {
              schematic: Yw.ruinStoneLarge3,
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
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 24,
                localZ: 31,
                qualityDistribution: new tw.e([{
                  value: Kw.g.EPIC,
                  weight: 1
                }, {
                  value: Kw.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 13,
                localZ: 5,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 15,
                localZ: 20,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 1,
                localZ: 22,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 32,
                localY: 2,
                localZ: 23,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 17,
                localY: 2,
                localZ: 13,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 30,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 15,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 25,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 24,
                localZ: 31,
                mobTypeDistribution: new tw.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            dungeonDraugrSmall1: {
              schematic: nw.dungeonDraugrSmall1,
              groundingPoints: "centre",
              groundingRadius: 4,
              clearingRadiusSquared: 0,
              undergroundYInterval: {
                Dd: -15,
                bd: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 7,
                localY: 1,
                localZ: 1,
                qualityDistribution: new tw.e([{
                  value: Kw.g.COMMON,
                  weight: 1
                }, {
                  value: Kw.g.UNCOMMON,
                  weight: 2
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new tw.e([{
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
              schematic: nw.dungeonDraugrMedium1,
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
                Dd: -40,
                bd: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 1,
                localZ: 8,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 1,
                localZ: 18,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 13,
                localY: 1,
                localZ: 13,
                mobTypeDistribution: new tw.e([{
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
              schematic: nw.dungeonDraugrLarge1,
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
                Dd: -60,
                bd: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 1,
                localY: 4,
                localZ: 30,
                qualityDistribution: new tw.e([{
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }, {
                  value: Kw.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 1,
                qualityDistribution: new tw.e([{
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }, {
                  value: Kw.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 4,
                localZ: 9,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 38,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 2
                }, {
                  value: Kw.g.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 10,
                localY: 4,
                localZ: 9,
                mobTypeDistribution: new tw.e([{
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
                mobTypeDistribution: new tw.e([{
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
              schematic: nw.dungeonMagmaLarge1,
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
                Dd: -70,
                bd: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 6,
                localZ: 32,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 33,
                localY: 6,
                localZ: 7,
                qualityDistribution: new tw.e([{
                  value: Kw.g.UNCOMMON,
                  weight: 1
                }, {
                  value: Kw.g.RARE,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 6,
                localZ: 20,
                qualityDistribution: new tw.e([{
                  value: Kw.g.EPIC,
                  weight: 2
                }, {
                  value: Kw.g.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 6,
                localZ: 18,
                qualityDistribution: new tw.e([{
                  value: Kw.g.EPIC,
                  weight: 2
                }, {
                  value: Kw.g.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 12,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new tw.e([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new tw.e([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new tw.e([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new tw.e([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }]
            }
          },
          Iw = [{
            Wd: "ruinStoneSmall1",
            frequency: .15
          }, {
            Wd: "ruinStoneSmall2",
            frequency: .15
          }, {
            Wd: "ruinStoneSmall3",
            frequency: .15
          }, {
            Wd: "ruinStoneSmall4",
            frequency: .15
          }, {
            Wd: "ruinStoneMedium1",
            frequency: .15
          }, {
            Wd: "ruinStoneSmall5",
            frequency: .15
          }, {
            Wd: "ruinStoneSmall6",
            frequency: .15
          }, {
            Wd: "ruinStoneMedium2",
            frequency: .15
          }, {
            Wd: "ruinStoneMedium3",
            frequency: .15
          }, {
            Wd: "ruinStoneMedium4",
            frequency: .15
          }, {
            Wd: "ruinStoneMedium5",
            frequency: .15
          }, {
            Wd: "ruinStoneMedium6",
            frequency: .15
          }, {
            Wd: "ruinStoneMedium7",
            frequency: .15
          }, {
            Wd: "ruinStoneMedium8",
            frequency: .15
          }, {
            Wd: "ruinStoneMedium9",
            frequency: .15
          }, {
            Wd: "ruinStoneMedium10",
            frequency: .15
          }, {
            Wd: "ruinStoneMedium11",
            frequency: .15
          }, {
            Wd: "ruinStoneLarge1",
            frequency: .15
          }, {
            Wd: "ruinStoneLarge2",
            frequency: .15
          }, {
            Wd: "ruinStoneLarge3",
            frequency: .15
          }],
          Nw = [{
            Wd: "treeMapleLarge1",
            frequency: 1
          }, {
            Wd: "treeMapleLarge2",
            frequency: 1.5
          }],
          Pw = {
            ruins: [{
              Wd: "ruinStoneSmall1",
              frequency: .3
            }, {
              Wd: "ruinStoneSmall2",
              frequency: .3
            }, {
              Wd: "ruinStoneSmall3",
              frequency: .3
            }, {
              Wd: "ruinStoneSmall4",
              frequency: .3
            }, {
              Wd: "ruinStoneMedium1",
              frequency: .3
            }, {
              Wd: "ruinStoneSmall5",
              frequency: .3
            }, {
              Wd: "ruinStoneSmall6",
              frequency: .3
            }, {
              Wd: "ruinStoneMedium2",
              frequency: .3
            }, {
              Wd: "ruinStoneMedium3",
              frequency: .3
            }, {
              Wd: "ruinStoneMedium4",
              frequency: .3
            }, {
              Wd: "ruinStoneMedium5",
              frequency: .3
            }, {
              Wd: "ruinStoneMedium6",
              frequency: .3
            }, {
              Wd: "ruinStoneMedium7",
              frequency: .3
            }, {
              Wd: "ruinStoneMedium8",
              frequency: .3
            }, {
              Wd: "ruinStoneMedium9",
              frequency: .3
            }, {
              Wd: "ruinStoneMedium10",
              frequency: .3
            }, {
              Wd: "ruinStoneMedium11",
              frequency: .3
            }, {
              Wd: "ruinStoneLarge1",
              frequency: .3
            }, {
              Wd: "ruinStoneLarge2",
              frequency: .3
            }, {
              Wd: "ruinStoneLarge3",
              frequency: .3
            }],
            trees: [{
              Wd: "treeMapleLarge1",
              frequency: 2
            }, {
              Wd: "treeMapleLarge2",
              frequency: 3
            }]
          },
          yw = {
            ruins: Pw.ruins,
            trees: [{
              Wd: "treePineLarge1",
              frequency: 5
            }, {
              Wd: "treePineLarge2",
              frequency: 5
            }]
          },
          Ew = [{
            Wd: "dungeonDraugrSmall1",
            frequency: 45
          }, {
            Wd: "dungeonDraugrMedium1",
            frequency: 10
          }, {
            Wd: "dungeonDraugrLarge1",
            frequency: 10
          }, {
            Wd: "dungeonMagmaLarge1",
            frequency: 25
          }],
          fw = Iw.map((ww => {
            let {
              Wd: dw
            } = ww;
            return dw
          }));

        function Jw(ww) {
          for (var dw = arguments.length, xw = new Array(dw > 1 ? dw - 1 : 0), sw = 1; sw < dw; sw++) xw[sw - 1] = arguments[sw];
          return pw(ww, xw.flat().map((ww => {
            let {
              Wd: dw,
              frequency: xw
            } = ww;
            return {
              prefab: dw,
              frequency: xw
            }
          })))
        }

        function pw(ww, dw) {
          let xw = 0;
          for (const sw of dw) xw += sw.frequency;
          if (xw > 100) throw new Error(`Total frequency of prefabs exceeds 100: ${xw}`);
          return {
            density: ww,
            frequencyParams: {
              noPrefabFrequency: 100 - xw,
              prefabFrequencies: dw
            }
          }
        }
        class Tw {
          constructor(ww, dw, xw, sw, Kw) {
            let {
              oreGenerator: ow
            } = Kw, Ow = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
            this.minDistanceFromOrigin = 0, this.offsettedHeight = -5, this.topsoilBlockType = void 0, this.lowsoilBlockType = void 0, this.topwaterBlockType = void 0, this.blockMetadata = void 0, this.Ub = void 0, this.treeMinDist = 5, this.hasScatteredLakes = !1, this._heightmapSimplex = void 0, this.worldGenerator = void 0, this.oreGenerator = void 0, this.floraGenerator = void 0, this.maxCactusHeight = 4, this.grassChance = .0225, this.tallGrassChance = .0025, this.cornChance = 0, this.spectralGrassChance = 0, this.pineGrassChance = 0, this.pineFernChance = 0, this.jungleTallGrassChance = 0, this.catnipChance = 0, this.autumnFernChance = 0, this.maxFloraHeight = this.maxCactusHeight, this.flowerPatchDistApart = 35, this.defaultFlowerInsidePatchSpawnChance = .5, this.defaultFlowerPatchRadius = 3, this.poppyChance = 100, this.daisyChance = 100, this.pinkTulipChance = 100, this.cactusChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.bluebellChance = 0, this.alliumChance = 0, this.fallenMapleLeavesChance = 0, this.fallenCherryLeavesChance = 0, this.melonChance = 0, this.watermelonChance = 0, this.pumpkinChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cottonChance = 0, this.chiliPepperChance = 0, this.lavaChiliPepperChance = 0, this.shadowRoseChance = 0, this.fallenPineConeChance = 0, this.mapleTreeChance = 1, this.pineTreeChance = 0, this.plumTreeChance = 0, this.cedarTreeChance = 0, this.aspenTreeChance = 0, this.jungleTreeChance = 0, this.palmTreeChance = 0, this.autumnMapleTreeChance = 0, this.pearTreeChance = 0, this.cherryTreeChance = 0, this.spectralTreeChance = 0, this.mangoTreeChance = 0, this.autumnAspenTreeChance = 0, this.deadTreeChance = 0, this.fallenLogChance = 0, this.waterKept = 1, this.strataDepth = 0, this.maxSurfacePrefabRelief = null, this.key = "base", this.seed = void 0, this.tags = [], this.totalTreeChance = void 0, this.treeChances = void 0, this.prefabDataPerType = void 0, this.Ub = ww, this.blockMetadata = dw, this.seed = sw, this.topsoilBlockType = dw["Grass Block"].id, this.lowsoilBlockType = dw.Dirt.id, this.topwaterBlockType = dw.Water.id, this.worldGenerator = xw, this.oreGenerator = ow;
            const Ww = Math.ceil(xw.prefabSize / 2),
              Sw = {
                [vw.n.SURFACE]: Ow,
                [vw.n.UNDERGROUND]: Jw(vw.m.MEDIUM, Ew)
              };
            this.prefabDataPerType = Object.fromEntries(Object.values(vw.n).filter((ww => Number.isInteger(ww))).map((ww => Number(ww))).map((ww => {
              const dw = Sw[ww];
              if (!dw || 0 === dw.frequencyParams.prefabFrequencies.length) return [ww, null];
              const {
                density: sw,
                frequencyParams: Kw
              } = dw;
              return [ww, {
                density: sw,
                distribution: new tw.e([...Kw.noPrefabFrequency > 0 ? [{
                  weight: Kw.noPrefabFrequency,
                  value: null
                }] : [], ...Kw.prefabFrequencies.map((ww => {
                  let {
                    prefab: dw,
                    frequency: sw
                  } = ww;
                  const Kw = "string" === typeof dw ? {
                      ...Vw[dw],
                      name: dw
                    } : dw,
                    ow = Kw.name;
                  if ("string" !== typeof dw && Object.hasOwn(Vw, ow)) throw new Error(`Prefab definition "${ow}" has a built-in prefab's name`);
                  const vw = Math.floor(Math.sqrt(Kw.clearingRadiusSquared));
                  if (vw > Ww) throw new Error(`Prefab ${ow} has clearing radius ${vw} which is greater than the world generator's prefab radius ${Ww}`);
                  if (Kw.groundingRadius > xw.maxPrefabGroundingRadius) throw new Error(`Prefab ${ow} has grounding radius ${Kw.groundingRadius} which is greater than the world generator's max prefab grounding radius of ${xw.maxPrefabGroundingRadius}`);
                  if ("centre" !== Kw.groundingPoints && 0 === Kw.groundingPoints.length) throw new Error(`Prefab ${ow} has no grounding points`);
                  const Ow = Kw.schematic.dimensions;
                  if (Ow.x > xw.prefabSize || Ow.y > xw.prefabSize || Ow.z > xw.prefabSize) throw new Error(`Prefab ${ow} has dimensions ${JSON.stringify(Ow)} which are too large for the world generator's prefab size of ${xw.prefabSize}`);
                  return {
                    weight: sw,
                    value: {
                      ...Kw,
                      dimensionX: Ow.x,
                      dimensionY: Ow.y,
                      dimensionZ: Ow.z
                    }
                  }
                }))])
              }]
            })))
          }
          init() {
            this.floraGenerator = new ow.c(this.blockMetadata, this.Ub, `${this.seed}flora`, this.grassChance, this.tallGrassChance, this.cornChance, this.spectralGrassChance, this.pineGrassChance, this.pineFernChance, this.jungleTallGrassChance, this.catnipChance, this.autumnFernChance, {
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
              treeType: Kw.u.Maple,
              chance: this.mapleTreeChance
            }, {
              treeType: Kw.u.Pine,
              chance: this.pineTreeChance
            }, {
              treeType: Kw.u.Plum,
              chance: this.plumTreeChance
            }, {
              treeType: Kw.u.Cedar,
              chance: this.cedarTreeChance
            }, {
              treeType: Kw.u.Aspen,
              chance: this.aspenTreeChance
            }, {
              treeType: Kw.u.Jungle,
              chance: this.jungleTreeChance
            }, {
              treeType: Kw.u.Palm,
              chance: this.palmTreeChance
            }, {
              treeType: Kw.u.AutumnMaple,
              chance: this.autumnMapleTreeChance
            }, {
              treeType: Kw.u.Pear,
              chance: this.pearTreeChance
            }, {
              treeType: Kw.u.Cherry,
              chance: this.cherryTreeChance
            }, {
              treeType: Kw.u.Spectral,
              chance: this.spectralTreeChance
            }, {
              treeType: Kw.u.Mango,
              chance: this.mangoTreeChance
            }, {
              treeType: Kw.u.AutumnAspen,
              chance: this.autumnAspenTreeChance
            }, {
              treeType: Kw.u.Dead,
              chance: this.deadTreeChance
            }, {
              treeType: Kw.u.FallenLog,
              chance: this.fallenLogChance
            }], this.totalTreeChance = 0;
            for (const {
                chance: ww
              }
              of this.treeChances) this.totalTreeChance += ww
          }
          xzId(ww, dw) {
            return `${ww}|${dw}`
          }
          getHeightmapVal(ww, dw) {
            return this.offsettedHeight + this._heightmapSimplex.getOctaves(ww, dw)
          }
          carveGround(ww, dw, xw) {
            return null
          }
          getTopsoilBlock(ww, dw, xw) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(ww, dw, xw, sw) {
            return this.lowsoilBlockType
          }
          getStrataBlock(ww, dw, xw, sw) {
            return 0
          }
          wastelandTables() {
            return null
          }
          getDryBedBlock(ww, dw, xw) {
            return this.getTopsoilBlock(ww, dw, xw)
          }
          getTotalTreeChance() {
            return this.totalTreeChance
          }
          hasPrefabs(ww, dw) {
            const xw = this.prefabDataPerType[ww];
            return null !== xw && xw.density === dw
          }
          canPlaceSurfacePrefab(ww, dw) {
            return !0
          }
          allowsPrefab(ww, dw, xw, sw, Kw) {
            return !0
          }
          getRandomPrefab(ww, dw, xw) {
            const sw = this.prefabDataPerType[dw];
            return null === sw || sw.density !== xw ? null : sw.distribution.sample(ww)
          }
        }
        class Uw extends Tw {
          constructor(ww, dw, xw, Kw, ow) {
            super(ww, dw, xw, `${Kw}Desert`, ow, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null), this.key = "desert", this.grassChance = 0, this.tallGrassChance = 0, this.cactusChance = 6e-4, this.flowerPatchDistApart = 200, this.chiliPepperChance = 30, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.treeMinDist = null, this.topsoilBlockType = dw.Sand.id, this.lowsoilBlockType = dw.Sand.id, this._heightmapSimplex = new sw.j([{
              amplitude: 2,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${Kw}DesertBiomeHeightMap`)
          }
        }
        class iw extends Uw {
          constructor() {
            super(...arguments), this.key = "manyCactusDesert", this.cactusChance = .05
          }
        }
        class aw extends Uw {
          constructor(ww, dw, xw, ow, Ow) {
            super(ww, dw, xw, ow, Ow, Jw(vw.m.VERY_HIGH, [{
              Wd: "treePalmLarge1",
              frequency: 45
            }, {
              Wd: "treePalmLarge2",
              frequency: 45
            }])), this.key = "oasis", this.hasScatteredLakes = !0, this.maxPrefabDistFromLakeEdge = 18, this.tags.push(Kw.d.OASIS), this._heightmapSimplex = new sw.j([{
              amplitude: 1,
              frequency: 1 / 90
            }, {
              amplitude: .5,
              frequency: 1 / 35
            }], `${ow}OasisBiomeHeightMap`)
          }
          canPlaceSurfacePrefab(ww, dw) {
            return !(this.worldGenerator.getDistToLakeEdge(ww, dw, this.maxPrefabDistFromLakeEdge) > this.maxPrefabDistFromLakeEdge)
          }
        }
        class Aw extends Uw {
          constructor(ww, dw, xw, sw, Kw) {
            super(ww, dw, xw, `${sw}RedDesert`, Kw), this.key = "redDesert", this.chiliPepperChance = 30, this.lavaChiliPepperChance = 30, this.topsoilBlockType = dw["Red Sand"].id, this.lowsoilBlockType = dw["Red Sand"].id
          }
        }
        class jw extends Tw {
          constructor(ww, dw, xw, ow, Ow) {
            super(ww, dw, xw, `${ow}Plains`, Ow, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Jw(vw.m.MEDIUM, Iw, Nw)), this.key = "plains", this.grassChance = .162, this.tallGrassChance = .016, this.flowerPatchDistApart = 20, this.forgetMeNotChance = 100, this.whiteTulipChance = 100, this.orangeTulipChance = 100, this.redTulipChance = 100, this.dandelionChance = 100, this.alliumChance = 100, this.watermelonChance = 20, this.cottonChance = 30, this.tags.push(Kw.d.PLAINS), this.topsoilBlockType = dw["Grass Block"].id, this.lowsoilBlockType = dw.Dirt.id, this.treeMinDist = 75, this._heightmapSimplex = new sw.j([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${ow}PlainsBiomeHeightMap`)
          }
        }
        class hw extends jw {
          constructor() {
            super(...arguments), this.key = "tallGrassPlains", this.grassChance = .06, this.tallGrassChance = .12
          }
        }
        class qw extends jw {
          constructor(ww, dw, xw, sw, Kw) {
            super(ww, dw, xw, sw, Kw, Jw(vw.m.MEDIUM, [{
              Wd: "treeMapleLarge1",
              frequency: 6
            }, {
              Wd: "treeMapleLarge2",
              frequency: 9
            }])), this.key = "meadowPlains", this.grassChance = .12, this.tallGrassChance = .24, this.cornChance = 25e-5, this.flowerPatchDistApart = 5
          }
        }
        class uw extends jw {
          constructor(ww, dw, xw, sw, Kw) {
            super(ww, dw, xw, sw, Kw, Jw(vw.m.MEDIUM, Nw)), this.key = "snowyPlains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 9e-4, this.tallGrassChance = 1e-4, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 10, this.cottonChance = 0, this.topsoilBlockType = dw.Snow.id, this.topwaterBlockType = dw.Ice.id
          }
        }
        class rw extends Tw {
          constructor(ww, dw, xw, Kw, ow) {
            super(ww, dw, xw, `${Kw}Forest`, ow, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Jw(vw.m.MEDIUM, Pw.ruins, Pw.trees)), this.key = "forest", this.mapleTreeChance = 15, this.aspenTreeChance = 1, this.flowerPatchDistApart = 28, this.redMushroomChance = 8, this.brownMushroomChance = 8, this.fatRedMushroomChance = 8, this.fatBrownMushroomChance = 8, this.melonChance = 30, this.topsoilBlockType = dw["Grass Block"].id, this.lowsoilBlockType = dw.Dirt.id, this.treeMinDist = 6, this._heightmapSimplex = new sw.j([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${Kw}ForestBiomeHeightMap`)
          }
        }
        class lw extends rw {
          constructor() {
            super(...arguments), this.key = "plumForest", this.pumpkinChance = 30, this.melonChance = 0, this.aspenTreeChance = 0, this.plumTreeChance = 1
          }
        }
        class kw extends rw {
          constructor() {
            super(...arguments), this.key = "pearForest", this.melonChance = 30, this.aspenTreeChance = 0, this.pearTreeChance = 1
          }
        }
        class Qw extends rw {
          constructor(ww, dw, xw, sw, ow) {
            super(ww, dw, xw, sw, ow, Jw(vw.m.MEDIUM, Pw.ruins)), this.key = "autumnForest", this.flowerPatchDistApart = 13, this.fallenMapleLeavesChance = 800, this.pumpkinChance = 30, this.melonChance = 0, this.autumnFernChance = .01, this.autumnMapleTreeChance = 15, this.autumnAspenTreeChance = 1, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.tags.push(Kw.d.AUTUMN)
          }
        }
        class Rw extends rw {
          constructor(ww, dw, xw, sw, Kw) {
            super(ww, dw, xw, sw, Kw, Jw(vw.m.HIGH, [{
              Wd: "treeJungleLarge1",
              frequency: 20
            }, {
              Wd: "treeJungleLarge2",
              frequency: 20
            }, {
              Wd: "rockJungleLarge1",
              frequency: 8
            }, {
              Wd: "rockJungleLarge2",
              frequency: 8
            }, {
              Wd: "rockJungleLarge3",
              frequency: 8
            }, {
              Wd: "rockJungleLarge4",
              frequency: 8
            }, {
              Wd: "rockJungleLarge5",
              frequency: 8
            }, {
              Wd: "rockJungleLarge6",
              frequency: 8
            }])), this.key = "jungleForest", this.minDistanceFromOrigin = 200, this.grassChance = .01, this.tallGrassChance = .02, this.jungleTallGrassChance = .04, this.catnipChance = .02, this.flowerPatchDistApart = 12, this.melonChance = 0, this.fatRedMushroomChance = 12, this.fatBrownMushroomChance = 12, this.aspenTreeChance = 0, this.mapleTreeChance = 0, this.jungleTreeChance = 10, this.palmTreeChance = 2, this.mangoTreeChance = 2, this.topsoilBlockType = dw["Jungle Grass Block"].id
          }
        }
        class zw extends rw {
          constructor(ww, dw, xw, sw, Kw) {
            super(ww, dw, xw, sw, Kw, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Jw(vw.m.MEDIUM, yw.ruins, yw.trees)), this.key = "pineForest", this.minDistanceFromOrigin = 200, this.grassChance = 0, this.tallGrassChance = 0, this.pineGrassChance = .02, this.pineFernChance = .01, this.flowerPatchDistApart = 15, this.melonChance = 0, this.fallenPineConeChance = 250, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.pineTreeChance = 15, this.cedarTreeChance = 1, this.cranberryChance = 1, this.topsoilBlockType = dw["Pine Grass Block"].id
          }
        }
        class ew extends zw {
          constructor(ww, dw, xw, sw, Kw) {
            super(ww, dw, xw, sw, Kw), this.key = "snowyPineForest", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cranberryChance = 10, this.fallenPineConeChance = 5, this.pineGrassChance = .004, this.pineFernChance = .001, this.topsoilBlockType = dw.Snow.id, this.topwaterBlockType = dw.Ice.id
          }
        }
        class Gw extends rw {
          constructor(ww, dw, xw, sw, Kw) {
            super(ww, dw, xw, `${sw}Blue`, Kw), this.key = "bluebellForest", this.bluebellChance = 10, this.melonChance = 0, this.flowerPatchDistApart = 12, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class Fw extends rw {
          constructor(ww, dw, xw, sw, Kw) {
            super(ww, dw, xw, sw, Kw, Jw(vw.m.MEDIUM, Pw.trees)), this.key = "cherryForest", this.mapleTreeChance = 1, this.aspenTreeChance = 1, this.cherryTreeChance = 15, this.flowerPatchDistApart = 12, this.defaultFlowerInsidePatchSpawnChance = .4, this.defaultFlowerPatchRadius = 10, this.fallenCherryLeavesChance = 500, this.melonChance = 0, this.poppyChance = 0, this.daisyChance = 50, this.pinkTulipChance = 150, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class Zw extends Tw {
          constructor(ww, dw, xw, Kw, ow) {
            super(ww, dw, xw, `${Kw}RollingHills`, ow), this.key = "rollingHills", this.riceChance = 30, this.topsoilBlockType = dw["Grass Block"].id, this.treeMinDist = 25, this.offsettedHeight = 20, this._heightmapSimplex = new sw.j([{
              amplitude: 20,
              frequency: .005
            }, {
              amplitude: 4,
              frequency: 1 / 70
            }], `${Kw}RollingHillsBiomeHeightMap`)
          }
        }
        class Xw extends Tw {
          constructor(ww, dw, xw, Kw, ow) {
            super(ww, dw, xw, `${Kw}SnowyMountains`, ow), this.key = "snowyMountains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.ridgedNoiseAmplitude = void 0, this.ridgedNoiseOctave1 = void 0, this.ridgedNoiseOctave2 = void 0, this.nonRidgedNoise = void 0, this.treeMinDist = 50, this.offsettedHeight = 0, this.ridgedNoiseOctave1 = new sw.j([{
              amplitude: 80,
              frequency: .005
            }], `${Kw}SnowyMountainsBiomeRidgedNoise`), this.ridgedNoiseOctave2 = new sw.j([{
              amplitude: 20,
              frequency: 1 / 120
            }], `${Kw}SnowyMountainsBiomeRidgedNoiseOctave2`), this.nonRidgedNoise = new sw.j([{
              amplitude: 8,
              frequency: 1 / 120
            }], `${Kw}SnowyMountainsBiomeNonRidgedNoise`), this.ridgedNoiseAmplitude = (0, sw.y)(this.ridgedNoiseOctave1) + (0, sw.y)(this.ridgedNoiseOctave2)
          }
          getHeightmapVal(ww, dw) {
            const xw = this.ridgedNoiseAmplitude - Math.abs(this.ridgedNoiseOctave1.getOctaves(ww, dw)) - Math.abs(this.ridgedNoiseOctave2.getOctaves(ww, dw));
            return this.offsettedHeight + xw + this.nonRidgedNoise.getOctaves(ww, dw)
          }
          getTopsoilBlock(ww, dw, xw) {
            return dw > 80 ? this.blockMetadata.Snow.id : dw > 60 ? this.blockMetadata.Stone.id : this.blockMetadata["Grass Block"].id
          }
          getLowsoilBlockType(ww, dw, xw, sw) {
            return dw > 85 && dw >= sw - 2 ? this.blockMetadata.Snow.id : dw > 57 ? this.blockMetadata.Stone.id : dw > 53 ? this.blockMetadata["Rocky Dirt"].id : this.blockMetadata.Dirt.id
          }
        }
        class Bw extends jw {
          constructor(ww, dw, xw, Kw, ow) {
            super(ww, dw, xw, Kw, ow, Jw(vw.m.HIGH, [{
              Wd: "treeSpectralLarge1",
              frequency: 4
            }, {
              Wd: "treeSpectralLarge2",
              frequency: 4
            }, {
              Wd: "rockSnowLarge1",
              frequency: 18
            }, {
              Wd: "rockSnowLarge2",
              frequency: 18
            }, {
              Wd: "rockSnowLarge3",
              frequency: 18
            }, {
              Wd: "ruinSnowSmall1",
              frequency: 4
            }, {
              Wd: "ruinSnowSmall2",
              frequency: 4
            }, {
              Wd: "ruinSnowSmall3",
              frequency: 4
            }, {
              Wd: "ruinSnowSmall4",
              frequency: 4
            }, {
              Wd: "ruinSnowMedium1",
              frequency: 4
            }, {
              Wd: "ruinSnowMedium2",
              frequency: 4
            }, {
              Wd: "ruinSnowLarge1",
              frequency: 3
            }, {
              Wd: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsPlains", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .02, this.spectralTreeChance = 1, this.shadowRoseChance = 8, this.topsoilBlockType = dw["Packed Snow"].id, this.lowsoilBlockType = dw.Snow.id, this.topwaterBlockType = dw.Ice.id, this._heightmapSimplex = new sw.j([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${Kw}FrozenBadlandsPlainsHeightMap`)
          }
        }
        class Lw extends rw {
          constructor(ww, dw, xw, Kw, ow) {
            super(ww, dw, xw, Kw, ow, Jw(vw.m.HIGH, [{
              Wd: "treeSpectralLarge1",
              frequency: 8
            }, {
              Wd: "treeSpectralLarge2",
              frequency: 8
            }, {
              Wd: "rockSnowLarge1",
              frequency: 4
            }, {
              Wd: "rockSnowLarge2",
              frequency: 4
            }, {
              Wd: "rockSnowLarge3",
              frequency: 4
            }, {
              Wd: "ruinSnowSmall1",
              frequency: 6
            }, {
              Wd: "ruinSnowSmall2",
              frequency: 6
            }, {
              Wd: "ruinSnowSmall3",
              frequency: 6
            }, {
              Wd: "ruinSnowSmall4",
              frequency: 6
            }, {
              Wd: "ruinSnowMedium1",
              frequency: 4
            }, {
              Wd: "ruinSnowMedium2",
              frequency: 4
            }, {
              Wd: "ruinSnowLarge1",
              frequency: 3
            }, {
              Wd: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsForest", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.melonChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.brownMushroomChance = 0, this.fatBrownMushroomChance = 0, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .08, this.spectralTreeChance = 8, this.shadowRoseChance = 8, this.topsoilBlockType = dw["Packed Snow"].id, this.lowsoilBlockType = dw.Snow.id, this.topwaterBlockType = dw.Ice.id, this.treeMinDist = 7, this._heightmapSimplex = new sw.j([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${Kw}FrozenBadlandsForestHeightMap`)
          }
        }
        class gw extends Tw {
          constructor(ww, dw, xw, ow, vw, Ow) {
            super(ww, dw, xw, `${ow}Custom_${Ow.ld}_${Ow.kd}`, vw), this.key = "custom", this.grassChance = 0, this.tallGrassChance = 0, this.mapleTreeChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.flowerPatchDistApart = null, this.treeMinDist = null, this.topsoilBlockType = (0, Kw.D)(Ow.ld, dw), this.lowsoilBlockType = (0, Kw.D)(Ow.kd, dw), this._heightmapSimplex = new sw.j([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${ow}CustomBiomeHeightMap`)
          }
        }
      },
      66558: (ww, dw, xw) => {
        xw.d(dw, {
          e: () => Cw,
          h: () => Yw,
          i: () => Dw,
          m: () => bw
        });
        var sw = xw(66503),
          Kw = xw(66514),
          ow = xw(66436),
          vw = xw(476),
          Ow = xw(66431),
          Ww = xw(4778),
          Sw = xw(66498);
        class Cw {
          constructor(ww, dw, xw, Kw, vw, Ww) {
            this.biomePointGen = void 0, this.biomeOffsetSimplex = void 0, this.biomeOffsetBound = void 0, this.veryHighSurfacePrefabCells = new WeakMap, this.baseBiome = void 0, this.biomesTotalFrequency = void 0, this.ud = void 0, this.anyStrata = void 0, this.biomeFrequencies = void 0, this.seed = void 0, this.blockMetadata = void 0, this.Ub = void 0, this.mostRecentlyAccessedPtForBiome = [0, 0], this.mostRecentlyAccessedBiome = void 0, this.biomesByPoint = new Map, this.mostRecentlyAccessedModifierPt = [0, 0], this.mostRecentlyAccessedModifier = void 0, this.lastBiomeOffsetAtX = NaN, this.lastBiomeOffsetAtZ = NaN, this.lastBiomeOffsets = [0, 0], this.lastScatteredLakeCellX = NaN, this.lastScatteredLakeCellZ = NaN, this.lastScatteredLakeCellResult = !1, this.seed = xw, this.blockMetadata = vw, this.Ub = Kw, this.biomePointGen = new Ow.b("biome", 150, !1, !0, xw, 3, Kw), this.biomeOffsetSimplex = new ow.j([{
              amplitude: 1,
              frequency: .2
            }, {
              amplitude: 5,
              frequency: 1 / 70
            }], `${xw}BiomeOffsetSimplex`), this.biomeOffsetBound = Math.ceil((0, ow.y)(this.biomeOffsetSimplex)), this.baseBiome = new sw.l(Kw, vw, ww, xw, {
              oreGenerator: dw
            }), this.baseBiome.init(), this.ud = Ww, this.anyStrata = Ww.some((ww => {
              let {
                biome: dw
              } = ww;
              return dw.strataDepth > 0
            })), this.biomesTotalFrequency = 0, this.biomeFrequencies = new Array(this.ud.length);
            for (let sw = 0; sw < this.ud.length; sw++) {
              const ww = this.ud[sw],
                {
                  biome: dw,
                  frequency: xw,
                  altBiome: Kw
                } = ww;
              if (this.biomeFrequencies[sw] = xw, null !== Kw) {
                if (Kw.init(), Kw.minDistanceFromOrigin > 0) throw new Error(`Alt Biomes cannot have non-zero minDistanceFromOrigin: biomeId = ${sw}`);
                let ww = !1;
                for (let dw = 0; dw < this.ud.length; dw++)
                  if (this.ud[dw].biome === Kw) {
                    ww = !0;
                    break
                  } if (!ww) throw new Error(`Alt Biome not found in list of biomes: biomeId = ${sw}`)
              } else if (dw.minDistanceFromOrigin > 0) throw new Error(`Biome has non-zero minDistanceFromOrigin, but no altBiome: biomeId = ${sw}`);
              this.biomesTotalFrequency += xw, dw.init()
            }
          }
          generate(ww, dw) {
            const [xw, sw] = this.getBiomeOffsets(ww, dw), Kw = this.biomePointGen.getKClosestPointsWithWeights(ww + xw, dw + sw, 60), ow = [];
            for (let vw = 0; vw < Kw.length; vw++) {
              const ww = Kw[vw],
                {
                  biome: dw,
                  biomeId: xw
                } = this.getBiomeForBiomePoint(ww.pt),
                sw = {
                  weight: ww.weight,
                  biome: dw,
                  biomeId: xw,
                  biomeModifiers: null
                };
              0 === vw && (sw.biomeModifiers = this.getBiomeModifiersForBiomePoint(ww.pt)), ow.push(sw)
            }
            return ow
          }
          getBiome(ww, dw) {
            const [xw, sw] = this.getBiomeOffsets(ww, dw), Kw = this.biomePointGen.getClosestPoint(ww + xw, dw + sw);
            return this.getBiomeForBiomePoint(Kw)
          }
          regionMayHaveScatteredLakes(ww, dw) {
            const xw = this.biomePointGen.gridSize;
            if (ww >= this.lastScatteredLakeCellX * xw + this.biomeOffsetBound && ww < (this.lastScatteredLakeCellX + 1) * xw - this.biomeOffsetBound && dw >= this.lastScatteredLakeCellZ * xw + this.biomeOffsetBound && dw < (this.lastScatteredLakeCellZ + 1) * xw - this.biomeOffsetBound) return this.lastScatteredLakeCellResult;
            const [sw, Kw] = this.getBiomeOffsets(ww, dw), ow = ww + sw, vw = dw + Kw, Ow = this.biomePointGen.getCellCoordFromGlobalCoord(ow, vw), Ww = Ow[0], Sw = Ow[1];
            if (Ww === this.lastScatteredLakeCellX && Sw === this.lastScatteredLakeCellZ) return this.lastScatteredLakeCellResult;
            let Cw = !1;
            for (const Hw of this.biomePointGen.getPointsAroundPoint(ow, vw))
              if (this.getBiomeForBiomePoint(Hw).biome.hasScatteredLakes) {
                Cw = !0;
                break
              } return this.lastScatteredLakeCellX = Ww, this.lastScatteredLakeCellZ = Sw, this.lastScatteredLakeCellResult = Cw, Cw
          }
          regionMayHaveVeryHighSurfacePrefabs(ww, dw, xw, sw) {
            const ow = this.biomePointGen.gridSize,
              vw = Math.floor((ww - this.biomeOffsetBound) / ow),
              Ow = Math.floor((dw - this.biomeOffsetBound) / ow),
              Ww = Math.floor((xw + this.biomeOffsetBound) / ow),
              Sw = Math.floor((sw + this.biomeOffsetBound) / ow);
            for (let Cw = vw; Cw <= Ww; Cw++)
              for (let ww = Ow; ww <= Sw; ww++) {
                const dw = this.biomePointGen.getPointsAroundPoint(Cw * ow, ww * ow);
                let xw = this.veryHighSurfacePrefabCells.get(dw);
                if (void 0 === xw) {
                  xw = !1;
                  for (const ww of dw)
                    if (this.getBiomeForBiomePoint(ww).biome.hasPrefabs(Kw.n.SURFACE, Kw.m.VERY_HIGH)) {
                      xw = !0;
                      break
                    } this.veryHighSurfacePrefabCells.set(dw, xw)
                }
                if (xw) return !0
              }
            return !1
          }
          getBiomeOffsets(ww, dw) {
            if (ww === this.lastBiomeOffsetAtX && dw === this.lastBiomeOffsetAtZ) return this.lastBiomeOffsets;
            const xw = Math.floor(this.biomeOffsetSimplex.getOctaves(ww, dw)),
              sw = Math.floor(this.biomeOffsetSimplex.getOctaves(ww + 500, dw + 860));
            return this.lastBiomeOffsetAtX = ww, this.lastBiomeOffsetAtZ = dw, this.lastBiomeOffsets[0] = xw, this.lastBiomeOffsets[1] = sw, this.lastBiomeOffsets
          }
          getBiomeForBiomePoint(ww) {
            if (this.mostRecentlyAccessedBiome && ww[0] === this.mostRecentlyAccessedPtForBiome[0] && ww[1] === this.mostRecentlyAccessedPtForBiome[1]) return this.mostRecentlyAccessedBiome;
            const dw = (0, Sw.h)(ww[0], ww[1]);
            let xw = this.biomesByPoint.get(dw);
            return void 0 === xw && (xw = this.pickBiomeForBiomePoint(ww), this.biomesByPoint.size >= 1024 && this.biomesByPoint.clear(), this.biomesByPoint.set(dw, xw)), this.mostRecentlyAccessedBiome = xw, this.mostRecentlyAccessedPtForBiome[0] = ww[0], this.mostRecentlyAccessedPtForBiome[1] = ww[1], xw
          }
          pickBiomeForBiomePoint(ww) {
            const dw = Math.max(Math.abs(ww[0]), Math.abs(ww[1])),
              xw = new Ww.i(`${ww[0]}|${ww[1]}|${this.seed}`);
            let sw = mw(this.biomeFrequencies, this.biomesTotalFrequency, xw),
              Kw = this.ud[sw].biome;
            if (dw < Kw.minDistanceFromOrigin) {
              Kw = this.ud[sw].altBiome;
              for (let ww = 0; ww < this.ud.length; ww++)
                if (this.ud[ww].biome === Kw) {
                  sw = ww;
                  break
                }
            }
            return {
              biome: Kw,
              biomeId: sw
            }
          }
          getBiomeModifiersForBiomePoint(ww) {
            if (this.mostRecentlyAccessedModifier && ww[0] === this.mostRecentlyAccessedModifierPt[0] && ww[1] === this.mostRecentlyAccessedModifierPt[1]) return this.mostRecentlyAccessedModifier;
            const {
              biomeId: dw
            } = this.getBiomeForBiomePoint(ww), {
              Qd: xw,
              stoneFrequencies: sw,
              stonesTotalFrequency: Kw
            } = this.ud[dw], ow = {
              stoneTypeId: xw[mw(sw, Kw, new Ww.i(`${ww[0]}|${ww[1]}|${this.seed}Modifiers`))].stoneId
            };
            return this.mostRecentlyAccessedModifier = ow, this.mostRecentlyAccessedModifierPt[0] = ww[0], this.mostRecentlyAccessedModifierPt[1] = ww[1], ow
          }
          getBiomeInfoForChunkFill(ww, dw, xw) {
            const sw = {
              biomeIds: new ow.f(this.Ub, [ww, dw]),
              stoneTypeIds: new ow.f(this.Ub, [ww, dw])
            };
            for (let Kw = ww; Kw < ww + this.Ub; Kw++)
              for (let ww = dw; ww < dw + this.Ub; ww++) sw.biomeIds.set(Kw, ww, xw.biomeId(Kw, ww)), sw.stoneTypeIds.set(Kw, ww, xw.stoneTypeId(Kw, ww));
            return sw
          }
          getBiomeFromId(ww) {
            return this.ud[ww].biome
          }
        }

        function Hw(ww) {
          let dw = 0;
          const xw = [];
          for (const sw of ww) dw += sw.frequency, xw.push(sw.frequency);
          return {
            Qd: ww,
            stoneFrequencies: xw,
            stonesTotalFrequency: dw
          }
        }

        function bw(ww) {
          return Hw(function(ww) {
            return [{
              stoneId: ww.Stone.id,
              frequency: 100
            }, {
              stoneId: ww.Andesite.id,
              frequency: 4
            }, {
              stoneId: ww.Diorite.id,
              frequency: 2
            }, {
              stoneId: ww.Granite.id,
              frequency: 1
            }]
          }(ww))
        }

        function mw(ww, dw, xw) {
          const sw = xw.next() * dw;
          let Kw = 0,
            ow = 0;
          for (; Kw <= sw;) Kw += ww[ow], ow++;
          return ow - 1
        }

        function Dw(ww) {
          let {
            Ub: dw,
            blockMetadata: xw,
            worldGenerator: Kw,
            seed: ow,
            biomeOpts: vw
          } = ww;
          const Ow = new sw.r(dw, xw, Kw, ow, vw),
            Ww = new sw.z(dw, xw, Kw, ow, vw),
            Sw = new sw.D(dw, xw, Kw, ow, vw),
            Cw = new sw.Q(dw, xw, Kw, ow, vw),
            Hw = new sw.L(dw, xw, Kw, ow, vw),
            mw = new sw.s(dw, xw, Kw, ow, vw),
            Dw = new sw.N(dw, xw, Kw, ow, vw),
            Yw = new sw.F(dw, xw, Kw, ow, vw),
            tw = new sw.J(dw, xw, Kw, ow, vw),
            Mw = new sw.ab(dw, xw, Kw, ow, vw),
            nw = new sw.y(dw, xw, Kw, ow, vw),
            Vw = new sw.e(dw, xw, Kw, ow, vw),
            Iw = new sw.U(dw, xw, Kw, ow, vw),
            Nw = new sw.Y(dw, xw, Kw, ow, vw),
            Pw = new sw.n(dw, xw, Kw, ow, vw),
            yw = new sw.p(dw, xw, Kw, ow, vw),
            Ew = new sw.db(dw, xw, Kw, ow, vw),
            fw = new sw.fb(dw, xw, Kw, ow, vw),
            Jw = new sw.B(dw, xw, Kw, ow, vw),
            pw = new sw.x(dw, xw, Kw, ow, vw),
            Tw = new sw.v(dw, xw, Kw, ow, vw),
            Uw = bw(xw);
          return [{
            biome: nw,
            frequency: 2,
            altBiome: mw
          }, {
            biome: Ow,
            frequency: 23,
            altBiome: null
          }, {
            biome: Sw,
            frequency: 8,
            altBiome: null
          }, {
            biome: pw,
            frequency: 2,
            altBiome: Hw
          }, {
            biome: Ww,
            frequency: 1,
            altBiome: null
          }, {
            biome: Cw,
            frequency: 4,
            altBiome: null
          }, {
            biome: nw,
            frequency: 6,
            altBiome: mw
          }, {
            biome: Hw,
            frequency: 62,
            altBiome: null
          }, {
            biome: pw,
            frequency: 2,
            altBiome: Hw
          }, {
            biome: Jw,
            frequency: 4,
            altBiome: null
          }, {
            biome: fw,
            frequency: 2,
            altBiome: null
          }, {
            biome: Ew,
            frequency: 4,
            altBiome: null
          }, {
            biome: mw,
            frequency: 16,
            altBiome: null
          }, {
            biome: yw,
            frequency: 4,
            altBiome: null
          }, {
            biome: Yw,
            frequency: 6,
            altBiome: null
          }, {
            biome: Vw,
            frequency: 6,
            altBiome: null
          }, {
            biome: Dw,
            frequency: 24,
            altBiome: null
          }, {
            biome: Tw,
            frequency: 2,
            altBiome: mw
          }, {
            biome: yw,
            frequency: 2,
            altBiome: null
          }, {
            biome: nw,
            frequency: 4,
            altBiome: mw
          }, {
            biome: tw,
            frequency: 12,
            altBiome: mw
          }, {
            biome: Tw,
            frequency: 2,
            altBiome: mw
          }, {
            biome: Mw,
            frequency: 2,
            altBiome: mw
          }, {
            biome: Iw,
            frequency: 32,
            altBiome: null
          }, {
            biome: Nw,
            frequency: 16,
            altBiome: null
          }, {
            biome: Pw,
            frequency: 4,
            altBiome: null
          }].map((ww => ({
            ...ww,
            ...Uw
          })))
        }

        function Yw(ww, dw) {
          let {
            Ub: xw,
            blockMetadata: Kw,
            worldGenerator: ow,
            seed: Ow,
            biomeOpts: Ww
          } = dw;
          if (0 === ww.length) throw new Error("buildCustomBiomes requires at least one custom biome");
          return ww.map((ww => {
            const dw = new sw.q(xw, Kw, ow, Ow, Ww, ww),
              Sw = ww.Qd.map((ww => ({
                stoneId: (0, vw.D)(ww.blockName, Kw),
                frequency: ww.frequency
              })));
            return {
              biome: dw,
              frequency: ww.frequency,
              altBiome: null,
              ...Hw(Sw)
            }
          }))
        }
      },
      66549: (ww, dw, xw) => {
        xw.d(dw, {
          e: () => Mw
        });
        var sw = xw(66514),
          Kw = xw(66436),
          ow = xw(2378),
          vw = xw.n(ow),
          Ow = xw(476),
          Ww = xw(66388),
          Sw = xw.n(Ww),
          Cw = xw(43742),
          Hw = xw(66517),
          bw = xw(66524),
          mw = xw(66533);

        function Dw(ww, dw, xw) {
          const sw = new bw.d;
          for (const Kw of xw) {
            const ww = sw.get(Kw.chunkX, Kw.chunkY, Kw.chunkZ);
            if (!(0, Ow.J)(ww)) throw new Error(`Duplicate chunk at ${Kw.chunkX}, ${Kw.chunkY}, ${Kw.chunkZ}`);
            sw.set(Kw.chunkX, Kw.chunkY, Kw.chunkZ, Kw.rle)
          }
          return new Hw.d(ww, {
            x: 0,
            y: 0,
            z: 0
          }, dw, sw)
        }
        const Yw = {
            platformStone: Dw("platformStone", {
              x: 41,
              y: 14,
              z: 41
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, mw.b)("EAABgQEHHAGBARcAAR8HAAEf1wcAAYEBBxwBgQEXAAGBAQIcASIDHAEiAYEBFwABHwcAAR+1BwADgQEHHAOBARMAA4EBBxwDgQETAAGIAQKBAQEcAiICHAIiA4EBEwABiAECgQEHAAOBARMAA4EBBwADgQETAAMfBwADHxMAAxwHAAMcEwADHAcAAxwTAAMdBwABHAIdFQABHQcAAh3KBQANgQEHHAiBAQQAAYgBAR0BiAEKgQEHHAiBAQQAAR0IgQEBiAEDgQEHHAiBAQQACIEBAYgBAR0DgQEGHAEiB4EBAR0EAAgfAR0BAAOBAQcAA4EBAx8BHQ8AAx8HAAMfEwADHAcAAxwTAAMcBwACHAEdEwABHQIcBwABHQEcAR0TAAEdARwBHQcAAh0VAAIdsgUAAoEBCwIJHAcCAwACgQELAgkcBwIDAAGIAQGBAQsCCRwHAgMAAoEBCgQBAgkcAQIGBAMAAh8B1QgBlgEBAAGWAQQAAZYBA4EBBwADgQEB1QgBAAGWAQcAAdYICAADHwcAAx8B1ggSAAMcBwADHBMAAxwHAAMdEwADHAcAAR0VAAIdARweAAIdsgUAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBCwQBHwkcAR8GBAMAAR8B1QgBlgEIAAHVCAsAAdUIAZYBCAAB1ggJAAHWCAsAAdYIyAYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBCwQBHwkcAR8GBAMAAR8B1QgBlgEIAAGWAQsAAZYBCQAB1gjeBgABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfCRwBHwYEAwABHwGWAQcAAZYB9gYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBCwQBHwkcAR8GBAMAAR8CAAGWAQQAApYBEAAClgHkBgABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfCBwBIgEfBgQDAAEdAQABlgEYAAKWAeMGAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQcEBR8HHAIiBR8CBAMAAR3/BgABgQEHAhMcAgIDAAGBAQcCExwCAgMAAYEBBwITHAICAwABgQEGBAIfCxwCIgQcAh8BBAMAAR8EAAGWAfoGAAGBAQcCExwCAgMAAYEBBwITHAICAwABgQEHAhMcAgIDAAGBAQYEAR8THAEfAQQDAAEfBAAClgH5BgABgQEHAhMcAgIDAAGIAQcCExwCAgMAAYEBBwITHAICAwABgQEGBAEfARwBIhEcAR8BBAMAAR8BlgEDAAGWAQHVCB8AAdYI2AYAAYgBAYEBBwITHAICAgABHQGBAQcCExwCAgIAAYgBAYEBBwITHAICAgACgQEGBAEfARwCIhAcAR8BBAIAA4EBAZYBAwABlgEYAAMfHQADHB0AARwCHR0AAh3+BQACgQEHAhMcAgICAAKBAQcCExwCAgIAAoEBBwITHAICAgACgQEBAgYfARwCIg8cASICHwIAA4EBHQADHx0AAxwdAAIcAR0dAAEdARweAAId3AUABIEBHBwBHwOBARwcAQABHwKBARwcAgACgQEJHAEiDhwEIgIAA4EBHQADHx0AAxwdAAIcAR0dAAEcAh0dAAId3AUAIBwBAB8cAgABIh0cAwABIhgcAyIBHBIABR/pBgAgHAEAHxwCAAEiHRwDAB0cEQACHwMcAh/oBgAgHAEAHxwCAB4cAwAdHBEAAR8FHAEf6AYAIBwBAAEiHhwCAB4cAwAdHBEAAR8CHAEfAhwBH+gGACAcAQABIh4cAgABIh0cAwAdHBEAAR8FHAEf6AYAIBwBAAEiHhwCAAEiHRwDABUcASIHHBEAAh8DHAIf6AYAIBwBAB8cAgAeHAMABhwCIgwcAiIHHBIABR/pBgAEgQEcHAEfA4EBHBwBAAEfAoEBHBwCAAKBAQQcAiIMHAIiBxwBIgIAA4EBHQADHx0AAxwdAAMcHQABHQIcHQACHQEcHgACHb0FAAKBAQcCExwCAgIAAoEBBwITHAICAgACgQEHAhMcAgICAAKBAQECBh8THAIfAgADgQEdAAMfHQADHB0AAxwdAAEdAhweAAEcAR0eAAIdvQUAAoEBBwITHAICAgACgQEHAhMcAgICAAKBAQcCExwCAgIAAoEBBgQBHwEiEhwBHwEEAgADgQEB1QgBlgEbAAMfAdYIHAADHB0AAxwdAAIdARweAAId3gUAAYEBBwITHAICAwABgQEHAhMcAgIDAAGBAQcCExwCAgMAAYEBBgQBHwIiERwBHwEEAwABHwKWARkAAZYB4wYAAYEBBwITHAICAwABiAEHAhMcAgIDAAGBAQcCExwCAgMAAYEBBgQBHwIiERwBHwEEAwABHwQAAZYB+gYAAYEBBwITHAICAwABHQcCExwCAgMAAYEBBwITHAICAwABgQEGBAIfASIQHAIfAQQDAAEfBAAB1QgBlgEeAAHWCNoGAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABiAEMAgkcBwIDAAGBAQcEBR8EHAEiBBwFHwIEAwABHwQAApYB+QYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBCwQBHwQcASIBHAEiAhwBHwYEAwABHwGWAQUAAZYBFAABlgHgBgA=")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, mw.b)("gBgABIEBAYgBGwAEgQEBHRsABIEBAYgBGwABiAEEgQEcAAEdAx/7BgAEAgKBARoABAIBgQEBiAEaAAQCAoEBGgAEBAKBARwAApYBAh/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR0AAZYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHwABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHAAB1QgCAAEfHAAB1gjdBgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAApYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBHRoABQQBgQEfAAEf+gYABQIBgQEaAAUCAYEBGgAFAgGIARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAHVCAEfHgAB1gjbBgAFAgGBARoABQIBiAEaAAUCAYEBGgAFBAGBAR4AAZYBAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgKBARkABQICgQEZAAUCAYEBAR0ZAAUEAYEBAYgBHQADgQEdAAMfHQADHB0AAxwdAAEcAh0dAAId2gUABQICgQEZAAUCAoEBGQAFAgKBARkABB8BAgKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHQEcHgACHboFAAUcBIEBFwAFHAOBAQEfFwAFHAKBAQEfGAAFHAKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHAIdHQACHboFAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAGHAEiGQAGHJoHAAkcFwAHHAEiGAAGHAEiGQAGHJoHAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAHHBkABhyaBwAJHBcACBwYAAYcASIZAAYcmgcACRwXAAgcGAAGHAEiGQADHAIiARyaBwAFHASBARcABRwDgQEBHxcABRwCgQEBHxgAASIBHAIiARwCgQEdAAKBAQGIAR0AAx8dAAMcHQABHQIcHQACHQEcHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAQfAQICgQEdAAOBAR0AAx8dAAMcHQABHQIcHgABHAEdHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAUEAoEBHQADgQEdAAMfHQADHB0AAh0BHB4AAh35BQAFAgEdGgAFAgGIARoABQIBgQEaAAUEAYEBHgAB1QgBHx4AAdYI2wYABQIBiAEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBARoAApYBAwABHfoGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBGgAB1QgBlgEDAAEfGgAB1gjfBgA=")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, mw.b)("AwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwCIgEcAR8GBAMAAR8BlgEHAAGWAQ4AAZYB5wYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBCwQBHwYcAiIBHAEfBgQDAAEfAdUIAZYBBQABlgECAAGWAQ0AAZYBBwAB1gjeBgABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwBIgIcAR8GBAMAAR0BlgECAAGWAQYAAZYB9AYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYgBCwQBHwkcAR8GBA0AAZYBAdUICwABlgETAAHWCNQGAAKBAQsCCRwHAgMAAoEBCwIJHAcCAwACgQELAgkcBwIDAAEdAYgBCgQBAgEcASIHHAECBgQGAAKWAQMAAZYBAQAB1QgDgQEHAAOBAQHVCAGWARAAAdYIAx8HAAMfAdYIEgADHAcAAxwTAAMdBwADHBUAAR0HAAMcHQABHAIdHQACHaoFAA2BAQccCIEBBAAHgQEBiAEFgQEHHAiBAQQABoEBAYgBAR0FgQEHHAiBAQQAAR0BiAELgQECIgUcCIEBBwABHQYfA4EBBwADgQEFHw4AAx8HAAMfEwADHAcAAxwTAAEdAhwHAAMcEwABHQEcAR0HAAIcAR0UAAIdBwABHQEcAR0dAAIdtAUAA4EBBxwDgQETAAOBAQccAoEBAYgBEwADgQECIgIcAiIBHAKBAQEdEwADgQEHAAKBAQGIARMAAYgBAoEBBwADgQETAAMfBwADHxMAAxwHAAMcEwADHAcAAxwTAAIdARwHAAMdFAACHQcAAR3XBQABgQEHHAGBARcAAYEBBBwBIgIcAYEBFwABHwcAAR+3BwABgQEHHAGBARcAAR8HAAEfx78BAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, mw.b)("BQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAA5YBAR/6BgAEAgKBARoABAIBgQEBiAEaAAQCAYEBAR0aAAQEAoEBGwABlgEB1QgBlgECHxwAAdYI3QYABYEBGwAFgQEbAAOBAQGIAQEdGwAEgQEBiAEbAAUf+9YBAA==")
            }]),
            smp2SpawnHub: Dw("smp2SpawnHub", {
              x: 64,
              y: 24,
              z: 64
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, mw.b)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, mw.b)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, mw.b)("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AgEAGwQBHwMCDgABlwGxBwABBB8CAQAXBAgCCQABlgEOAASBAQGIAQMcGAABiAECgQEBiAEBHRsABR+bAwAFHxsAAYEBAQABgQEBAAGBARsAAYgBAQABgQEBAAGBAQGIAQEdAYgBGAABHQQAAYEBGgABHQGIAQKBAQEAA4EBGwABgQEfAAWBAYACAAEEHwIBABcECAICAAGWAQUAAZYBAwABlwEKAAGWAQWBAQMcGAAFgQEDHBgAAR8DgQEBHxwAAxwdAAMcHQACHAEdHQACHB4AAhwBHR0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARsAAYEBARwBgQEBHASBARgAAYEBBBwBgQECHBgAAYgBA4EBARwDgQEbAAGBAQQcGwAFgQGAAgACBB4CAgAWBAgCGAAFgQEDHBgABYEBAxwYAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGwAIgQEYAAiBARgACIEBGwAFgQEbAAWBAYACAAIEHgICABYECAIWAAGWAQEABYEBAxwYAAGIAQSBAQMcGAABHwOBAQEfHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHgACHB0AAR0CHB0AAxwdAAMcHQADHBwAAR8DHAEfGwABiAEBHAGBAQEcAYEBGwABgQEBHAGBAQEcBIEBGAABgQEEHAGBAQIcGAAEgQEBHAOBARsAAYEBBBwbAAGIAQSBAYACAAMEDAIGBAsCAwAMBAYAAwQIAhgAAYgBA4EBAYgBAxwYAAEdAYgBA4EBGwAFH5sDAAUfGwABHQEAAYEBAQABgQEbAAGIAQEAAYEBAQAEgQEYAAGBAQQAAYEBGgAEgQEBAAKBAQGIARsAAYgBHwABHQGIAQOBAYACAAcEBQIKBAoCBwAFBAoACgTABwAgBOAHAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, mw.b)("HwIBBB4CAQQBAAQcFQAFHAIAAxwXAAEdAhz8AwAFgQEcAAEcAYEBARwcAAEdA4EBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAUcAgADHBcAAxz8AwAFgQEcAAEcAYEBARwcAAGIAQOBAQEdHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAQcAR0CAAEdAhwXAAIcAR38AwAFgQEbAAWBARsABIEBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEBgIMHwEdAwIBHQIfBQIBBAEAAh0CHBUAAYgBA4EBAR0bAASBAQGIARsABR+bAwAFHxsABYEBGwAFgQEcAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAASBAQGIAYICAB8CAQQGAgEfDAQCAgQEBQIBBBoABIEBAYgBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxwAARwBgQEBHB0AARwBgQEBHB0AARwBgQEBHBwABYEBGwAEgQEBiAEbAAOBAQGIAQEdggIAHwIBBAYCAR8MBAICBAQFAgEEGgAFgQEbAAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHBwAAR8DHAEfGwAFgQEbAAWBARwAARwBgQEBHBwABYEBwgIAHgICBAMCBB8MBAICBAQEAgGBARsAAYgBBIEBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAEdAhweAAIcHQABHQIcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8cAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAAGIAQSBAcICAB4CAgQDAgEfDwQCAgQEBAIBgQENAAGWAQ0AAR0BiAEDgQEbAAGIAQOBAQGIARsABR+bAwAFHxsABIEBAR0bAAWBARsAAYgBBIEBGwABHQGIAQOBAcICAB4CAgQDAgEfDwQCAgkEHQABlgGkBwAeAgIEAwIBHw8EAgIJBMIHAB4CAgQDAgEfDwQCAgkECwABmwG2BwAeAgIEAwIBHw8EAgIJBAwAAZsBBAABlgGwBwAeAgIEAwIBHw8EAgIJBAkAAZYBuAcAHwIBBAMCAR8PBAICCgQHAAGWARYAAZYBogcAHwIBBAMCAR8PBAICCgQdAAGWAaMHAB8CAQQDAgEfDwQCAgoEwQcAHwIBBAMCAR0PBAICCgQPAAIwsAcAHwIBBAMCAR8PBAICCgQPAAIwsAcAHwIBBAMCAR0OBAMCCgQbAAGdAaUHAB4CAgQVAgkEGwABnQEBAAGdAaQHAB4CAgQUAgoEwgcAHgICBAQCCAQGAgwEwgcAHQIDBAMCAR0ZBA4AARkGEwEZGAABGQYAARkYAAEZBgABGRcAAdUQARkGAAEZAdMQFgAB4RACNAQAAjQB3xAYAAY0jgYAHQIDBAMCAR8IBAYCCwQOAAETBgABEwGWAVYAAZ0RCAABmxEWAAGpEQI3BAACNwGnERgABjeOBgAcAgQEAwIBHwgEBgIKBA8AARMGAAETVwAB1RAIAAHTEBYAAeEQAjQEAAI0Ad8QGAAGNI4GABsCBQQIAgQEBgIJBAUAAxwBHQGIAQOBAQMAARMGAAETEAABiAEDgQEBiAEbAAUfIgABnREIAAGbERYAAakRAjcEAAI3AacRGAAGN7ECAAUfGwABgQEBAAGBAQEAAR0YAASBAQEAAYEBAQABgQEaAAGBAQQAAYEBGAABiAEBHQGIAQEABIEBHAABiAEbAAOBAQGIAQEdmwIAGwIFBAgCEwQFAAMcBYEBAwABGQYTARkNAAMcBYEBAwABGQYAARkQAAEfA4EBAR8DAAEZBgABGREAAxwDAAHVEAEZBgABGQHTEBAAAxwDAAHhEAI0BAACNAHfEBAAAxwFAAY0EgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8bAAGBAQEcAYEBARwBgQEYAASBAQEcAYEBARwBgQEYAAIcAYEBBBwBgQEYAAOBAQEcBIEBGAAEHAGBARsABIEBAYgBmwIAGwIFBAgCEwQFAAMcBYEBBAABlgELAAGWAQcAAxwFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGAAIgQEYAAiBARgACIEBGAAFgQEbAAWBAZsCABoCBgQIAhIEBgADHASBAQGIAREAAZYBBgADHAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAhwBHR0AAhweAAIcAR0dAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARgABIEBARwBgQEBHAGBARgAAhwBgQEEHAGBARgAA4EBARwDgQEBiAEYAAQcAYEBGwAFgQGbAgAYAggECAIQBAgAAxwBiAECgQEBiAEBHRsABIEBAYgBGwAFH5sDAAUfGwABgQEBAAGBAQEAAYEBGAAEgQEBAAGBAQEAAYEBGgABgQEEAAGIARgAAR0BiAEBgQEBAAKBAQGIAQEdHAABgQEbAAWBAZsCAAoCBAQGAhYEBAAGBAgAAZwBCAABlgG6BwAgBBsAAZwBxAcA")
            }])
          },
          tw = [];
        class Mw {
          constructor(ww, dw) {
            this.Ub = dw, this.chunkToFixedPointPrefabs = void 0;
            const xw = {},
              sw = dw + Vw;
            for (const {
                Wd: Kw,
                x: ow,
                y: vw,
                z: Ow
              }
              of ww) {
              const ww = Yw[Kw];
              if (void 0 === ww) throw new Error(`Fixed-point prefab "${Kw}" has not been inlined into the build using the BloxdSchematicInliner tool.`);
              const {
                dimensions: Ww
              } = ww, Sw = Ww.x, Cw = Ww.y, Hw = Ww.z, bw = ow - (Sw >> 1), mw = Ow - (Hw >> 1), Dw = bw + Sw - 1, tw = mw + Hw - 1, Mw = {
                schematic: ww,
                bottomLeftX: bw,
                bottomLeftZ: mw,
                floorY: vw,
                ceilingY: vw + Cw - 1,
                topRightX: Dw,
                topRightZ: tw
              }, nw = bw - sw, Vw = Dw + sw, Iw = mw - sw, Nw = tw + sw, Pw = Math.floor(nw / dw) * dw, yw = Math.floor(Iw / dw) * dw;
              for (let sw = Pw; sw <= Vw; sw += dw)
                for (let ww = yw; ww <= Nw; ww += dw) {
                  const dw = this.getKeyForChunk(sw, ww);
                  xw[dw] ??= [], xw[dw].push(Mw)
                }
            }
            this.chunkToFixedPointPrefabs = xw
          }
          fixedPointPrefabsForChunk(ww, dw) {
            var xw;
            return null !== (xw = this.chunkToFixedPointPrefabs[this.getKeyForChunk(ww, dw)]) && void 0 !== xw ? xw : tw
          }
          getFixedPointPrefabInfoForChunk(ww, dw) {
            const xw = this.getKeyForChunk(ww, dw),
              ow = this.chunkToFixedPointPrefabs[xw];
            if (void 0 === ow) return {
              fixedPointPrefabsForChunk: tw,
              nearestFixedPrefabInfoForChunk: null
            };
            const vw = new nw(ow);
            return {
              fixedPointPrefabsForChunk: ow,
              nearestFixedPrefabInfoForChunk: Kw.p.create(this.Ub, [ww, dw], sw.k.NumFields, vw)
            }
          }
          static smoothHeightmapForFixedPointPrefab(ww, dw, xw, Kw) {
            if (null === Kw) return null;
            const ow = Kw.getOrGenerate(ww, dw, sw.k.DistanceToNearestFixedPrefab);
            if (ow > Vw) return null;
            let vw = ow / Vw;
            vw *= vw;
            const Ow = Kw.getOrGenerate(ww, dw, sw.k.HeightOfNearestFixedPrefab);
            return Math.floor(xw * vw + (1 - vw) * Ow)
          }
          static isNearFixedPointPrefab(ww, dw, xw) {
            if (null === xw) return !1;
            return xw.getOrGenerate(ww, dw, sw.k.DistanceToNearestFixedPrefab) <= Vw
          }
          static isWithinFixedPointPrefab(ww, dw, xw) {
            if (null === xw) return !1;
            return 0 === xw.getOrGenerate(ww, dw, sw.k.DistanceToNearestFixedPrefab)
          }
          static getBlockFromFixedPointPrefab(ww, dw, xw, sw, Kw) {
            const {
              bottomLeftX: ow,
              bottomLeftZ: vw,
              floorY: Ow,
              ceilingY: Ww,
              topRightX: Sw,
              topRightZ: Cw
            } = sw;
            if (ww < ow || Sw < ww || dw < Ow || Ww < dw || xw < vw || Cw < xw) return 0;
            const Hw = ww - ow,
              bw = dw - Ow,
              mw = xw - vw;
            return Kw.get(Hw, bw, mw)
          }
          getKeyForChunk(ww, dw) {
            return `${ww}|${dw}`
          }
          static getDecodedPrefabSchematic(ww) {
            const dw = ww.name,
              xw = Mw.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.get(dw);
            if (!(0, Ow.J)(xw)) return xw;
            const {
              dimensions: sw
            } = ww, Kw = Sw()(new Uint16Array(sw.x * sw.y * sw.z), [sw.x, sw.y, sw.z]);
            for (let ow = 0; ow < sw.x; ow += Ow.y)
              for (let dw = 0; dw < sw.y; dw += Ow.y)
                for (let xw = 0; xw < sw.z; xw += Ow.y) {
                  const vw = Sw()(new Uint16Array(Ow.y * Ow.y * Ow.y), [Ow.y, Ow.y, Ow.y]),
                    Ww = ww.getRLEChunk((0, Ow.R)(ow), (0, Ow.R)(dw), (0, Ow.R)(xw));
                  Cw.decode(Ww, vw.data);
                  const Hw = Math.min(Ow.y, sw.x - ow),
                    bw = Math.min(Ow.y, sw.y - dw),
                    mw = Math.min(Ow.y, sw.z - xw);
                  for (let ww = 0; ww < Hw; ww++)
                    for (let sw = 0; sw < bw; sw++)
                      for (let Ow = 0; Ow < mw; Ow++) {
                        const Ww = vw.get(ww, sw, Ow),
                          Sw = ow + ww,
                          Cw = dw + sw,
                          Hw = xw + Ow;
                        Kw.set(Sw, Cw, Hw, Ww)
                      }
                }
            return Mw.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.set(dw, Kw), Kw
          }
        }
        Mw.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE = new(vw())({
          max: 100,
          ttl: 6e4,
          updateAgeOnGet: !0
        });
        class nw {
          constructor(ww) {
            this.fixedPointPrefabsForChunk = ww
          }
          generateAndSet(ww, dw, xw) {
            let Kw = Vw + 1,
              ow = 0;
            for (const sw of this.fixedPointPrefabsForChunk) {
              const {
                bottomLeftX: xw,
                bottomLeftZ: vw,
                topRightX: Ow,
                topRightZ: Ww
              } = sw, Sw = Math.max(xw - ww, 0, ww - Ow) + Math.max(vw - dw, 0, dw - Ww);
              Sw < Kw && (Kw = Sw, ow = sw.floorY)
            }
            xw.set(ww, dw, sw.k.DistanceToNearestFixedPrefab, Kw), xw.set(ww, dw, sw.k.HeightOfNearestFixedPrefab, ow)
          }
        }
        const Vw = 12
      },
      66510: (ww, dw, xw) => {
        xw.d(dw, {
          c: () => vw
        });
        var sw = xw(66436),
          Kw = xw(66431),
          ow = xw(4778);
        class vw {
          constructor(ww, dw, xw, sw, vw, Ow, Ww, Sw, Cw, Hw, bw, mw, Dw, Yw) {
            let {
              cactusChance: tw,
              maxCactusHeight: Mw
            } = Dw;
            this.columnRandom = new ow.i(""), this.flowerPatchRandom = new ow.i(""), this.cactusRandom = new ow.i(""), this.blockMetadata = void 0, this.seed = void 0, this.grassChance = void 0, this.tallGrassChance = void 0, this.cornChance = void 0, this.spectralGrassChance = void 0, this.pineGrassChance = void 0, this.pineFernChance = void 0, this.jungleTallGrassChance = void 0, this.catnipChance = void 0, this.autumnFernChance = void 0, this.cactusChance = void 0, this.maxCactusHeight = void 0, this.doFlowerGen = void 0, this.flowerInfos = void 0, this.totalFlowerPatchChance = void 0, this.flowerPatchPointGen = void 0, this.Ub = void 0, this.maxPatchRadius = void 0, this.grassId = void 0, this.tallGrassId = void 0, this.tallGrassTopId = void 0, this.cornSeedsId = void 0, this.cornPlantId = void 0, this.spectralGrassId = void 0, this.pineGrassId = void 0, this.pineFernId = void 0, this.jungleTallGrassId = void 0, this.jungleTallGrassTopId = void 0, this.catnipId = void 0, this.autumnFernId = void 0, this.cactusId = void 0, this.fatCactusId = void 0, this.blockMetadata = ww, this.seed = xw, this.grassChance = sw, this.tallGrassChance = vw, this.cornChance = Ow, this.spectralGrassChance = Ww, this.pineGrassChance = Sw, this.pineFernChance = Cw, this.jungleTallGrassChance = Hw, this.catnipChance = bw, this.autumnFernChance = mw, this.cactusChance = tw, this.maxCactusHeight = Mw, this.Ub = dw, this.flowerInfos = [{
              flower: "Dandelion",
              patchChance: Yw.dandelionChance,
              insidePatchSpawnChance: Yw.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Yw.defaultFlowerPatchRadius
            }, {
              flower: "Poppy",
              patchChance: Yw.poppyChance,
              insidePatchSpawnChance: Yw.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Yw.defaultFlowerPatchRadius
            }, {
              flower: "Forget-me-not",
              patchChance: Yw.forgetMeNotChance,
              insidePatchSpawnChance: Yw.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Yw.defaultFlowerPatchRadius
            }, {
              flower: "Red Tulip",
              patchChance: Yw.redTulipChance,
              insidePatchSpawnChance: Yw.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Yw.defaultFlowerPatchRadius
            }, {
              flower: "Pink Tulip",
              patchChance: Yw.pinkTulipChance,
              insidePatchSpawnChance: Yw.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Yw.defaultFlowerPatchRadius
            }, {
              flower: "White Tulip",
              patchChance: Yw.whiteTulipChance,
              insidePatchSpawnChance: Yw.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Yw.defaultFlowerPatchRadius
            }, {
              flower: "Orange Tulip",
              patchChance: Yw.orangeTulipChance,
              insidePatchSpawnChance: Yw.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Yw.defaultFlowerPatchRadius
            }, {
              flower: "Daisy",
              patchChance: Yw.daisyChance,
              insidePatchSpawnChance: Yw.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Yw.defaultFlowerPatchRadius
            }, {
              flower: "Allium",
              patchChance: Yw.alliumChance,
              insidePatchSpawnChance: Yw.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Yw.defaultFlowerPatchRadius
            }, {
              flower: "Shadow Rose",
              patchChance: Yw.shadowRoseChance,
              insidePatchSpawnChance: Yw.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Yw.defaultFlowerPatchRadius
            }, {
              flower: "Bluebell",
              patchChance: Yw.bluebellChance,
              insidePatchSpawnChance: .85,
              patchRadius: 8
            }, {
              flower: "Fallen Maple Leaves",
              patchChance: Yw.fallenMapleLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fallen Cherry Leaves",
              patchChance: Yw.fallenCherryLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Melon",
              patchChance: Yw.melonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Watermelon",
              patchChance: Yw.watermelonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Pumpkin",
              patchChance: Yw.pumpkinChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Rice|FreshlyGrown",
              patchChance: Yw.riceChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cranberries_stage2",
              patchChance: Yw.cranberryChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Red Mushroom",
              patchChance: Yw.redMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Brown Mushroom",
              patchChance: Yw.brownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Red Mushroom",
              patchChance: Yw.fatRedMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Brown Mushroom",
              patchChance: Yw.fatBrownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cotton_stage3",
              patchChance: Yw.cottonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 3
            }, {
              flower: "Chili Pepper Plant|FreshlyGrown",
              patchChance: Yw.chiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Chili Pepper Plant|Lava|FreshlyGrown",
              patchChance: Yw.lavaChiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Fallen Pine Cone",
              patchChance: Yw.fallenPineConeChance,
              insidePatchSpawnChance: .4,
              patchRadius: 3
            }], this.maxPatchRadius = 0;
            for (const {
                patchRadius: Kw
              }
              of this.flowerInfos) this.maxPatchRadius = Math.max(this.maxPatchRadius, Kw);
            this.totalFlowerPatchChance = 0;
            for (const {
                patchChance: Kw
              }
              of this.flowerInfos) this.totalFlowerPatchChance += Kw;
            this.doFlowerGen = null !== Yw.flowerPatchDistApart, this.doFlowerGen && (this.flowerPatchPointGen = new Kw.b("flwrPtch", Yw.flowerPatchDistApart, !1, !0, xw, 4, dw)), this.grassId = ww.Grass.id, this.tallGrassId = ww["Tall Grass"].id, this.tallGrassTopId = ww["Tall Grass|Top"].id, this.cornSeedsId = ww["Corn Seeds|FreshlyGrown"].id, this.cornPlantId = ww["Corn Plant|FreshlyGrown"].id, this.spectralGrassId = ww["Spectral Grass"].id, this.pineGrassId = ww["Pine Grass"].id, this.pineFernId = ww["Pine Fern"].id, this.jungleTallGrassId = ww["Jungle Tall Grass"].id, this.jungleTallGrassTopId = ww["Jungle Tall Grass|Top"].id, this.catnipId = ww.Catnip.id, this.autumnFernId = ww["Autumn Fern"].id, this.cactusId = ww.Cactus.id, this.fatCactusId = ww["Fat Cactus"].id
          }
          addBiomeFloraToColumn(ww, dw, xw, Kw, ow, vw, Ow) {
            if (Ow + 3 >= ow && Ow + 1 < ow + this.Ub) {
              const Ww = this.columnRandom;
              Ww.reseed(`${Kw}${vw}${this.seed}flora`);
              const Sw = Ww.next();
              if (Sw < this.grassChance) {
                const sw = Ow + 1 - ow;
                0 <= sw && sw < this.Ub && ww.set(Kw - dw, sw, vw - xw, this.grassId)
              } else {
                if (Sw < this.grassChance + this.tallGrassChance) {
                  {
                    const sw = Ow + 1 - ow;
                    0 <= sw && sw < this.Ub && ww.set(Kw - dw, sw, vw - xw, this.tallGrassId)
                  } {
                    const sw = Ow + 2 - ow;
                    0 <= sw && sw < this.Ub && ww.set(Kw - dw, sw, vw - xw, this.tallGrassTopId)
                  }
                  return
                }
                if (Sw < this.grassChance + this.tallGrassChance + this.cornChance) {
                  {
                    const sw = Ow + 1 - ow;
                    0 <= sw && sw < this.Ub && ww.set(Kw - dw, sw, vw - xw, this.cornSeedsId)
                  } {
                    const sw = Ow + 2 - ow;
                    0 <= sw && sw < this.Ub && ww.set(Kw - dw, sw, vw - xw, this.cornPlantId)
                  } {
                    const sw = Ow + 3 - ow;
                    0 <= sw && sw < this.Ub && ww.set(Kw - dw, sw, vw - xw, this.cornPlantId)
                  }
                  return
                }
                if (Sw < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance) {
                  const sw = Ow + 1 - ow;
                  0 <= sw && sw < this.Ub && ww.set(Kw - dw, sw, vw - xw, this.spectralGrassId)
                } else if (Sw < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance) {
                  const sw = Ow + 1 - ow;
                  0 <= sw && sw < this.Ub && ww.set(Kw - dw, sw, vw - xw, this.pineGrassId)
                } else if (Sw < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance) {
                  const sw = Ow + 1 - ow;
                  0 <= sw && sw < this.Ub && ww.set(Kw - dw, sw, vw - xw, this.pineFernId)
                } else {
                  if (Sw < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance) {
                    {
                      const sw = Ow + 1 - ow;
                      0 <= sw && sw < this.Ub && ww.set(Kw - dw, sw, vw - xw, this.jungleTallGrassId)
                    } {
                      const sw = Ow + 2 - ow;
                      0 <= sw && sw < this.Ub && ww.set(Kw - dw, sw, vw - xw, this.jungleTallGrassTopId)
                    }
                    return
                  }
                  if (Sw < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance) {
                    const sw = Ow + 1 - ow;
                    0 <= sw && sw < this.Ub && ww.set(Kw - dw, sw, vw - xw, this.catnipId)
                  } else if (Sw < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance + this.autumnFernChance) {
                    const sw = Ow + 1 - ow;
                    0 <= sw && sw < this.Ub && ww.set(Kw - dw, sw, vw - xw, this.autumnFernId)
                  }
                }
              }
              if (this.doFlowerGen && this.totalFlowerPatchChance > 0 && Ow + 1 >= ow) {
                const Sw = this.flowerPatchPointGen.getClosestPoint(Kw, vw),
                  Cw = (0, sw.z)(Sw, Kw, vw);
                if (Cw < this.maxPatchRadius) {
                  const sw = this.flowerPatchRandom;
                  sw.reseed(`${Sw[0]}${Sw[1]}${this.seed}flowerpatch`);
                  const Hw = Math.floor(sw.next() * this.totalFlowerPatchChance);
                  let bw = 0,
                    mw = 0;
                  for (; bw <= Hw;) bw += this.flowerInfos[mw].patchChance, mw++;
                  const Dw = this.flowerInfos[mw - 1];
                  if (Cw < Dw.patchRadius && Ww.next() < Dw.insidePatchSpawnChance) {
                    const sw = Dw.flower;
                    ww.set(Kw - dw, Ow + 1 - ow, vw - xw, this.blockMetadata[sw].id)
                  }
                }
              }
            }
            if (0 !== this.cactusChance) {
              const sw = this.cactusRandom;
              sw.reseed(`${Kw}${vw}${this.seed}cactus`);
              const Ww = sw.next();
              if (Ww < this.cactusChance) {
                const Sw = Math.floor(sw.next() * (this.maxCactusHeight - 1)) + 1,
                  Cw = Math.min(Ow + Sw + 1, ow + this.Ub),
                  Hw = Ww < this.cactusChance * (2 / 3);
                for (let sw = Math.max(Ow + 1, ow); sw < Cw; sw++) ww.set(Kw - dw, sw - ow, vw - xw, Hw ? this.fatCactusId : this.cactusId)
              }
            }
          }
        }
      },
      66541: (ww, dw, xw) => {
        xw.d(dw, {
          b: () => Cw,
          f: () => Sw,
          j: () => Ww
        });
        var sw = xw(66436),
          Kw = xw(66514),
          ow = xw(66409),
          vw = xw(66549),
          Ow = xw(66556);

        function Ww(ww) {
          return new sw.j([{
            amplitude: 11,
            frequency: 1 / 4e3
          }, {
            amplitude: 4,
            frequency: .001
          }], `${ww}GlobalHeightmapOffset`)
        }
        class Sw {
          constructor(ww) {
            this.globalHeightmap = ww
          }
          getNoWaterHeightmapVal(ww, dw, xw) {
            const sw = ww,
              Kw = dw;
            let ow = 0;
            for (const {
                biome: Ow,
                weight: Ww
              }
              of xw) ow += Ow.getHeightmapVal(sw, Kw) * Ww;
            const vw = this.globalHeightmap.getOctaves(sw, Kw);
            return Math.floor(ow) + Math.floor(vw)
          }
        }
        class Cw {
          constructor(ww, dw, xw, sw, Kw, ow) {
            this.closestBiomesForChunk = ww, this.nearestFixedPrefabInfoForChunk = dw, this.noWaterHeightmapGenerator = xw, this.heightmapPerturb = sw, this.waterBodyGenerator = Kw, this.caveFree = ow
          }
          generateAndSet(ww, dw, xw) {
            const sw = this.closestBiomesForChunk.getOrGenerate(ww, dw),
              Kw = Math.floor(this.heightmapPerturb.getOctaves(ww, dw)),
              vw = Math.floor(this.heightmapPerturb.getOctaves(ww + 200, dw + 778)),
              Ow = this.waterBodyGenerator.columnMayHaveScatteredLakes(sw, ww, dw),
              Ww = this.getWithWaterHeightmapVal(ww + Kw, dw + vw, sw, Ow);
            let {
              groundHeight: Sw,
              waterHeight: Cw,
              cavesAllowedBelowY: Hw,
              isLake: bw
            } = Ww;
            const mw = sw[0].biome.carveGround(ww, dw, Sw);
            null !== mw && (Sw = mw, Cw = ow.r, Hw = mw - ow.e, bw = 0), this.setHeightmapValuesWithFixedPrefabSmoothing(ww, dw, Kw, vw, xw, Sw, Cw, Hw, bw)
          }
          getWithWaterHeightmapVal(ww, dw, xw, sw) {
            const Kw = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(ww, dw, xw),
              {
                distFromWater: vw,
                waterRadius: Ow,
                waterHeight: Ww,
                waterbedHeight: Sw,
                isLake: Cw,
                needOutsideWaterDist: Hw
              } = this.waterBodyGenerator.getInfoNeededForWaterGen(ww, dw, sw);
            let bw = 0,
              mw = ow.r,
              Dw = ow.l,
              Yw = 0;
            const tw = Ow + Hw;
            if (vw <= tw) {
              const ww = Ow + 4,
                dw = Ww + 2;
              if (vw <= Ow) {
                let ww = vw / Ow;
                Cw ? (ww *= ww * ww, bw = Math.floor(Sw + (Ww - Sw) * ww - 2)) : (ww *= ww, bw = Math.floor(Sw + (Ww - Sw) * ww)), mw = Ww, Yw = Cw ? 1 : 0;
                const dw = xw[0].biome.waterKept;
                dw < 1 && (mw = Sw + Math.floor((Ww - Sw) * dw), bw >= mw && (mw = ow.r, Yw = ow.i))
              } else if (vw <= ww) {
                const xw = (vw - Ow) / (ww - Ow);
                bw = Ww + Math.ceil((dw - Ww) * xw)
              } else {
                const xw = (vw - ww) / (tw - ww);
                bw = dw + Math.ceil((Kw - dw) * xw)
              }
              Dw = bw - ow.e
            } else bw = Kw;
            return {
              groundHeight: bw,
              waterHeight: mw,
              cavesAllowedBelowY: Dw,
              isLake: Yw
            }
          }
          setHeightmapValuesWithFixedPrefabSmoothing(ww, dw, xw, sw, Ow, Ww, Sw, Cw, Hw) {
            const bw = vw.e.smoothHeightmapForFixedPointPrefab(Math.round(ww + xw / 4), Math.round(dw + sw / 4), Ww, this.nearestFixedPrefabInfoForChunk);
            null !== bw && Sw > (Ww = bw) && (Sw = ow.r, Hw = 0), Ow.set(ww, dw, Kw.g.GroundHeight, Ww), Ow.set(ww, dw, Kw.g.WaterHeight, Sw), Ow.set(ww, dw, Kw.g.CavesAllowedBelowY, Cw), Ow.set(ww, dw, Kw.g.IsLake, Hw), this.shouldCurtailCave(ww, dw, null !== bw) && Ow.set(ww, dw, Kw.g.CavesAllowedBelowY, Ww - ow.e)
          }
          shouldCurtailCave(ww, dw, xw) {
            return xw || (0, Ow.e)(this.caveFree, ww, dw)
          }
        }
      },
      66431: (ww, dw, xw) => {
        xw.d(dw, {
          b: () => Cw
        });
        var sw = xw(66436),
          Kw = xw(66451),
          ow = xw.n(Kw),
          vw = xw(4778),
          Ow = xw(66498),
          Ww = xw(66445);
        const Sw = new Ow.d("point cells", 500, 6e4);
        class Cw {
          constructor(ww, dw, xw, sw, Kw, ow, vw) {
            let Ow = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              Cw = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              Hw = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : void 0;
            if (this.name = ww, this.seed = Kw, this.minDist = void 0, this.variableDensitySettings = void 0, this.gridSize = void 0, this.cachedCells = Sw.partition(), this._tempCellCoord = [0, 0], this.useIsPoint = void 0, this.useKthClosestPoint = void 0, this.useJitteredGrid = void 0, this.customCellGap = void 0, this.mostRecentlyAccessedCell = null, this.backend = (0, Ww.eb)(), console.assert(Number.isInteger(dw)), this.minDist = dw, this.variableDensitySettings = Ow, this.customCellGap = Hw, this.useJitteredGrid = Cw, this.gridSize = Math.floor(Math.sqrt(ow * Math.pow(dw, 2))), Cw) {
              const ww = this.gridSize % dw;
              0 !== ww && (this.gridSize += dw - ww)
            } else {
              const ww = this.gridSize % vw;
              0 !== ww && (this.gridSize += vw - ww)
            }
            this.useIsPoint = xw, this.useKthClosestPoint = sw
          }
          assertReachableFromChunkCentre(ww, dw) {
            const xw = ww / 2 + dw - 1;
            if (this.gridSize < xw) throw new Error(`PointsGenerator "${this.name}" has gridSize=${this.gridSize} but needs >= ${xw} (chunkSize=${ww}, halfBox=${dw}). Points near chunk edges would be missed.`)
          }
          isPoint(ww, dw) {
            const xw = this.getCellCoordFromGlobalCoord(ww, dw),
              {
                pointsSet: sw
              } = this.getCell(xw[0], xw[1]);
            return !!sw.has((0, Ow.h)(ww, dw))
          }
          getClosestPoint(ww, dw) {
            const xw = this.getCellCoordFromGlobalCoord(ww, dw),
              Kw = this.getCell(xw[0], xw[1]),
              ow = this._getPointsSurroundingCell(xw, Kw);
            let vw = [0, 0],
              Ow = 1e4;
            for (const Ww of ow) {
              const xw = (0, sw.F)(Ww, ww, dw);
              xw < Ow && (vw = Ww, Ow = xw)
            }
            return vw
          }
          getKClosestPointsWithWeights(ww, dw, xw) {
            const sw = this.getCellCoordFromGlobalCoord(ww, dw),
              Kw = this.getCell(sw[0], sw[1]);
            return this._getPointsSurroundingCell(sw, Kw), this._getClosestPointsForGeneratedCell(Kw, ww, dw, xw)
          }
          getPointsAroundPoint(ww, dw) {
            const xw = this.getCellCoordFromGlobalCoord(ww, dw),
              sw = this.getCell(xw[0], xw[1]);
            return this._getPointsSurroundingCell(xw, sw)
          }
          _getPointsSurroundingCell(ww, dw) {
            if (!dw.surroundingPoints) {
              const ow = [...dw.points];
              for (let dw = ww[0] - 1; dw <= ww[0] + 1; dw++)
                for (let vw = ww[1] - 1; vw <= ww[1] + 1; vw++) sw = dw, Kw = vw, ((xw = ww)[0] !== sw || xw[1] !== Kw) && ow.push(...this.getCell(dw, vw).points);
              dw.surroundingPoints = ow
            }
            var xw, sw, Kw;
            return dw.surroundingPoints
          }
          _getClosestPointsForGeneratedCell(ww, dw, xw, Kw) {
            let ow = [0, 0],
              vw = 1e5;
            for (const Sw of ww.surroundingPoints) {
              const ww = (0, sw.F)(Sw, dw, xw);
              ww < vw && (ow = Sw, vw = ww)
            }
            const Ow = [{
              pt: ow,
              distDiffFromFirstPt: 0,
              weight: 0
            }];
            let Ww = Kw;
            for (let Sw = 0; Sw < ww.surroundingPoints.length; Sw++) {
              const Cw = ww.surroundingPoints[Sw];
              if (Cw[0] === ow[0] && Cw[1] === ow[1]) continue;
              const Hw = (0, sw.F)(Cw, dw, xw) - vw;
              Hw < Kw && (Ow.push({
                pt: Cw,
                distDiffFromFirstPt: Hw,
                weight: 0
              }), Ww += Kw - Hw)
            }
            for (const sw of Ow) sw.weight = (Kw - sw.distDiffFromFirstPt) / Ww;
            return Ow
          }
          getCellCoordFromGlobalCoord(ww, dw) {
            return this._tempCellCoord[0] = Math.floor(ww / this.gridSize), this._tempCellCoord[1] = Math.floor(dw / this.gridSize), this._tempCellCoord
          }
          getCell(ww, dw) {
            if (this.mostRecentlyAccessedCell && this.mostRecentlyAccessedCell.coord[0] === ww && this.mostRecentlyAccessedCell.coord[1] === dw) return this.mostRecentlyAccessedCell;
            const xw = this.cachedCells.get(ww, dw);
            if (xw) return this.mostRecentlyAccessedCell = xw, xw;
            const {
              points: sw,
              pointsSet: Kw
            } = this.generateRandomPointsForCell(ww, dw), ow = {
              coord: [ww, dw],
              points: sw,
              pointsSet: Kw,
              surroundingPoints: null
            };
            return this.cachedCells.set(ww, dw, ow), this.mostRecentlyAccessedCell = ow, ow
          }
          generateRandomPointsForCell(ww, dw) {
            const xw = ww * this.gridSize,
              sw = dw * this.gridSize;
            let Kw;
            const Ww = this.useJitteredGrid ? null : this.poissonCell(ww, dw, xw, sw),
              Sw = null === Ww ? null : this.backendPoints(Ww, xw, sw);
            if (null !== Sw) {
              Kw = [];
              for (let ww = 0; ww + 1 < Sw.length; ww += 2) Kw.push([Sw[ww], Sw[ww + 1]])
            } else if (null !== Ww) {
              const ww = new vw.i(Ww.seed),
                dw = () => ww.next();
              let Ow;
              const {
                shapeSize: Sw,
                variable: Cw
              } = Ww;
              Ow = null === Cw ? new(ow())({
                shape: [Sw, Sw],
                minDistance: this.minDist,
                maxDistance: this.minDist,
                tries: 40
              }, dw) : new(ow())({
                shape: [Sw, Sw],
                minDistance: Cw.min,
                maxDistance: Cw.max,
                tries: 10,
                distanceFunction: ww => Cw.OW(ww[0], ww[1])
              }, dw);
              Kw = Ow.fill().map((ww => [Math.floor(xw + ww[0]), Math.floor(sw + ww[1])]))
            } else {
              const ow = new vw.i(`${ww}${dw}${this.seed}jitter`);
              Kw = [];
              const Ow = xw + this.gridSize,
                Ww = sw + this.gridSize;
              for (let ww = xw; ww < Ow; ww += this.minDist)
                for (let dw = sw; dw < Ww; dw += this.minDist) {
                  const xw = ww + Math.floor(ow.next() * this.minDist),
                    sw = dw + Math.floor(ow.next() * this.minDist);
                  Kw.push([xw, sw])
                }
            }
            let Cw;
            if (this.useIsPoint) {
              Cw = new Set;
              for (const ww of Kw) Cw.add((0, Ow.h)(ww[0], ww[1]))
            }
            return {
              pointsSet: Cw,
              points: this.useKthClosestPoint ? Kw : null
            }
          }
          poissonCell(ww, dw, xw, sw) {
            const Kw = `${ww}${dw}${this.seed}pts`,
              ow = this.gridSize - (this.customCellGap || this.minDist);
            if (null === this.variableDensitySettings) return {
              seed: Kw,
              shapeSize: ow,
              variable: null
            };
            const {
              func: vw,
              min: Ow,
              max: Ww
            } = this.variableDensitySettings, Sw = Ww - Ow;
            return {
              seed: Kw,
              shapeSize: ow,
              variable: {
                min: Ow,
                max: Ww,
                OW: (ww, dw) => (vw([ww + xw, dw + sw]) - Ow) / Sw
              }
            }
          }
          backendPoints(ww, dw, xw) {
            let {
              seed: sw,
              shapeSize: Kw,
              variable: ow
            } = ww;
            const vw = this.backend;
            return null === vw ? null : null === ow ? vw.poissonCell(sw, dw, xw, Kw, this.minDist) : vw.poissonCellVariable(sw, dw, xw, Kw, ow.min, ow.max, ow.OW)
          }
        }
      },
      66562: (ww, dw, xw) => {
        xw.r(dw), xw.d(dw, {
          WorldGenerator: () => Ts
        });
        var sw = xw(66436),
          Kw = xw(66431),
          ow = xw(66514),
          vw = xw(66409),
          Ow = xw(43742),
          Ww = xw(476),
          Sw = xw(4778);
        class Cw {
          constructor(ww, dw, xw, sw) {
            this.Ub = ww, this.pointsGenerator = dw, this.seed = sw, this.tempChunkCoord = [0, 0], this.chunkSearchRadius = void 0, this.chunkSearchRadius = Math.floor(.5 * xw / this.Ub) + 1
          }
          getChunkCoordFromGlobalCoord(ww, dw) {
            return this.tempChunkCoord[0] = Math.floor(ww / this.Ub), this.tempChunkCoord[1] = Math.floor(dw / this.Ub), this.tempChunkCoord
          }
          getSurroundingFeatures(ww, dw) {
            const xw = this.getChunkCoordFromGlobalCoord(ww, dw),
              sw = [];
            for (let Kw = xw[0] - this.chunkSearchRadius; Kw <= xw[0] + this.chunkSearchRadius; Kw++)
              for (let ww = xw[1] - this.chunkSearchRadius; ww <= xw[1] + this.chunkSearchRadius; ww++) this.pointsGenerator.isPoint(Kw, ww) && sw.push(this.getRandomPointInChunk(Kw, ww));
            return sw
          }
          getRandomPointInChunk(ww, dw) {
            const xw = ww * this.Ub,
              sw = dw * this.Ub,
              Kw = new Sw.i(`${ww}|${dw}|${this.seed}`);
            return [xw + Math.floor(Kw.next() * this.Ub), sw + Math.floor(Kw.next() * this.Ub)]
          }
        }
        var Hw = xw(66498),
          bw = xw(66445);
        class mw {
          constructor(ww, dw, xw, sw) {
            this.numCaveTypes = ww, this.caveTypeToBlockIds = dw, this.caveTypePrioritization = xw, this.Ub = sw
          }
        }
        class Dw extends mw {
          constructor(ww, dw, xw, sw, Kw) {
            super(ww, dw, xw, sw), this.data = Kw
          }
          getOrGenerate(ww, dw, xw, sw) {
            return this.data.getOrGenerate(ww, dw, xw, sw)
          }
          viewJustInnerChunk() {
            return new Yw(this.numCaveTypes, this.caveTypeToBlockIds, this.caveTypePrioritization, this.Ub, this.data.viewJustInnerChunk())
          }
        }
        class Yw extends mw {
          constructor(ww, dw, xw, sw, Kw) {
            super(ww, dw, xw, sw), this.data = Kw
          }
          getOrGenerate(ww, dw, xw, sw) {
            return this.data.get(ww, dw, xw, sw)
          }
          int16DataAt(ww, dw) {
            var xw, sw, Kw;
            return null !== (xw = null === (sw = (Kw = this.data).int16DataAt) || void 0 === sw ? void 0 : sw.call(Kw, ww, dw)) && void 0 !== xw ? xw : null
          }
        }

        function tw(ww) {
          const dw = ww.high - ww.low;
          return {
            low: ww.low,
            high: ww.high,
            midpoint: (ww.low + ww.high) / 2,
            width: dw,
            halfWidth: dw / 2
          }
        }
        const Mw = new Float64Array(2 * Ww.y * Ww.y);
        class nw {
          constructor(ww, dw, xw, sw) {
            this.Ub = dw, this.caveMetadataForChunkCache = void 0, this.native = void 0, this.caveMetadataForChunkCache = new yw(ww, dw, xw, sw), this.native = dw === Ww.y && 16 === this.caveMetadataForChunkCache.numCaveTypes ? (0, bw.Y)(ww) : null
          }
          get nativeCaves() {
            return this.native
          }
          static isInCave(ww, dw, xw, sw) {
            for (let Kw = 0; Kw < sw.numCaveTypes; Kw++) {
              const vw = sw.getOrGenerate(ww, xw, Kw, ow.e.FloorY),
                Ow = sw.getOrGenerate(ww, xw, Kw, ow.e.CeilingY);
              if (vw <= dw && dw <= Ow) return !0
            }
            return !1
          }
          static addCavesToChunk(ww, dw, xw, sw, Kw, Ow) {
            const Ww = new Sw.i(`caveBlocks${dw}|${xw}|${sw}`);
            for (let Sw = dw; Sw < dw + Ow.Ub; Sw++)
              for (let Cw = sw; Cw < sw + Ow.Ub; Cw++) {
                const Hw = Kw.get(Sw, Cw, ow.g.GroundHeight);
                for (const Kw of Ow.caveTypePrioritization) {
                  const bw = Ow.getOrGenerate(Sw, Cw, Kw, ow.e.FloorY);
                  if (bw === vw.p) continue;
                  const mw = Ow.getOrGenerate(Sw, Cw, Kw, ow.e.CeilingY),
                    Dw = Math.min(mw + 1, xw + Ow.Ub, Hw + 1),
                    Yw = Ow.caveTypeToBlockIds[Kw];
                  for (let Kw = Math.max(bw, xw); Kw < Dw; Kw++) {
                    const ow = "number" === typeof Yw ? Yw : Yw.sample(Ww);
                    ww.set(Sw - dw, Kw - xw, Cw - sw, ow)
                  }
                }
              }
          }
          getCaveHeightmapVals(ww, dw, xw) {
            const Kw = null === this.native ? null : nw.nativeChunk(this.native, ww, dw, xw);
            if (null !== Kw) return this.getCaveHeightmapValsFromInner(ww, dw, xw, Kw);
            const vw = new Iw(this.caveMetadataForChunkCache, xw, this.Ub),
              {
                numCaveTypes: Ow,
                caveTypeToBlockId: Ww,
                caveTypePrioritization: Sw
              } = this.caveMetadataForChunkCache,
              Cw = sw.b.create(this.Ub, [ww, dw], Ow, ow.e.NumFields, vw);
            return new Dw(Ow, Ww, Sw, this.Ub, Cw)
          }
          getCaveHeightmapValsFromInner(ww, dw, xw, Kw) {
            const vw = new Iw(this.caveMetadataForChunkCache, xw, this.Ub),
              {
                numCaveTypes: Ow,
                caveTypeToBlockId: Ww,
                caveTypePrioritization: Sw
              } = this.caveMetadataForChunkCache,
              Cw = null === this.native ? vw : new Vw(this.native, xw, vw),
              Hw = sw.b.fromInner(Kw, this.Ub, [ww, dw], Ow, ow.e.NumFields, Cw);
            return new Dw(Ow, Ww, Sw, this.Ub, Hw)
          }
          static nativeChunk(ww, dw, xw, sw) {
            const Kw = Mw,
              vw = Ww.y * Ww.y;
            let Ow = 0;
            for (let Sw = dw; Sw < dw + Ww.y; Sw++)
              for (let ww = xw; ww < xw + Ww.y; ww++) Kw[Ow] = sw.getOrGenerate(Sw, ww, ow.g.GroundHeight), Kw[vw + Ow] = sw.getOrGenerate(Sw, ww, ow.g.CavesAllowedBelowY), Ow++;
            return ww.chunk(dw, xw, Kw)
          }
        }
        class Vw {
          constructor(ww, dw, xw) {
            this.native = ww, this.heightmapVals = dw, this.js = xw
          }
          generateAndSet(ww, dw, xw) {
            const sw = this.heightmapVals.getOrGenerate(ww, dw, ow.g.GroundHeight),
              Kw = this.heightmapVals.getOrGenerate(ww, dw, ow.g.CavesAllowedBelowY),
              vw = this.native.column(ww, dw, sw, Kw);
            if (null !== vw)
              for (let Ow = 0; Ow < 16; Ow++) xw.set(ww, dw, Ow, ow.e.FloorY, vw[2 * Ow]), xw.set(ww, dw, Ow, ow.e.CeilingY, vw[2 * Ow + 1]);
            else this.js.generateAndSet(ww, dw, xw)
          }
        }
        class Iw {
          constructor(ww, dw, xw) {
            if (this.caveMetadataForChunkCache = ww, this.heightmapVals = dw, this.caveGeneratorsPerChunk = [], xw !== Ww.y) throw new Error(`Cave generation is not supported for chunk sizes other than ${Ww.y}`)
          }
          generateAndSet(ww, dw, xw) {
            const sw = (0, Ww.R)(ww),
              Kw = (0, Ww.R)(dw);
            this.getOrCreateCaveGeneratorForChunk(sw, Kw).generateAndSet(ww, dw, xw)
          }
          getOrCreateCaveGeneratorForChunk(ww, dw) {
            return void 0 === this.caveGeneratorsPerChunk[ww] && (this.caveGeneratorsPerChunk[ww] = []), void 0 === this.caveGeneratorsPerChunk[ww][dw] && (this.caveGeneratorsPerChunk[ww][dw] = this.caveMetadataForChunkCache.getOrCreateCaveGeneratorForChunk(ww, dw, this.heightmapVals)), this.caveGeneratorsPerChunk[ww][dw]
          }
        }
        class Nw {
          constructor(ww, dw, xw, sw, Kw, ow) {
            this.heightmapVals = ww, this.spaghettiCaveMetadataForChunk = dw, this.pitCaveMetadataForChunk = xw, this.ravineCaveMetadataForChunk = sw, this.sphereCaveMetadataForChunk = Kw, this.numCaveTypes = ow
          }
          generateAndSet(ww, dw, xw) {
            this.setDefaultCaves(ww, dw, xw), this.generateAndSetSpaghettiCaves(ww, dw, xw), this.generateAndSetPitCaves(ww, dw, xw), this.generateAndSetRavineCaves(ww, dw, xw), this.generateAndSetSphereCaves(ww, dw, xw), this.removeCavesNearWater(ww, dw, xw)
          }
          setDefaultCaves(ww, dw, xw) {
            for (let sw = 0; sw < this.numCaveTypes; sw++) xw.set(ww, dw, sw, ow.e.FloorY, vw.p), xw.set(ww, dw, sw, ow.e.CeilingY, vw.p)
          }
          generateAndSetSpaghettiCaves(ww, dw, xw) {
            for (const sw of this.spaghettiCaveMetadataForChunk) {
              const Kw = sw.caveEdgeNoiseGenerator.getOctaves(ww, dw);
              if (Kw >= Nw.SPAGHETTI_CAVE_EDGE_CUTOFF) continue;
              const Ow = sw.caveHeightNoiseGenerator.getOctaves(ww, dw);
              if (Ow === vw.d) continue;
              if (!(sw.caveHeightThreshold.low < Ow && Ow < sw.caveHeightThreshold.high)) continue;
              let Ww;
              {
                let ww = 1 - Math.abs(Ow - sw.caveHeightThreshold.midpoint) / sw.caveHeightThreshold.halfWidth;
                ww = Math.min(sw.caveHeightPercentageUpperBound, ww), Ww = sw.caveHeightMax * ww
              }
              Kw > 0 && (Ww *= (Nw.SPAGHETTI_CAVE_EDGE_CUTOFF - Kw) / Nw.SPAGHETTI_CAVE_EDGE_CUTOFF);
              const Sw = sw.caveXZPerturbNoiseGenerator.getOctaves(ww, dw),
                Cw = sw.caveXZPerturbNoiseGenerator.getOctaves(ww + 980, dw - 370),
                Hw = sw.caveYPerturbNoiseGenerator.getOctaves(ww + Sw, dw + Cw),
                bw = Math.floor(sw.caveCentreY + Hw - Ww);
              let mw = Math.floor(sw.caveCentreY + Hw + Ww);
              mw + 1 === this.heightmapVals.getOrGenerate(ww, dw, ow.g.GroundHeight) && mw++, xw.set(ww, dw, sw.caveType, ow.e.FloorY, bw), xw.set(ww, dw, sw.caveType, ow.e.CeilingY, mw)
            }
          }
          generateAndSetPitCaves(ww, dw, xw) {
            for (const sw of this.pitCaveMetadataForChunk) {
              const Kw = sw.pitMinX,
                vw = sw.pitMaxX,
                Ow = sw.pitMinZ,
                Ww = sw.pitMaxZ;
              if (ww < sw.reachMinX || ww > sw.reachMaxX || dw < sw.reachMinZ || dw > sw.reachMaxZ) continue;
              const Sw = ww + sw.pitXZPerturbNoiseGenerator.getOctaves(ww, dw),
                Cw = dw + sw.pitXZPerturbNoiseGenerator.getOctaves(ww + 430, dw - 330);
              if (Sw < Kw || Sw > vw || Cw < Ow || Cw > Ww) continue;
              const Hw = null === sw.pitHeightPerturbNoiseGenerator,
                bw = sw.pitFloorYPerturbNoiseGenerator.getOctaves(ww, dw),
                mw = Hw ? 0 : sw.pitHeightPerturbNoiseGenerator.getOctaves(ww, dw);
              let Dw = sw.pitFloorY + bw,
                Yw = sw.pitFloorY + sw.pitHeight + mw;
              const tw = 4,
                Mw = Math.min(Sw - Kw, vw - Sw),
                nw = Math.min(Cw - Ow, Ww - Cw),
                Vw = Math.min(Mw, nw);
              if (Vw < tw) {
                const xw = 1 - Vw / tw;
                Dw += (5 + sw.pitMidpointYPerturbNoiseGenerator.getOctaves(ww, dw)) * xw, Hw || (Yw -= (Yw - Dw) * xw)
              }
              Dw = Math.floor(Dw), Yw = Math.floor(Yw), (Hw || Yw + 1 === this.heightmapVals.getOrGenerate(ww, dw, ow.g.GroundHeight)) && Yw++;
              let Iw = sw.caveType;
              null !== sw.wallType && (Mw <= .9 || nw <= .9) ? Iw = sw.wallType : sw.pitCeilingThickness > 0 && (Yw -= sw.pitCeilingThickness, xw.set(ww, dw, sw.ceilingType, ow.e.FloorY, Yw), xw.set(ww, dw, sw.ceilingType, ow.e.CeilingY, Yw + sw.pitCeilingThickness)), xw.set(ww, dw, Iw, ow.e.FloorY, Dw), xw.set(ww, dw, Iw, ow.e.CeilingY, Yw)
            }
          }
          generateAndSetRavineCaves(ww, dw, xw) {
            for (const Kw of this.ravineCaveMetadataForChunk) {
              const vw = Kw.ravineCentre,
                Ow = Kw.ravineWidth,
                Ww = Kw.ravineLength,
                Sw = ww - vw[0],
                Cw = dw - vw[1];
              if (Sw * Sw + Cw * Cw > Kw.reachDistanceSquared) continue;
              if (Math.abs(Sw * Kw.axisNormalX + Cw * Kw.axisNormalZ) > Kw.reachFromAxis) continue;
              const Hw = ww + Kw.ravineXZPerturbNoiseGenerator.getOctaves(ww, dw),
                bw = dw + Kw.ravineXZPerturbNoiseGenerator.getOctaves(ww + 430, dw - 330),
                mw = (0, sw.F)(vw, Hw, bw);
              if (mw > Ww) continue;
              const Dw = [Hw, bw],
                Yw = vw,
                tw = [vw[0] + Kw.ravineDirection[0], vw[1] + Kw.ravineDirection[1]],
                Mw = (0, sw.s)(Dw, Yw, tw),
                nw = Ow * (1 - mw / Ww);
              if (Mw > nw) continue;
              const Vw = Kw.ravineYPerturbNoiseGenerator.getOctaves(ww, dw);
              let Iw = Kw.ravineFloorY + Vw,
                Nw = Kw.ravineFloorY + Kw.ravineHeight + Vw;
              const Pw = 3,
                yw = nw - Mw;
              if (yw < Pw) {
                const ww = 1 - yw / Pw;
                Iw += Kw.ravineHeight * ww
              }
              Iw = Math.floor(Iw), Nw = Math.floor(Nw), Nw + 1 === this.heightmapVals.getOrGenerate(ww, dw, ow.g.GroundHeight) && Nw++, xw.set(ww, dw, Kw.caveType, ow.e.FloorY, Iw), xw.set(ww, dw, Kw.caveType, ow.e.CeilingY, Nw)
            }
          }
          generateAndSetSphereCaves(ww, dw, xw) {
            for (const sw of this.sphereCaveMetadataForChunk) {
              const Kw = ww - sw.sphereCentreX,
                vw = dw - sw.sphereCentreZ;
              if (Kw * Kw + vw * vw > sw.reachDistanceSquared) continue;
              const Ow = ww + sw.sphereXZPerturbNoiseGenerator.getOctaves(ww, dw),
                Ww = dw + sw.sphereXZPerturbNoiseGenerator.getOctaves(ww + 430, dw - 330),
                Sw = sw.sphereCentreX - Ow,
                Cw = sw.sphereCentreZ - Ww,
                Hw = Sw * Sw + Cw * Cw;
              if (Hw > sw.sphereRadiusSquared) continue;
              const bw = Math.sqrt(sw.sphereRadiusSquared - Hw),
                mw = Math.floor(sw.sphereCentreY - bw);
              let Dw = Math.floor(sw.sphereCentreY + bw);
              Dw + 1 === this.heightmapVals.getOrGenerate(ww, dw, ow.g.GroundHeight) && Dw++, xw.set(ww, dw, sw.caveType, ow.e.FloorY, mw), xw.set(ww, dw, sw.caveType, ow.e.CeilingY, Dw)
            }
          }
          removeCavesNearWater(ww, dw, xw) {
            const sw = this.heightmapVals.getOrGenerate(ww, dw, ow.g.CavesAllowedBelowY);
            if (sw !== vw.l)
              for (let Kw = 0; Kw < this.numCaveTypes; Kw++) {
                if (xw.get(ww, dw, Kw, ow.e.CeilingY) <= sw) continue;
                xw.get(ww, dw, Kw, ow.e.FloorY) <= sw ? xw.set(ww, dw, Kw, ow.e.CeilingY, sw) : (xw.set(ww, dw, Kw, ow.e.FloorY, vw.p), xw.set(ww, dw, Kw, ow.e.CeilingY, vw.p))
              }
          }
        }
        Nw.SPAGHETTI_CAVE_EDGE_CUTOFF = .08;
        const Pw = new Hw.d("cave chunk metadata", 100, 6e4);
        class yw {
          constructor(ww, dw, xw, ow) {
            this.seed = ww, this.spaghettiCaveMetadata = void 0, this.pitCaveMetadata = void 0, this.ravineCaveMetadata = void 0, this.sphereCaveMetadata = void 0, this.numCaveTypes = void 0, this.caveTypeToBlockId = void 0, this.caveTypePrioritization = void 0, this.perChunkCache = Pw.partition();
            let vw = 0;
            const Ow = [],
              Hw = [];
            {
              const {
                spaghettiCaveMetadata: dw,
                nextCaveType: xw
              } = function(ww, dw) {
                const xw = {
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
                  Kw = [...[{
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
                  }].map((ww => ({
                    ...xw,
                    ...ww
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
                  ow = [];
                for (let vw = 0; vw < Kw.length; vw++) {
                  const xw = Kw[vw];
                  let Ow = 0;
                  for (const ww of xw.caveYPerturbNoiseParams) Ow += ww.amplitude;
                  for (let Kw = 0; Kw < xw.count; Kw++) ow.push({
                    caveType: dw++,
                    caveEdgeNoiseGenerator: new sw.j(xw.caveEdgeNoiseParams, `${ww}CaveCutoff${vw}${Kw}`),
                    caveHeightNoiseGenerator: new sw.k(xw.caveHeightNoiseParams, xw.caveHeightNoiseThresholdParams, `${ww}Cave${vw}${Kw}`),
                    caveHeightThreshold: tw(xw.caveHeightNoiseThresholdParams),
                    caveHeightMax: xw.caveHeightMax,
                    caveHeightPercentageUpperBound: xw.caveHeightPercentageUpperBound,
                    caveXZPerturbNoiseGenerator: new sw.j(xw.caveXZPerturbNoiseParams, `${ww}CaveHeightPerturb${vw}${Kw}`),
                    caveYPerturbNoiseGenerator: new sw.j(xw.caveYPerturbNoiseParams, `${ww}CaveHeightNoise${vw}${Kw}`),
                    caveCentreY: xw.caveCentreYMin + Ow
                  })
                }
                return {
                  spaghettiCaveMetadata: ow,
                  nextCaveType: dw
                }
              }(ww, vw);
              this.spaghettiCaveMetadata = dw, vw = xw
            } {
              const {
                pitCaveMetadata: bw,
                nextCaveType: mw
              } = function(ww, dw, xw, ow, vw, Ow, Hw) {
                const bw = [{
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
                    fillBlockId: (0, Ww.D)(ow, xw),
                    wallBlockIds: new Sw.e([{
                      value: xw.Stone.id,
                      weight: 3
                    }, {
                      value: xw["Compressed Messy Stone"].id,
                      weight: 5
                    }, {
                      value: xw.Magma.id,
                      weight: 1
                    }]),
                    ceilingParams: {
                      blockIds: 0,
                      minThickness: 2,
                      maxThickness: 5
                    },
                    numChunksBetweenPits: 2
                  }],
                  mw = [];
                for (const Ww of bw) {
                  let xw = 0;
                  for (const ww of Ww.pitXZPerturbNoiseParams) xw += ww.amplitude;
                  for (let ow = 0; ow < Ww.count; ow++) {
                    const ow = mw.length,
                      bw = new sw.j(Ww.pitXZPerturbNoiseParams, `${ww}DistPitPerturb${ow}`),
                      Dw = `${ww}PitGen${ow}`,
                      Yw = new Kw.b("cavePit", Ww.numChunksBetweenPits, !0, !1, Dw, 100, dw),
                      tw = new Cw(dw, Yw, Ww.pitMaxWidth + 2 * xw, Dw);
                    console.assert(tw.chunkSearchRadius <= Ww.numChunksBetweenPits / 2, `Cannot have overlapping cave features (pits), ${tw.chunkSearchRadius} ${Ww.numChunksBetweenPits/2}`);
                    const Mw = new Sw.m(Ww.pitMinWidth, Ww.pitMaxWidth),
                      nw = new Sw.m(Ww.pitMinFloorY, Ww.pitMaxFloorY),
                      Vw = new Sw.m(Ww.pitMinHeight, Ww.pitMaxHeight),
                      Iw = new sw.j(Ww.pitFloorYPerturbNoiseParams, `${ww}yPitPerturb${ow}`);
                    let Nw = null;
                    null !== Ww.pitHeightPerturbNoiseParams && (Nw = new sw.j(Ww.pitHeightPerturbNoiseParams, `${ww}heightPitPerturb${ow}`));
                    const Pw = new sw.j(Ww.pitMidpointNoiseParams, `${ww}edgesPitPerturb${ow}`),
                      yw = vw++;
                    Ow[yw] = Ww.fillBlockId;
                    let Ew = null;
                    null !== Ww.wallBlockIds && (Ew = vw++, Ow[Ew] = Ww.wallBlockIds);
                    let fw = null,
                      Jw = null;
                    null !== Ww.ceilingParams && (fw = vw++, Jw = new Sw.m(Ww.ceilingParams.minThickness, Ww.ceilingParams.maxThickness), Ow[fw] = Ww.ceilingParams.blockIds), void 0 !== Ww.priority && (Hw[yw] = Ww.priority, null !== Ew && (Hw[Ew] = Ww.priority), null !== fw && (Hw[fw] = Ww.priority)), mw.push({
                      caveType: yw,
                      wallType: Ew,
                      ceilingType: fw,
                      pitCeilingThicknessDistribution: Jw,
                      pitPointGenerator: tw,
                      pitXZPerturbNoiseGenerator: bw,
                      pitWidthDistribution: Mw,
                      pitLengthDistribution: Mw,
                      pitFloorYDistribution: nw,
                      pitHeightDistribution: Vw,
                      pitFloorYPerturbNoiseGenerator: Iw,
                      pitHeightPerturbNoiseGenerator: Nw,
                      pitMidpointYPerturbNoiseGenerator: Pw
                    })
                  }
                }
                return {
                  pitCaveMetadata: mw,
                  nextCaveType: vw
                }
              }(ww, dw, xw, ow, vw, Ow, Hw);
              this.pitCaveMetadata = bw, vw = mw
            } {
              const {
                ravineCaveMetadata: xw,
                nextCaveType: ow
              } = function(ww, dw, xw) {
                const ow = {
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
                  vw = [];
                for (let Ow = 0; Ow < ow.count; Ow++) {
                  const Ww = ow,
                    Hw = new sw.j(Ww.ravineXZPerturbNoiseParams, `${ww}DistRavPerturb${Ow}`);
                  let bw = 0;
                  for (const ww of Ww.ravineXZPerturbNoiseParams) bw += ww.amplitude;
                  const mw = new sw.j(Ww.ravineYPerturbNoiseParams, `${ww}yRavinePerturb${Ow}`),
                    Dw = `${ww}RavineGen${Ow}`,
                    Yw = new Kw.b("caveRav", Ww.numChunksBetweenRavines, !0, !1, Dw, 100, dw),
                    tw = new Cw(dw, Yw, Math.max(Ww.ravineMaxLength, Ww.ravineMaxWidth) + 2 * bw, Dw);
                  console.assert(tw.chunkSearchRadius <= Ww.numChunksBetweenRavines / 2, `Cannot have overlapping cave features (ravines), ${tw.chunkSearchRadius} ${Ww.numChunksBetweenRavines/2}`);
                  const Mw = new Sw.m(Ww.ravineMinWidth, Ww.ravineMaxWidth),
                    nw = new Sw.m(Ww.ravineMinLength, Ww.ravineMaxLength),
                    Vw = new Sw.m(Ww.ravineMinFloorY, Ww.ravineMaxFloorY, !0),
                    Iw = new Sw.m(Ww.ravineMinHeight, Ww.ravineMaxHeight),
                    Nw = new Sw.n(-1, 1);
                  vw.push({
                    caveType: xw++,
                    ravinePointGenerator: tw,
                    ravineXZPerturbNoiseGenerator: Hw,
                    ravineYPerturbNoiseGenerator: mw,
                    ravineWidthDistribution: Mw,
                    ravineLengthDistribution: nw,
                    ravineFloorYDistribution: Vw,
                    ravineHeightDistribution: Iw,
                    ravineXZDirectionDistribution: Nw
                  })
                }
                return {
                  ravineCaveMetadata: vw,
                  nextCaveType: xw
                }
              }(ww, dw, vw);
              this.ravineCaveMetadata = xw, vw = ow
            } {
              const {
                sphereCaveMetadata: xw,
                nextCaveType: ow
              } = function(ww, dw, xw) {
                const ow = {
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
                  vw = [];
                for (let Ow = 0; Ow < ow.count; Ow++) {
                  const Ww = ow,
                    Hw = new sw.j(Ww.sphereXZPerturbNoiseParams, `${ww}DistSpherePerturb${Ow}`);
                  let bw = 0;
                  for (const ww of Ww.sphereXZPerturbNoiseParams) bw += ww.amplitude;
                  const mw = `${ww}SphereGen${Ow}`,
                    Dw = new Kw.b("caveSph", Ww.numChunksBetweenSpheres, !0, !1, mw, 100, dw),
                    Yw = new Cw(dw, Dw, 2 * (Ww.sphereMaxRadius + bw), mw);
                  console.assert(Yw.chunkSearchRadius <= Ww.numChunksBetweenSpheres / 2, `Cannot have overlapping cave features (spheres), ${Yw.chunkSearchRadius} ${Ww.numChunksBetweenSpheres/2}`);
                  const tw = new Sw.m(Ww.sphereMinRadius, Ww.sphereMaxRadius, !0),
                    Mw = new Sw.m(Ww.sphereMinCentreY, Ww.sphereMaxCentreY);
                  vw.push({
                    caveType: xw,
                    spherePointGenerator: Yw,
                    sphereXZPerturbNoiseGenerator: Hw,
                    sphereRadiusDistribution: tw,
                    sphereCentreYDistribution: Mw
                  })
                }
                return {
                  sphereCaveMetadata: vw,
                  nextCaveType: xw
                }
              }(ww, dw, vw);
              this.sphereCaveMetadata = xw, vw = ow
            }
            this.numCaveTypes = vw;
            for (let sw = 0; sw < this.numCaveTypes; sw++) void 0 === Ow[sw] && (Ow[sw] = 0), void 0 === Hw[sw] && (Hw[sw] = 0);
            this.caveTypeToBlockId = Ow, this.caveTypePrioritization = Hw.map(((ww, dw) => ({
              caveType: dw,
              priority: ww
            }))).sort(((ww, dw) => ww.priority - dw.priority)).map((ww => {
              let {
                caveType: dw
              } = ww;
              return dw
            }))
          }
          getOrCreateCaveGeneratorForChunk(ww, dw, xw) {
            const sw = this.getOrBuildCaveMetadataForChunk(ww, dw);
            return new Nw(xw, sw.spaghettiCaveMetadataForChunk, sw.pitCaveMetadataForChunk, sw.ravineCaveMetadataForChunk, sw.sphereCaveMetadataForChunk, this.numCaveTypes)
          }
          getOrBuildCaveMetadataForChunk(ww, dw) {
            const xw = this.perChunkCache.get(ww, dw);
            if (!(0, Ww.J)(xw)) return xw;
            const sw = [(0, Ww.w)(ww), (0, Ww.w)(dw)],
              Kw = {
                spaghettiCaveMetadataForChunk: this.spaghettiCaveMetadata,
                pitCaveMetadataForChunk: this.buildPitCaveMetadataForChunk(sw),
                ravineCaveMetadataForChunk: this.buildRavineCaveMetadataForChunk(sw),
                sphereCaveMetadataForChunk: this.buildSphereCaveMetadataForChunk(sw)
              };
            return this.perChunkCache.set(ww, dw, Kw), Kw
          }
          buildPitCaveMetadataForChunk(ww) {
            const dw = [];
            for (let Kw = 0; Kw < this.pitCaveMetadata.length; Kw++) {
              const ow = this.pitCaveMetadata[Kw],
                vw = ow.pitPointGenerator.getSurroundingFeatures(ww[0], ww[1]);
              for (const ww of vw) {
                var xw, sw;
                const vw = ww[0],
                  Ow = ww[1],
                  Ww = new Sw.i(`pit${vw}|${Ow}|${Kw}${this.seed}`),
                  Cw = ow.pitWidthDistribution.sample(Ww) >> 1,
                  Hw = ow.pitLengthDistribution.sample(Ww) >> 1,
                  bw = vw - Cw,
                  mw = vw + Cw,
                  Dw = Ow - Hw,
                  Yw = Ow + Hw,
                  tw = ow.pitXZPerturbNoiseGenerator.maxMagnitude(),
                  Mw = ow.pitFloorYDistribution.sample(Ww),
                  nw = ow.pitHeightDistribution.sample(Ww),
                  Vw = null !== (xw = null === (sw = ow.pitCeilingThicknessDistribution) || void 0 === sw ? void 0 : sw.sample(Ww)) && void 0 !== xw ? xw : 0;
                dw.push({
                  caveType: ow.caveType,
                  wallType: ow.wallType,
                  ceilingType: ow.ceilingType,
                  pitCeilingThickness: Vw,
                  pitMinX: bw,
                  pitMaxX: mw,
                  pitMinZ: Dw,
                  pitMaxZ: Yw,
                  reachMinX: bw - tw,
                  reachMaxX: mw + tw,
                  reachMinZ: Dw - tw,
                  reachMaxZ: Yw + tw,
                  pitFloorY: Mw,
                  pitHeight: nw,
                  pitXZPerturbNoiseGenerator: ow.pitXZPerturbNoiseGenerator,
                  pitFloorYPerturbNoiseGenerator: ow.pitFloorYPerturbNoiseGenerator,
                  pitHeightPerturbNoiseGenerator: ow.pitHeightPerturbNoiseGenerator,
                  pitMidpointYPerturbNoiseGenerator: ow.pitMidpointYPerturbNoiseGenerator
                })
              }
            }
            return dw
          }
          buildRavineCaveMetadataForChunk(ww) {
            const dw = [];
            for (let xw = 0; xw < this.ravineCaveMetadata.length; xw++) {
              const Kw = this.ravineCaveMetadata[xw],
                ow = Kw.ravinePointGenerator.getSurroundingFeatures(ww[0], ww[1]);
              for (const ww of ow) {
                const ow = ww[0],
                  vw = ww[1],
                  Ow = new Sw.i(`rav${ow}|${vw}|${xw}${this.seed}`),
                  Ww = Kw.ravineWidthDistribution.sample(Ow),
                  Cw = Kw.ravineLengthDistribution.sample(Ow),
                  Hw = Kw.ravineFloorYDistribution.sample(Ow),
                  bw = Kw.ravineHeightDistribution.sample(Ow),
                  mw = [Kw.ravineXZDirectionDistribution.sample(Ow), Kw.ravineXZDirectionDistribution.sample(Ow)];
                (0, sw.D)(mw);
                const Dw = Math.SQRT2 * Kw.ravineXZPerturbNoiseGenerator.maxMagnitude(),
                  Yw = Cw + Dw,
                  tw = Math.hypot(mw[0], mw[1]);
                dw.push({
                  caveType: Kw.caveType,
                  ravineCentre: ww,
                  ravineWidth: Ww,
                  ravineLength: Cw,
                  ravineFloorY: Hw,
                  ravineHeight: bw,
                  ravineDirection: mw,
                  reachDistanceSquared: Yw * Yw,
                  axisNormalX: -mw[1] / tw,
                  axisNormalZ: mw[0] / tw,
                  reachFromAxis: Math.max(Ww, 0) + Dw,
                  ravineXZPerturbNoiseGenerator: Kw.ravineXZPerturbNoiseGenerator,
                  ravineYPerturbNoiseGenerator: Kw.ravineYPerturbNoiseGenerator
                })
              }
            }
            return dw
          }
          buildSphereCaveMetadataForChunk(ww) {
            const dw = [];
            for (let xw = 0; xw < this.sphereCaveMetadata.length; xw++) {
              const sw = this.sphereCaveMetadata[xw],
                Kw = sw.spherePointGenerator.getSurroundingFeatures(ww[0], ww[1]);
              for (const ww of Kw) {
                const Kw = ww[0],
                  ow = ww[1],
                  vw = new Sw.i(`sph${Kw}|${ow}|${xw}${this.seed}`),
                  Ow = sw.sphereRadiusDistribution.sample(vw),
                  Ww = Ow * Ow,
                  Cw = sw.sphereCentreYDistribution.sample(vw),
                  Hw = Ow + Math.SQRT2 * sw.sphereXZPerturbNoiseGenerator.maxMagnitude();
                dw.push({
                  caveType: sw.caveType,
                  sphereRadiusSquared: Ww,
                  sphereCentreX: Kw,
                  sphereCentreY: Cw,
                  sphereCentreZ: ow,
                  reachDistanceSquared: Hw * Hw,
                  sphereXZPerturbNoiseGenerator: sw.sphereXZPerturbNoiseGenerator
                })
              }
            }
            return dw
          }
        }
        var Ew = xw(441),
          fw = xw(66524);
        class Jw {
          constructor(ww) {
            this.itemMetadata = ww
          }
          getPossibleEnchantmentsForItem(ww) {
            var dw, xw;
            if (!Object.hasOwn(this.itemMetadata, ww)) return [];
            const sw = this.itemMetadata[ww].name;
            return null !== (dw = null !== (xw = pw[sw]) && void 0 !== xw ? xw : pw[sw.slice(sw.lastIndexOf(" ") + 1)]) && void 0 !== dw ? dw : []
          }
          chooseRandomEnchantmentAttributes(ww, dw, xw, sw) {
            const Kw = [...xw],
              ow = {
                enchantments: {},
                enchantmentTier: dw,
                id: sw
              },
              vw = Tw[dw];
            for (let Ww = 0; Ww < vw; Ww++) {
              var Ow;
              if (0 === Kw.length) {
                console.warn("Ran out of enchantments to choose from");
                break
              }
              const {
                enchantments: dw
              } = ow, xw = Kw[Math.floor(ww.next() * Kw.length)];
              dw[xw] = (null !== (Ow = dw[xw]) && void 0 !== Ow ? Ow : 0) + 1, dw[xw] >= Uw && Kw.splice(Kw.indexOf(xw), 1)
            }
            return ow
          }
        }
        const pw = {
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
          Tw = {
            "Tier 1": 1,
            "Tier 2": 2,
            "Tier 3": 3,
            "Tier 4": 4,
            "Tier 5": 5
          },
          Uw = 3;
        const iw = [0, 90, 180, 270],
          aw = /^(meta\|rot\d)\|([lrud]+)$/,
          Aw = "nesw",
          jw = /^meta\|([nesw]*)\|?(Stacked)?$/,
          hw = ["nx", "px", "ny", "py", "nz", "pz"],
          qw = [
            [-1, 0, 0],
            [1, 0, 0],
            [0, -1, 0],
            [0, 1, 0],
            [0, 0, -1],
            [0, 0, 1]
          ],
          uw = /^meta\|conn\|([a-z_]+)$/;

        function rw(ww, dw, xw) {
          const sw = new Set(ww.split("_").map((ww => {
            const [sw, Kw, ow] = qw[hw.indexOf(ww)];
            let [vw, Ow] = [sw, ow];
            xw && ([vw, Ow] = [Ow, vw]);
            for (let xw = 0; xw < dw; xw++)[vw, Ow] = [-Ow, vw];
            return qw.findIndex((ww => ww[0] === vw && ww[1] === Kw && ww[2] === Ow))
          })));
          return hw.filter(((ww, dw) => sw.has(dw))).join("_")
        }
        const lw = /^(meta\|rot\d(?:\|Up|\|Down)?)\|conn\|([a-z_]+)$/,
          kw = /(?:^| )Glass Pane$/,
          Qw = /^Patterned .+ Glass Pane$/,
          Rw = /^meta\|([xz])(?:\|([a-z_]+))?$/,
          zw = /^meta\|arms\|([a-z_]+)(?:\|([xz]))?$/,
          ew = {
            x: "ny_py_nz_pz",
            z: "nx_px_ny_py"
          };

        function Gw(ww) {
          const dw = ww.split("_").filter((ww => !ww.endsWith("y")));
          return 2 !== dw.length ? void 0 : dw[0][0] === dw[1][0] ? "z" : "x"
        }
        const Fw = function(ww) {
          const dw = new WeakMap;
          return (xw, sw) => {
            let Kw = dw.get(xw);
            return void 0 === Kw && (Kw = ww(xw, sw), dw.set(xw, Kw)), Kw
          }
        }((ww => new Zw(ww)));
        class Zw {
          constructor(ww) {
            this.blockMetadata = ww, this.blockIdMappings = new Map, this.maxBlockId = void 0;
            const dw = new Set(Object.keys(ww).map((dw => ww[dw].id)));
            dw.add(0), this.maxBlockId = Math.max(...dw)
          }
          static
          for (ww) {
            return Fw(ww)
          }
          getBlockIdMapping(ww, dw) {
            const xw = this.getBlockIdMappingKey(ww, dw);
            let sw = this.blockIdMappings.get(xw);
            return void 0 === sw && iw.includes(ww) && (sw = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, ww, dw), this.blockIdMappings.set(xw, sw)), sw
          }
          turnBlockId(ww, dw, xw) {
            return this.mapBlockId(this.blockMetadata[ww], dw, this.getRotationMapping(dw, xw), xw)
          }
          getBlockIdMappingKey(ww, dw) {
            return `r${ww}|m${Number(dw)}`
          }
          createBlockIdMapping(ww, dw, xw, sw) {
            const Kw = new Uint16Array(dw + 1),
              ow = this.getRotationMapping(xw, sw);
            for (const vw in ww) {
              const dw = ww[vw];
              Kw[dw.id] = this.mapBlockId(dw, xw, ow, sw)
            }
            return Kw
          }
          getRotationMapping(ww, dw) {
            const xw = Math.round(ww / 90),
              sw = new Uint8Array(4);
            for (let Kw = 0; Kw < 4; Kw++) sw[Kw] = (4 + Kw - xw) % 4;
            if (dw) {
              let ww = sw[0];
              sw[0] = sw[1], sw[1] = ww, ww = sw[2], sw[2] = sw[3], sw[3] = ww
            }
            return sw
          }
          mapBlockId(ww, dw, xw, sw) {
            var Kw, ow, vw, Ow;
            const {
              blockMetadata: Ww
            } = this, Sw = Math.round(dw / 90), {
              id: Cw,
              meta: Hw
            } = ww, {
              rot: bw,
              rootName: mw,
              metaStr: Dw
            } = Hw;
            let Yw;
            const [, tw, Mw] = null !== (Kw = jw.exec(Dw)) && void 0 !== Kw ? Kw : [], nw = !0 === (null === (ow = Ww[mw]) || void 0 === ow ? void 0 : ow.connectedTexture) ? null === (vw = uw.exec(Dw)) || void 0 === vw ? void 0 : vw[1] : void 0, Vw = !0 === (null === (Ow = Ww[mw]) || void 0 === Ow ? void 0 : Ow.connectedTexture) ? lw.exec(Dw) : null;
            if (null !== Vw) {
              var Iw, Nw, Pw;
              const [, ww, Kw] = Vw, ow = `${mw}|${ww}`, vw = Ww[mw], Ow = null !== (Iw = Ww[ow]) && void 0 !== Iw ? Iw : vw.rootMetaDesc === ow ? vw : void 0, Hw = void 0 === Ow ? void 0 : Ww[this.mapBlockId(Ow, dw, xw, sw)], bw = null === Hw || void 0 === Hw ? void 0 : Hw.name;
              Yw = null !== (Nw = null === (Pw = Ww[`${void 0===bw||bw.includes("|meta|")?bw:`${bw}|meta|rot1`}|conn|${rw(Kw,Sw,sw)}`]) || void 0 === Pw ? void 0 : Pw.id) && void 0 !== Nw ? Nw : Cw
            } else if (kw.test(mw)) {
              var yw, Ew;
              Yw = null !== (yw = null === (Ew = Ww[function(ww, dw, xw, sw) {
                var Kw, ow;
                const vw = ww => (Number(sw) + xw) % 2 === 0 ? ww : "x" === ww ? "z" : "x",
                  [, Ow, Ww] = null !== (Kw = zw.exec(dw)) && void 0 !== Kw ? Kw : [];
                if (void 0 !== Ow) {
                  const dw = rw(Ow, xw, sw),
                    Kw = null !== Ww && void 0 !== Ww ? Ww : Gw(Ow),
                    ow = Kw && vw(Kw);
                  return `${ww}|meta|arms|${dw}${ow===Gw(dw)?"":`|${ow}`}`
                }
                const [, Sw = "z", Cw] = null !== (ow = Rw.exec(dw)) && void 0 !== ow ? ow : [], Hw = vw(Sw);
                if (Qw.test(ww)) return "z" === Hw ? ww : `${ww}|meta|x`;
                const bw = null !== Cw && void 0 !== Cw ? Cw : ew[Sw],
                  mw = "none" === bw ? "" : rw(bw, xw, sw);
                return "z" === Hw && mw === ew.z ? ww : `${ww}|meta|${Hw}|${""===mw?"none":mw}`
              }(mw, Dw, Sw, sw)]) || void 0 === Ew ? void 0 : Ew.id) && void 0 !== yw ? yw : Cw
            } else if (void 0 !== nw) {
              var fw, Jw;
              Yw = null !== (fw = null === (Jw = Ww[`${mw}|meta|conn|${rw(nw,Sw,sw)}`]) || void 0 === Jw ? void 0 : Jw.id) && void 0 !== fw ? fw : Cw
            } else if (void 0 !== tw) {
              var pw, Tw;
              Yw = null !== (pw = null === (Tw = Ww[`${mw}|meta|${[Aw.split("").filter(((ww,dw)=>tw.split("").some((ww=>{const xw=Aw.indexOf(ww);return((sw?3-xw:xw)+Sw)%4===dw})))).join(""),Mw].filter(Boolean).join("|")}`]) || void 0 === Tw ? void 0 : Tw.id) && void 0 !== pw ? pw : Cw
            } else if (null === bw) Yw = Cw;
            else {
              var Uw, iw, hw;
              const ww = xw[bw - 1] + 1;
              let dw = Dw.replace(`rot${bw}`, `rot${ww}`);
              sw && Hw.stairsCorner && (dw = dw.replace(/(Left|Right)$/, (ww => "Left" === ww ? "Right" : "Left"))), sw && "Chest" === mw && (dw = dw.replace(/\|(left|right)$/, ((ww, dw) => "left" === dw ? "|right" : "|left"))), sw && "door" === (null === (Uw = Ww[mw]) || void 0 === Uw ? void 0 : Uw.model) && (dw = dw.endsWith("|right") ? dw.slice(0, -6) : `${dw}|right`);
              const Kw = aw.exec(dw);
              if (sw && null !== Kw) {
                const ww = "lrud".split("").filter((ww => Kw[2].includes("l" === ww ? "r" : "r" === ww ? "l" : ww)));
                dw = `${Kw[1]}|${ww.join("")}`
              }
              const ow = `${mw}|${dw}`;
              if (Yw = null !== (iw = null === (hw = Ww[ow]) || void 0 === hw ? void 0 : hw.id) && void 0 !== iw ? iw : null, null === Yw) {
                const ww = Ww[mw];
                Yw = ww.rootMetaDesc === ow ? ww.id : Cw
              }
            }
            return Yw
          }
        }
        var Xw = xw(66388),
          Bw = xw.n(Xw);
        let Lw = (ww, dw, xw) => {
            let sw = (2 << Math.log(ww.length - 1) / Math.LN2) - 1,
              Kw = -~(1.6 * sw * dw / ww.length);
            return function() {
              let ow = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dw,
                vw = "";
              for (;;) {
                let dw = xw(Kw),
                  Ow = 0 | Kw;
                for (; Ow--;)
                  if (vw += ww[dw[Ow] & sw] || "", vw.length === ow) return vw
              }
            }
          },
          gw = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";
        var wd = xw(66549),
          dd = xw(66427),
          xd = xw(66558);
        const sd = [0, -1, 0],
          Kd = [0, 1, 0],
          od = [-1, 0, 0],
          vd = [1, 0, 0],
          Od = [0, 0, -1],
          Wd = [0, 0, 1];

        function Sd(ww, dw) {
          const {
            Jd: xw,
            jd: sw,
            shallowClusterY: Kw,
            deepClusterY: ow
          } = ww;
          if (void 0 === sw || void 0 === Kw || void 0 === ow) return xw;
          return xw + (sw - xw) * Math.max(0, Math.min(1, (Kw - dw) / (Kw - ow)))
        }

        function Cd(ww, dw, xw) {
          const sw = [];
          return xw.yd && sw.push({
            offset: sd,
            eW: ww[dw].id
          }), xw.Ed && sw.push({
            offset: od,
            eW: ww[`${dw}|meta|rot2|side`].id
          }, {
            offset: vd,
            eW: ww[`${dw}|meta|rot4|side`].id
          }, {
            offset: Od,
            eW: ww[`${dw}|meta|rot1|side`].id
          }, {
            offset: Wd,
            eW: ww[`${dw}|meta|rot3|side`].id
          }), xw.fd && sw.push({
            offset: Kd,
            eW: ww[`${dw}|meta|rot1|top`].id
          }), sw
        }

        function Hd(ww, dw) {
          return null === dw ? function(ww) {
            return [{
              seedPrefix: "crystal",
              anchorOptions: Cd(ww, "Crystal", {
                yd: !0,
                Ed: !0,
                fd: !0
              }),
              clusterBoxSize: 4,
              pd: .8,
              Td: 0,
              Jd: .12,
              jd: .25,
              shallowClusterY: -20,
              deepClusterY: -85
            }, {
              seedPrefix: "mushroom",
              anchorOptions: Cd(ww, "Glowing Mushroom", {
                yd: !0,
                Ed: !0,
                fd: !1
              }),
              clusterBoxSize: 4,
              pd: .7,
              Td: 2,
              Jd: .58
            }]
          }(ww) : dw.map((dw => function(ww, dw) {
            const xw = dw.Ud;
            return {
              seedPrefix: dw.blockName,
              anchorOptions: Cd(ww, dw.blockName, {
                yd: dw.yd,
                Ed: dw.Ed,
                fd: dw.fd
              }),
              clusterBoxSize: 4,
              pd: dw.pd,
              Td: dw.Td,
              Jd: dw.Jd,
              jd: null === xw || void 0 === xw ? void 0 : xw.jd,
              shallowClusterY: null === xw || void 0 === xw ? void 0 : xw.hd,
              deepClusterY: null === xw || void 0 === xw ? void 0 : xw.qd
            }
          }(ww, dw)))
        }

        function bd(ww, dw, xw, sw, Kw) {
          for (let Ow = 0; Ow < xw.numCaveTypes; Ow++) {
            if (sw && 0 !== xw.caveTypeToBlockIds[Ow]) continue;
            const Ww = xw.getOrGenerate(ww, dw, Ow, ow.e.FloorY);
            if (Ww === vw.p) continue;
            Dd(Kw, Ww, xw.getOrGenerate(ww, dw, Ow, ow.e.CeilingY))
          }
        }

        function md(ww, dw, xw, sw) {
          const Kw = [];
          return bd(ww, dw, xw, sw, Kw), Kw
        }

        function Dd(ww, dw, xw) {
          let sw = 0;
          for (; sw < ww.length;) {
            const Kw = ww[sw];
            if (dw > Kw.ceilingY) break;
            xw < Kw.floorY ? sw++ : (dw = Math.min(Kw.floorY, dw), xw = Math.max(Kw.ceilingY, xw), ww.splice(sw, 1))
          }
          ww.splice(sw, 0, {
            floorY: dw,
            ceilingY: xw
          })
        }
        class Yd {
          constructor(ww) {
            this.caveHeightmapVals = ww
          }
          generate(ww, dw) {
            return md(ww, dw, this.caveHeightmapVals, !1)
          }
        }
        class td {
          constructor(ww, dw, xw, sw) {
            this.caveHeightmapVals = ww, this.heightmapVals = dw, this.surfaceMargin = xw, this.minCaveHeight = sw
          }
          generate(ww, dw) {
            const xw = md(ww, dw, this.caveHeightmapVals, !0);
            if (0 === xw.length) return xw;
            const sw = this.heightmapVals.getOrGenerate(ww, dw, ow.g.GroundHeight) - this.surfaceMargin,
              {
                minCaveHeight: Kw
              } = this,
              vw = [];
            for (const ow of xw) {
              const ww = Math.min(ow.ceilingY, sw);
              ww - ow.floorY + 1 < Kw || vw.push(ww === ow.ceilingY ? ow : {
                floorY: ow.floorY,
                ceilingY: ww
              })
            }
            return vw
          }
        }
        class cd {
          constructor(ww, dw, xw, Kw) {
            this.heightmapVals = ww, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new sw.o(new Yd(dw)), this.decoratableCavesCache = new sw.o(new td(dw, ww, xw, Kw))
          }
          getAllCaves(ww, dw) {
            return this.allCavesCache.getOrGenerate(ww, dw)
          }
          getGroundHeight(ww, dw) {
            return this.heightmapVals.getOrGenerate(ww, dw, ow.g.GroundHeight)
          }
          getDecoratableCaves(ww, dw) {
            return this.decoratableCavesCache.getOrGenerate(ww, dw)
          }
        }

        function Md(ww, dw, xw, sw) {
          if (dw > sw.getGroundHeight(ww, xw)) return !1;
          const Kw = sw.getAllCaves(ww, xw);
          for (const ow of Kw)
            if (dw >= ow.floorY && dw <= ow.ceilingY) return !1;
          return !0
        }

        function nd(ww, dw, xw, sw, Kw, ow) {
          let vw = null;
          const Ow = [];
          for (const Ww of sw) {
            Md(ww + Ww.offset[0], dw + Ww.offset[1], xw + Ww.offset[2], ow) && (Ww.offset === sd ? vw = Ww : Ow.push(Ww))
          }
          return null !== vw ? vw : 0 === Ow.length ? null : Ow[Math.floor(Kw * Ow.length)]
        }
        class Vd {
          constructor(ww, dw, xw) {
            let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            this.Ub = dw, this.seed = xw, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
            const ow = Hd(ww, sw);
            let vw = 0,
              Ow = 0;
            for (const Kw of ow) {
              var Ww;
              if (!Number.isInteger(Kw.clusterBoxSize) || Kw.clusterBoxSize < 2 || Kw.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${Kw.seedPrefix}" has invalid clusterBoxSize (${Kw.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs at least one cell per axis).`);
              const ww = Kw.clusterBoxSize >> 1;
              ww > vw && (vw = ww), Ow += Math.max(Kw.Jd, null !== (Ww = Kw.jd) && void 0 !== Ww ? Ww : Kw.Jd)
            }
            if (Ow > 1) throw new Error(`Cave decoration cluster chances sum to ${Ow} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
            this.pointsGen = new Kw.b("caveDeco", 10, !1, !0, xw, 4, dw, null, !0), this.pointsGen.assertReachableFromChunkCentre(dw, vw), this.configs = ow, this.maxHalfBox = vw
          }
          getDecorationsForChunkColumn(ww, dw, xw, sw) {
            const Kw = [],
              ow = this.Ub,
              vw = ww + ow,
              Ow = dw + ow,
              Ww = new cd(xw, sw, 4, 3),
              Sw = ww + (ow >> 1),
              Cw = dw + (ow >> 1),
              Hw = this.pointsGen.getPointsAroundPoint(Sw, Cw),
              bw = this.maxHalfBox;
            for (const mw of Hw) {
              const xw = mw[0],
                sw = mw[1];
              xw + bw <= ww || xw - bw >= vw || sw + bw <= dw || sw - bw >= Ow || this.collectClusterPlacements(xw, sw, ww, vw, dw, Ow, Ww, Kw)
            }
            return Kw
          }
          static addCaveDecorationsToChunk(ww, dw, xw, sw, Kw, ow) {
            const vw = xw + Kw;
            for (const Ow of ow) Ow.y >= xw && Ow.y < vw && ww.set(Ow.x - dw, Ow.y - xw, Ow.z - sw, Ow.eW)
          }
          collectClusterPlacements(ww, dw, xw, sw, Kw, ow, vw, Ow) {
            const Ww = vw.getDecoratableCaves(ww, dw);
            if (0 === Ww.length) return;
            const Cw = new Sw.i(`${this.seed}|${ww}|${dw}|cluster`),
              Hw = Cw.next(),
              bw = Cw.next(),
              mw = Cw.next(),
              Dw = Ww[Math.floor(Hw * Ww.length)],
              Yw = Dw.floorY + Math.floor(bw * (Dw.ceilingY - Dw.floorY + 1));
            let tw = 0,
              Mw = null;
            for (const Sw of this.configs)
              if (tw += Sd(Sw, Yw), mw < tw) {
                Mw = Sw;
                break
              } if (null === Mw) return;
            const nw = [];
            if (this.scatterClusterCells(ww, Yw, dw, Mw, vw, Cw, nw), !(nw.length < Mw.Td))
              for (const Sw of nw) Sw.x >= xw && Sw.x < sw && Sw.z >= Kw && Sw.z < ow && Ow.push(Sw)
          }
          scatterClusterCells(ww, dw, xw, sw, Kw, ow, vw) {
            const {
              clusterBoxSize: Ow,
              pd: Ww,
              anchorOptions: Sw
            } = sw, Cw = Ow >> 1, Hw = ww - Cw, bw = dw - Cw, mw = xw - Cw;
            for (let Dw = 0; Dw < Cw; Dw++)
              for (let ww = 0; ww < Cw; ww++)
                for (let dw = 0; dw < Cw; dw++) {
                  const xw = ow.next(),
                    sw = ow.next(),
                    Ow = ow.next();
                  if (xw >= Ww) continue;
                  const Cw = Math.floor(8 * sw),
                    Yw = Hw + 2 * Dw + (1 & Cw),
                    tw = bw + 2 * ww + (Cw >> 1 & 1),
                    Mw = mw + 2 * dw + (Cw >> 2 & 1);
                  if (!Id(Yw, tw, Mw, Kw)) continue;
                  const nw = nd(Yw, tw, Mw, Sw, Ow, Kw);
                  null !== nw && vw.push({
                    x: Yw,
                    y: tw,
                    z: Mw,
                    eW: nw.eW
                  })
                }
          }
        }

        function Id(ww, dw, xw, sw) {
          const Kw = sw.getDecoratableCaves(ww, xw);
          for (const ow of Kw)
            if (dw >= ow.floorY && dw <= ow.ceilingY) return !0;
          return !1
        }
        var Nd = xw(66510),
          Pd = xw(66418);
        const yd = [{
          blockName: "Moonstone Ore",
          radius: 2,
          Gd: 40,
          bd: -85,
          Dd: -85,
          Fd: .5
        }, {
          blockName: "Diamond Ore",
          radius: 2,
          Gd: 13,
          bd: -100,
          Dd: -85,
          Fd: .28
        }, {
          blockName: "Gold Ore",
          radius: 2,
          Gd: 10,
          bd: -100,
          Dd: -75,
          Fd: .4
        }, {
          blockName: "Iron Ore",
          radius: 2,
          Gd: 5,
          bd: -80,
          Dd: 15,
          Fd: .5
        }, {
          blockName: "Coal Ore",
          radius: 3,
          Gd: 4,
          bd: -60,
          Dd: 40,
          Fd: .5
        }];
        class Ed {
          constructor(ww, dw, xw, sw) {
            this.seed = dw, this.Ub = xw, this.zd = void 0, this.zd = sw.map((sw => {
              const ow = new Kw.b("ore", sw.Gd, !1, !0, `${dw}${sw.blockName}`, 20, xw, null, !0);
              return ow.assertReachableFromChunkCentre(xw, sw.radius), {
                eW: (0, Ww.D)(sw.blockName, ww),
                radius: sw.radius,
                Gd: sw.Gd,
                bd: sw.bd,
                Dd: sw.Dd,
                Fd: sw.Fd,
                pointGenerator: ow
              }
            }))
          }
          getOreBlocksForChunk(ww, dw) {
            const xw = [],
              Kw = new Sw.i(`${ww}${dw}${this.seed}oreExists`);
            for (const ow of this.zd) {
              const vw = ow.pointGenerator.getPointsAroundPoint(ww + this.Ub / 2, dw + this.Ub / 2),
                Ow = ww + this.Ub + ow.radius,
                Ww = ww - ow.radius - 1,
                Cw = dw + this.Ub + ow.radius,
                Hw = dw - ow.radius - 1;
              for (const bw of vw) {
                if (bw[0] >= Ow || bw[0] <= Ww || bw[1] >= Cw || bw[1] <= Hw) continue;
                const vw = new Sw.i(`${bw[0]}${bw[1]}${this.seed}ore`),
                  mw = Math.floor(vw.next() * (ow.Dd + 1 - ow.bd)) + ow.bd,
                  Dw = Math.max(ww, bw[0] - ow.radius),
                  Yw = Math.min(ww + this.Ub - 1, bw[0] + ow.radius),
                  tw = Math.max(dw, bw[1] - ow.radius),
                  Mw = Math.min(dw + this.Ub - 1, bw[1] + ow.radius);
                for (let ww = Dw; ww <= Yw; ww++)
                  for (let dw = tw; dw <= Mw; dw++) {
                    (0, sw.z)(bw, ww, dw) > ow.radius || (Kw.next() >= ow.Fd || xw.push(ww, mw, dw, ow.eW))
                  }
              }
            }
            return new Int32Array(xw)
          }
          addOresToChunk(ww, dw, xw, sw, Kw, vw, Ow) {
            const Ww = xw + this.Ub,
              Sw = Ow.length;
            for (let Cw = 0; Cw < Sw; Cw += 4) {
              const Sw = Ow[Cw + 1];
              if (Sw < xw || Sw >= Ww) continue;
              const Hw = Ow[Cw],
                bw = Ow[Cw + 2];
              if (Sw < vw.get(Hw, bw, ow.g.GroundHeight) - Kw) {
                const Kw = Ow[Cw + 3];
                ww.set(Hw - dw, Sw - xw, bw - sw, Kw)
              }
            }
          }
        }
        class fd {
          constructor() {
            this.blocks = [], this.startY = 0
          }
          set(ww, dw, xw, sw) {
            return this.blocks.push(ww, this.startY + dw, xw, sw), sw
          }
        }
        class Jd {
          constructor(ww, dw, xw, sw) {
            this.Ub = ww, this.biomeSelector = dw, this.seed = xw, this.random = new Sw.i(""), this.lilyPadId = void 0, this.lilyPadId = sw["Lily Pad"].id
          }
          getInfoForChunkColumn(ww, dw, xw, sw, Kw, Ow) {
            const Ww = [],
              Sw = [],
              Cw = [],
              Hw = new fd;
            let bw = 1 / 0,
              mw = -1 / 0,
              Dw = !1;
            for (let Yw = ww; Yw < ww + this.Ub; Yw++)
              for (let tw = dw; tw < dw + this.Ub; tw++) {
                const Mw = this.biomeSelector.getBiomeFromId(Kw.biomeIds.get(Yw, tw)),
                  Vw = xw.getOrGenerate(Yw, tw, ow.g.GroundHeight),
                  Iw = xw.getOrGenerate(Yw, tw, ow.g.WaterHeight);
                bw = Math.min(bw, Vw), mw = Math.max(mw, Vw);
                const Nw = Yw - ww,
                  Pw = tw - dw;
                if (Iw !== vw.r) {
                  Dw = !0, Vw < Iw && Ww.push(Nw, Pw, Vw + 1, Iw, Mw.topwaterBlockType), Mw.hasScatteredLakes && 1 === xw.getOrGenerate(Yw, tw, ow.g.IsLake) && (this.random.reseed(`${Yw}|${tw}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(Yw, tw, xw) && Cw.push(Nw, Iw + 1, Pw, this.lilyPadId));
                  continue
                }
                let yw = Mw.floraGenerator;
                if (Mw.hasScatteredLakes && this.isBesideLake(Yw, tw, xw) && (this.random.reseed(`${Yw}|${tw}|${this.seed}oasisShore`), this.random.next() < .85 && (Sw.push(Nw, Vw, Pw), yw = this.biomeSelector.baseBiome.floraGenerator)), !nw.isInCave(Yw, Vw, tw, sw) && !wd.e.isWithinFixedPointPrefab(Yw, tw, Ow))
                  for (let xw = Vw + 1; xw <= Vw + Mw.maxFloraHeight; xw += this.Ub) Hw.startY = xw, yw.addBiomeFloraToColumn(Hw, ww, dw, Yw, xw, tw, Vw)
              }
            return {
              minTerrainHeight: bw,
              maxTerrainHeight: mw,
              hasWater: Dw,
              water: new Int32Array(Ww),
              banks: new Int32Array(Sw),
              flora: new Int32Array(Hw.blocks),
              lilyPads: new Int32Array(Cw)
            }
          }
          static hasFloraAt(ww, dw, xw, sw) {
            let {
              flora: Kw
            } = ww;
            for (let ow = 0; ow < Kw.length; ow += 4)
              if (Kw[ow] === dw && Kw[ow + 2] === xw && sw.has(Kw[ow + 3])) return !0;
            return !1
          }
          isInsideWater(ww, dw, xw) {
            return xw.getOrGenerate(ww + 1, dw, ow.g.WaterHeight) !== vw.r && xw.getOrGenerate(ww - 1, dw, ow.g.WaterHeight) !== vw.r && xw.getOrGenerate(ww, dw + 1, ow.g.WaterHeight) !== vw.r && xw.getOrGenerate(ww, dw - 1, ow.g.WaterHeight) !== vw.r
          }
          isBesideLake(ww, dw, xw) {
            return this.isLakeWater(ww + 1, dw, xw) || this.isLakeWater(ww - 1, dw, xw) || this.isLakeWater(ww, dw + 1, xw) || this.isLakeWater(ww, dw - 1, xw)
          }
          isLakeWater(ww, dw, xw) {
            return xw.getOrGenerate(ww, dw, ow.g.WaterHeight) !== vw.r && 1 === xw.getOrGenerate(ww, dw, ow.g.IsLake)
          }
        }
        const pd = 32,
          Td = ["getPointsAroundPoint", "_getPointsSurroundingCell", "getCell", "getCellCoordFromGlobalCoord", "generateRandomPointsForCell", "getClosestPoint"];

        function Ud(ww) {
          return 65535 & ww
        }

        function id(ww, dw, xw) {
          return "object" === typeof ww && null !== ww && ww.constructor === dw && xw.every((xw => ww[xw] === dw.prototype[xw]))
        }

        function Ad(ww) {
          return 0 | ww
        }

        function jd(ww) {
          const dw = [];
          for (const xw of ww) {
            const ww = (0, dd.e)(xw);
            if (null === ww) return null;
            dw.push(ww)
          }
          return dw
        }

        function hd(ww) {
          if (!id(ww, Kw.b, Td)) return null;
          const dw = ww,
            xw = (0, dd.e)(dw.gridSize),
            sw = (0, dd.e)(dw.minDist);
          return dw.useJitteredGrid && dw.useKthClosestPoint && "string" === typeof dw.seed && null !== xw && null !== sw ? {
            seed: dw.seed,
            gridSize: xw,
            minDistance: sw
          } : null
        }

        function qd(ww) {
          const dw = [];
          for (const Hw of ww.anchorOptions) {
            const ww = jd([Hw.offset[0], Hw.offset[1], Hw.offset[2], Hw.eW]);
            if (null === ww) return null;
            const [xw, sw, Kw, ow] = ww;
            dw.push({
              offset: [xw, sw, Kw],
              eW: ow,
              below: Hw.offset === sd
            })
          }
          const xw = jd([ww.clusterBoxSize, ww.pd, ww.Td, ww.Jd]);
          if (null === xw) return null;
          const [sw, Kw, ow, vw] = xw, {
            jd: Ow,
            shallowClusterY: Ww,
            deepClusterY: Sw
          } = ww;
          let Cw = null;
          if (void 0 !== Ow && void 0 !== Ww && void 0 !== Sw) {
            const ww = jd([Ow, Ww, Sw]);
            if (null === ww) return null;
            Cw = [ww[0], ww[1], ww[2]]
          }
          return {
            anchors: dw,
            clusterBoxSize: sw,
            pd: Kw,
            Td: ow,
            Jd: vw,
            ramp: Cw
          }
        }

        function ud(ww) {
          if (!id(ww, Nd.c, ["addBiomeFloraToColumn"])) return null;
          const dw = ww,
            xw = jd([dw.grassChance, dw.tallGrassChance, dw.cornChance, dw.spectralGrassChance, dw.pineGrassChance, dw.pineFernChance, dw.jungleTallGrassChance, dw.catnipChance, dw.autumnFernChance]),
            sw = jd([dw.cactusChance, dw.maxCactusHeight]),
            ow = function(ww) {
              const dw = (0, dd.e)(ww.totalFlowerPatchChance);
              if (null === dw) return;
              if (!ww.doFlowerGen || !(dw > 0)) return null;
              const xw = ww.flowerPatchPointGen,
                sw = id(xw, Kw.b, Td) ? (0, dd.l)(xw) : null,
                ow = (0, dd.e)(ww.maxPatchRadius);
              if (null === sw || null === ow || !Array.isArray(ww.flowerInfos)) return;
              const vw = [];
              for (const Kw of ww.flowerInfos) {
                var Ow, Ww;
                const dw = jd([null === Kw || void 0 === Kw ? void 0 : Kw.patchChance, null === Kw || void 0 === Kw ? void 0 : Kw.insidePatchSpawnChance, null === Kw || void 0 === Kw ? void 0 : Kw.patchRadius]),
                  xw = (0, dd.e)(null === (Ow = ww.blockMetadata) || void 0 === Ow || null === (Ww = Ow[null === Kw || void 0 === Kw ? void 0 : Kw.flower]) || void 0 === Ww ? void 0 : Ww.id);
                if (null === dw || null === xw) return;
                const [sw, ow, Sw] = dw;
                vw.push({
                  patchChance: sw,
                  insidePatchSpawnChance: ow,
                  patchRadius: Sw,
                  eW: Ad(xw)
                })
              }
              return {
                points: sw,
                flowers: vw,
                maxPatchRadius: ow,
                totalPatchChance: dw
              }
            }(dw);
          if (dw.Ub !== pd || "string" !== typeof dw.seed || null === xw || null === sw || void 0 === ow) return null;
          const vw = [dw.grassId, dw.tallGrassId, dw.tallGrassTopId, dw.cornSeedsId, dw.cornPlantId, dw.spectralGrassId, dw.pineGrassId, dw.pineFernId, dw.jungleTallGrassId, dw.jungleTallGrassTopId, dw.catnipId, dw.autumnFernId, dw.cactusId, dw.fatCactusId].map(Ad);
          return {
            seed: dw.seed,
            chances: xw,
            ids: vw,
            cactusChance: sw[0],
            maxCactusHeight: sw[1],
            flowers: ow
          }
        }

        function rd(ww) {
          const {
            biomeSelector: dw,
            surfaceGenerator: xw,
            caveDecorationGenerator: sw,
            chunkFiller: Kw
          } = ww, ow = Kw.oreGenerator;
          if (ww.Ub !== pd || !id(dw, xd.e, ["getBiomeFromId"]) || !id(xw, Jd, ["getInfoForChunkColumn", "isInsideWater", "isBesideLake", "isLakeWater"]) || xw.Ub !== pd || xw.biomeSelector !== dw || "string" !== typeof xw.seed || ow.seed !== xw.seed || sw.seed !== xw.seed) return null;
          const vw = function(ww) {
              if (!id(ww, Ed, ["getOreBlocksForChunk"]) || ww.Ub !== pd) return null;
              const dw = [];
              for (const xw of ww.zd) {
                const ww = hd(xw.pointGenerator),
                  sw = jd([xw.radius, xw.bd, xw.Dd, xw.Fd]);
                if (null === ww || null === sw) return null;
                const [Kw, ow, vw, Ow] = sw;
                dw.push({
                  eW: Ad(xw.eW),
                  radius: Kw,
                  bd: ow,
                  Dd: vw,
                  Fd: Ow,
                  points: ww
                })
              }
              return dw
            }(ow),
            Ow = function(ww, dw) {
              if (!id(ww, Vd, ["getDecorationsForChunkColumn", "collectClusterPlacements", "scatterClusterCells"]) || ww.Ub !== pd) return null;
              const xw = hd(ww.pointsGen),
                sw = (0, dd.e)(ww.maxHalfBox),
                {
                  numCaveTypes: Kw,
                  caveTypeToBlockId: ow
                } = dw.caveMetadataForChunkCache;
              if (null === xw || null === sw || 16 !== Kw) return null;
              const vw = [];
              for (const Ww of ww.configs) {
                const ww = qd(Ww);
                if (null === ww) return null;
                vw.push(ww)
              }
              const Ow = [];
              for (let Ww = 0; Ww < 16; Ww++) Ow.push(0 === ow[Ww]);
              return {
                points: xw,
                configs: vw,
                maxHalfBox: sw,
                air: Ow
              }
            }(sw, ww.caveGenerator);
          if (null === vw || null === Ow) return null;
          const Ww = [],
            Sw = [],
            Cw = ww => {
              let dw = Ww.indexOf(ww);
              if (-1 === dw) {
                const xw = ud(ww);
                if (null === xw) return -1;
                dw = Ww.length, Ww.push(ww), Sw.push(xw)
              }
              return dw
            },
            Hw = Cw(dw.baseBiome.floraGenerator);
          if (-1 === Hw) return null;
          const bw = [];
          for (const {
              biome: mw
            }
            of dw.ud) {
            const ww = mw.wastelandTables(),
              dw = null === ww ? Cw(mw.floraGenerator) : (0, Pd.n)(ww),
              xw = (0, dd.e)(mw.maxFloraHeight);
            if (mw.oreGenerator !== ow || -1 === dw || null === dw || null === xw) return null;
            bw.push({
              topwaterBlock: Ad(mw.topwaterBlockType),
              hasScatteredLakes: Boolean(mw.hasScatteredLakes),
              maxFloraHeight: xw,
              flora: dw
            })
          }
          return {
            seed: xw.seed,
            zd: vw,
            Nd: Ow,
            floras: Sw,
            ud: bw,
            baseFlora: Hw,
            lilyPadId: Ad(xw.lilyPadId)
          }
        }
        var ld = xw(66503);
        let kd = null;
        class Qd {
          constructor(ww, dw, xw, ow, vw, Ow, Ww, Sw) {
            this.biomeSelector = ww, this.noWaterHeightmapGenerator = dw, this.hydrology = xw, this.lakeRadiusNoiseModifier = ow, this.seed = vw, this.needOutsideWaterDist = Ww, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, this.pointGenerator = void 0, this.lakes = void 0, this.lakeRadiusNoiseAmplitude = void 0, kd || (kd = new Hw.d("scattered lakes", Sw ? 4e3 : 500, 6e4)), this.lakes = kd.partition(), this.pointGenerator = new Kw.b("oasisLake", this.distApart, !1, !0, `${vw}oasisLake`, 6, Ow), this.lakeRadiusNoiseAmplitude = (0, sw.y)(ow)
          }
          getWaterGenInfo(ww, dw, xw) {
            const Kw = this.maxRadius + xw,
              ow = Kw * Kw;
            let vw, Ow = null,
              Ww = 0,
              Sw = 0,
              Cw = 1e4;
            for (const Hw of this.pointGenerator.getPointsAroundPoint(ww, dw)) {
              if ((0, sw.J)(Hw, ww, dw) > ow) continue;
              const xw = this.getLakeAtOrigin(Hw);
              if (null === xw) continue;
              void 0 === vw && (vw = this.lakeRadiusNoiseModifier.getOctaves(ww, dw) + this.lakeRadiusNoiseAmplitude);
              const Kw = (0, sw.F)(xw.origin, ww, dw),
                bw = vw * (xw.radius / this.maxRadius),
                mw = xw.radius - bw,
                Dw = Kw - mw;
              Dw >= Cw || (Cw = Dw, Ow = xw, Ww = Kw, Sw = mw)
            }
            return null === Ow ? null : {
              distFromWater: Ww,
              waterRadius: Sw,
              waterHeight: Ow.waterHeight,
              waterbedHeight: Ow.bedHeight,
              isLake: !0,
              needOutsideWaterDist: this.needOutsideWaterDist
            }
          }
          getLakeAtOrigin(ww) {
            const dw = this.lakes.get(ww[0], ww[1]);
            if (!(0, Ww.J)(dw)) return dw.lake;
            const xw = this.buildLake(ww);
            return this.lakes.set(ww[0], ww[1], {
              lake: xw
            }), xw
          }
          buildLake(ww) {
            const dw = this.biomeSelector.generate(ww[0], ww[1]);
            if (!dw[0].biome.hasScatteredLakes) return null;
            const {
              minRadius: xw,
              maxRadius: sw,
              minGapFromHydrologyWater: Kw
            } = this, ow = new Sw.i(`${ww[0]}|${ww[1]}${this.seed}oasisLake`), vw = this.hydrology.getHydrologyWaterGenInfo(ww[0], ww[1]), Ow = Math.floor(vw.distFromWater - vw.waterRadius - Kw);
            if (Ow < xw) return null;
            const Ww = Math.min(xw + Math.floor(ow.next() * (sw - xw + 1)), Ow),
              Cw = Math.floor(this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(ww[0], ww[1], dw) - 7);
            return {
              origin: [ww[0], ww[1]],
              radius: Ww,
              waterHeight: Cw,
              bedHeight: Math.floor(Cw - (4 + .35 * Ww))
            }
          }
        }
        class Rd {
          constructor() {
            this.hasLake = !1, this.lakeCreationHasBeenAttempted = !1, this.lakeWaterHeight = 0, this.lakeRadius = 0, this.lakeBedHeight = 0
          }
        }
        let zd = null;
        class ed {
          constructor(ww, dw, xw, Kw, ow, vw, Ow, Ww) {
            this.biomeSelector = ww, this.noWaterHeightmapGenerator = dw, this.needOutsideWaterBodyDist = vw, this.Md = Ww, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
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
            }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, zd || (zd = new Hw.d("water cells", Ow ? 800 : 60, 6e4)), this.waterBodyInfos = zd.partition();
            const Sw = Math.max(this.lakeSettings.maxRadius, this.maxRiverSettings.width / 2 + this.widthOffset) + vw + ow;
            this.cellCenterMaxOffset = this.gridSize / 2 - Sw, this.seed = xw, this.lakeRadiusNoiseModifier = new sw.j([{
              amplitude: 10,
              frequency: 1 / 55
            }, {
              amplitude: 4,
              frequency: .04
            }], `${xw}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, sw.y)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new Qd(ww, dw, this, this.lakeRadiusNoiseModifier, xw, Kw, vw, Ow)
          }
          getInfoNeededForWaterGen(ww, dw) {
            let xw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (!this.Md) return Fd(this.needOutsideWaterBodyDist);
            const sw = this.getHydrologyWaterGenInfo(ww, dw);
            if (!xw) return sw;
            const Kw = this.scatteredLakes.getWaterGenInfo(ww, dw, this.needOutsideWaterBodyDist);
            return null === Kw || Gd(sw) <= Gd(Kw) ? sw : Kw
          }
          columnMayHaveScatteredLakes(ww, dw, xw) {
            for (const {
                biome: sw
              }
              of ww)
              if (sw.hasScatteredLakes) return !0;
            return this.biomeSelector.regionMayHaveScatteredLakes(dw, xw)
          }
          getDistToScatteredLakeEdge(ww, dw, xw) {
            const sw = this.scatteredLakes.getWaterGenInfo(ww, dw, xw);
            return null === sw ? 1e4 : Gd(sw)
          }
          getHydrologyWaterGenInfo(ww, dw) {
            const xw = [ww, dw],
              Kw = this.getWaterInfo(ww, dw, !0);
            let ow = 1e4,
              vw = 0,
              Ow = 0,
              Ww = 0,
              Sw = 0,
              Cw = 0,
              Hw = 0;
            if (Kw.downhill) {
              const {
                OW: ww,
                fracAlong: dw,
                lineSegmentLength: bw
              } = (0, sw.u)(xw, Kw.origin, Kw.downhill.origin);
              vw = Math.floor(ww);
              let mw = Kw.incomingFlux;
              if (mw += dw * Kw.selfFlux, Ww = Math.min(1, mw / this.maxRiverSettings.atFlux), Ow = Math.max(1, Math.ceil(Ww * this.maxRiverSettings.width)), ow = vw - Ow / 2, Cw = Kw.originNoWaterHeight + -3, Kw.downhill.lakeInfo.hasLake) {
                Hw = Kw.downhill.lakeInfo.lakeWaterHeight;
                const ww = bw - Kw.downhill.lakeInfo.lakeRadius,
                  xw = bw * dw;
                Sw = Math.min(1, xw / ww)
              } else Hw = Kw.downhill.originNoWaterHeight + -3, Sw = dw
            }
            for (const bw of Kw.uphills) {
              const {
                OW: ww,
                fracAlong: dw,
                lineSegmentLength: mw
              } = (0, sw.u)(xw, bw.origin, Kw.origin), Dw = Math.floor(ww);
              let Yw = bw.incomingFlux;
              Yw += dw * bw.selfFlux;
              const tw = Math.min(1, Yw / this.maxRiverSettings.atFlux),
                Mw = Math.max(1, Math.ceil(tw * this.maxRiverSettings.width)),
                nw = Dw - Mw / 2;
              if (nw < ow)
                if (ow = nw, vw = Dw, Ww = tw, Ow = Mw, Cw = bw.originNoWaterHeight + -3, Kw.lakeInfo.hasLake) {
                  Hw = Kw.lakeInfo.lakeWaterHeight;
                  const ww = mw - Kw.lakeInfo.lakeRadius,
                    xw = mw * dw;
                  Sw = Math.min(1, xw / ww)
                } else Hw = Kw.originNoWaterHeight + -3, Sw = dw
            }
            if (1e4 !== ow) {
              let xw = 1e4,
                bw = 0;
              if (Kw.lakeInfo.hasLake) {
                const ow = Kw.lakeInfo;
                let vw = this.lakeRadiusNoiseModifier.getOctaves(ww, dw);
                vw += this.lakeRadiusNoiseAmplitude;
                vw *= ow.lakeRadius / this.lakeSettings.maxRadius, bw = ow.lakeRadius - vw, xw = (0, sw.F)(Kw.origin, ww, dw) - bw
              }
              const mw = Math.floor(Hw + (Cw - Hw) * (1 - Sw)),
                Dw = mw - (Math.ceil(10 * Ww) + 2);
              if (ow < xw) {
                return {
                  distFromWater: vw,
                  waterRadius: (Ow + this.widthOffset) / 2,
                  waterHeight: mw,
                  waterbedHeight: Dw,
                  isLake: !1,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              } {
                const xw = (0, sw.F)(Kw.origin, ww, dw),
                  ow = Kw.lakeInfo;
                return {
                  distFromWater: xw,
                  waterRadius: bw,
                  waterHeight: ow.lakeWaterHeight,
                  waterbedHeight: ow.lakeBedHeight,
                  isLake: !0,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              }
            }
            return Fd(this.needOutsideWaterBodyDist)
          }
          getWaterInfo(ww, dw, xw) {
            const sw = Math.floor(ww / this.gridSize),
              Kw = Math.floor(dw / this.gridSize),
              ow = this.getCellInfo(sw, Kw);
            if (ow.uphills || this.fillInUphillInfo(sw, Kw, ow), ow.downhill || ow.lakeInfo.lakeCreationHasBeenAttempted || (this.fillInLakeInfo(ow), ow.lakeInfo.lakeCreationHasBeenAttempted = !0), xw && ow.downhill) {
              const ww = this.getWaterInfo(ow.downhill.origin[0], ow.downhill.origin[1], !1);
              ow.downhill.lakeInfo = ww.lakeInfo
            }
            return ow
          }
          getCellInfo(ww, dw) {
            if (ww === this.lastReadInfo.cellX && dw === this.lastReadInfo.cellZ) return this.lastReadInfo.info;
            const xw = this.waterBodyInfos.get(ww, dw);
            if (!(0, Ww.J)(xw)) return this.lastReadInfo.cellX = ww, this.lastReadInfo.cellZ = dw, this.lastReadInfo.info = xw, xw;
            const sw = this.getCellOrigin(ww, dw),
              Kw = this.biomeSelector.generate(sw[0], sw[1]),
              ow = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(sw[0], sw[1], Kw),
              vw = {
                origin: sw,
                originNoWaterHeight: ow,
                downhill: this.getDownhillFromCell(ww, dw, ow),
                uphills: null,
                incomingFlux: null,
                selfFlux: this.getRainfall(sw[0], sw[1]),
                lakeInfo: new Rd
              };
            return this.lastReadInfo.cellX = ww, this.lastReadInfo.cellZ = dw, this.lastReadInfo.info = vw, this.waterBodyInfos.set(ww, dw, vw), vw
          }
          fillInUphillInfo(ww, dw, xw) {
            const sw = this.getUphillsFromCell(ww, dw);
            let Kw = 0;
            for (const {
                incomingFlux: ow,
                selfFlux: vw
              }
              of sw) Kw += ow + vw;
            xw.uphills = sw, xw.incomingFlux = Kw
          }
          getUphillsFromCell(ww, dw) {
            const xw = [];
            for (let ow = -1; ow <= 1; ow++)
              for (let vw = -1; vw <= 1; vw++) {
                var sw, Kw;
                const Ow = ww + ow,
                  Ww = dw + vw,
                  Sw = Math.abs(ow) + Math.abs(vw);
                if (2 === Sw || 0 === Sw) continue;
                const Cw = this.getCellInfo(Ow, Ww);
                (null === (sw = Cw.downhill) || void 0 === sw ? void 0 : sw.cell[0]) === ww && (null === (Kw = Cw.downhill) || void 0 === Kw ? void 0 : Kw.cell[1]) === dw && (Cw.uphills || this.fillInUphillInfo(Ow, Ww, Cw), xw.push({
                  incomingFlux: Cw.incomingFlux,
                  selfFlux: Cw.selfFlux,
                  origin: Cw.origin,
                  originNoWaterHeight: Cw.originNoWaterHeight
                }))
              }
            return xw
          }
          getDownhillFromCell(ww, dw, xw) {
            const sw = {
              cell: [0, 0],
              origin: null,
              originNoWaterHeight: 0,
              lakeInfo: new Rd
            };
            let Kw = -1;
            for (let ow = -1; ow <= 1; ow++)
              for (let vw = -1; vw <= 1; vw++) {
                const Ow = ww + ow,
                  Ww = dw + vw,
                  Sw = Math.abs(ow) + Math.abs(vw);
                if (2 === Sw || 0 === Sw) continue;
                const Cw = this.getCellOrigin(Ow, Ww),
                  Hw = this.biomeSelector.generate(Cw[0], Cw[1]),
                  bw = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(Cw[0], Cw[1], Hw),
                  mw = xw - bw;
                mw > 0 && mw > Kw && (Kw = mw, sw.cell[0] = Ow, sw.cell[1] = Ww, sw.origin = Cw, sw.originNoWaterHeight = bw)
              }
            return -1 !== Kw ? sw : null
          }
          getCellOrigin(ww, dw) {
            const xw = ww * this.gridSize + this.gridSize / 2,
              sw = dw * this.gridSize + this.gridSize / 2,
              Kw = new Sw.i(`${ww}${dw}${this.seed}riverCell`);
            return [xw + Math.floor(Kw.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset), sw + Math.floor(Kw.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset)]
          }
          fillInLakeInfo(ww) {
            const dw = ww.lakeInfo,
              xw = ww.incomingFlux + ww.selfFlux;
            if (xw < this.lakeSettings.noLakeFluxCutoff) return;
            dw.hasLake = !0;
            const sw = xw / this.lakeSettings.maxRadiusAtFlux,
              Kw = this.lakeSettings.minRadius + Math.ceil(sw * (this.lakeSettings.maxRadius - this.lakeSettings.minRadius));
            dw.lakeRadius = Kw, dw.lakeWaterHeight = Math.floor(ww.originNoWaterHeight - 7);
            const ow = 4 + .35 * Kw;
            dw.lakeBedHeight = Math.floor(dw.lakeWaterHeight - ow)
          }
          getRainfall(ww, dw) {
            return 100
          }
        }

        function Gd(ww) {
          let {
            distFromWater: dw,
            waterRadius: xw
          } = ww;
          return dw - xw
        }

        function Fd(ww) {
          return {
            distFromWater: 1e4,
            waterRadius: 0,
            waterHeight: 0,
            waterbedHeight: 0,
            isLake: !1,
            needOutsideWaterDist: ww
          }
        }
        const Zd = [0, 90, 180, 270];

        function Xd(ww) {
          var dw;
          return null === ww ? null : null !== (dw = (0, dd.e)(ww)) && void 0 !== dw ? dw : void 0
        }

        function Bd(ww) {
          if (!id(ww, Sw.e, ["sample"])) return null;
          const dw = ww.distribution;
          if (!Array.isArray(dw) || 0 === dw.length) return null;
          const xw = [],
            sw = [];
          for (const Kw of dw) {
            const ww = (0, dd.e)(Kw.cumulativeProbability);
            if (null === ww) return null;
            xw.push(ww), sw.push(Kw.value)
          }
          return {
            spec: {
              cumulative: xw
            },
            values: sw
          }
        }

        function Ld(ww, dw) {
          if (!Array.isArray(ww)) return null;
          const xw = [];
          for (const sw of ww) {
            const ww = (0, dd.e)(sw.localX),
              Kw = (0, dd.e)(sw.localY),
              ow = (0, dd.e)(sw.localZ),
              vw = Bd(sw[dw]);
            if (null === ww || null === Kw || null === ow || null === vw) return null;
            xw.push({
              local: [ww, Kw, ow],
              OW: vw.spec
            })
          }
          return xw
        }

        function gd(ww, dw) {
          if (null === ww) return null;
          if ("object" !== typeof ww || void 0 === ww) return;
          const {
            density: xw,
            distribution: sw
          } = ww, Kw = (0, dd.e)(xw), ow = Bd(sw);
          if (null === Kw || null === ow) return;
          const vw = [];
          for (const Ow of ow.values) {
            const ww = null === Ow ? -1 : dw(Ow);
            if (-2 === ww) return;
            vw.push(ww)
          }
          return {
            density: Kw,
            OW: ow.spec,
            prefabs: vw
          }
        }

        function wx(ww) {
          var dw, xw, sw;
          const {
            biomeSelector: vw,
            treeGenerator: Ow,
            prefabGenerator: Sw
          } = ww, Cw = Sw, Hw = Ow;
          if (32 !== ww.Ub || 32 !== Cw.Ub || !id(ww, Ts, ["getDistToLakeEdge"]) || !id(ww.waterBodyGenerator, ed, ["getDistToScatteredLakeEdge"]) || !id(Sw, jx, ["getPrefabsForChunk", "prefabRandomAt", "getPrefabGroundingInfo", "getSurfaceGroundingInfoFromGroundingPoints", "getCaveGroundingInfoFromGroundingPoints", "prefabAtPoint"]) || !id(vw, xd.e, ["getBiome", "regionMayHaveVeryHighSurfacePrefabs", "getBiomeForBiomePoint", "getBiomeOffsets", "getBiomeFromId"]) || "string" !== typeof Cw.seed) return null;
          const mw = Cw.seed,
            Dw = (0, dd.e)(Cw.prefabRadius),
            Yw = Bd(Ox),
            tw = Bd(Wx);
          if (null === Dw || null === Yw || null === tw || !Yw.values.every((ww => Zd.includes(ww))) || !tw.values.every((ww => "boolean" === typeof ww))) return null;
          const Mw = [],
            nw = Cw.prefabCentrePointGeneratorPerDensityPerType;
          for (const Kw in nw) {
            const ww = nw[Kw];
            for (const dw in ww) {
              const xw = ww[dw];
              if (null === xw) continue;
              const sw = hd(xw);
              if (null === sw) return null;
              Mw.push({
                prefabType: Number(Kw),
                density: Number(dw),
                points: sw
              })
            }
          }
          const Vw = [],
            Iw = [],
            Nw = ww => {
              let dw = Vw.indexOf(ww);
              if (-1 === dw) {
                const xw = "object" === typeof ww && null !== ww ? function(ww) {
                  const dw = [(0, dd.e)(ww.dimensionX), (0, dd.e)(ww.dimensionY), (0, dd.e)(ww.dimensionZ)],
                    xw = (0, dd.e)(ww.groundingRadius),
                    sw = (0, dd.e)(ww.yOffset),
                    Kw = (0, dd.e)(ww.clearingRadiusSquared);
                  if (dw.includes(null) || null === xw || null === sw || null === Kw) return null;
                  const ow = "centre" === ww.groundingPoints,
                    vw = [];
                  if (!ow) {
                    if (!Array.isArray(ww.groundingPoints)) return null;
                    for (const dw of ww.groundingPoints) {
                      const ww = (0, dd.e)(dw.localX),
                        xw = (0, dd.e)(dw.localZ);
                      if (null === ww || null === xw) return null;
                      vw.push([ww, xw])
                    }
                  }
                  const Ow = ww.undergroundYInterval;
                  let Ww = null;
                  if (null !== Ow) {
                    if ("object" !== typeof Ow || void 0 === Ow) return null;
                    const {
                      bd: ww,
                      Dd: dw
                    } = Ow, xw = (0, dd.e)(ww), sw = (0, dd.e)(dw);
                    if (null === xw || null === sw) return null;
                    Ww = [xw, sw]
                  }
                  const Sw = Ld(ww.chestLocations, "qualityDistribution"),
                    Cw = Ld(ww.spawnerBlockLocations, "mobTypeDistribution");
                  return null === Sw || null === Cw ? null : {
                    dims: dw,
                    centreGrounding: ow,
                    groundingPoints: vw,
                    groundingRadius: xw,
                    underground: Ww,
                    yOffset: sw,
                    transformations: Boolean(ww.transformationsEnabled),
                    clearingRadiusSq: Kw,
                    chests: Sw,
                    spawners: Cw
                  }
                }(ww) : null;
                if (null === xw) return -2;
                dw = Vw.length, Vw.push(ww), Iw.push(xw)
              }
              return dw
            };
          let Pw = !0;
          const yw = id(Ow, Gx, ["getTreesForChunk", "getRandTreeInfo"]) && Hw.seed === mw ? function(ww) {
              const dw = ww.variableDensitySettings;
              if (!id(ww, Kw.b, [...Td, "isPoint", "poissonCell", "backendPoints"]) || ww.useJitteredGrid || !ww.useIsPoint || null === dw || "string" !== typeof ww.seed) return null;
              const xw = (0, dd.e)(ww.gridSize),
                sw = (0, dd.e)(ww.minDist),
                ow = (0, dd.e)(ww.gridSize - (ww.customCellGap || ww.minDist)),
                vw = (0, dd.e)(dw.min),
                Ow = (0, dd.e)(dw.max);
              return null === xw || null === sw || null === ow || null === vw || null === Ow ? null : {
                cells: {
                  seed: ww.seed,
                  gridSize: xw,
                  minDistance: sw,
                  shapeSize: ow
                },
                min: vw,
                max: Ow
              }
            }(Hw.treePointGen) : null,
            Ew = (0, dd.e)(Hw.maxTreeRadius);
          null !== yw && null !== Ew || (Pw = !1);
          const fw = null !== (dw = null === yw || void 0 === yw ? void 0 : yw.max) && void 0 !== dw ? dw : 0,
            Jw = function(ww) {
              const dw = (0, dd.e)(ww.minTreeHeight),
                xw = (0, dd.e)(ww.maxTreeHeight);
              if (null === dw || null === xw || "object" !== typeof ww.treeInfos || null === ww.treeInfos) return null;
              const sw = {};
              for (const Kw of Object.keys(ww.treeInfos)) {
                const ow = ww.treeInfos[Kw],
                  vw = Number(Kw);
                if (void 0 === ow || !Number.isInteger(vw) || vw < 0 || vw > 255) return null;
                const Ow = void 0 === ow.minHeight || null === ow.minHeight ? dw : (0, dd.e)(ow.minHeight),
                  Ww = void 0 === ow.maxHeight || null === ow.maxHeight ? xw : (0, dd.e)(ow.maxHeight),
                  Sw = (0, dd.e)(ow.vineProbability);
                if (null === Ow || null === Ww || null === Sw) return null;
                sw[vw] = {
                  minHeight: Ow,
                  maxHeight: Ww,
                  vineProbability: Sw
                }
              }
              return sw
            }(Hw);
          null === Jw && (Pw = !1);
          const pw = [];
          for (const {
              biome: Kw
            }
            of vw.ud) {
            const dw = (0, Pd.g)(Kw);
            if (Kw.getRandomPrefab !== ld.l.prototype.getRandomPrefab || Kw.hasPrefabs !== ld.l.prototype.hasPrefabs || !dw && Kw.allowsPrefab !== ld.l.prototype.allowsPrefab) return null;
            let xw = null;
            if (Kw.canPlaceSurfacePrefab !== ld.l.prototype.canPlaceSurfacePrefab) {
              const dw = Kw;
              if (xw = (0, dd.e)(dw.maxPrefabDistFromLakeEdge), !(Kw instanceof ld.D) || Kw.canPlaceSurfacePrefab !== ld.D.prototype.canPlaceSurfacePrefab || dw.worldGenerator !== ww || null === xw) return null
            }
            const sw = Kw.prefabDataPerType,
              vw = gd(sw[ow.n.SURFACE], Nw),
              Ow = gd(sw[ow.n.UNDERGROUND], Nw),
              Ww = Xd(Kw.maxSurfacePrefabRelief);
            if (void 0 === vw || void 0 === Ow || void 0 === Ww) return null;
            const Sw = Xd(Kw.treeMinDist),
              Cw = [];
            let Hw = 0;
            if (void 0 !== Sw && Kw.getTotalTreeChance === ld.l.prototype.getTotalTreeChance && Array.isArray(Kw.treeChances)) {
              const ww = (0, dd.e)(Kw.getTotalTreeChance());
              Hw = null !== ww && void 0 !== ww ? ww : 0;
              for (const dw of Kw.treeChances) {
                const ww = (0, dd.e)(dw.treeType),
                  xw = (0, dd.e)(dw.chance);
                if (null === ww || null === xw || null !== Jw && void 0 === Jw[ww]) {
                  Pw = !1;
                  break
                }
                Cw.push([ww, xw])
              }
              null === Sw || null !== ww && Number.isFinite(ww) && ww > 0 || (Pw = !1)
            } else Pw = !1;
            pw.push({
              tables: [vw, Ow],
              lakeEdgeMax: xw,
              maxRelief: Ww,
              clearsSinkholes: dw,
              treeMinDist: null !== Sw && void 0 !== Sw ? Sw : null,
              densityDist: (null !== Sw && void 0 !== Sw ? Sw : 0) || fw,
              treeChances: Cw,
              totalTreeChance: Hw
            })
          }
          const Tw = {
              seed: mw,
              prefabRadius: Dw,
              Cp: Mw,
              rotation: Yw.spec,
              mirror: tw.spec,
              rotationValues: Yw.values,
              mirrorValues: tw.values,
              prefabs: Iw,
              ud: pw,
              treePoints: null !== (xw = null === yw || void 0 === yw ? void 0 : yw.cells) && void 0 !== xw ? xw : {
                seed: mw,
                gridSize: 128,
                minDistance: 6,
                shapeSize: 126
              },
              treeMin: null !== (sw = null === yw || void 0 === yw ? void 0 : yw.min) && void 0 !== sw ? sw : 0,
              treeMax: fw,
              maxTreeRadius: null !== Ew && void 0 !== Ew ? Ew : 0,
              treeInfos: dx(Jw),
              fallenLogType: Ww.u.FallenLog
            },
            Uw = {
              prefabs: Vw,
              rotationValues: Yw.values,
              mirrorValues: tw.values
            };
          return !pw.some((ww => {
            let {
              treeMinDist: dw
            } = ww;
            return null !== dw
          })) || null === yw || yw.max > yw.min || (Pw = !1), {
            spec: Tw,
            live: Uw,
            stages: bw.K | (Pw ? bw.N : 0)
          }
        }

        function dx(ww) {
          const dw = [];
          if (null === ww) return dw;
          const xw = Math.max(-1, ...Object.keys(ww).map(Number));
          for (let Kw = 0; Kw <= xw; Kw++) {
            var sw;
            dw.push(null !== (sw = ww[Kw]) && void 0 !== sw ? sw : {
              minHeight: 0,
              maxHeight: 0,
              vineProbability: 0
            })
          }
          return dw
        }

        function xx(ww) {
          return JSON.stringify(ww).slice(1, -1)
        }

        function sx(ww) {
          if (!id(ww, Sw.m, ["sample"])) return null;
          const dw = ww.uniformRealDistribution;
          if (!id(dw, Sw.n, ["sample"])) return null;
          const {
            multiplier: xw,
            offset: sw
          } = dw, Kw = (0, dd.e)(xw), ow = (0, dd.e)(sw);
          return null !== Kw && null !== ow && Number.isFinite(Kw) && Number.isFinite(ow) ? {
            multiplier: Kw,
            offset: ow
          } : null
        }

        function Kx(ww, dw) {
          if ("object" !== typeof ww || null === ww) return null;
          const {
            name: xw,
            amountDistribution: sw,
            attributesDistribution: Kw
          } = ww;
          if ("string" !== typeof xw) return null;
          const ow = null === sw ? null : sx(sw);
          if (null !== sw && null === ow) return null;
          let vw = null;
          if (null !== Kw) {
            if (!id(Kw, mx, ["sample"])) return null;
            const ww = Kw.mobType;
            if ("string" !== typeof ww) return null;
            vw = xx(ww)
          }
          const Ow = dw.getPossibleEnchantmentsForItem(xw);
          return Array.isArray(Ow) && new Set(Ow).size === Ow.length && Ow.every((ww => "string" === typeof ww && ! function(ww) {
            return /^(0|[1-9][0-9]*)$/.test(ww) && Number(ww) < 2 ** 32 - 1
          }(ww))) ? {
            name: xx(xw),
            amount: ow,
            mob: vw,
            perks: Ow.map(xx)
          } : null
        }

        function ox(ww, dw) {
          if (!id(ww, Dx, ["sample", "getEnchantmentAttributesForItem"])) return null;
          const {
            itemCategoryDistributions: xw,
            shouldEnchantDistribution: sw,
            enchantmentTier: Kw
          } = ww;
          if (!Array.isArray(xw) || !id(sw, Sw.d, ["sample"]) || "string" !== typeof Kw) return null;
          const ow = (0, dd.e)(sw.probability),
            vw = Object.hasOwn(Tw, Kw) ? (0, dd.e)(Tw[Kw]) : null;
          if (null === ow || null === vw) return null;
          const Ow = [];
          for (const Ww of xw) {
            const ww = sx(Ww.numItemsDistribution),
              xw = Bd(Ww.itemDistribution);
            if (null === ww || null === xw) return null;
            const sw = [];
            for (const Kw of xw.values) {
              const ww = Kx(Kw, dw);
              if (null === ww) return null;
              sw.push(ww)
            }
            Ow.push({
              numItems: ww,
              OW: xw.spec,
              items: sw
            })
          }
          return {
            categories: Ow,
            enchantProbability: ow,
            tier: xx(Kw),
            enchantments: vw
          }
        }

        function vx() {
          const ww = Hx();
          if (void 0 === ww || !id(ww, Jw, ["getPossibleEnchantmentsForItem", "chooseRandomEnchantmentAttributes"]) || 3 !== Uw || ! function() {
              let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lw;
              const dw = [],
                xw = Uint8Array.from({
                  length: 34
                }, ((ww, dw) => 7 * dw + 3)),
                sw = ww(gw, 21, (ww => (dw.push(ww), xw.slice(0, ww))))();
              let Kw = "";
              for (let ow = 33; ow >= 13; ow--) Kw += gw[63 & xw[ow]];
              return 1 === dw.length && 34 === dw[0] && sw === Kw
            }()) return null;
          const dw = [];
          for (const sw of [Ww.g.COMMON, Ww.g.UNCOMMON, Ww.g.RARE, Ww.g.EPIC, Ww.g.LEGENDARY]) {
            if (sw !== dw.length) return null;
            const xw = ox(ix[sw], ww);
            if (null === xw) return null;
            dw.push(xw)
          }
          const xw = Bd(bx);
          return null !== xw && xw.values.every((ww => "string" === typeof ww)) ? {
            slots: Ww.j,
            qualities: dw,
            adjectives: xw.spec,
            adjectiveNames: xw.values.map(xx),
            alphabet: gw
          } : null
        }
        const Ox = new Sw.e([{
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
          Wx = new Sw.e([{
            value: !1,
            weight: 1
          }, {
            value: !0,
            weight: 1
          }]);
        let Sx, Cx = function(ww) {
          return ww[ww.GUARANTEED_AIR = -1] = "GUARANTEED_AIR", ww
        }({});

        function Hx() {
          return Sx
        }
        const bx = new Sw.e(["Powerful", "Legendary", "Majestic", "Fearless", "Celestial", "Mythic", "Epic", "Ethereal", "Omniscient", "Omnipotent", "Arcane", "Enigmatic", "Formidable", "Indomitable", "Luminous", "Ferocious", "Astral", "Unyielding", "Celestine", "Ascendant", "Otherworldly", "Runic", "Fabled", "Primordial", "Cosmic", "Enkindled"].map((ww => ({
          value: ww,
          weight: 1
        }))));
        class mx {
          constructor(ww) {
            this.mobType = ww
          }
          sample(ww) {
            const dw = `${bx.sample(ww)} ${this.mobType}`;
            return {
              customDisplayName: dw,
              customAttributes: {
                mobSettings: {
                  name: dw
                }
              }
            }
          }
        }
        class Dx {
          constructor(ww) {
            this.itemCategoryDistributions = void 0, this.shouldEnchantDistribution = void 0, this.enchantmentTier = void 0;
            const dw = [];
            for (const sw of ww.itemCategories) {
              const ww = new Sw.m(sw.minItems, sw.maxItems + 1),
                Kw = [];
              for (const dw of sw.items) {
                var xw;
                const ww = dw.amount ? new Sw.m(dw.amount.min, dw.amount.max + 1) : null,
                  sw = null !== (xw = dw.itemAttributesDistribution) && void 0 !== xw ? xw : null;
                Kw.push({
                  weight: dw.frequency,
                  value: {
                    name: dw.name,
                    amountDistribution: ww,
                    attributesDistribution: sw
                  }
                })
              }
              const ow = new Sw.e(Kw);
              dw.push({
                numItemsDistribution: ww,
                itemDistribution: ow
              })
            }
            this.itemCategoryDistributions = dw, this.shouldEnchantDistribution = new Sw.d(ww.enchantmentProbability), this.enchantmentTier = ww.enchantmentTier
          }
          sample(ww, dw) {
            const xw = Array(Ww.j).fill(null);
            let sw = 0;
            for (const Ww of this.itemCategoryDistributions) {
              const Sw = Ww.numItemsDistribution.sample(ww);
              for (let bw = 0; bw < Sw; bw++, sw++) {
                var Kw, ow, vw, Ow, Cw, Hw;
                const Sw = Ww.itemDistribution.sample(ww),
                  bw = Sw.name,
                  mw = null !== (Kw = null === (ow = Sw.amountDistribution) || void 0 === ow ? void 0 : ow.sample(ww)) && void 0 !== Kw ? Kw : null,
                  Dw = null !== (vw = null === (Ow = Sw.attributesDistribution) || void 0 === Ow ? void 0 : Ow.sample(ww)) && void 0 !== vw ? vw : {},
                  Yw = null !== (Cw = this.getEnchantmentAttributesForItem(ww, dw, bw)) && void 0 !== Cw ? Cw : {};
                xw[sw] = {
                  name: bw,
                  amount: mw,
                  attributes: {
                    ...Dw,
                    customAttributes: {
                      ...null !== (Hw = Dw.customAttributes) && void 0 !== Hw ? Hw : {},
                      ...Yw
                    }
                  }
                }
              }
            }
            return (0, Sw.r)(xw, ww), xw
          }
          getEnchantmentAttributesForItem(ww, dw, xw) {
            if (!this.shouldEnchantDistribution.sample(ww)) return null;
            const sw = Sx.getPossibleEnchantmentsForItem(xw);
            return 0 === sw.length ? null : Sx.chooseRandomEnchantmentAttributes(ww, this.enchantmentTier, sw, dw())
          }
        }

        function Yx(ww, dw) {
          let xw = 0;
          for (const ow of ww) xw += ow.frequency;
          const sw = dw / xw,
            Kw = [];
          for (const ow of ww) Kw.push({
            ...ow,
            frequency: ow.frequency * sw
          });
          return Kw
        }
        var tx = function(ww) {
          return ww.WOOD = "Wood", ww.STONE = "Stone", ww.IRON = "Iron", ww.GOLD = "Gold", ww.DIAMOND = "Diamond", ww
        }(tx || {});
        const cx = {
            name: "Coal",
            frequency: 1,
            amount: {
              min: 5,
              max: 15
            }
          },
          Mx = {
            name: "Iron Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          nx = {
            name: "Gold Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          Vx = {
            name: "Diamond",
            frequency: 1,
            amount: {
              min: 2,
              max: 4
            }
          },
          Ix = {
            name: "Spirit Saddle",
            frequency: .5,
            amount: null
          };

        function Nx(ww) {
          return Yx([{
            name: "Aura XP Potion",
            frequency: 4,
            amount: null
          }, {
            name: "Aura XP Potion II",
            frequency: 1,
            amount: null
          }], ww)
        }

        function Px(ww) {
          return Yx([...Yx([{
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
          }], 4), ...Yx([{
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
          }], 2), ...Yx([{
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
          }], 1), ...Yx([{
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
          }], 2)], ww)
        }

        function yx(ww) {
          const dw = {
              min: 2,
              max: 4
            },
            xw = [{
              name: "Carrot",
              frequency: 1,
              amount: dw
            }, {
              name: "Raw Potato",
              frequency: 1,
              amount: dw
            }, {
              name: "Beetroot",
              frequency: 1,
              amount: dw
            }];
          return Yx([...Yx([{
            name: "Apple",
            frequency: 1,
            amount: dw
          }, {
            name: "Bowl of Rice",
            frequency: 1,
            amount: null
          }, {
            name: "Bread",
            frequency: 1,
            amount: dw
          }, {
            name: "Cherry",
            frequency: 1,
            amount: dw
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
            amount: dw
          }, {
            name: "Plum",
            frequency: 1,
            amount: dw
          }, {
            name: "Pumpkin Pie",
            frequency: 1,
            amount: dw
          }], 2), ...Yx(xw, 1)], ww)
        }

        function Ex(ww) {
          return Yx([{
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
          }], ww)
        }

        function fx(ww) {
          const dw = [
              ["White Concrete", "Orange Concrete", "Magenta Concrete", "Light Blue Concrete", "Yellow Concrete", "Lime Concrete", "Pink Concrete", "Gray Concrete", "Light Gray Concrete", "Cyan Concrete", "Purple Concrete", "Blue Concrete", "Brown Concrete", "Green Concrete", "Red Concrete", "Black Concrete"],
              ["Green Glass", "White Glass", "Light Gray Glass", "Gray Glass", "Black Glass", "Brown Glass", "Red Glass", "Orange Glass", "Yellow Glass", "Lime Glass", "Cyan Glass", "Light Blue Glass", "Blue Glass", "Purple Glass", "Magenta Glass", "Pink Glass"],
              ["Patterned Green Glass", "Patterned White Glass", "Patterned Light Gray Glass", "Patterned Gray Glass", "Patterned Black Glass", "Patterned Brown Glass", "Patterned Red Glass", "Patterned Orange Glass", "Patterned Yellow Glass", "Patterned Lime Glass", "Patterned Cyan Glass", "Patterned Light Blue Glass", "Patterned Blue Glass", "Patterned Purple Glass", "Patterned Magenta Glass", "Patterned Pink Glass"],
              ["White Baked Clay", "Orange Baked Clay", "Magenta Baked Clay", "Light Blue Baked Clay", "Yellow Baked Clay", "Lime Baked Clay", "Pink Baked Clay", "Gray Baked Clay", "Light Gray Baked Clay", "Cyan Baked Clay", "Purple Baked Clay", "Blue Baked Clay", "Brown Baked Clay", "Green Baked Clay", "Red Baked Clay", "Black Baked Clay"],
              ["White Ceramic", "Orange Ceramic", "Magenta Ceramic", "Light Blue Ceramic", "Yellow Ceramic", "Lime Ceramic", "Pink Ceramic", "Gray Ceramic", "Light Gray Ceramic", "Cyan Ceramic", "Purple Ceramic", "Blue Ceramic", "Brown Ceramic", "Green Ceramic", "Red Ceramic", "Black Ceramic"],
              ["Stone Bricks", "Engraved Stone", "Mossy Stone Bricks", "Cracked Stone Bricks", "Mossy Messy Stone", "Compressed Messy Stone", "Extra Compressed Messy Stone", "Smooth Sandstone", "Engraved Sandstone", "Marked Sandstone", "Sandstone Bricks", "Smooth Red Sandstone", "Engraved Red Sandstone", "Marked Red Sandstone", "Red Sandstone Bricks", "Engraved Diorite", "Diorite Bricks", "Engraved Andesite", "Andesite Bricks", "Engraved Granite", "Granite Bricks", "Ice Bricks", "Dark Red Stone", "Dark Red Brick"],
              ["White Chalk", "Orange Chalk", "Magenta Chalk", "Light Blue Chalk", "Yellow Chalk", "Lime Chalk", "Pink Chalk", "Gray Chalk", "Light Gray Chalk", "Cyan Chalk", "Purple Chalk", "Blue Chalk", "Brown Chalk", "Green Chalk", "Red Chalk", "Black Chalk"]
            ],
            xw = [];
          for (const ow of dw) {
            const ww = [];
            for (const dw of ow) ww.push({
              name: dw,
              frequency: 1,
              amount: {
                min: 10,
                max: 25
              }
            });
            xw.push(...Yx(ww, 1))
          }
          const sw = ["Super Compressed Messy Stone", "Hyper Compressed Messy Stone", "Ultra Compressed Messy Stone"],
            Kw = [];
          for (const ow of sw) Kw.push({
            name: ow,
            frequency: 1,
            amount: {
              min: 1,
              max: 1
            }
          });
          return [...Yx(xw, .999 * ww), ...Yx(Kw, .001 * ww)]
        }

        function Jx(ww, dw) {
          return Yx([{
            name: `${ww} Pickaxe`,
            frequency: 1,
            amount: null
          }, {
            name: `${ww} Axe`,
            frequency: .9,
            amount: null
          }, {
            name: `${ww} Spade`,
            frequency: .7,
            amount: null
          }, {
            name: `${ww} Hoe`,
            frequency: .2,
            amount: null
          }], dw)
        }

        function px(ww, dw) {
          if (dw < 0 || dw > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${dw}`);
          const xw = [{
              name: "Arrow",
              frequency: 1 - dw,
              amount: {
                min: 15,
                max: 25
              }
            }],
            sw = ["Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Instant Damage"],
            Kw = [];
          for (const ow of sw) Kw.push({
            name: ow,
            frequency: 1,
            amount: {
              min: 10,
              max: 15
            }
          });
          return xw.push(...Yx(Kw, dw)), Yx(xw, ww)
        }

        function Tx(ww, dw) {
          return Yx([{
            name: `${ww} Sword`,
            frequency: .75,
            amount: null
          }, {
            name: `${ww} Bow`,
            frequency: .6,
            amount: null
          }, {
            name: `${ww} Crossbow`,
            frequency: .15,
            amount: null
          }, ...px(1, {
            [tx.WOOD]: .05,
            [tx.STONE]: .1,
            [tx.IRON]: .3,
            [tx.GOLD]: .5,
            [tx.DIAMOND]: .7
          } [ww])], dw)
        }

        function Ux(ww, dw) {
          if (ww === tx.STONE) throw new Error(`${ww} armour is not supported`);
          const xw = [{
              name: `${ww} Helmet`,
              frequency: 1,
              amount: null
            }, {
              name: `${ww} Chestplate`,
              frequency: 1,
              amount: null
            }, {
              name: `${ww} Gauntlets`,
              frequency: 1,
              amount: null
            }, {
              name: `${ww} Leggings`,
              frequency: 1,
              amount: null
            }, {
              name: `${ww} Boots`,
              frequency: 1,
              amount: null
            }],
            sw = [...Tx(ww, 1), ...Yx(xw, 1.5)];
          return Yx(sw, dw)
        }
        const ix = {
          [Ww.g.COMMON]: new Dx({
            enchantmentTier: "Tier 1",
            enchantmentProbability: 1,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: Nx(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: Px(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: yx(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: Ex(1)
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...Jx(tx.WOOD, 1), ...Jx(tx.STONE, 1), ...Ux(tx.WOOD, 1), ...Tx(tx.STONE, 1)]
            }, {
              minItems: 1,
              maxItems: 2,
              items: [cx]
            }]
          }),
          [Ww.g.UNCOMMON]: new Dx({
            enchantmentTier: "Tier 2",
            enchantmentProbability: .9,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: Nx(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: Px(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: yx(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...Ex(2), ...fx(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...Jx(tx.STONE, 1), ...Jx(tx.IRON, 1), ...Tx(tx.STONE, 1), ...Ux(tx.IRON, 1)]
            }, {
              minItems: 2,
              maxItems: 3,
              items: [cx, Mx]
            }]
          }),
          [Ww.g.RARE]: new Dx({
            enchantmentTier: "Tier 3",
            enchantmentProbability: .75,
            itemCategories: [{
              minItems: 2,
              maxItems: 3,
              items: Nx(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: Px(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: yx(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...fx(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...Jx(tx.IRON, 1), ...Jx(tx.GOLD, 1), ...Ux(tx.IRON, 1), ...Ux(tx.GOLD, 1)]
            }, {
              minItems: 2,
              maxItems: 4,
              items: [cx, Mx, nx, Ix]
            }]
          }),
          [Ww.g.EPIC]: new Dx({
            enchantmentTier: "Tier 4",
            enchantmentProbability: .6,
            itemCategories: [{
              minItems: 3,
              maxItems: 4,
              items: Nx(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: Px(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: yx(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...fx(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...Jx(tx.GOLD, 1), ...Jx(tx.DIAMOND, 1), ...Ux(tx.GOLD, 1), ...Ux(tx.DIAMOND, 1), ...Yx([{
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
              items: [nx, Vx, Ix]
            }]
          }),
          [Ww.g.LEGENDARY]: new Dx({
            enchantmentTier: "Tier 5",
            enchantmentProbability: .5,
            itemCategories: [{
              minItems: 4,
              maxItems: 5,
              items: Nx(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...fx(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...Jx(tx.DIAMOND, 1), ...Ux(tx.DIAMOND, 2), ...Yx([{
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
              items: [nx, Vx, {
                name: "Moonstone",
                frequency: 1,
                amount: {
                  min: 2,
                  max: 4
                }
              }, Ix]
            }, {
              minItems: 1,
              maxItems: 1,
              items: (ax = 1, Yx([{
                name: "Caught Mob Spirit_Golem Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new mx("Spirit Golem")
              }, {
                name: "Caught Mob Spirit_Wolf Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new mx("Spirit Wolf")
              }, {
                name: "Caught Mob Spirit_Bear Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new mx("Spirit Bear")
              }, {
                name: "Caught Mob Spirit_Stag Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new mx("Spirit Stag")
              }, {
                name: "Caught Mob Spirit_Gorilla Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new mx("Spirit Gorilla")
              }], ax))
            }, {
              minItems: 2,
              maxItems: 3,
              items: function(ww) {
                return Yx([{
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
                }], ww)
              }(1)
            }]
          })
        };
        var ax;
        class Ax {
          constructor(ww, dw, xw, sw, Kw, ow, vw) {
            this.lootChestBlockId = ww, this.seed = dw, this.x = xw, this.y = sw, this.z = Kw, this.chestQuality = ow, this.nativeLoot = vw, this.lootChestInventoryDistribution = void 0, this.lootChestInventoryDistribution = ix[ow]
          }
          getBlockId() {
            return this.lootChestBlockId
          }
          generate() {
            var ww, dw;
            return {
              data: {
                persisted: {
                  chestStr: null !== (ww = null === (dw = this.nativeLoot) || void 0 === dw ? void 0 : dw.chest(this.x, this.y, this.z, this.chestQuality)) && void 0 !== ww ? ww : this.jsChestStr(),
                  lootQuality: this.chestQuality
                }
              },
              persisted: !0
            }
          }
          jsChestStr() {
            const ww = `${this.seed}|${this.x}|${this.y}|${this.z}`,
              dw = new Sw.i(`${ww}|lootChestIds`),
              xw = Lw(gw, 21, (ww => Uint8Array.from({
                length: ww
              }, (() => Math.floor(256 * dw.next()))))),
              sw = this.lootChestInventoryDistribution.sample(new Sw.i(`${ww}|lootChest`), xw);
            return (0, Ww.z)(sw)
          }
        }
        class jx {
          constructor(ww) {
            this.seed = void 0, this.Ub = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.nativeLoot = void 0, this.prefabCentrePointGeneratorPerDensityPerType = void 0;
            const {
              seed: dw,
              Ub: xw,
              blockMetadata: sw,
              itemMetadata: vw,
              prefabSize: Ow,
              typeSettings: Ww
            } = ww;
            jx.BLOCK_ID_MAPPINGS || (jx.BLOCK_ID_MAPPINGS = new Zw(sw)), Sx || (Sx = new Jw(vw)), this.seed = dw, this.Ub = xw, this.nativeLoot = bw.A ? (0, bw.$)((() => function(ww) {
              const dw = vx();
              return null === dw ? null : {
                seed: ww,
                ...dw
              }
            }(dw))) : null, this.invisibleSolidBlockId = sw["Invisible Solid"].id, this.emptySpawnerBlockId = sw["Empty Spawner Block"].id, this.chestToLootChestBlockId = new Ew.b({
              [sw.Chest.id]: sw["Loot Chest"].id,
              [sw["Chest|meta|rot2"].id]: sw["Loot Chest|meta|rot2"].id,
              [sw["Chest|meta|rot3"].id]: sw["Loot Chest|meta|rot3"].id,
              [sw["Chest|meta|rot4"].id]: sw["Loot Chest|meta|rot4"].id
            }, "number");
            const Sw = {};
            for (const Kw of ow.p) Sw[Kw] = sw[`${Kw} Spawner Block`].id;
            this.mobTypeToSpawnerBlockId = Sw, this.defaultSpawnerBlockId = this.mobTypeToSpawnerBlockId[jx.DEFAULT_MOB_TYPE], this.prefabRadius = Math.ceil(Ow / 2);
            const Cw = {};
            for (const ow in Ww) {
              const ww = Number(ow);
              Cw[ww] = {};
              const {
                densitySettings: sw
              } = Ww[ww];
              for (const ow in sw) {
                const vw = Number(ow),
                  Ow = sw[vw];
                let Ww = null;
                if (null !== Ow) {
                  const sw = Math.ceil(400 / Ow.minDistanceBetweenPrefabs);
                  Ww = new Kw.b(`prefab|${ww}|${vw}`, Ow.minDistanceBetweenPrefabs, !1, !0, dw, sw, xw, null, !0)
                }
                Cw[ww][vw] = Ww
              }
            }
            this.prefabCentrePointGeneratorPerDensityPerType = Cw
          }
          static isWithinPrefabClearing(ww, dw, xw) {
            for (const sw of xw) {
              if ((ww - sw.centreX) ** 2 + (dw - sw.centreZ) ** 2 < sw.prefab.clearingRadiusSquared) return !0
            }
            return !1
          }
          prefabRandomAt(ww, dw) {
            return new Sw.i(`${ww}|${dw}|${this.seed}|prefabGenerator`)
          }
          getLootPrefabCentres(ww, dw, xw, sw, Kw) {
            const ow = [];
            for (const vw in this.prefabCentrePointGeneratorPerDensityPerType) {
              const Ow = Number(vw),
                Ww = this.prefabCentrePointGeneratorPerDensityPerType[Ow];
              for (const vw in Ww) {
                const Sw = Number(vw),
                  Cw = Ww[Sw];
                if (null === Cw) continue;
                const Hw = Cw.gridSize;
                for (let vw = Math.floor(ww / Hw); vw <= Math.floor((xw - 1) / Hw); vw++)
                  for (let Ww = Math.floor(dw / Hw); Ww <= Math.floor((sw - 1) / Hw); Ww++)
                    for (const [Hw, bw] of Cw.getCell(vw, Ww).points) {
                      if (Hw < ww || Hw >= xw || bw < dw || bw >= sw) continue;
                      const vw = Kw.generate(Hw, bw)[0].biome.getRandomPrefab(this.prefabRandomAt(Hw, bw), Ow, Sw);
                      null !== vw && vw.chestLocations.length > 0 && ow.push({
                        x: Hw,
                        z: bw,
                        prefab: vw
                      })
                    }
              }
            }
            return ow
          }
          getPrefabsForChunk(ww, dw, xw, sw, Kw, vw, Ow) {
            const Ww = [],
              Sw = this.Ub >> 1,
              Cw = ww - this.prefabRadius,
              Hw = ww + this.Ub + this.prefabRadius,
              bw = dw - this.prefabRadius,
              mw = dw + this.Ub + this.prefabRadius;
            for (const Dw in this.prefabCentrePointGeneratorPerDensityPerType) {
              const Yw = Number(Dw),
                tw = this.prefabCentrePointGeneratorPerDensityPerType[Yw];
              for (const Dw in tw) {
                const Mw = Number(Dw),
                  nw = tw[Mw];
                if (null === nw) continue;
                if (Yw === ow.n.SURFACE && Mw === ow.m.VERY_HIGH && !Ow.regionMayHaveVeryHighSurfacePrefabs(Cw, bw, Hw, mw)) continue;
                const Vw = nw.getPointsAroundPoint(ww + Sw, dw + Sw);
                for (const ww of Vw) {
                  const dw = ww[0],
                    Ow = ww[1];
                  if (dw < Cw || dw >= Hw || Ow < bw || Ow >= mw) continue;
                  const Sw = sw.biome(dw, Ow),
                    Dw = this.prefabRandomAt(dw, Ow),
                    tw = Sw.getRandomPrefab(Dw, Yw, Mw);
                  if (null === tw) continue;
                  if (Yw === ow.n.SURFACE && !Sw.canPlaceSurfacePrefab(dw, Ow)) continue;
                  const nw = tw.transformationsEnabled ? Ox.sample(Dw) : 0,
                    Vw = !!tw.transformationsEnabled && Wx.sample(Dw),
                    Iw = ux(tw, dw, Ow, nw, Vw),
                    {
                      anchorY: Nw,
                      isOnSolidGround: Pw
                    } = this.getPrefabGroundingInfo(Iw, Dw, xw, Kw, vw);
                  if (!Pw) continue;
                  if (Yw === ow.n.SURFACE && null !== Sw.maxSurfacePrefabRelief) {
                    const ww = Iw.shouldSwapXZ ? tw.dimensionZ : tw.dimensionX,
                      sw = Iw.shouldSwapXZ ? tw.dimensionX : tw.dimensionZ;
                    if (jx.footprintRelief(dw, Ow, ww, sw, xw) > Sw.maxSurfacePrefabRelief) continue
                  }
                  const yw = Math.ceil(Math.sqrt(tw.dimensionX * tw.dimensionX + tw.dimensionZ * tw.dimensionZ) / 2);
                  if (!Sw.allowsPrefab(dw, Ow, yw, Nw, Nw + tw.dimensionY - 1)) continue;
                  const Ew = [];
                  for (const ww of tw.chestLocations) Ew.push(ww.qualityDistribution.sample(Dw));
                  const fw = [];
                  for (const ww of tw.spawnerBlockLocations) fw.push(ww.mobTypeDistribution.sample(Dw));
                  Ww.push(this.prefabAtPoint(Iw, nw, Vw, Nw, Ew, fw))
                }
              }
            }
            return Ww
          }
          prefabAtPoint(ww, dw, xw, sw, Kw, ow) {
            const vw = ww.prefab,
              Ow = new fw.d;
            for (let Cw = 0; Cw < vw.chestLocations.length; Cw++) {
              const dw = vw.chestLocations[Cw],
                xw = lx(ww, dw.localX, dw.localZ),
                ow = kx(ww, dw.localX, dw.localZ),
                Ww = sw + dw.localY;
              Ow.set(xw, Ww, ow, Kw[Cw])
            }
            const Ww = new fw.d;
            for (let Cw = 0; Cw < vw.spawnerBlockLocations.length; Cw++) {
              const dw = vw.spawnerBlockLocations[Cw],
                xw = lx(ww, dw.localX, dw.localZ),
                Kw = kx(ww, dw.localX, dw.localZ),
                Ow = sw + dw.localY,
                Sw = this.mobTypeToSpawnerBlockId[ow[Cw]];
              Ww.set(xw, Ow, Kw, Sw)
            }
            let Sw = null;
            return (0 !== dw || xw) && (Sw = jx.BLOCK_ID_MAPPINGS.getBlockIdMapping(dw, xw)), {
              ...ww,
              anchorY: sw,
              chestLocationToQuality: Ow,
              spawnerBlockLocationToBlockId: Ww,
              blockIdMapping: Sw,
              worldBox: rx(ww, sw)
            }
          }
          static footprintRelief(ww, dw, xw, sw, Kw) {
            let vw = 1 / 0,
              Ow = -1 / 0;
            const Ww = xw >> 1,
              Sw = sw >> 1;
            for (let Cw = -Ww; Cw <= Ww; Cw += Math.max(1, Ww))
              for (let xw = -Sw; xw <= Sw; xw += Math.max(1, Sw)) {
                const sw = Kw.getOrGenerate(ww + Cw, dw + xw, ow.g.GroundHeight);
                vw = Math.min(vw, sw), Ow = Math.max(Ow, sw)
              }
            return Ow - vw
          }
          getPrefabGroundingInfo(ww, dw, xw, sw, Kw) {
            const ow = ww.prefab,
              vw = ww.centreX,
              Ow = ww.centreZ,
              Ww = [];
            if ("centre" === ow.groundingPoints) Ww.push([vw, Ow]);
            else
              for (const Hw of ow.groundingPoints) {
                const dw = lx(ww, Hw.localX, Hw.localZ),
                  xw = kx(ww, Hw.localX, Hw.localZ);
                Ww.push([dw, xw])
              }
            let Sw;
            const Cw = ow.undergroundYInterval;
            if (null !== Cw) {
              const {
                bd: ww,
                Dd: xw
              } = Cw;
              Sw = this.getCaveGroundingInfoFromGroundingPoints(Ww, ow.groundingRadius, dw, ww, xw, sw)
            } else Sw = this.getSurfaceGroundingInfoFromGroundingPoints(Ww, ow.groundingRadius, xw, sw, Kw);
            return Sw.anchorY += ow.yOffset, Sw
          }
          getSurfaceGroundingInfoFromGroundingPoints(ww, dw, xw, sw, Kw) {
            let Ow = 1e4;
            for (const Ww of ww) {
              const ww = Ww[0],
                Sw = Ww[1];
              for (let Ww = ww - dw; Ww < ww + dw; Ww++)
                for (let ww = Sw - dw; ww < Sw + dw; ww++) {
                  if (xw.getOrGenerate(Ww, ww, ow.g.WaterHeight) !== vw.r) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  const dw = xw.getOrGenerate(Ww, ww, ow.g.GroundHeight);
                  if (nw.isInCave(Ww, dw, ww, sw)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  if (wd.e.isNearFixedPointPrefab(Ww, ww, Kw)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  Ow = Math.min(Ow, dw)
                }
            }
            return {
              anchorY: Ow,
              isOnSolidGround: !0
            }
          }
          getCaveGroundingInfoFromGroundingPoints(ww, dw, xw, sw, Kw, ow) {
            const vw = [];
            for (const Ww of ww) {
              const ww = Ww[0],
                xw = Ww[1];
              for (let sw = ww - dw; sw < ww + dw; sw++)
                for (let ww = xw - dw; ww < xw + dw; ww++) bd(sw, ww, ow, !1, vw)
            }

            function Ow(ww, dw) {
              return Math.floor(xw.next() * (dw - ww + 1)) + ww
            }
            if (0 === vw.length) return {
              anchorY: Ow(sw, Kw),
              isOnSolidGround: !0
            };
            if (function(ww, dw, xw) {
                for (let sw = 0; sw < ww.length; sw++) {
                  const Kw = ww[sw];
                  (Kw.floorY < dw || Kw.floorY > xw) && (ww.splice(sw, 1), sw--)
                }
              }(vw, sw, Kw), 0 === vw.length) return {
              anchorY: -1e4,
              isOnSolidGround: !1
            };
            return {
              anchorY: vw[Ow(0, vw.length - 1)].floorY,
              isOnSolidGround: !0
            }
          }
          specialBlockIds() {
            return [this.invisibleSolidBlockId, this.emptySpawnerBlockId, this.defaultSpawnerBlockId, ...this.chestToLootChestBlockId.entries().flat()]
          }
          isLootChest(ww) {
            return void 0 !== this.chestToLootChestBlockId.reverseGet(ww)
          }
          lootChestData(ww, dw, xw, sw) {
            return new Ax(0, this.seed, ww, dw, xw, sw, this.nativeLoot).generate()
          }
          getBlockFromPrefabAtPoint(ww, dw, xw, sw, Kw, ow) {
            var vw, Ow;
            let Ww = this.getPrefabBlock(ww, dw, xw, sw, Kw);
            if (0 === Ww) return Ww;
            var Sw;
            if (Ww === this.emptySpawnerBlockId && (Ww = null !== (Sw = sw.spawnerBlockLocationToBlockId.get(ww, dw, xw)) && void 0 !== Sw ? Sw : this.defaultSpawnerBlockId), Ww < 0) return Ww;
            if (Ww = null !== (vw = null === (Ow = sw.blockIdMapping) || void 0 === Ow ? void 0 : Ow[Ww]) && void 0 !== vw ? vw : Ww, this.isLootChest(Ww)) {
              var Cw;
              const Kw = null !== (Cw = sw.chestLocationToQuality.get(ww, dw, xw)) && void 0 !== Cw ? Cw : jx.DEFAULT_CHEST_QUALITY,
                vw = new Ax(Ww, this.seed, ww, dw, xw, Kw, this.nativeLoot);
              ow.set(ww, dw, xw, vw)
            }
            return Ww
          }
          getPrefabBlock(ww, dw, xw, sw, Kw) {
            const ow = sw.prefab,
              vw = dw - sw.anchorY;
            if (vw < 0 || vw >= ow.dimensionY) return 0;
            const Ow = function(ww, dw, xw) {
                if (ww.shouldSwapXZ) return qx(ww, xw);
                return hx(ww, dw)
              }(sw, ww, xw),
              Ww = function(ww, dw, xw) {
                if (ww.shouldSwapXZ) return hx(ww, dw);
                return qx(ww, xw)
              }(sw, ww, xw);
            return Ow < 0 || Ow >= ow.dimensionX || Ww < 0 || Ww >= ow.dimensionZ ? 0 : Kw.get(Ow, vw, Ww)
          }
          getDecodedPrefabSchematic(ww) {
            const dw = jx.DECODED_PREFAB_SCHEMATIC_CACHE.get(ww.schematic);
            if (void 0 !== dw) return dw;
            const {
              dimensionX: xw,
              dimensionY: sw,
              dimensionZ: Kw
            } = ww, ow = Bw()(new Int32Array(xw * sw * Kw), [xw, sw, Kw]), vw = new fw.d;
            for (const Ow of ww.chestLocations) vw.set(Ow.localX, Ow.localY, Ow.localZ, !0);
            const Sw = new fw.d;
            for (const Ow of ww.spawnerBlockLocations) Sw.set(Ow.localX, Ow.localY, Ow.localZ, !0);
            for (let Cw = 0; Cw < xw; Cw += Ww.y)
              for (let dw = 0; dw < sw; dw += Ww.y)
                for (let Hw = 0; Hw < Kw; Hw += Ww.y) {
                  const bw = Bw()(new Uint16Array(Ww.y * Ww.y * Ww.y), [Ww.y, Ww.y, Ww.y]),
                    mw = ww.schematic.getRLEChunk((0, Ww.R)(Cw), (0, Ww.R)(dw), (0, Ww.R)(Hw));
                  Ow.decode(mw, bw.data);
                  const Dw = Math.min(Ww.y, xw - Cw),
                    Yw = Math.min(Ww.y, sw - dw),
                    tw = Math.min(Ww.y, Kw - Hw);
                  for (let xw = 0; xw < Dw; xw++)
                    for (let sw = 0; sw < Yw; sw++)
                      for (let Kw = 0; Kw < tw; Kw++) {
                        let Ow = bw.get(xw, sw, Kw);
                        const Ww = Cw + xw,
                          mw = dw + sw,
                          Dw = Hw + Kw;
                        if (this.invisibleSolidBlockId === Ow) Ow = Cx.GUARANTEED_AIR;
                        else if (this.emptySpawnerBlockId === Ow) Sw.get(Ww, mw, Dw) || console.error(`Empty spawner block found in prefab ${ww.schematic.name} at (${Ww}, ${mw}, ${Dw}) with no mob type specified. Defaulting to "${jx.DEFAULT_MOB_TYPE}" mob type.`);
                        else {
                          const dw = this.chestToLootChestBlockId.get(Ow);
                          void 0 !== dw && (vw.get(Ww, mw, Dw) || console.error(`Chest found in prefab ${ww.schematic.name} at (${Ww}, ${mw}, ${Dw}) with no quality specified. Defaulting to "${jx.DEFAULT_CHEST_QUALITY}" quality.`), Ow = dw)
                        }
                        ow.set(Ww, mw, Dw, Ow)
                      }
                }
            return jx.DECODED_PREFAB_SCHEMATIC_CACHE.set(ww.schematic, ow), ow
          }
        }

        function hx(ww, dw) {
          let xw = dw - ww.anchorX;
          return null !== ww.xRotationOffset && (xw = ww.xRotationOffset - xw), xw
        }

        function qx(ww, dw) {
          let xw = dw - ww.anchorZ;
          return null !== ww.zRotationOffset && (xw = ww.zRotationOffset - xw), xw
        }

        function ux(ww, dw, xw, sw, Kw) {
          let ow = null,
            vw = null,
            Ow = Kw;
          switch (sw) {
            case 0:
              break;
            case 90:
              ow = ww.dimensionX - 1, Ow = !Ow;
              break;
            case 180:
              ow = ww.dimensionX - 1, vw = ww.dimensionZ - 1;
              break;
            case 270:
              vw = ww.dimensionZ - 1, Ow = !Ow;
              break;
            default:
              console.error(`Invalid prefab rotation: ${sw}`)
          }
          return {
            centreX: dw,
            centreZ: xw,
            anchorX: dw - (ww.dimensionX >> 1),
            anchorZ: xw - (ww.dimensionZ >> 1),
            prefab: ww,
            xRotationOffset: ow,
            zRotationOffset: vw,
            shouldSwapXZ: Ow
          }
        }

        function rx(ww, dw) {
          const {
            prefab: xw
          } = ww, sw = xw.dimensionX - 1, Kw = xw.dimensionZ - 1, ow = lx(ww, 0, 0), vw = lx(ww, sw, Kw), Ow = kx(ww, 0, 0), Ww = kx(ww, sw, Kw);
          return {
            minX: Math.min(ow, vw),
            maxX: Math.max(ow, vw),
            bd: dw,
            Dd: dw + xw.dimensionY - 1,
            minZ: Math.min(Ow, Ww),
            maxZ: Math.max(Ow, Ww)
          }
        }

        function lx(ww, dw, xw) {
          return function(ww, dw) {
            null !== ww.xRotationOffset && (dw = ww.xRotationOffset - dw);
            return dw + ww.anchorX
          }(ww, ww.shouldSwapXZ ? xw : dw)
        }

        function kx(ww, dw, xw) {
          return function(ww, dw) {
            null !== ww.zRotationOffset && (dw = ww.zRotationOffset - dw);
            return dw + ww.anchorZ
          }(ww, ww.shouldSwapXZ ? dw : xw)
        }
        jx.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, jx.BLOCK_ID_MAPPINGS = void 0, jx.DEFAULT_MOB_TYPE = "Draugr Zombie", jx.DEFAULT_CHEST_QUALITY = Ww.g.COMMON;
        var Qx = function(ww) {
            return ww[ww.STANDARD = 0] = "STANDARD", ww[ww.FRILLED = 1] = "FRILLED", ww[ww.TALL = 2] = "TALL", ww[ww.FLAT = 3] = "FLAT", ww[ww.DROOPY = 4] = "DROOPY", ww
          }(Qx || {}),
          Rx = function(ww) {
            return ww[ww.TOP = 0] = "TOP", ww[ww.UPPER_MIDDLE = 1] = "UPPER_MIDDLE", ww[ww.MIDDLE = 2] = "MIDDLE", ww[ww.LOWER_MIDDLE = 3] = "LOWER_MIDDLE", ww[ww.BOTTOM = 4] = "BOTTOM", ww
          }(Rx || {}),
          zx = function(ww) {
            return ww[ww.CIRCLE = 0] = "CIRCLE", ww[ww.DIAMOND = 1] = "DIAMOND", ww
          }(zx || {}),
          ex = function(ww) {
            return ww[ww.ALWAYS = 0] = "ALWAYS", ww[ww.SOMETIMES = 1] = "SOMETIMES", ww[ww.NEVER = 2] = "NEVER", ww
          }(ex || {});
        class Gx {
          static initCanopyGenerationSchemaByShape(ww, dw, xw, sw) {
            return this.initCanopyGenerationSchemaByFunction(xw, ((xw, Kw) => {
              const ow = sw === zx.CIRCLE ? Math.sqrt(xw * xw + Kw * Kw) : Math.max(Math.abs(xw - Kw), Math.abs(xw + Kw));
              return ow < ww ? ex.ALWAYS : ow < dw ? ex.SOMETIMES : ex.NEVER
            }))
          }
          static initCanopyGenerationSchemaByFunction(ww, dw) {
            const xw = new sw.f(2 * ww + 1, [-ww, -ww]);
            for (let sw = -ww; sw <= ww; sw++)
              for (let Kw = -ww; Kw <= ww; Kw++) {
                const ww = dw(sw, Kw);
                xw.set(sw, Kw, ww)
              }
            return xw
          }
          constructor(ww, dw, xw, sw, ow) {
            this.Ub = xw, this.seed = sw, this.blockMetadata = ow, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
            const vw = 1 / 30;
            if (this.treeInfos = {
                [Ww.u.Maple]: {
                  trunkBlockId: ow["Maple Log"].id,
                  trunkBaseId: ow["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: ow["Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: ow["Fruity Maple Leaves"].id,
                  canopyType: Qx.STANDARD,
                  vineProbability: vw
                },
                [Ww.u.Pine]: {
                  trunkBlockId: ow["Pine Log"].id,
                  trunkBaseId: ow["Pine Log|TreeBase|Pine"].id,
                  canopyLeavesId: ow["Pine Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: ow["Pine Cone Leaves"].id,
                  canopyType: Qx.FRILLED,
                  vineProbability: 0,
                  minHeight: 5,
                  maxHeight: 7
                },
                [Ww.u.Plum]: {
                  trunkBlockId: ow["Plum Log"].id,
                  trunkBaseId: ow["Plum Log|TreeBase|Plum"].id,
                  canopyLeavesId: ow["Plum Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: ow["Fruity Plum Leaves"].id,
                  canopyType: Qx.STANDARD,
                  vineProbability: vw
                },
                [Ww.u.Cedar]: {
                  trunkBlockId: ow["Cedar Log"].id,
                  trunkBaseId: ow["Cedar Log|TreeBase|Cedar"].id,
                  canopyLeavesId: ow["Cedar Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: Qx.STANDARD,
                  vineProbability: vw
                },
                [Ww.u.Aspen]: {
                  trunkBlockId: ow["Aspen Log"].id,
                  trunkBaseId: ow["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: ow["Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: Qx.FRILLED,
                  vineProbability: vw,
                  minHeight: 5,
                  maxHeight: 6
                },
                [Ww.u.Jungle]: {
                  trunkBlockId: ow["Jungle Log"].id,
                  trunkBaseId: ow["Jungle Log|TreeBase|Jungle"].id,
                  canopyLeavesId: ow["Jungle Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: Qx.FLAT,
                  vineProbability: .5,
                  minHeight: 2,
                  maxHeight: 7
                },
                [Ww.u.Palm]: {
                  trunkBlockId: ow["Palm Log"].id,
                  trunkBaseId: ow["Palm Log|TreeBase|Palm"].id,
                  canopyLeavesId: ow["Palm Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: ow["Fruity Palm Leaves"].id,
                  canopyType: Qx.DROOPY,
                  vineProbability: 1 / 3,
                  minHeight: 4,
                  maxHeight: 6
                },
                [Ww.u.AutumnMaple]: {
                  trunkBlockId: ow["Maple Log"].id,
                  trunkBaseId: ow["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: ow["Autumn Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: Qx.STANDARD,
                  vineProbability: vw
                },
                [Ww.u.Pear]: {
                  trunkBlockId: ow["Pear Log"].id,
                  trunkBaseId: ow["Pear Log|TreeBase|Pear"].id,
                  canopyLeavesId: ow["Pear Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: ow["Fruity Pear Leaves"].id,
                  canopyType: Qx.TALL,
                  vineProbability: vw,
                  minHeight: 3,
                  maxHeight: 5
                },
                [Ww.u.Cherry]: {
                  trunkBlockId: ow["Cherry Log"].id,
                  trunkBaseId: ow["Cherry Log|TreeBase|Cherry"].id,
                  canopyLeavesId: ow["Cherry Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: ow["Fruity Cherry Leaves"].id,
                  canopyType: Qx.DROOPY,
                  vineProbability: 0,
                  minHeight: 4,
                  maxHeight: 6
                },
                [Ww.u.Spectral]: {
                  trunkBlockId: ow["Spectral Log"].id,
                  trunkBaseId: ow["Spectral Log|TreeBase|Spectral"].id,
                  canopyLeavesId: ow["Spectral Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: Qx.STANDARD,
                  vineProbability: 0
                },
                [Ww.u.Mango]: {
                  trunkBlockId: ow["Mango Log"].id,
                  trunkBaseId: ow["Mango Log|TreeBase|Mango"].id,
                  canopyLeavesId: ow["Mango Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: ow["Fruity Mango Leaves"].id,
                  canopyType: Qx.TALL,
                  vineProbability: .2,
                  minHeight: 3,
                  maxHeight: 6
                },
                [Ww.u.AutumnAspen]: {
                  trunkBlockId: ow["Aspen Log"].id,
                  trunkBaseId: ow["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: ow["Autumn Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: Qx.FRILLED,
                  vineProbability: vw,
                  minHeight: 5,
                  maxHeight: 6
                },
                [Ww.u.Dead]: {
                  trunkBlockId: ow["Barkless Maple Log"].id,
                  trunkBaseId: ow["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: Qx.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 7
                },
                [Ww.u.FallenLog]: {
                  trunkBlockId: ow["Barkless Maple Log"].id,
                  trunkBaseId: ow["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: Qx.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 6
                }
              }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((ww => ow[ww].id)), this.maxTreeRadius = ww.maxTreeRadius, this.Ub <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk size");
            if (this.Ub <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
            this.canopyInfos = {
              [Qx.STANDARD]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [Rx.TOP]: Gx.initCanopyGenerationSchemaByShape(.2, 1.1, 2, zx.CIRCLE),
                  [Rx.UPPER_MIDDLE]: null,
                  [Rx.MIDDLE]: Gx.initCanopyGenerationSchemaByShape(1.2, 1.7, 2, zx.CIRCLE),
                  [Rx.LOWER_MIDDLE]: null,
                  [Rx.BOTTOM]: Gx.initCanopyGenerationSchemaByShape(2.8, 3, 2, zx.CIRCLE)
                }
              },
              [Qx.FRILLED]: {
                canopyBottomOffset: -3,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [Rx.TOP]: Gx.initCanopyGenerationSchemaByShape(.1, .1, 2, zx.CIRCLE),
                  [Rx.UPPER_MIDDLE]: Gx.initCanopyGenerationSchemaByShape(2, 2, 2, zx.DIAMOND),
                  [Rx.MIDDLE]: null,
                  [Rx.LOWER_MIDDLE]: Gx.initCanopyGenerationSchemaByShape(3, 3, 2, zx.DIAMOND),
                  [Rx.BOTTOM]: Gx.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, zx.CIRCLE)
                }
              },
              [Qx.TALL]: {
                canopyBottomOffset: -1,
                canopyTopOffset: 2,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [Rx.TOP]: Gx.initCanopyGenerationSchemaByShape(.8, 2, 2, zx.DIAMOND),
                  [Rx.UPPER_MIDDLE]: Gx.initCanopyGenerationSchemaByShape(1.7, 1.7, 2, zx.CIRCLE),
                  [Rx.MIDDLE]: null,
                  [Rx.LOWER_MIDDLE]: Gx.initCanopyGenerationSchemaByShape(1.7, 2.2, 2, zx.CIRCLE),
                  [Rx.BOTTOM]: Gx.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, zx.CIRCLE)
                }
              },
              [Qx.FLAT]: {
                canopyBottomOffset: 0,
                canopyTopOffset: 1,
                radius: 3,
                canopyLevelToGenerationSchema: {
                  [Rx.TOP]: Gx.initCanopyGenerationSchemaByShape(2.2, 2.5, 3, zx.CIRCLE),
                  [Rx.UPPER_MIDDLE]: Gx.initCanopyGenerationSchemaByFunction(3, ((ww, dw) => {
                    if (Math.sqrt(ww * ww + dw * dw) > 3.2) return ex.NEVER;
                    const xw = Math.abs(ww),
                      sw = Math.abs(dw);
                    return 1 === xw && 3 === sw || 3 === xw && 1 === sw ? ex.SOMETIMES : ex.ALWAYS
                  })),
                  [Rx.MIDDLE]: null,
                  [Rx.LOWER_MIDDLE]: null,
                  [Rx.BOTTOM]: null
                }
              },
              [Qx.DROOPY]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [Rx.TOP]: Gx.initCanopyGenerationSchemaByShape(2, 2, 2, zx.CIRCLE),
                  [Rx.UPPER_MIDDLE]: Gx.initCanopyGenerationSchemaByShape(2.2, 2.8, 2, zx.CIRCLE),
                  [Rx.MIDDLE]: null,
                  [Rx.LOWER_MIDDLE]: Gx.initCanopyGenerationSchemaByFunction(2, ((ww, dw) => 2 === Math.abs(ww) && 2 === Math.abs(dw) ? ex.SOMETIMES : ex.ALWAYS)),
                  [Rx.BOTTOM]: Gx.initCanopyGenerationSchemaByFunction(2, ((ww, dw) => {
                    const xw = Math.abs(ww),
                      sw = Math.abs(dw);
                    return 2 === xw && 2 === sw || 0 === xw && 1 === sw || 1 === xw && 0 === sw ? ex.ALWAYS : ex.NEVER
                  }))
                }
              }
            };
            for (const Kw in this.canopyInfos) {
              const ww = this.canopyInfos[Kw];
              if (ww.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${ww.radius} for canopy type "${Kw}" is larger than tree radius ${this.maxTreeRadius}`)
            }
            let Ow = 1e5,
              Sw = 0;
            for (const Kw of ww.biomeSelector.ud) Kw.biome.treeMinDist && (Ow = Math.min(Ow, Kw.biome.treeMinDist), Sw = Math.max(Sw, Kw.biome.treeMinDist));
            this.treePointGen = new Kw.b("tree", 6, !0, !1, sw, 300, xw, {
              func: ww => dw.getBiome(ww[0], ww[1]).biome.treeMinDist || Sw,
              min: Ow,
              max: Sw
            }, !1, 2)
          }
          getTreesForChunk(ww, dw, xw, sw, Kw, Ow, Cw) {
            const Hw = [];
            for (let bw = ww - this.maxTreeRadius; bw < ww + this.Ub + this.maxTreeRadius; bw++)
              for (let ww = dw - this.maxTreeRadius; ww < dw + this.Ub + this.maxTreeRadius; ww++) {
                if (!this.treePointGen.isPoint(bw, ww)) continue;
                const dw = sw.biome(bw, ww);
                if (null !== dw.treeMinDist) {
                  if (dw.getTotalTreeChance() <= 0 && console.error("Biome", dw, "has 0 total tree chance"), xw.getOrGenerate(bw, ww, ow.g.WaterHeight) !== vw.r) continue;
                  const sw = xw.getOrGenerate(bw, ww, ow.g.GroundHeight);
                  if (nw.isInCave(bw, sw, ww, Kw)) continue;
                  if (jx.isWithinPrefabClearing(bw, ww, Ow)) continue;
                  if (wd.e.isNearFixedPointPrefab(bw, ww, Cw)) continue;
                  const mw = new Sw.i(`${bw}${ww}${this.seed}treeHeight`),
                    Dw = Gx.getTreeTypeFromBiome(dw, mw);
                  let {
                    height: Yw,
                    vineDir: tw
                  } = this.getRandTreeInfo(mw, Dw);
                  if (Dw === Ww.u.FallenLog) {
                    tw = mw.next() < .5 ? 0 : 1;
                    for (let dw = -1; dw < Yw - 1; dw++) {
                      if (xw.getOrGenerate(0 === tw ? bw + dw : bw, 0 === tw ? ww : ww + dw, ow.g.GroundHeight) !== sw) {
                        Yw = 1;
                        break
                      }
                    }
                  }
                  Hw.push({
                    treeX: bw,
                    treeZ: ww,
                    trunkBase: sw + 1,
                    height: Yw,
                    vineDir: tw,
                    treeType: Dw
                  })
                }
              }
            return Hw
          }
          getRandTreeInfo(ww, dw) {
            var xw, sw;
            const Kw = this.treeInfos[dw],
              ow = null !== (xw = Kw.minHeight) && void 0 !== xw ? xw : this.minTreeHeight,
              vw = null !== (sw = Kw.maxHeight) && void 0 !== sw ? sw : this.maxTreeHeight;
            return {
              height: Math.floor(ww.next() * (vw - ow)) + ow,
              vineDir: ww.next() < Kw.vineProbability ? Math.floor(4 * ww.next()) : -1
            }
          }
          static getTreeTypeFromBiome(ww, dw) {
            const xw = Math.floor(dw.next() * ww.getTotalTreeChance());
            let sw = 0,
              Kw = 0;
            for (; sw <= xw;) sw += ww.treeChances[Kw].chance, Kw++;
            return ww.treeChances[Kw - 1].treeType
          }
          addTreesToChunk(ww, dw, xw, sw, Kw) {
            for (const ow of Kw) {
              const Kw = new Sw.i(`${ow.treeX}|${ow.treeZ}|${ow.trunkBase}|tree`);
              if (ow.treeType === Ww.u.Dead || ow.treeType === Ww.u.FallenLog) {
                this.addDeadTreeToChunk(ww, dw, xw, sw, ow, Kw);
                continue
              }
              const vw = this.addTreeCanopyToChunk(ww, dw, xw, sw, ow, Kw);
              this.addTreeTrunkToChunk(ww, dw, xw, sw, ow, vw)
            }
          }
          addDeadTreeToChunk(ww, dw, xw, sw, Kw, ow) {
            const vw = this.deadWoodIds[Math.floor(ow.next() * this.deadWoodIds.length)],
              {
                treeX: Ow,
                treeZ: Sw,
                trunkBase: Cw,
                height: Hw
              } = Kw,
              bw = (Kw, ow, Ow) => {
                Kw >= dw && Kw < dw + this.Ub && ow >= xw && ow < xw + this.Ub && Ow >= sw && Ow < sw + this.Ub && ww.set(Kw - dw, ow - xw, Ow - sw, vw)
              };
            if (Kw.treeType === Ww.u.FallenLog) {
              if (Hw <= 1) return void bw(Ow, Cw, Sw);
              for (let ww = -1; ww < Hw - 1; ww++) bw(0 === Kw.vineDir ? Ow + ww : Ow, Cw, 0 === Kw.vineDir ? Sw : Sw + ww);
              return
            }
            for (let Ww = Cw; Ww < Cw + Hw; Ww++) bw(Ow, Ww, Sw);
            const mw = Hw <= 3 ? 1 : 1 + Math.floor(3 * ow.next()),
              Dw = Cw + (Hw >> 1);
            for (let Ww = 0; Ww < mw; Ww++) {
              const ww = Dw + Math.floor(ow.next() * (Cw + Hw - Dw)),
                dw = Math.floor(4 * ow.next()),
                xw = 0 === dw ? 1 : 1 === dw ? -1 : 0,
                sw = 2 === dw ? 1 : 3 === dw ? -1 : 0;
              bw(Ow + xw, ww, Sw + sw), ow.next() < .5 && bw(Ow + 2 * xw, ww + (ow.next() < .6 ? 1 : 0), Sw + 2 * sw)
            }
            ow.next() < .35 && bw(Ow, Cw + Hw, Sw)
          }
          addTreeCanopyToChunk(ww, dw, xw, sw, Kw, ow) {
            const vw = Kw.treeX,
              Ow = Kw.treeZ,
              Ww = Kw.trunkBase,
              Sw = Ww + Kw.height - 1,
              Cw = this.treeInfos[Kw.treeType],
              Hw = this.canopyInfos[Cw.canopyType],
              bw = Ww + Kw.height + Hw.canopyBottomOffset,
              mw = Ww + Kw.height + Hw.canopyTopOffset,
              Dw = Math.max(bw, xw),
              Yw = Math.min(mw, xw + this.Ub - 1);
            if (Yw < Dw) return bw;
            const tw = Math.max(vw - Hw.radius, dw),
              Mw = Math.min(vw + Hw.radius, dw + this.Ub - 1);
            if (tw > Mw) return bw;
            const nw = Math.max(Ow - Hw.radius, sw),
              Vw = Math.min(Ow + Hw.radius, sw + this.Ub - 1);
            if (nw > Vw) return bw;
            const Iw = Cw.canopyLeavesId,
              Nw = Cw.canopyLeavesWithDropId;
            return Cw.canopyType === Qx.FRILLED ? this.addFrilledCanopyToChunk(ww, dw, xw, sw, vw, Ow, tw, Mw, nw, Vw, Sw, Iw, Nw, Dw, Yw, mw, Hw.canopyLevelToGenerationSchema, ow) : Cw.canopyType === Qx.TALL || Cw.canopyType === Qx.DROOPY ? this.addTallOrDroopyCanopyToChunk(ww, dw, xw, sw, vw, Ow, tw, Mw, nw, Vw, Sw, Iw, Nw, Dw, Yw, mw, Hw.canopyLevelToGenerationSchema, ow) : Cw.canopyType === Qx.FLAT ? this.addFlatCanopyToChunk(ww, dw, xw, sw, vw, Ow, tw, Mw, nw, Vw, Sw, Iw, Nw, Dw, Yw, mw, Hw.canopyLevelToGenerationSchema, ow) : this.addStandardCanopyToChunk(ww, dw, xw, sw, vw, Ow, tw, Mw, nw, Vw, Sw, Iw, Nw, Dw, Yw, mw, Hw.canopyLevelToGenerationSchema, ow), bw
          }
          addStandardCanopyToChunk(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw, Hw, bw, mw, Dw, Yw, tw, Mw) {
            for (let nw = vw; nw <= Ow; nw++) {
              const vw = nw - Kw;
              for (let Kw = mw; Kw <= Dw; Kw++) {
                let Ow;
                Ow = Kw === Yw ? Rx.TOP : Kw === Yw - 1 ? Rx.MIDDLE : Rx.BOTTOM;
                const mw = tw[Ow];
                for (let Dw = Ww; Dw <= Sw; Dw++) {
                  const Ow = Dw - ow;
                  this.applyCanopyGenerationSchema(ww, dw, xw, sw, nw, Kw, Dw, Cw, Hw, bw, vw, Ow, mw, Mw)
                }
              }
            }
          }
          addFrilledCanopyToChunk(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw, Hw, bw, mw, Dw, Yw, tw, Mw) {
            const nw = Mw.next() < .7;
            for (let Vw = vw; Vw <= Ow; Vw++) {
              const vw = Vw - Kw;
              for (let Kw = mw; Kw <= Dw; Kw++) {
                const Ow = Yw - Kw;
                let mw;
                if (0 === Ow) mw = Rx.TOP;
                else if (2 === Ow) {
                  if (!nw) continue;
                  mw = Rx.LOWER_MIDDLE
                } else mw = 4 === Ow ? Rx.BOTTOM : Rx.UPPER_MIDDLE;
                const Dw = tw[mw];
                for (let Yw = Ww; Yw <= Sw; Yw++) {
                  const Ow = Yw - ow;
                  this.applyCanopyGenerationSchema(ww, dw, xw, sw, Vw, Kw, Yw, Cw, Hw, bw, vw, Ow, Dw, Mw)
                }
              }
            }
          }
          addTallOrDroopyCanopyToChunk(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw, Hw, bw, mw, Dw, Yw, tw, Mw) {
            for (let nw = vw; nw <= Ow; nw++) {
              const vw = nw - Kw;
              for (let Kw = mw; Kw <= Dw; Kw++) {
                let Ow;
                Ow = Kw === Yw ? Rx.TOP : Kw === Yw - 1 ? Rx.UPPER_MIDDLE : Kw === Yw - 2 ? Rx.LOWER_MIDDLE : Rx.BOTTOM;
                const mw = tw[Ow];
                for (let Dw = Ww; Dw <= Sw; Dw++) {
                  const Ow = Dw - ow;
                  this.applyCanopyGenerationSchema(ww, dw, xw, sw, nw, Kw, Dw, Cw, Hw, bw, vw, Ow, mw, Mw)
                }
              }
            }
          }
          addFlatCanopyToChunk(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw, Hw, bw, mw, Dw, Yw, tw, Mw) {
            for (let nw = vw; nw <= Ow; nw++) {
              const vw = nw - Kw;
              for (let Kw = mw; Kw <= Dw; Kw++) {
                let Ow;
                Kw === Yw ? Ow = Rx.TOP : Kw === Yw - 1 && (Ow = Rx.UPPER_MIDDLE);
                const mw = tw[Ow];
                for (let Dw = Ww; Dw <= Sw; Dw++) {
                  const Ow = Dw - ow;
                  this.applyCanopyGenerationSchema(ww, dw, xw, sw, nw, Kw, Dw, Cw, Hw, bw, vw, Ow, mw, Mw)
                }
              }
            }
          }
          applyCanopyGenerationSchema(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw, Hw, bw, mw) {
            if (ow <= Ow && 0 === Cw && 0 === Hw) return;
            let Dw;
            const Yw = bw.get(Cw, Hw);
            if (Yw === ex.ALWAYS) Dw = Ww;
            else {
              if (Yw === ex.NEVER) return;
              if (Yw !== ex.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${Yw}`);
              if (!(mw.next() < .8)) return;
              Dw = Ww
            }
            null !== Sw && mw.next() < 1 / 15 && (Dw = Sw), ww.set(Kw - dw, ow - xw, vw - sw, Dw)
          }
          addTreeTrunkToChunk(ww, dw, xw, sw, Kw, ow) {
            const vw = dw + this.Ub,
              Ow = xw + this.Ub,
              Ww = sw + this.Ub,
              Sw = Kw.treeX,
              Cw = Kw.trunkBase,
              Hw = Kw.treeZ,
              bw = this.treeInfos[Kw.treeType],
              mw = dw <= Sw && Sw < vw && sw <= Hw && Hw < Ww,
              Dw = xw <= Cw && Cw < Ow,
              Yw = Math.max(Cw + 1, xw),
              tw = Math.min(Cw + Kw.height, Ow) - 1;
            if (ow = Math.min(ow, Ow), mw) {
              Dw && ww.set(Sw - dw, Cw - xw, Hw - sw, bw.trunkBaseId);
              for (let Kw = Yw; Kw <= tw; Kw++) ww.set(Sw - dw, Kw - xw, Hw - sw, bw.trunkBlockId)
            }
            const Mw = Kw.vineDir;
            if (-1 === Mw) return;
            let nw, Vw = 0,
              Iw = 0;
            0 === Mw ? (Vw = -1, nw = this.blockMetadata["Vines|meta|rot4"].id) : 1 === Mw ? (Iw = 1, nw = this.blockMetadata.Vines.id) : 2 === Mw ? (Vw = 1, nw = this.blockMetadata["Vines|meta|rot2"].id) : 3 === Mw && (Iw = -1, nw = this.blockMetadata["Vines|meta|rot3"].id);
            const Nw = Sw + Vw,
              Pw = Hw + Iw;
            if (!(Nw < dw || Nw >= vw || Pw < sw || Pw >= Ww)) {
              Dw && ww.set(Nw - dw, Cw - xw, Pw - sw, nw);
              for (let Kw = Yw; Kw < ow; Kw++) ww.set(Nw - dw, Kw - xw, Pw - sw, nw)
            }
          }
          getAllBlocksForTree(ww) {
            const dw = this.Ub >> 1,
              xw = ww.treeX - dw,
              sw = ww.trunkBase,
              Kw = ww.treeZ - dw,
              ow = [],
              vw = new Fx(ow, xw, sw, Kw);
            return this.addTreesToChunk(vw, xw, sw, Kw, [ww]), ow
          }
        }
        class Fx {
          constructor(ww, dw, xw, sw) {
            this.treeBlocks = ww, this.startX = dw, this.startY = xw, this.startZ = sw
          }
          set(ww, dw, xw, sw) {
            this.treeBlocks.push({
              x: ww + this.startX,
              y: dw + this.startY,
              z: xw + this.startZ,
              id: sw
            })
          }
        }
        class Zx {
          constructor(ww, dw, xw, sw, ow, vw, Ow, Ww) {
            this.prefabGenerator = sw, this.seed = void 0, this.Ub = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.nativeFill = null, this.bedrockId = void 0, this.spanWaterId = void 0, this.stillWaterId = void 0, this.sandId = void 0, this.clayId = void 0, this.chalkId = void 0, this.grassBlockId = void 0, this.dirtId = void 0, this.seed = Ow, this.Ub = ww, this.biomeSelector = dw, this.treeGenerator = xw, this.blockMetadata = ow, this.oreGenerator = vw, this.bedrockId = ow.Bedrock.id, this.stillWaterId = ow.Water.id, this.spanWaterId = Ww ? ow["River Water"].id : this.stillWaterId, this.sandId = ow.Sand.id, this.clayId = ow.Clay.id, this.chalkId = ow.Chalk.id, this.grassBlockId = ow["Grass Block"].id, this.dirtId = ow.Dirt.id, this.riverbedFeatureGenerator = new Kw.b("clay", 50, !1, !0, Ow, 4, ww, null, !0)
          }
          fillChunk(ww, dw, xw, sw, Kw) {
            var ow, Ow;
            if (xw + this.Ub <= vw.v.bedrockLevel) return {
              specialBlocks: []
            };
            const Ww = null !== (ow = null === (Ow = this.nativeFill) || void 0 === Ow ? void 0 : Ow.fill(ww, dw, xw, sw, Kw)) && void 0 !== ow ? ow : "none";
            if ("object" === typeof Ww) return {
              specialBlocks: Ww
            };
            "none" === Ww && this.fillBaseJs(ww, dw, xw, sw, Kw);
            const Sw = new fw.d;
            this.fillPrefabsJs(ww, dw, xw, sw, Kw.chunkPrefabs, Sw), this.fillOverlaysJs(ww, dw, xw, sw, Kw), this.fillFixedPointPrefabsJs(ww, dw, xw, sw, Kw.fixedPointPrefabsForChunk);
            const Cw = [];
            for (const vw of Sw) {
              const Kw = vw.val;
              if (ww.get(vw.x - dw, vw.y - xw, vw.z - sw) !== Kw.getBlockId()) continue;
              const ow = Kw.generate(),
                Ow = [vw.x, vw.y, vw.z];
              Cw.push({
                pos: Ow,
                ...ow
              })
            }
            return {
              specialBlocks: Cw
            }
          }
          fillBaseJs(ww, dw, xw, sw, Kw) {
            const {
              heightmapVals: Ow,
              caveHeightmapVals: Ww,
              chunkOres: Sw,
              biomeInfos: Cw,
              caveDecorations: Hw,
              surface: bw
            } = Kw, mw = bw.minTerrainHeight, Dw = bw.maxTerrainHeight;
            if (Dw >= xw && mw < xw + this.Ub)
              for (let tw = dw; tw < dw + this.Ub; tw++)
                for (let Kw = sw; Kw < sw + this.Ub; Kw++) {
                  const Ww = Cw.biomeIds.get(tw, Kw),
                    Sw = this.biomeSelector.getBiomeFromId(Ww),
                    Hw = Ow.get(tw, Kw, ow.g.GroundHeight);
                  if (Hw >= xw && Hw < xw + this.Ub) {
                    const Ww = Ow.get(tw, Kw, ow.g.IsLake) === vw.i ? Sw.getDryBedBlock(tw, Hw, Kw) : Sw.getTopsoilBlock(tw, Hw, Kw);
                    ww.set(tw - dw, Hw - xw, Kw - sw, Ww)
                  }
                }
            if (Dw + 1 >= xw && mw - 4 < xw + this.Ub)
              for (let vw = dw; vw < dw + this.Ub; vw++)
                for (let Kw = sw; Kw < sw + this.Ub; Kw++) {
                  const Ww = Cw.biomeIds.get(vw, Kw),
                    Sw = this.biomeSelector.getBiomeFromId(Ww),
                    Hw = Ow.get(vw, Kw, ow.g.GroundHeight),
                    bw = Math.min(Hw, xw + this.Ub);
                  for (let ow = Math.max(Hw - 4, xw); ow < bw; ow++) ww.set(vw - dw, ow - xw, Kw - sw, Sw.getLowsoilBlockType(vw, ow, Kw, Hw))
                }
            const Yw = bw.banks;
            for (let ow = 0; ow < Yw.length; ow += 3) {
              const dw = Yw[ow],
                sw = Yw[ow + 1] - xw,
                Kw = Yw[ow + 2];
              for (let xw = Math.max(sw - 4, 0); xw < Math.min(sw, this.Ub); xw++) ww.set(dw, xw, Kw, this.dirtId);
              sw >= 0 && sw < this.Ub && ww.set(dw, sw, Kw, this.grassBlockId)
            }
            if (Dw - 4 >= xw) {
              const Kw = this.biomeSelector.anyStrata;
              for (let vw = dw; vw < dw + this.Ub; vw++)
                for (let Ww = sw; Ww < sw + this.Ub; Ww++) {
                  const Sw = Cw.stoneTypeIds.get(vw, Ww),
                    Hw = Ow.get(vw, Ww, ow.g.GroundHeight),
                    bw = Math.min(Hw - 4, xw + this.Ub),
                    mw = Kw ? this.biomeSelector.getBiomeFromId(Cw.biomeIds.get(vw, Ww)) : null,
                    Dw = null !== mw && mw.strataDepth > 0 ? Hw - 4 - mw.strataDepth : bw;
                  for (let Kw = xw; Kw < bw; Kw++) {
                    const ow = Kw >= Dw ? mw.getStrataBlock(vw, Kw, Ww, Hw) : 0;
                    ww.set(vw - dw, Kw - xw, Ww - sw, 0 !== ow ? ow : Sw)
                  }
                }
            }
            if (Dw - 4 >= xw && this.oreGenerator.addOresToChunk(ww, dw, xw, sw, 4, Ow, Sw), Dw >= xw && (nw.addCavesToChunk(ww, dw, xw, sw, Ow, Ww), Vd.addCaveDecorationsToChunk(ww, dw, xw, sw, this.Ub, Hw)), vw.v.bedrockLevel >= xw && vw.v.bedrockLevel < xw + this.Ub)
              for (let ow = dw; ow < dw + this.Ub; ow++)
                for (let Kw = sw; Kw < sw + this.Ub; Kw++) ww.set(ow - dw, vw.v.bedrockLevel - xw, Kw - sw, this.bedrockId);
            this.addSurfaceBlocks(ww, xw, bw.flora)
          }
          fillPrefabsJs(ww, dw, xw, sw, Kw, ow) {
            for (const vw of Kw) {
              const Kw = vw.worldBox,
                Ow = Math.min(dw + this.Ub - 1, Kw.maxX),
                Ww = Math.min(xw + this.Ub - 1, Kw.Dd),
                Sw = Math.min(sw + this.Ub - 1, Kw.maxZ),
                Cw = this.prefabGenerator.getDecodedPrefabSchematic(vw.prefab);
              for (let Hw = Math.max(dw, Kw.minX); Hw <= Ow; Hw++)
                for (let Ow = Math.max(xw, Kw.bd); Ow <= Ww; Ow++)
                  for (let Ww = Math.max(sw, Kw.minZ); Ww <= Sw; Ww++) {
                    const Kw = this.prefabGenerator.getBlockFromPrefabAtPoint(Hw, Ow, Ww, vw, Cw, ow);
                    0 !== Kw && ww.set(Hw - dw, Ow - xw, Ww - sw, Kw === Cx.GUARANTEED_AIR ? 0 : Kw)
                  }
            }
          }
          fillOverlaysJs(ww, dw, xw, Kw, Ow) {
            const {
              heightmapVals: Ww,
              treesForChunk: Cw,
              biomeInfos: Hw,
              surface: bw
            } = Ow, mw = bw.minTerrainHeight, Dw = bw.maxTerrainHeight, Yw = bw.hasWater;
            Dw + this.treeGenerator.maxTreeHeight >= xw && this.treeGenerator.addTreesToChunk(ww, dw, xw, Kw, Cw);
            const tw = bw.water;
            for (let sw = 0; sw < tw.length; sw += 5) {
              const dw = tw[sw],
                Kw = tw[sw + 1],
                ow = tw[sw + 2] - xw,
                vw = tw[sw + 3] - xw;
              for (let xw = Math.max(ow, 0); xw < Math.min(vw, this.Ub); xw++) ww.set(dw, xw, Kw, this.spanWaterId);
              if (vw >= 0 && vw < this.Ub) {
                const xw = tw[sw + 4];
                ww.set(dw, vw, Kw, xw === this.stillWaterId ? this.spanWaterId : xw)
              }
            }
            let Mw, nw, Vw;
            if (this.addSurfaceBlocks(ww, xw, bw.lilyPads), Yw && Dw >= xw && mw < xw + this.Ub)
              for (let Iw = dw; Iw < dw + this.Ub; Iw++)
                for (let Ow = Kw; Ow < Kw + this.Ub; Ow++) {
                  const Cw = Ww.get(Iw, Ow, ow.g.WaterHeight),
                    bw = Ww.get(Iw, Ow, ow.g.GroundHeight);
                  if (Cw !== vw.r && bw >= xw && bw < xw + this.Ub)
                    if (Cw === bw) ww.set(Iw - dw, bw - xw, Ow - Kw, this.sandId);
                    else {
                      const ow = this.riverbedFeatureGenerator.getClosestPoint(Iw, Ow);
                      if ((0, sw.J)(ow, Iw, Ow) < 100) Mw === ow[0] && nw === ow[1] || (Mw = ow[0], nw = ow[1], Vw = new Sw.i(`${this.seed}${Mw}${nw}`).next() < .3 ? this.chalkId : this.clayId), ww.set(Iw - dw, bw - xw, Ow - Kw, Vw), bw - 1 >= xw && ww.set(Iw - dw, bw - 1 - xw, Ow - Kw, Vw), bw - 2 >= xw && ww.set(Iw - dw, bw - 2 - xw, Ow - Kw, Vw);
                      else {
                        const sw = Hw.biomeIds.get(Iw, Ow),
                          ow = this.biomeSelector.getBiomeFromId(sw);
                        ww.set(Iw - dw, bw - xw, Ow - Kw, ow.getLowsoilBlockType(Iw, bw, Ow, bw))
                      }
                    }
                }
          }
          fillFixedPointPrefabsJs(ww, dw, xw, sw, Kw) {
            for (const ow of Kw) {
              const Kw = wd.e.getDecodedPrefabSchematic(ow.schematic);
              for (let vw = dw; vw < dw + this.Ub; vw++)
                for (let Ow = xw; Ow < xw + this.Ub; Ow++)
                  for (let Ww = sw; Ww < sw + this.Ub; Ww++) {
                    const Sw = wd.e.getBlockFromFixedPointPrefab(vw, Ow, Ww, ow, Kw);
                    0 !== Sw && ww.set(vw - dw, Ow - xw, Ww - sw, Sw)
                  }
            }
          }
          addSurfaceBlocks(ww, dw, xw) {
            for (let sw = 0; sw < xw.length; sw += 4) {
              const Kw = xw[sw + 1] - dw;
              Kw >= 0 && Kw < this.Ub && ww.set(xw[sw], Kw, xw[sw + 2], xw[sw + 3])
            }
          }
        }
        var Xx = xw(66541);
        class Bx {
          constructor(ww) {
            this.closest = ww
          }
          biome(ww, dw) {
            return this.closest.getOrGenerate(ww, dw)[0].biome
          }
          biomeId(ww, dw) {
            return this.closest.getOrGenerate(ww, dw)[0].biomeId
          }
          stoneTypeId(ww, dw) {
            return this.closest.getOrGenerate(ww, dw)[0].biomeModifiers.stoneTypeId
          }
        }
        class Lx {
          constructor(ww, dw, xw, sw, Kw) {
            this.native = ww, this.chunkX = dw, this.chunkZ = xw, this.fixed = sw, this.caveFree = Kw, this.columns = []
          }
          get(ww, dw) {
            const xw = this.columns[ww] ??= [];
            let sw = xw[dw];
            if (void 0 === sw) {
              const Kw = this.native.column(this.chunkX, this.chunkZ, ww, dw, this.fixed, this.caveFree);
              sw = null === Kw ? null : Float64Array.from(Kw), xw[dw] = sw
            }
            return sw
          }
        }
        const gx = ow.g.NumFields,
          ws = ow.g.NumFields + 1;
        class ds {
          constructor(ww, dw) {
            this.outer = ww, this.makeJs = dw, this.js = null
          }
          generateAndSet(ww, dw, xw) {
            const sw = this.outer.get(ww, dw);
            if (null === sw) return this.js ??= this.makeJs(), void this.js.generateAndSet(ww, dw, xw);
            xw.set(ww, dw, ow.g.GroundHeight, sw[ow.g.GroundHeight]), xw.set(ww, dw, ow.g.WaterHeight, sw[ow.g.WaterHeight]), xw.set(ww, dw, ow.g.CavesAllowedBelowY, sw[ow.g.CavesAllowedBelowY]), xw.set(ww, dw, ow.g.IsLake, sw[ow.g.IsLake])
          }
        }
        class xs {
          constructor(ww, dw, xw, sw, Kw, ow, vw, Ow) {
            this.biomeSelector = ww, this.chunkX = dw, this.chunkZ = xw, this.Ub = sw, this.biomeIds = Kw, this.stoneIds = ow, this.outer = vw, this.js = Ow
          }
          inner(ww, dw) {
            return ww >= this.chunkX && ww < this.chunkX + this.Ub && dw >= this.chunkZ && dw < this.chunkZ + this.Ub
          }
          biome(ww, dw) {
            if (this.inner(ww, dw)) return this.biomeSelector.getBiomeFromId(this.biomeIds.get(ww, dw));
            const xw = this.outer.get(ww, dw);
            return null === xw ? this.js.getOrGenerate(ww, dw)[0].biome : this.biomeSelector.getBiomeFromId(xw[gx])
          }
          biomeId(ww, dw) {
            if (this.inner(ww, dw)) return this.biomeIds.get(ww, dw);
            const xw = this.outer.get(ww, dw);
            return null === xw ? this.js.getOrGenerate(ww, dw)[0].biomeId : xw[gx]
          }
          stoneTypeId(ww, dw) {
            if (this.inner(ww, dw)) return this.stoneIds.get(ww, dw);
            const xw = this.outer.get(ww, dw);
            return null === xw ? this.js.getOrGenerate(ww, dw)[0].biomeModifiers.stoneTypeId : xw[ws]
          }
        }
        class ss {
          constructor(ww, dw) {
            this.native = ww, this.parts = dw
          }
          make(ww, dw) {
            const {
              parts: xw
            } = this, Kw = xw.fixedPointPrefabTracker.fixedPointPrefabsForChunk(ww, dw);
            if (Kw.length > bw.v) return null;
            const vw = xw.caveFreeCentre(ww, dw),
              Ow = this.native.chunk(ww, dw, Kw, vw);
            if (null === Ow) return null;
            const Ww = Ow.heightmap.slice(),
              Sw = new sw.f(xw.Ub, [ww, dw], Ow.biomeIds.slice()),
              Cw = new sw.f(xw.Ub, [ww, dw], Ow.stoneIds.slice()),
              Hw = null === Ow.nd ? null : Ow.nd.slice(),
              mw = (this.native.hasSurface ? bw.G : 0) | (null === this.native.placement ? 0 : bw.C & this.native.placement.stages),
              Dw = null !== Hw && 0 !== mw ? this.native.surface(ww, dw, mw) : null,
              {
                nearestFixedPrefabInfoForChunk: Yw,
                fixedPointPrefabsForChunk: tw
              } = xw.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(ww, dw),
              Mw = new Lx(this.native, ww, dw, Kw, vw),
              nw = new sw.o(xw.biomeSelector),
              Vw = new ds(Mw, (() => xw.heightmapGenerator(nw, Yw, vw))),
              Iw = sw.p.fromInner(Ww, xw.Ub, [ww, dw], ow.g.NumFields, Vw),
              Nw = null === Hw ? xw.caveGenerator.getCaveHeightmapVals(ww, dw, Iw) : xw.caveGenerator.getCaveHeightmapValsFromInner(ww, dw, Iw, Hw);
            return {
              mainBiomes: new xs(xw.biomeSelector, ww, dw, xw.Ub, Sw, Cw, Mw, nw),
              nearestFixedPrefabInfoForChunk: Yw,
              fixedPointPrefabsForChunk: tw,
              heightmapVals: Iw,
              caveHeightmapVals: Nw,
              biomeInfos: () => ({
                biomeIds: Sw,
                stoneTypeIds: Cw
              }),
              native: Dw
            }
          }
        }

        function Ks(ww) {
          for (const dw in ww)
            if (null === (0, dd.e)(ww[dw])) return null;
          return ww
        }

        function os(ww, dw) {
          if (null === dw && ww.carveGround !== ld.l.prototype.carveGround) return null;
          let xw = null;
          if (null !== dw) {
            const sw = (0, Pd.j)(ww, dw);
            xw = null === sw ? null : {
              kind: "wasteland",
              tables: sw
            }
          } else if (ww.getHeightmapVal === ld.l.prototype.getHeightmapVal) {
            const dw = (0, dd.i)(ww._heightmapSimplex);
            xw = null === dw ? null : {
              kind: "octaves",
              octaves: dw
            }
          } else if (ww instanceof ld.Y && ww.getHeightmapVal === ld.Y.prototype.getHeightmapVal) {
            const dw = (0, dd.e)(ww.ridgedNoiseAmplitude),
              sw = (0, dd.i)(ww.ridgedNoiseOctave1),
              Kw = (0, dd.i)(ww.ridgedNoiseOctave2),
              ow = (0, dd.i)(ww.nonRidgedNoise);
            null !== dw && null !== sw && null !== Kw && null !== ow && (xw = {
              kind: "snowyMountains",
              ridgedAmplitude: dw,
              ridged1: sw,
              ridged2: Kw,
              nonRidged: ow
            })
          }
          const sw = (0, dd.e)(ww.offsettedHeight),
            Kw = (0, dd.e)(ww.minDistanceFromOrigin),
            ow = (0, dd.e)(ww.waterKept);
          return null === xw || null === sw || null === Kw || null === ow ? null : {
            height: xw,
            offsettedHeight: sw,
            hasScatteredLakes: Boolean(ww.hasScatteredLakes),
            minDistanceFromOrigin: Kw,
            waterKept: ow
          }
        }

        function vs(ww) {
          const {
            biomeSelector: dw,
            noWaterHeightmapGenerator: xw,
            waterBodyGenerator: sw
          } = ww;
          if (32 !== ww.Ub || dw.constructor !== xd.e || 32 !== dw.Ub || xw.getNoWaterHeightmapVal !== Xx.f.prototype.getNoWaterHeightmapVal || "string" !== typeof dw.seed) return null;
          const Kw = [],
            ow = [],
            vw = [];
          let Ow = null;
          const Ww = dw.ud;
          for (let nw = 0; nw < Ww.length; nw++) {
            const {
              biome: ww,
              altBiome: xw,
              Qd: sw,
              stoneFrequencies: Sw
            } = Ww[nw];
            let Cw = Kw.indexOf(ww);
            if (-1 === Cw) {
              const dw = ww.wastelandTables(),
                xw = os(ww, dw);
              if (null === xw) return null;
              if (null !== dw) {
                if (null !== Ow && Ow !== dw.shared) return null;
                Ow = dw.shared
              }
              Cw = Kw.length, Kw.push(ww), ow.push(xw)
            }
            let Hw = -1;
            if (null !== xw && (Hw = Ww.findIndex((ww => ww.biome === xw)), -1 === Hw)) return null;
            const bw = (0, dd.e)(dw.biomeFrequencies[nw]),
              mw = (0, dd.e)(Ww[nw].stonesTotalFrequency),
              Dw = sw.map((ww => {
                let {
                  stoneId: dw
                } = ww;
                return (0, dd.e)(dw)
              })),
              Yw = Sw.map(dd.e);
            if (null === bw || null === mw || Dw.length !== Yw.length || [...Dw, ...Yw].some((ww => null === ww))) return null;
            vw.push({
              biome: Cw,
              frequency: bw,
              altEntry: Hw,
              stoneIds: Dw,
              stoneFrequencies: Yw,
              stonesTotalFrequency: mw
            })
          }
          const Sw = null === Ow ? null : (0, Pd.r)(Ow, dw.blockMetadata),
            Cw = (0, dd.l)(dw.biomePointGen),
            Hw = (0, dd.i)(dw.biomeOffsetSimplex),
            bw = (0, dd.i)(xw.globalHeightmap),
            mw = (0, dd.i)(ww.heightmapPerturb),
            Dw = function(ww) {
              const dw = (0, dd.i)(ww.lakeRadiusNoiseModifier),
                xw = Ks({
                  gridSize: ww.gridSize,
                  cellCenterMaxOffset: ww.cellCenterMaxOffset,
                  riverMaxWidth: ww.maxRiverSettings.width,
                  riverMaxWidthAtFlux: ww.maxRiverSettings.atFlux,
                  lakeMinRadius: ww.lakeSettings.minRadius,
                  lakeMaxRadius: ww.lakeSettings.maxRadius,
                  lakeMaxRadiusAtFlux: ww.lakeSettings.maxRadiusAtFlux,
                  noLakeFluxCutoff: ww.lakeSettings.noLakeFluxCutoff,
                  widthOffset: ww.widthOffset,
                  needOutsideWaterDist: ww.needOutsideWaterBodyDist,
                  lakeRadiusNoiseAmplitude: ww.lakeRadiusNoiseAmplitude
                });
              if (ww.constructor !== ed || null === dw || "string" !== typeof ww.seed || null === xw) return null;
              const {
                lakeRadiusNoiseAmplitude: sw,
                ...Kw
              } = xw;
              return {
                seed: ww.seed,
                ...Kw,
                lakeRadiusNoise: dw,
                lakeRadiusNoiseAmplitude: sw
              }
            }(sw),
            Yw = function(ww) {
              const dw = (0, dd.l)(ww.pointGenerator),
                xw = (0, dd.i)(ww.lakeRadiusNoiseModifier),
                sw = Ks({
                  minRadius: ww.minRadius,
                  maxRadius: ww.maxRadius,
                  minGapFromHydrologyWater: ww.minGapFromHydrologyWater,
                  needOutsideWaterDist: ww.needOutsideWaterDist,
                  lakeRadiusNoiseAmplitude: ww.lakeRadiusNoiseAmplitude
                });
              if (ww.constructor !== Qd || null === dw || null === xw || "string" !== typeof ww.seed || null === sw) return null;
              const {
                lakeRadiusNoiseAmplitude: Kw,
                ...ow
              } = sw;
              return {
                seed: ww.seed,
                points: dw,
                ...ow,
                lakeRadiusNoise: xw,
                lakeRadiusNoiseAmplitude: Kw
              }
            }(sw.scatteredLakes),
            tw = (0, dd.e)(dw.biomesTotalFrequency),
            Mw = (0, dd.e)(dw.biomeOffsetBound);
          return null === Cw || null === Hw || null === bw || null === mw || null === Dw || null === Yw || null === tw || null === Mw || null !== Ow && null === Sw ? null : {
            seed: dw.seed,
            ud: ow,
            entries: vw,
            biomesTotalFrequency: tw,
            biomePoints: Cw,
            biomeOffset: Hw,
            biomeOffsetBound: Mw,
            globalOffset: bw,
            perturb: mw,
            Md: Boolean(sw.Md),
            water: Dw,
            scatteredLakes: Yw,
            wasteland: Sw
          }
        }
        const Os = ["Vines|meta|rot4", "Vines", "Vines|meta|rot2", "Vines|meta|rot3"],
          Ws = ["addTreesToChunk", "addDeadTreeToChunk", "addTreeCanopyToChunk", "addTreeTrunkToChunk", "addStandardCanopyToChunk", "addFrilledCanopyToChunk", "addTallOrDroopyCanopyToChunk", "addFlatCanopyToChunk", "applyCanopyGenerationSchema"];

        function Ss(ww) {
          const {
            seed: dw,
            spanWaterId: xw,
            stillWaterId: sw,
            sandId: Kw,
            clayId: ow,
            chalkId: vw
          } = ww, Ow = function(ww) {
            const dw = ww;
            if (!id(ww, Gx, Ws) || dw.Ub !== pd || !Array.isArray(dw.deadWoodIds)) return null;
            const xw = [];
            for (let vw = 0; vw < 5; vw++) {
              const ww = dw.canopyInfos[vw];
              if (void 0 === ww) return null;
              const {
                canopyBottomOffset: Kw,
                canopyTopOffset: ow,
                radius: Ow,
                canopyLevelToGenerationSchema: Ww
              } = ww;
              if (![Ow, Kw, ow].every(Number.isInteger)) return null;
              const Sw = [];
              for (let dw = 0; dw < 5; dw++) {
                var sw;
                const ww = null !== (sw = Ww[dw]) && void 0 !== sw ? sw : null,
                  xw = [];
                if (null !== ww)
                  for (let dw = -Ow; dw <= Ow; dw++)
                    for (let sw = -Ow; sw <= Ow; sw++) xw.push(ww.get(dw, sw));
                Sw.push(null === ww ? null : xw)
              }
              xw.push({
                bottomOffset: Kw,
                topOffset: ow,
                radius: Ow,
                levels: Sw
              })
            }
            const Kw = [];
            for (const vw of Object.keys(dw.treeInfos)) {
              const {
                trunkBlockId: ww,
                trunkBaseId: sw,
                canopyLeavesId: ow,
                canopyLeavesWithDropId: Ow,
                canopyType: Ww
              } = dw.treeInfos[vw], Sw = Number(vw);
              if (!Number.isInteger(Sw) || Sw < 0 || Sw > 255 || !xw[Ww] || void 0 === Ow) return null;
              for (; Kw.length <= Sw;) Kw.push(null);
              Kw[Sw] = {
                trunk: Ud(ww),
                trunkBase: Ud(sw),
                leaves: Ud(ow),
                leavesWithDrop: null === Ow ? null : Ud(Ow),
                canopy: Ww
              }
            }
            const ow = [];
            for (const vw of Os) {
              const ww = dw.blockMetadata[vw];
              if (void 0 === ww || null === ww) return null;
              ow.push(Ud(ww.id))
            }
            return {
              maxHeight: ww.maxTreeHeight,
              types: Kw,
              canopies: xw,
              dead: Ww.u.Dead,
              fallenLog: Ww.u.FallenLog,
              deadWoods: dw.deadWoodIds.map(Ud),
              vines: ow
            }
          }(ww.treeGenerator), Sw = hd(ww.riverbedFeatureGenerator);
          return null !== Ow && null !== Sw && id(ww, Zx, ["fillOverlaysJs", "fillPrefabsJs", "fillFixedPointPrefabsJs"]) && id(ww.prefabGenerator, jx, ["getBlockFromPrefabAtPoint", "getPrefabBlock", "getDecodedPrefabSchematic"]) && "string" === typeof dw && (0 | sw) === sw ? {
            trees: Ow,
            seed: dw,
            riverbed: Sw,
            spanWater: Ud(xw),
            stillWater: sw,
            sand: Ud(Kw),
            clay: Ud(ow),
            chalk: Ud(vw)
          } : null
        }
        const Cs = new WeakMap;

        function Hs(ww, dw, xw) {
          let sw = Cs.get(ww);
          void 0 === sw && (sw = new WeakMap, Cs.set(ww, sw));
          let Kw = sw.get(xw);
          return void 0 === Kw && (Kw = new bw.d(ww, (() => {
            const ww = function(ww) {
                const {
                  dimensions: dw
                } = ww, xw = [], sw = [];
                let Kw = 0;
                for (let vw = 0; vw < dw.x; vw += Ww.y)
                  for (let ow = 0; ow < dw.y; ow += Ww.y)
                    for (let Ow = 0; Ow < dw.z; Ow += Ww.y) {
                      const dw = ww.getRLEChunk((0, Ww.R)(vw), (0, Ww.R)(ow), (0, Ww.R)(Ow));
                      if (!(dw instanceof Uint8Array)) return null;
                      xw.push(dw), Kw += dw.length, sw.push(Kw)
                    }
                const ow = new Uint8Array(Kw);
                return xw.forEach(((ww, dw) => {
                  ow.set(ww, sw[dw] - ww.length)
                })), {
                  bytes: ow,
                  ends: Uint32Array.from(sw)
                }
              }(xw),
              {
                x: sw,
                y: Kw,
                z: ow
              } = xw.dimensions;
            return null === ww ? -1 : dw.addSchematic(sw, Kw, ow, ww.bytes, ww.ends)
          })), sw.set(xw, Kw)), Kw.idNow()
        }
        const bs = new Uint16Array(0),
          ms = "fixed",
          Ds = new WeakMap;

        function Ys(ww, dw) {
          let xw = Ds.get(ww);
          void 0 === xw && (xw = new Map, Ds.set(ww, xw));
          const sw = dw.join();
          let Kw = xw.get(sw);
          return void 0 === Kw && (Kw = new WeakMap, xw.set(sw, Kw)), Kw
        }
        class ts {
          constructor(ww, dw, xw) {
            var sw;
            this.methods = dw, this.prefabGenerator = xw, this.shared = null, this.backend = void 0, this.backend = null !== (sw = ww.prefabOwner) && void 0 !== sw ? sw : ww
          }
          lookIndex(ww, dw) {
            if (null === this.shared) {
              const ww = Uint16Array.from(this.prefabGenerator.specialBlockIds());
              this.shared = {
                special: ww,
                looks: Ys(this.backend, ww)
              }
            }
            const {
              shared: xw
            } = this;
            let sw = xw.looks.get(ww);
            void 0 === sw && (sw = new Map, xw.looks.set(ww, sw));
            let Kw = sw.get(dw);
            if (void 0 === Kw) {
              const {
                backend: ow,
                methods: vw
              } = this, Ow = dw === ms ? bs : xw.special, Ww = dw === ms || null === dw ? bs : dw;
              Kw = new bw.d(ow, (() => {
                const dw = Hs(ow, vw, ww);
                return -1 === dw ? -1 : vw.addLook(dw, Ow, Ww)
              })), sw.set(dw, Kw)
            }
            return Kw.idNow()
          }
          columnValues(ww, dw, xw, sw) {
            const Kw = [],
              ow = (xw, sw, Kw, ow) => xw < ww + pd && sw >= ww && Kw < dw + pd && ow >= dw;
            for (const Ow of xw) {
              const {
                prefab: ww,
                worldBox: dw,
                blockIdMapping: xw,
                chestLocationToQuality: sw,
                spawnerBlockLocationToBlockId: vw
              } = Ow;
              if (!ow(dw.minX, dw.maxX, dw.minZ, dw.maxZ)) continue;
              const {
                x: Ww,
                y: Sw,
                z: Cw
              } = ww.schematic.dimensions, Hw = this.lookIndex(ww.schematic, xw);
              if (-1 === Hw || Ww !== ww.dimensionX || Sw !== ww.dimensionY || Cw !== ww.dimensionZ) return null;
              const bw = (Ow.shouldSwapXZ ? 1 : 0) | (null === Ow.xRotationOffset ? 0 : 2) | (null === Ow.zRotationOffset ? 0 : 4);
              Kw.push(Hw, dw.minX, dw.bd, dw.minZ, bw, sw.getNumItems(), vw.getNumItems()), sw.forEachUnordered(((ww, dw, xw, sw) => {
                Kw.push(ww, dw, xw, sw)
              }));
              let mw = !1;
              if (vw.forEachUnordered(((ww, dw, sw, ow) => {
                  var vw;
                  const Ow = null !== (vw = null === xw || void 0 === xw ? void 0 : xw[ow]) && void 0 !== vw ? vw : ow;
                  mw ||= this.prefabGenerator.isLootChest(Ow), Kw.push(ww, dw, sw, Ow)
                })), mw) return null
            }
            for (const {
                schematic: Ow,
                bottomLeftX: Ww,
                bottomLeftZ: Sw,
                floorY: Cw,
                topRightX: Hw,
                topRightZ: bw
              }
              of sw) {
              if (!ow(Ww, Hw, Sw, bw)) continue;
              const ww = this.lookIndex(Ow, ms);
              if (-1 === ww) return null;
              Kw.push(ww, Ww, Cw, Sw, 8, 0, 0)
            }
            const vw = Int32Array.from(Kw);
            return vw.every(((ww, dw) => ww === Kw[dw])) ? vw : null
          }
        }
        const cs = ["getTopsoilBlock", "getLowsoilBlockType", "getDryBedBlock", "getStrataBlock"];

        function Ms(ww) {
          if (!(ww instanceof ld.l)) return null;
          if ((0, Pd.g)(ww)) return {
            wasteland: !0
          };
          const dw = ld.l.prototype;
          if (cs.every((xw => ww[xw] === dw[xw]))) return {
            snowy: !1,
            topsoil: Ud(ww.topsoilBlockType),
            lowsoil: Ud(ww.lowsoilBlockType)
          };
          const xw = ld.Y.prototype;
          if (ww.getTopsoilBlock !== xw.getTopsoilBlock || ww.getLowsoilBlockType !== xw.getLowsoilBlockType || ww.getDryBedBlock !== dw.getDryBedBlock || ww.getStrataBlock !== dw.getStrataBlock) return null;
          const sw = [];
          for (const Cw of ["Snow", "Stone", "Grass Block", "Rocky Dirt", "Dirt"]) {
            var Kw;
            const dw = null === (Kw = ww.blockMetadata) || void 0 === Kw ? void 0 : Kw[Cw];
            if (void 0 === dw || null === dw) return null;
            sw.push(Ud(dw.id))
          }
          const [ow, vw, Ow, Ww, Sw] = sw;
          return {
            snowy: !0,
            snow: ow,
            stone: vw,
            grass: Ow,
            rockyDirt: Ww,
            dirt: Sw
          }
        }

        function ns(ww, dw, xw) {
          return (0 | ww) === ww && (0 | dw) === dw && (0 | xw) === xw
        }
        class Vs {
          constructor(ww, dw, xw, sw, Kw) {
            this.methods = dw, this.tables = xw, this.prefabGenerator = sw, this.caveFreeCentre = Kw, this.registration = void 0, this.prefabs = void 0, this.isWasteland = void 0, this.prefabs = null === xw.spec.overlays ? null : new ts(ww, dw, sw), this.isWasteland = xw.spec.ud.some((ww => "wasteland" in ww)), this.registration = new bw.d(ww, (() => dw.addFill(xw.spec)))
          }
          idNow() {
            return this.registration.idNow()
          }
          get isWhole() {
            return null !== this.prefabs
          }
          prefabValues(ww, dw, xw, sw) {
            var Kw, ow;
            return null !== (Kw = null === (ow = this.prefabs) || void 0 === ow ? void 0 : ow.columnValues(ww, dw, xw, sw)) && void 0 !== Kw ? Kw : null
          }
          out() {
            return this.methods.fillOut()
          }
          fill(ww, dw, xw, sw, Kw) {
            var ow;
            const vw = ww.data;
            if (this.isWasteland || !(vw instanceof Uint16Array) || 32768 !== vw.length || 0 !== ww.offset || 1024 !== ww.stride[0] || 32 !== ww.stride[1] || 1 !== ww.stride[2] || !ns(dw, xw, sw)) return "none";
            const {
              methods: Ow
            } = this, Ww = this.registration.idNow(), Sw = this.caveFreeCentre(dw, sw);
            let Cw = Ow.fillChunk(Ww, dw, xw, sw, Sw);
            if (Cw === bw.s) {
              const ww = this.prefabValues(dw, sw, Kw.chunkPrefabs, Kw.fixedPointPrefabsForChunk),
                ow = function(ww, dw, xw, sw, Kw) {
                  var ow, vw;
                  const {
                    heightmapVals: Ow,
                    biomeInfos: Ww,
                    caveHeightmapVals: Sw,
                    chunkOres: Cw,
                    caveDecorations: Hw,
                    surface: bw,
                    treesForChunk: mw
                  } = sw;
                  if (16 !== Sw.numCaveTypes || Sw.Ub !== pd || Sw.caveTypeToBlockIds !== ww.caveTypeToBlockIds || Sw.caveTypePrioritization !== ww.caveTypePrioritization || !(Cw instanceof Int32Array) || !(bw.banks instanceof Int32Array) || !(bw.flora instanceof Int32Array) || !(bw.water instanceof Int32Array) || !(bw.lilyPads instanceof Int32Array)) return null;
                  const Dw = null !== (ow = null === (vw = Ow.int16DataAt) || void 0 === vw ? void 0 : vw.call(Ow, dw, xw)) && void 0 !== ow ? ow : null,
                    Yw = Ww.biomeIds.int16DataAt(dw, xw),
                    tw = Ww.stoneTypeIds.int16DataAt(dw, xw),
                    Mw = Sw.int16DataAt(dw, xw);
                  if (null === Dw || null === Yw || null === tw || null === Mw) return null;
                  const nw = new Float64Array(4 * Hw.length);
                  Hw.forEach(((ww, dw) => {
                    nw[4 * dw] = ww.x, nw[4 * dw + 1] = ww.y, nw[4 * dw + 2] = ww.z, nw[4 * dw + 3] = ww.eW
                  }));
                  const Vw = null === Kw ? [] : mw,
                    Iw = new Int32Array(6 * Vw.length);
                  let Nw = 0;
                  for (const {
                      treeX: Pw,
                      treeZ: yw,
                      trunkBase: Ew,
                      height: fw,
                      vineDir: Jw,
                      treeType: pw
                    }
                    of Vw)
                    for (const ww of [Pw, yw, Ew, fw, Jw, pw])
                      if (Iw[Nw] = ww, Iw[Nw++] !== ww) return null;
                  return {
                    heightmap: Dw,
                    biomeIds: Yw,
                    stoneIds: tw,
                    nd: Mw,
                    zd: Cw,
                    Nd: nw,
                    banks: bw.banks,
                    flora: bw.flora,
                    trees: Iw,
                    water: bw.water,
                    lilyPads: bw.lilyPads,
                    hasWater: bw.hasWater,
                    prefabs: Kw,
                    minTerrainHeight: bw.minTerrainHeight,
                    maxTerrainHeight: bw.maxTerrainHeight
                  }
                }(this.tables, dw, sw, Kw, ww);
              if (null === ow || !Ow.fillColumn(Ww, dw, sw, Sw, ow)) return "none";
              Cw = Ow.fillChunk(Ww, dw, xw, sw, Sw)
            }
            if (Cw === bw.i) return [];
            const Hw = Cw === bw.m ? "base" : null !== (ow = this.specialBlocksOf(Cw)) && void 0 !== ow ? ow : "none";
            return "none" !== Hw && vw.set(Ow.fillOut()), Hw
          }
          specialBlocksOf(ww) {
            return ww === bw.i ? [] : (ww & bw.l) === bw.p ? this.lootChests(ww >> bw.o) : null
          }
          lootChests(ww) {
            if (0 === ww) return [];
            const dw = this.methods.fillChests(ww).slice();
            return Array.from({
              length: ww
            }, ((ww, xw) => {
              const [sw, Kw, ow, vw] = dw.subarray(4 * xw);
              return {
                pos: [sw, Kw, ow],
                ...this.prefabGenerator.lootChestData(sw, Kw, ow, vw)
              }
            }))
          }
        }

        function Is(ww, dw, xw) {
          const sw = [];
          let Kw = 0;
          for (; Kw < ww.length;) {
            if (Kw + Ps > ww.length) return null;
            const ow = dw.prefabs[ww[Kw]],
              vw = ww[Kw + 6],
              Ow = ww[Kw + 7],
              Ww = Kw + Ps + vw + Ow;
            if (void 0 === ow || vw !== ow.chestLocations.length || Ow !== ow.spawnerBlockLocations.length || Ww > ww.length) return null;
            const Sw = ow.transformationsEnabled ? dw.rotationValues[ww[Kw + 3]] : 0,
              Cw = !!ow.transformationsEnabled && dw.mirrorValues[ww[Kw + 4]];
            if (void 0 === Sw || void 0 === Cw) return null;
            const Hw = [];
            for (let dw = 0; dw < vw; dw++) {
              const xw = Ns(ow.chestLocations[dw].qualityDistribution, ww[Kw + Ps + dw]);
              if (void 0 === xw) return null;
              Hw.push(xw)
            }
            const bw = [];
            for (let dw = 0; dw < Ow; dw++) {
              const xw = Ns(ow.spawnerBlockLocations[dw].mobTypeDistribution, ww[Kw + Ps + vw + dw]);
              if (void 0 === xw) return null;
              bw.push(xw)
            }
            const mw = ux(ow, ww[Kw + 1], ww[Kw + 2], Sw, Cw);
            sw.push(xw.prefabAtPoint(mw, Sw, Cw, ww[Kw + 5], Hw, bw)), Kw = Ww
          }
          return sw
        }

        function Ns(ww, dw) {
          var xw;
          return null === (xw = ww.distribution[dw]) || void 0 === xw ? void 0 : xw.value
        }
        const Ps = 8,
          ys = 6;
        class Es {
          constructor(ww, dw, xw, sw, Kw, ow) {
            this.methods = ww, this.terrain = dw, this.fill = xw, this.parts = sw, this.live = Kw, this.prefabGenerator = ow
          }
          make(ww, dw, xw) {
            if (!ns(ww, dw, xw)) return null;
            const {
              methods: sw,
              parts: Kw
            } = this, ow = Kw.fixedPointPrefabTracker.fixedPointPrefabsForChunk(ww, xw);
            if (ow.length > bw.v) return null;
            const vw = this.fill.idNow();
            let Ow = sw.makeChunk(this.terrain.idNow(), vw, ww, dw, xw, ow, Kw.caveFreeCentre(ww, xw));
            if (Ow === bw.h) {
              const Kw = Is(sw.chunkPrefabs(), this.live, this.prefabGenerator),
                Ww = null === Kw ? null : this.fill.prefabValues(ww, xw, Kw, ow);
              if (null === Ww) return null;
              Ow = sw.finishChunk(vw, ww, dw, xw, Ww)
            }
            const Ww = this.fill.specialBlocksOf(Ow);
            return null === Ww ? null : {
              blocks: this.fill.out(),
              specialBlocks: Ww
            }
          }
        }
        var fs = xw(66556);
        let ps = null;
        class Ts {
          constructor(ww, dw, xw, Kw, vw, Ow, Ww, Sw, Cw, mw, Dw) {
            var Yw, tw, Mw, Vw, Iw, Nw, Pw, yw, Ew;
            if (this.Ub = ww, this.hashChunkContents = Cw, this.wx = Dw, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSelector = void 0, this.fixedPointPrefabTracker = void 0, this.noWaterHeightmapGenerator = void 0, this.heightmapPerturb = void 0, this.waterBodyGenerator = void 0, this.needOutsideWaterDist = 15, this.mostRecentlyAccessedChunkColumnPos = [0, 0], this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = void 0, this.chunkFiller = void 0, this.surfaceGenerator = void 0, this.terrainParts = void 0, this.nativeColumnTerrain = void 0, this.nativePlacementLive = void 0, this.nativeChunks = void 0, this.cactusIds = void 0, !ps) {
              const ww = vw ? 1750 : 125;
              ps = new Hw.d("chunk columns", ww, 4e4)
            }
            this.chunkColumnInfos = ps.partition(), this.cactusIds = new Set([dw.Cactus.id, dw["Fat Cactus"].id]), this.caveGenerator = new nw(Kw, ww, dw, null !== (Yw = null === Ww || void 0 === Ww ? void 0 : Ww.nd.Id) && void 0 !== Yw ? Yw : "Lava");
            const fw = new Ed(dw, Kw, ww, null !== (tw = null === Ww || void 0 === Ww ? void 0 : Ww.zd) && void 0 !== tw ? tw : [...yd, ...null !== (Mw = null === Sw || void 0 === Sw ? void 0 : Sw.gd) && void 0 !== Mw ? Mw : []]),
              Jw = {
                Ub: ww,
                blockMetadata: dw,
                worldGenerator: this,
                seed: Kw,
                biomeOpts: {
                  oreGenerator: fw
                }
              },
              pw = null !== (Vw = null === Ww || void 0 === Ww ? void 0 : Ww.ud) && void 0 !== Vw ? Vw : null,
              Tw = null !== (Iw = null === Sw || void 0 === Sw ? void 0 : Sw.buildBiomes) && void 0 !== Iw ? Iw : null,
              Uw = null !== pw ? (0, xd.h)(pw, Jw) : null !== Tw ? this.buildTerrainBiomes(Tw, Jw) : (0, xd.i)(Jw);
            this.biomeSelector = new xd.e(this, fw, Kw, ww, dw, Uw), this.treeGenerator = new Gx(this, this.biomeSelector, ww, Kw, dw), this.fixedPointPrefabTracker = new wd.e(Ow, ww), this.prefabGenerator = new jx({
              seed: Kw,
              Ub: ww,
              blockMetadata: dw,
              itemMetadata: xw,
              typeSettings: {
                [ow.n.SURFACE]: {
                  densitySettings: {
                    [ow.m.MEDIUM]: {
                      minDistanceBetweenPrefabs: 100
                    },
                    [ow.m.HIGH]: {
                      minDistanceBetweenPrefabs: 50
                    },
                    [ow.m.VERY_HIGH]: {
                      minDistanceBetweenPrefabs: 25
                    }
                  }
                },
                [ow.n.UNDERGROUND]: {
                  densitySettings: {
                    [ow.m.MEDIUM]: {
                      minDistanceBetweenPrefabs: 80
                    },
                    [ow.m.HIGH]: null,
                    [ow.m.VERY_HIGH]: null
                  }
                }
              },
              prefabSize: this.prefabSize
            }), this.noWaterHeightmapGenerator = new Xx.f((0, Xx.j)(Kw)), this.heightmapPerturb = new sw.j([{
              amplitude: 1,
              frequency: 1 / 14
            }, {
              amplitude: 5,
              frequency: 1 / 65
            }, {
              amplitude: 20,
              frequency: .004
            }], `${Kw}HeightmapPerturb`);
            let iw = 0;
            for (const {
                amplitude: sw
              }
              of this.heightmapPerturb.customOctaves) iw += sw;
            this.waterBodyGenerator = new ed(this.biomeSelector, this.noWaterHeightmapGenerator, Kw, ww, iw, this.needOutsideWaterDist, vw, null === (Nw = null === Ww || void 0 === Ww ? void 0 : Ww.Md) || void 0 === Nw || Nw), this.caveDecorationGenerator = new Vd(dw, ww, Kw, null !== (Pw = null === Ww || void 0 === Ww ? void 0 : Ww.nd.Nd) && void 0 !== Pw ? Pw : null), this.surfaceGenerator = new Jd(ww, this.biomeSelector, Kw, dw), this.chunkFiller = new Zx(ww, this.biomeSelector, this.treeGenerator, this.prefabGenerator, dw, fw, Kw, mw), this.terrainParts = {
              Ub: ww,
              biomeSelector: this.biomeSelector,
              caveGenerator: this.caveGenerator,
              fixedPointPrefabTracker: this.fixedPointPrefabTracker,
              closestBiomesForChunk: (ww, dw) => this.getClosestBiomesForChunk(ww, dw),
              heightmapGenerator: (ww, dw, xw) => new Xx.b(ww, dw, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator, xw),
              caveFreeCentre: (dw, xw) => (0, fs.b)(dw, xw, ww, this.wx)
            };
            const aw = (0, bw.cb)((() => vs(this)), this.caveGenerator.nativeCaves, (() => rd(this)), (() => wx(this)));
            this.nativeColumnTerrain = null === aw ? null : new ss(aw, this.terrainParts), this.nativePlacementLive = null !== (yw = null === aw || void 0 === aw || null === (Ew = aw.placement) || void 0 === Ew ? void 0 : Ew.live) && void 0 !== yw ? yw : null, this.chunkFiller.nativeFill = function(ww, dw, xw) {
              const sw = (0, bw.eb)(),
                Kw = null === sw || void 0 === sw ? void 0 : sw.fill;
              if (!bw.x || void 0 === Kw) return null;
              const ow = ww();
              return null === ow ? null : new Vs(sw, Kw, ow, dw, xw)
            }((() => function(ww) {
              const {
                biomeSelector: dw,
                chunkFiller: xw,
                caveGenerator: sw
              } = ww;
              if (ww.Ub !== pd || !id(xw, Zx, ["fillChunk", "fillBaseJs", "addSurfaceBlocks"]) || xw.Ub !== pd || xw.biomeSelector !== dw || !id(dw, xd.e, ["getBiomeFromId"]) || !id(xw.oreGenerator, Ed, ["addOresToChunk"]) || xw.oreGenerator.Ub !== pd) return null;
              const Kw = [];
              for (const mw of dw.ud) {
                const ww = Ms(null === mw || void 0 === mw ? void 0 : mw.biome);
                if (null === ww) return null;
                if (mw.biome.strataDepth > 0 && !("wasteland" in ww)) return null;
                Kw.push(ww)
              }
              const {
                numCaveTypes: ow,
                caveTypeToBlockId: vw,
                caveTypePrioritization: Ow
              } = sw.caveMetadataForChunkCache;
              if (16 !== ow || !Array.isArray(vw) || !Array.isArray(Ow)) return null;
              const Ww = [];
              for (const mw of Ow) {
                if (!Number.isInteger(mw) || mw < 0 || mw >= 16) return null;
                Ww.push(mw)
              }
              const Sw = [];
              for (let mw = 0; mw < 16; mw++) {
                const ww = vw[mw];
                if ("number" === typeof ww) Sw.push({
                  block: Ud(ww)
                });
                else if (Ww.includes(mw)) {
                  const dw = Bd(ww);
                  if (null === dw) return null;
                  Sw.push({
                    OW: dw.spec,
                    values: dw.values.map(Ud)
                  })
                } else Sw.push({
                  block: 0
                })
              }
              const {
                bedrockId: Cw,
                dirtId: Hw,
                grassBlockId: bw
              } = xw;
              return {
                spec: {
                  ud: Kw,
                  nd: Sw,
                  priority: Ww,
                  bedrock: Ud(Cw),
                  dirt: Ud(Hw),
                  grass: Ud(bw),
                  overlays: Ss(xw)
                },
                caveTypeToBlockIds: vw,
                caveTypePrioritization: Ow
              }
            }(this)), this.prefabGenerator, this.terrainParts.caveFreeCentre), this.nativeChunks = function(ww, dw, xw, sw) {
              var Kw, ow;
              const vw = null === (Kw = (0, bw.eb)()) || void 0 === Kw ? void 0 : Kw.chunk,
                Ow = null !== (ow = null === ww || void 0 === ww ? void 0 : ww.placement) && void 0 !== ow ? ow : null;
              return void 0 !== vw && null !== ww && ww.hasSurface && null !== Ow && (Ow.stages & bw.C) === bw.C && null !== dw && dw.isWhole ? new Es(vw, ww, dw, xw, Ow.live, sw) : null
            }(aw, this.chunkFiller.nativeFill, this.terrainParts, this.prefabGenerator)
          }
          setCaveFreeStarts(ww) {
            this.wx = ww, this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = ps.partition()
          }
          getChunk(ww, dw, xw, sw) {
            try {
              var Kw;
              const {
                blocks: ow,
                specialBlocks: vw
              } = null !== (Kw = this.nativeChunk(dw, xw, sw)) && void 0 !== Kw ? Kw : {
                blocks: ww.data,
                ...this.getChunkInternal(ww, dw, xw, sw)
              };
              return {
                hash: this.hashChunkContents(ow, JSON.stringify(vw)),
                specialBlocks: vw
              }
            } catch (ow) {
              return console.log(ow.stack), void console.error(ow.stack)
            }
          }
          getDistToLakeEdge(ww, dw, xw) {
            return this.waterBodyGenerator.getDistToScatteredLakeEdge(ww, dw, xw)
          }
          getOresForChunkColumn(ww, dw) {
            const xw = this.Ub,
              sw = Math.floor(ww / xw) * xw,
              Kw = Math.floor(dw / xw) * xw,
              ow = Math.floor(xw / 2);
            return this.getClosestBiomesForChunk(sw, Kw).getOrGenerate(sw + ow, Kw + ow)[0].biome.oreGenerator.getOreBlocksForChunk(sw, Kw)
          }
          getGroundColumn(ww, dw) {
            const xw = Math.floor(ww / this.Ub) * this.Ub,
              sw = Math.floor(dw / this.Ub) * this.Ub,
              {
                heightmapVals: Kw,
                caveHeightmapVals: vw,
                treesForChunk: Ow,
                chunkPrefabs: Ww,
                surface: Sw
              } = this.getInfoForChunkColumn(xw, sw),
              Cw = Kw.get(ww, dw, ow.g.GroundHeight);
            return {
              Yd: Cw,
              hasWater: Kw.get(ww, dw, ow.g.WaterHeight) > Cw,
              hasCaveOpening: nw.isInCave(ww, Cw, dw, vw),
              isOccupied: Ow.some((xw => {
                let {
                  treeX: sw,
                  treeZ: Kw
                } = xw;
                return sw === ww && Kw === dw
              })) || Ww.some((xw => {
                let {
                  worldBox: sw
                } = xw;
                return sw.minX <= ww && ww <= sw.maxX && sw.minZ <= dw && dw <= sw.maxZ && sw.Dd > Cw
              })) || Jd.hasFloraAt(Sw, ww - xw, dw - sw, this.cactusIds)
            }
          }
          buildTerrainBiomes(ww, dw) {
            const xw = ww({
              ...dw,
              biomeAt: (ww, dw) => this.biomeSelector.getBiome(ww, dw).biome
            });
            if (0 === xw.length) throw new Error("A world-gen terrain must build at least one biome");
            const sw = new Map;
            for (const {
                biome: ow
              }
              of xw) {
              var Kw;
              if ((null !== (Kw = sw.get(ow.key)) && void 0 !== Kw ? Kw : ow) !== ow) throw new Error(`A world-gen terrain built two biomes keyed "${ow.key}"`);
              sw.set(ow.key, ow)
            }
            return [...xw]
          }
          getPrefabLootChests(ww, dw, xw, sw, Kw) {
            const ow = new Map;
            for (const Ww of this.prefabGenerator.getLootPrefabCentres(ww, dw, xw, sw, this.biomeSelector)) {
              var vw;
              if (void 0 !== Kw && Ww.prefab.name !== Kw) continue;
              const ww = `${Math.floor(Ww.x/this.Ub)}|${Math.floor(Ww.z/this.Ub)}`,
                dw = null !== (vw = ow.get(ww)) && void 0 !== vw ? vw : [];
              dw.push(Ww), ow.set(ww, dw)
            }
            const Ow = [];
            for (const Ww of ow.values()) {
              const ww = Math.floor(Ww[0].x / this.Ub) * this.Ub,
                dw = Math.floor(Ww[0].z / this.Ub) * this.Ub,
                {
                  mainBiomes: xw,
                  nearestFixedPrefabInfoForChunk: sw,
                  heightmapVals: Kw,
                  caveHeightmapVals: ow
                } = this.getColumnTerrain(ww, dw),
                vw = this.prefabGenerator.getPrefabsForChunk(ww, dw, Kw, xw, ow, sw, this.biomeSelector);
              for (const Sw of vw) {
                if (!Ww.some((ww => ww.x === Sw.centreX && ww.z === Sw.centreZ && ww.prefab === Sw.prefab))) continue;
                const ww = null !== Sw.prefab.undergroundYInterval;
                for (const {
                    x: dw,
                    y: xw,
                    z: sw
                  }
                  of Sw.chestLocationToQuality.entries()) Ow.push({
                  x: dw,
                  y: xw,
                  z: sw,
                  underground: ww,
                  Wd: Sw.prefab.name
                })
              }
            }
            return Ow
          }
          nativeChunk(ww, dw, xw) {
            return null === this.nativeChunks || void 0 !== this.chunkColumnInfos.get(ww, xw) ? null : this.nativeChunks.make(ww, dw, xw)
          }
          getChunkInternal(ww, dw, xw, sw) {
            return this.chunkFiller.fillChunk(ww, dw, xw, sw, this.getInfoForChunkColumn(dw, sw))
          }
          getInfoForChunkColumn(ww, dw) {
            var xw, sw, Kw;
            if (this.mostRecentlyAccessedChunkColumn && this.mostRecentlyAccessedChunkColumnPos[0] === ww && this.mostRecentlyAccessedChunkColumnPos[1] === dw) return this.mostRecentlyAccessedChunkColumn;
            const ow = this.chunkColumnInfos.get(ww, dw);
            if (ow) return this.mostRecentlyAccessedChunkColumnPos[0] = ww, this.mostRecentlyAccessedChunkColumnPos[1] = dw, this.mostRecentlyAccessedChunkColumn = ow, ow;
            const vw = this.getColumnTerrain(ww, dw),
              {
                mainBiomes: Ow,
                nearestFixedPrefabInfoForChunk: Ww,
                fixedPointPrefabsForChunk: Sw,
                heightmapVals: Cw,
                caveHeightmapVals: Hw,
                native: bw
              } = vw,
              mw = null !== bw && void 0 !== bw && bw.prefabs && null !== this.nativePlacementLive ? Is(bw.prefabs, this.nativePlacementLive, this.prefabGenerator) : null,
              Dw = null !== mw && void 0 !== mw ? mw : this.prefabGenerator.getPrefabsForChunk(ww, dw, Cw, Ow, Hw, Ww, this.biomeSelector),
              Yw = null !== bw && void 0 !== bw && bw.trees ? function(ww) {
                const dw = [];
                for (let xw = 0; xw + ys <= ww.length; xw += ys) dw.push({
                  treeX: ww[xw],
                  treeZ: ww[xw + 1],
                  trunkBase: ww[xw + 2],
                  height: ww[xw + 3],
                  vineDir: ww[xw + 4],
                  treeType: ww[xw + 5]
                });
                return dw
              }(bw.trees) : this.treeGenerator.getTreesForChunk(ww, dw, Cw, Ow, Hw, Dw, Ww);
            let tw = null !== (xw = null === bw || void 0 === bw ? void 0 : bw.zd) && void 0 !== xw ? xw : null;
            if (null === tw) {
              tw = Ow.biome(ww + Math.floor(this.Ub / 2), dw + Math.floor(this.Ub / 2)).oreGenerator.getOreBlocksForChunk(ww, dw)
            }
            const Mw = null !== (sw = null === bw || void 0 === bw ? void 0 : bw.Nd) && void 0 !== sw ? sw : this.caveDecorationGenerator.getDecorationsForChunkColumn(ww, dw, Cw, Hw),
              nw = vw.biomeInfos(),
              Vw = null !== (Kw = null === bw || void 0 === bw ? void 0 : bw.surface) && void 0 !== Kw ? Kw : this.surfaceGenerator.getInfoForChunkColumn(ww, dw, Cw, Hw, nw, Ww),
              Iw = {
                biomeInfos: nw,
                heightmapVals: Cw.viewJustInnerChunk(),
                caveHeightmapVals: Hw.viewJustInnerChunk(),
                treesForChunk: Yw,
                chunkPrefabs: Dw,
                chunkOres: tw,
                fixedPointPrefabsForChunk: Sw,
                caveDecorations: Mw,
                surface: Vw
              };
            return this.mostRecentlyAccessedChunkColumnPos[0] = ww, this.mostRecentlyAccessedChunkColumnPos[1] = dw, this.mostRecentlyAccessedChunkColumn = Iw, this.chunkColumnInfos.set(ww, dw, Iw), Iw
          }
          getColumnTerrain(ww, dw) {
            var xw, Kw;
            return null !== (xw = null === (Kw = this.nativeColumnTerrain) || void 0 === Kw ? void 0 : Kw.make(ww, dw)) && void 0 !== xw ? xw : function(ww, dw, xw) {
              const Kw = ww.closestBiomesForChunk(dw, xw),
                {
                  nearestFixedPrefabInfoForChunk: vw,
                  fixedPointPrefabsForChunk: Ow
                } = ww.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(dw, xw),
                Ww = ww.heightmapGenerator(Kw, vw, ww.caveFreeCentre(dw, xw)),
                Sw = sw.p.create(ww.Ub, [dw, xw], ow.g.NumFields, Ww),
                Cw = ww.caveGenerator.getCaveHeightmapVals(dw, xw, Sw),
                Hw = new Bx(Kw);
              return {
                mainBiomes: Hw,
                nearestFixedPrefabInfoForChunk: vw,
                fixedPointPrefabsForChunk: Ow,
                heightmapVals: Sw,
                caveHeightmapVals: Cw,
                biomeInfos: () => ww.biomeSelector.getBiomeInfoForChunkFill(dw, xw, Hw),
                native: null
              }
            }(this.terrainParts, ww, dw)
          }
          getClosestBiomesForChunk(ww, dw) {
            return sw.r.create(this.Ub, [ww, dw], this.biomeSelector)
          }
        }
      },
      66556: (ww, dw, xw) => {
        xw.d(dw, {
          b: () => vw,
          e: () => Ow
        });
        const sw = 50,
          Kw = {
            x: 0,
            z: 0
          };

        function ow(ww) {
          return 1e3 * Math.round((ww - 300) / 1e3) + 300
        }

        function vw(ww, dw, xw, sw) {
          const vw = ww + xw / 2,
            Ow = dw + xw / 2,
            Ww = Math.max(Math.abs(vw), Math.abs(Ow));
          if (null === sw) {
            if (Ww < 5e3) return Kw;
            const ww = ow(vw),
              dw = ow(Ow);
            return Math.max(Math.abs(ww), Math.abs(dw)) > 1e4 ? {
              x: ww,
              z: dw
            } : null
          }
          let Sw = Kw,
            Cw = Ww;
          for (const Kw of sw) {
            const ww = Math.max(Math.abs(Kw.x - vw), Math.abs(Kw.z - Ow));
            ww < Cw && (Sw = Kw, Cw = ww)
          }
          return Sw
        }

        function Ow(ww, dw, xw) {
          return null !== ww && Math.abs(dw - ww.x) < sw && Math.abs(xw - ww.z) < sw
        }
      },
      66427: (ww, dw, xw) => {
        xw.d(dw, {
          e: () => ow,
          i: () => vw,
          l: () => Ow
        });
        var sw = xw(66431),
          Kw = xw(66436);

        function ow(ww) {
          return "number" === typeof ww ? ww : null
        }

        function vw(ww) {
          if (!(ww instanceof Kw.j) || ww.getOctaves !== Kw.j.prototype.getOctaves) return null;
          const dw = [],
            xw = [],
            sw = [],
            vw = ww.customOctaves;
          for (let Kw = 0; Kw < vw.length; Kw++) {
            const Ow = ow(vw[Kw].amplitude),
              Ww = ow(vw[Kw].frequency);
            if (null === Ow || null === Ww) return null;
            dw.push(`${ww.seed}${Kw}`), xw.push(Ow), sw.push(Ww)
          }
          return {
            seeds: dw,
            amplitudes: xw,
            frequencies: sw
          }
        }

        function Ow(ww) {
          if (ww.constructor !== sw.b || ww.useJitteredGrid || null !== ww.variableDensitySettings || !ww.useKthClosestPoint || "string" !== typeof ww.seed) return null;
          const dw = ow(ww.gridSize - (ww.customCellGap || ww.minDist)),
            xw = ow(ww.gridSize),
            Kw = ow(ww.minDist);
          return null === dw || null === xw || null === Kw ? null : {
            seed: ww.seed,
            gridSize: xw,
            minDistance: Kw,
            shapeSize: dw
          }
        }
      },
      66418: (ww, dw, xw) => {
        xw.d(dw, {
          c: () => vw,
          g: () => Sw,
          j: () => Hw,
          n: () => bw,
          r: () => mw
        });
        var sw = xw(66427);
        const Kw = ["dustFlats", "scorchedMesa", "shatteredHighlands", "ruinFields", "saltFlats", "survivorGrove"],
          ow = ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "Brown Baked Clay", "Red Baked Clay", "Yellow Baked Clay", "Light Gray Baked Clay", "White Baked Clay", "Copper Ore", "Gold Ore", "Coal Ore", "Iron Ore", "Dead Bush", "Dry Fat Cactus", "Bone Block", "Grass", "Tall Grass", "Tall Grass|Top"],
          vw = ["deadBush", "rock", "rubble", "dryCactus", "bone", "grass", "tallGrass"],
          Ow = 65535;

        function Ww(ww) {
          return Number.isInteger(ww) && ww >= 0 && ww <= Ow
        }

        function Sw(ww) {
          return null !== ww.wastelandTables()
        }

        function Cw(ww) {
          const dw = [];
          for (const xw of ww) {
            const ww = (0, sw.i)(xw);
            if (null === ww) return null;
            dw.push(ww)
          }
          return dw
        }

        function Hw(ww, dw) {
          const xw = Kw.indexOf(dw.look),
            ow = Cw(dw.heights),
            {
              lowsoilBlockType: vw,
              strataDepth: Ow
            } = ww,
            Sw = (0, sw.e)(dw.canyonCut),
            Hw = (0, sw.e)(dw.outcropChance);
          return -1 !== xw && null !== ow && null !== Sw && null !== Hw && Ww(vw) && Ww(Ow) ? {
            look: xw,
            heights: ow,
            canyonCut: Sw,
            outcropChance: Hw,
            lowsoil: vw,
            strataDepth: Ow
          } : null
        }

        function bw(ww) {
          let {
            floraSalt: dw,
            floraChances: xw,
            outcropChance: Kw
          } = ww;
          const ow = vw.map((ww => {
            var dw;
            return null !== (dw = xw[ww]) && void 0 !== dw ? dw : 0
          }));
          return [dw, Kw, ...ow].map(sw.e).includes(null) ? null : {
            salt: 0 | dw,
            chances: ow,
            outcropChance: Kw
          }
        }

        function mw(ww, dw) {
          const xw = Cw([ww.globalHeight, ww.canyon, ww.canyonWarp, ww.canyonMask, ww.patch, ww.fine]),
            Kw = ow.map((ww => {
              var xw;
              return null === (xw = dw[ww]) || void 0 === xw ? void 0 : xw.id
            }));
          if (null === (0, sw.e)(ww.salt) || null === xw || !Kw.every(Ww)) return null;
          const [vw, Ow, Sw, Hw, bw, mw] = xw;
          return {
            salt: 0 | ww.salt,
            globalHeight: vw,
            canyon: Ow,
            canyonWarp: Sw,
            canyonMask: Hw,
            patch: bw,
            fine: mw,
            blocks: Kw
          }
        }
      },
      66445: (ww, dw, xw) => {
        xw.d(dw, {
          $: () => aw,
          A: () => Hw,
          C: () => Cw,
          G: () => Ow,
          K: () => Ww,
          N: () => Sw,
          O: () => ow,
          R: () => Kw,
          V: () => vw,
          Y: () => pw,
          bb: () => fw,
          cb: () => Uw,
          d: () => yw,
          eb: () => Pw,
          gb: () => Nw,
          h: () => Mw,
          i: () => Yw,
          l: () => Vw,
          m: () => tw,
          o: () => nw,
          p: () => mw,
          s: () => Dw,
          v: () => sw,
          x: () => bw
        });
        const sw = 16,
          Kw = 1,
          ow = 2,
          vw = 4,
          Ow = Kw | ow | vw,
          Ww = 8,
          Sw = 16,
          Cw = Ww | Sw,
          Hw = !0,
          bw = !0,
          mw = 1,
          Dw = 2,
          Yw = 4,
          tw = 5,
          Mw = 6,
          nw = 8,
          Vw = (1 << nw) - 1;
        let Iw = null;

        function Nw(ww, dw) {
          const xw = Iw;
          Iw = ww;
          try {
            return dw()
          } finally {
            Iw = xw
          }
        }

        function Pw() {
          return Iw
        }
        class yw {
          constructor(ww, dw) {
            this.backend = ww, this.add = dw, this.id = 0, this.generation = 0, this.register()
          }
          idNow() {
            return this.generation !== this.backend.generation.value && this.register(), this.id
          }
          register() {
            const ww = this.backend.generation.value;
            this.id = this.add(), this.generation = ww
          }
        }
        class Ew {
          constructor(ww, dw, xw, sw, Kw) {
            this.backend = ww, this.registration = void 0, this.registration = new yw(ww, (() => void 0 === Kw ? ww.addOctaves(dw, xw, sw) : ww.addThreshold(dw, xw, sw, Kw.remaining, Kw.low, Kw.high)))
          }
          getOctaves(ww, dw) {
            return this.backend.octaves(this.registration.idNow(), ww, dw)
          }
        }

        function fw(ww, dw, xw) {
          const sw = Iw;
          if (null === sw) return null;
          const Kw = dw.map(((dw, xw) => `${ww}${xw}`)),
            ow = dw.map((ww => {
              let {
                amplitude: dw
              } = ww;
              return dw
            })),
            vw = dw.map((ww => {
              let {
                frequency: dw
              } = ww;
              return dw
            }));
          return new Ew(sw, Kw, ow, vw, xw)
        }
        class Jw {
          constructor(ww, dw) {
            this.backend = ww, this.registration = void 0, this.registration = new yw(ww, (() => ww.addCaves(dw)))
          }
          idNow() {
            return this.registration.idNow()
          }
          chunk(ww, dw, xw) {
            return this.backend.cavesChunk(this.registration.idNow(), ww, dw, xw)
          }
          column(ww, dw, xw, sw) {
            return this.backend.cavesColumn(this.registration.idNow(), ww, dw, xw, sw)
          }
        }

        function pw(ww) {
          return null === Iw ? null : new Jw(Iw, ww)
        }
        class Tw {
          constructor(ww, dw, xw, sw, Kw) {
            this.backend = ww, this.registration = void 0, this.hasSurface = void 0, this.placement = void 0, this.hasSurface = null !== sw, this.placement = Kw, this.registration = new yw(ww, (() => ww.addTerrain(dw, null === xw ? null : xw.idNow(), sw, null === Kw ? null : Kw.spec)))
          }
          idNow() {
            return this.registration.idNow()
          }
          chunk(ww, dw, xw, sw) {
            return this.backend.terrainChunk(this.registration.idNow(), ww, dw, xw, sw)
          }
          column(ww, dw, xw, sw, Kw, ow) {
            return this.backend.terrainColumn(this.registration.idNow(), ww, dw, xw, sw, Kw, ow)
          }
          surface(ww, dw, xw) {
            return this.backend.terrainSurface(this.registration.idNow(), ww, dw, xw)
          }
        }

        function Uw(ww, dw, xw, sw) {
          const Kw = Iw;
          if (null === Kw) return null;
          const ow = ww();
          return null === ow ? null : new Tw(Kw, ow, dw, null === dw ? null : xw(), null === dw ? null : sw())
        }
        class iw {
          constructor(ww, dw) {
            this.backend = ww, this.registration = void 0, this.registration = new yw(ww, (() => ww.addLoot(dw)))
          }
          chest(ww, dw, xw, sw) {
            return this.backend.lootChest(this.registration.idNow(), ww, dw, xw, sw)
          }
        }

        function aw(ww) {
          const dw = Iw;
          if (null === dw) return null;
          const xw = ww();
          return null === xw ? null : new iw(dw, xw)
        }
      },
      66436: (ww, dw, xw) => {
        xw.d(dw, {
          b: () => Qw,
          f: () => Jw,
          j: () => Ew,
          k: () => fw,
          o: () => aw,
          p: () => uw,
          r: () => iw,
          s: () => Nw,
          u: () => Iw,
          y: () => yw,
          z: () => tw,
          D: () => Pw,
          F: () => Vw,
          J: () => nw
        });
        var sw = xw(66388),
          Kw = xw.n(sw);
        const ow = .5 * (Math.sqrt(3) - 1),
          vw = (3 - Math.sqrt(3)) / 6,
          Ow = 1 / 3,
          Ww = 1 / 6,
          Sw = (Math.sqrt(5) - 1) / 4,
          Cw = (5 - Math.sqrt(5)) / 20,
          Hw = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
          bw = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
        const mw = class {
          constructor() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
            const dw = "function" == typeof ww ? ww : function(ww) {
              let dw = 0,
                xw = 0,
                sw = 0,
                Kw = 1;
              const ow = function() {
                let ww = 4022871197;
                return function(dw) {
                  dw = dw.toString();
                  for (let xw = 0; xw < dw.length; xw++) {
                    ww += dw.charCodeAt(xw);
                    let sw = .02519603282416938 * ww;
                    ww = sw >>> 0, sw -= ww, sw *= ww, ww = sw >>> 0, sw -= ww, ww += 4294967296 * sw
                  }
                  return 2.3283064365386963e-10 * (ww >>> 0)
                }
              }();
              dw = ow(" "), xw = ow(" "), sw = ow(" "), dw -= ow(ww), dw < 0 && (dw += 1);
              xw -= ow(ww), xw < 0 && (xw += 1);
              sw -= ow(ww), sw < 0 && (sw += 1);
              return function() {
                const ww = 2091639 * dw + 2.3283064365386963e-10 * Kw;
                return dw = xw, xw = sw, sw = ww - (Kw = 0 | ww)
              }
            }(ww);
            this.p = function(ww) {
              const dw = new Uint8Array(256);
              for (let xw = 0; xw < 256; xw++) dw[xw] = xw;
              for (let xw = 0; xw < 255; xw++) {
                const sw = xw + ~~(ww() * (256 - xw)),
                  Kw = dw[xw];
                dw[xw] = dw[sw], dw[sw] = Kw
              }
              return dw
            }(dw), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
            for (let xw = 0; xw < 512; xw++) this.perm[xw] = this.p[255 & xw], this.permMod12[xw] = this.perm[xw] % 12
          }
          noise2D(ww, dw) {
            const xw = this.permMod12,
              sw = this.perm;
            let Kw = 0,
              Ow = 0,
              Ww = 0;
            const Sw = (ww + dw) * ow,
              Cw = Math.floor(ww + Sw),
              bw = Math.floor(dw + Sw),
              mw = (Cw + bw) * vw,
              Dw = ww - (Cw - mw),
              Yw = dw - (bw - mw);
            let tw, Mw;
            Dw > Yw ? (tw = 1, Mw = 0) : (tw = 0, Mw = 1);
            const nw = Dw - tw + vw,
              Vw = Yw - Mw + vw,
              Iw = Dw - 1 + 2 * vw,
              Nw = Yw - 1 + 2 * vw,
              Pw = 255 & Cw,
              yw = 255 & bw;
            let Ew = .5 - Dw * Dw - Yw * Yw;
            if (Ew >= 0) {
              const ww = 3 * xw[Pw + sw[yw]];
              Ew *= Ew, Kw = Ew * Ew * (Hw[ww] * Dw + Hw[ww + 1] * Yw)
            }
            let fw = .5 - nw * nw - Vw * Vw;
            if (fw >= 0) {
              const ww = 3 * xw[Pw + tw + sw[yw + Mw]];
              fw *= fw, Ow = fw * fw * (Hw[ww] * nw + Hw[ww + 1] * Vw)
            }
            let Jw = .5 - Iw * Iw - Nw * Nw;
            if (Jw >= 0) {
              const ww = 3 * xw[Pw + 1 + sw[yw + 1]];
              Jw *= Jw, Ww = Jw * Jw * (Hw[ww] * Iw + Hw[ww + 1] * Nw)
            }
            return 70 * (Kw + Ow + Ww)
          }
          noise3D(ww, dw, xw) {
            const sw = this.permMod12,
              Kw = this.perm;
            let ow, vw, Sw, Cw;
            const bw = (ww + dw + xw) * Ow,
              mw = Math.floor(ww + bw),
              Dw = Math.floor(dw + bw),
              Yw = Math.floor(xw + bw),
              tw = (mw + Dw + Yw) * Ww,
              Mw = ww - (mw - tw),
              nw = dw - (Dw - tw),
              Vw = xw - (Yw - tw);
            let Iw, Nw, Pw, yw, Ew, fw;
            Mw >= nw ? nw >= Vw ? (Iw = 1, Nw = 0, Pw = 0, yw = 1, Ew = 1, fw = 0) : Mw >= Vw ? (Iw = 1, Nw = 0, Pw = 0, yw = 1, Ew = 0, fw = 1) : (Iw = 0, Nw = 0, Pw = 1, yw = 1, Ew = 0, fw = 1) : nw < Vw ? (Iw = 0, Nw = 0, Pw = 1, yw = 0, Ew = 1, fw = 1) : Mw < Vw ? (Iw = 0, Nw = 1, Pw = 0, yw = 0, Ew = 1, fw = 1) : (Iw = 0, Nw = 1, Pw = 0, yw = 1, Ew = 1, fw = 0);
            const Jw = Mw - Iw + Ww,
              pw = nw - Nw + Ww,
              Tw = Vw - Pw + Ww,
              Uw = Mw - yw + 2 * Ww,
              iw = nw - Ew + 2 * Ww,
              aw = Vw - fw + 2 * Ww,
              Aw = Mw - 1 + .5,
              jw = nw - 1 + .5,
              hw = Vw - 1 + .5,
              qw = 255 & mw,
              uw = 255 & Dw,
              rw = 255 & Yw;
            let lw = .6 - Mw * Mw - nw * nw - Vw * Vw;
            if (lw < 0) ow = 0;
            else {
              const ww = 3 * sw[qw + Kw[uw + Kw[rw]]];
              lw *= lw, ow = lw * lw * (Hw[ww] * Mw + Hw[ww + 1] * nw + Hw[ww + 2] * Vw)
            }
            let kw = .6 - Jw * Jw - pw * pw - Tw * Tw;
            if (kw < 0) vw = 0;
            else {
              const ww = 3 * sw[qw + Iw + Kw[uw + Nw + Kw[rw + Pw]]];
              kw *= kw, vw = kw * kw * (Hw[ww] * Jw + Hw[ww + 1] * pw + Hw[ww + 2] * Tw)
            }
            let Qw = .6 - Uw * Uw - iw * iw - aw * aw;
            if (Qw < 0) Sw = 0;
            else {
              const ww = 3 * sw[qw + yw + Kw[uw + Ew + Kw[rw + fw]]];
              Qw *= Qw, Sw = Qw * Qw * (Hw[ww] * Uw + Hw[ww + 1] * iw + Hw[ww + 2] * aw)
            }
            let Rw = .6 - Aw * Aw - jw * jw - hw * hw;
            if (Rw < 0) Cw = 0;
            else {
              const ww = 3 * sw[qw + 1 + Kw[uw + 1 + Kw[rw + 1]]];
              Rw *= Rw, Cw = Rw * Rw * (Hw[ww] * Aw + Hw[ww + 1] * jw + Hw[ww + 2] * hw)
            }
            return 32 * (ow + vw + Sw + Cw)
          }
          noise4D(ww, dw, xw, sw) {
            const Kw = this.perm;
            let ow, vw, Ow, Ww, Hw;
            const mw = (ww + dw + xw + sw) * Sw,
              Dw = Math.floor(ww + mw),
              Yw = Math.floor(dw + mw),
              tw = Math.floor(xw + mw),
              Mw = Math.floor(sw + mw),
              nw = (Dw + Yw + tw + Mw) * Cw,
              Vw = ww - (Dw - nw),
              Iw = dw - (Yw - nw),
              Nw = xw - (tw - nw),
              Pw = sw - (Mw - nw);
            let yw = 0,
              Ew = 0,
              fw = 0,
              Jw = 0;
            Vw > Iw ? yw++ : Ew++, Vw > Nw ? yw++ : fw++, Vw > Pw ? yw++ : Jw++, Iw > Nw ? Ew++ : fw++, Iw > Pw ? Ew++ : Jw++, Nw > Pw ? fw++ : Jw++;
            const pw = yw >= 3 ? 1 : 0,
              Tw = Ew >= 3 ? 1 : 0,
              Uw = fw >= 3 ? 1 : 0,
              iw = Jw >= 3 ? 1 : 0,
              aw = yw >= 2 ? 1 : 0,
              Aw = Ew >= 2 ? 1 : 0,
              jw = fw >= 2 ? 1 : 0,
              hw = Jw >= 2 ? 1 : 0,
              qw = yw >= 1 ? 1 : 0,
              uw = Ew >= 1 ? 1 : 0,
              rw = fw >= 1 ? 1 : 0,
              lw = Jw >= 1 ? 1 : 0,
              kw = Vw - pw + Cw,
              Qw = Iw - Tw + Cw,
              Rw = Nw - Uw + Cw,
              zw = Pw - iw + Cw,
              ew = Vw - aw + 2 * Cw,
              Gw = Iw - Aw + 2 * Cw,
              Fw = Nw - jw + 2 * Cw,
              Zw = Pw - hw + 2 * Cw,
              Xw = Vw - qw + 3 * Cw,
              Bw = Iw - uw + 3 * Cw,
              Lw = Nw - rw + 3 * Cw,
              gw = Pw - lw + 3 * Cw,
              wd = Vw - 1 + 4 * Cw,
              dd = Iw - 1 + 4 * Cw,
              xd = Nw - 1 + 4 * Cw,
              sd = Pw - 1 + 4 * Cw,
              Kd = 255 & Dw,
              od = 255 & Yw,
              vd = 255 & tw,
              Od = 255 & Mw;
            let Wd = .6 - Vw * Vw - Iw * Iw - Nw * Nw - Pw * Pw;
            if (Wd < 0) ow = 0;
            else {
              const ww = Kw[Kd + Kw[od + Kw[vd + Kw[Od]]]] % 32 * 4;
              Wd *= Wd, ow = Wd * Wd * (bw[ww] * Vw + bw[ww + 1] * Iw + bw[ww + 2] * Nw + bw[ww + 3] * Pw)
            }
            let Sd = .6 - kw * kw - Qw * Qw - Rw * Rw - zw * zw;
            if (Sd < 0) vw = 0;
            else {
              const ww = Kw[Kd + pw + Kw[od + Tw + Kw[vd + Uw + Kw[Od + iw]]]] % 32 * 4;
              Sd *= Sd, vw = Sd * Sd * (bw[ww] * kw + bw[ww + 1] * Qw + bw[ww + 2] * Rw + bw[ww + 3] * zw)
            }
            let Cd = .6 - ew * ew - Gw * Gw - Fw * Fw - Zw * Zw;
            if (Cd < 0) Ow = 0;
            else {
              const ww = Kw[Kd + aw + Kw[od + Aw + Kw[vd + jw + Kw[Od + hw]]]] % 32 * 4;
              Cd *= Cd, Ow = Cd * Cd * (bw[ww] * ew + bw[ww + 1] * Gw + bw[ww + 2] * Fw + bw[ww + 3] * Zw)
            }
            let Hd = .6 - Xw * Xw - Bw * Bw - Lw * Lw - gw * gw;
            if (Hd < 0) Ww = 0;
            else {
              const ww = Kw[Kd + qw + Kw[od + uw + Kw[vd + rw + Kw[Od + lw]]]] % 32 * 4;
              Hd *= Hd, Ww = Hd * Hd * (bw[ww] * Xw + bw[ww + 1] * Bw + bw[ww + 2] * Lw + bw[ww + 3] * gw)
            }
            let bd = .6 - wd * wd - dd * dd - xd * xd - sd * sd;
            if (bd < 0) Hw = 0;
            else {
              const ww = Kw[Kd + 1 + Kw[od + 1 + Kw[vd + 1 + Kw[Od + 1]]]] % 32 * 4;
              bd *= bd, Hw = bd * bd * (bw[ww] * wd + bw[ww + 1] * dd + bw[ww + 2] * xd + bw[ww + 3] * sd)
            }
            return 27 * (ow + vw + Ow + Ww + Hw)
          }
        };
        var Dw = xw(66409),
          Yw = xw(66445);

        function tw(ww, dw, xw) {
          return Math.abs(ww[0] - dw) + Math.abs(ww[1] - xw)
        }

        function Mw(ww, dw) {
          const xw = ww[0] - dw[0],
            sw = ww[1] - dw[1];
          return xw * xw + sw * sw
        }

        function nw(ww, dw, xw) {
          const sw = ww[0] - dw,
            Kw = ww[1] - xw;
          return sw * sw + Kw * Kw
        }

        function Vw(ww, dw, xw) {
          const sw = ww[0] - dw,
            Kw = ww[1] - xw;
          return Math.sqrt(sw * sw + Kw * Kw)
        }

        function Iw(ww, dw, xw) {
          const sw = Mw(dw, xw),
            Kw = ((ww[0] - dw[0]) * (xw[0] - dw[0]) + (ww[1] - dw[1]) * (xw[1] - dw[1])) / sw;
          let ow, vw, Ow;
          return Kw < 0 ? (ow = dw[0], vw = dw[1], Ow = 0) : Kw > 1 ? (ow = xw[0], vw = xw[1], Ow = 1) : (ow = dw[0] + Kw * (xw[0] - dw[0]), vw = dw[1] + Kw * (xw[1] - dw[1]), Ow = Kw), {
            OW: Vw(ww, ow, vw),
            fracAlong: Ow,
            lineSegmentLength: Math.sqrt(sw)
          }
        }

        function Nw(ww, dw, xw) {
          const sw = Mw(dw, xw),
            Kw = ((ww[0] - dw[0]) * (xw[0] - dw[0]) + (ww[1] - dw[1]) * (xw[1] - dw[1])) / sw;
          return Vw(ww, dw[0] + Kw * (xw[0] - dw[0]), dw[1] + Kw * (xw[1] - dw[1]))
        }

        function Pw(ww) {
          if (Math.abs(ww[0]) < 1e-4) ww[0] = 0, ww[1] = 1;
          else {
            const dw = Math.sqrt(ww[0] * ww[0] + ww[1] * ww[1]);
            ww[0] = ww[0] / dw, ww[1] = ww[1] / dw
          }
        }

        function yw(ww) {
          let dw = 0;
          for (const {
              amplitude: xw
            }
            of ww.customOctaves) dw += xw;
          return dw
        }
        class Ew {
          constructor(ww, dw) {
            if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== dw, "Seed must be defined"), this.customOctaves = ww, this.seed = dw, this.native = (0, Yw.bb)(dw, ww), null === this.native)
              for (let xw = 0; xw < ww.length; xw++) this._simplexes.push(new mw(`${dw}${xw}`))
          }
          maxMagnitude() {
            let ww = 1;
            for (const {
                amplitude: dw
              }
              of this.customOctaves) ww += Math.abs(dw);
            return ww
          }
          getOctaves(ww, dw) {
            if (null !== this.native) return this.native.getOctaves(ww, dw);
            let xw = 0;
            for (let sw = 0; sw < this.customOctaves.length; sw++) {
              const {
                amplitude: Kw,
                frequency: ow
              } = this.customOctaves[sw];
              xw += this._simplexes[sw].noise2D(ww * ow, dw * ow) * Kw
            }
            return xw
          }
        }
        class fw {
          constructor(ww, dw, xw) {
            this.customOctaves = void 0, this._simplexes = [], this.remainingAmplitudes = void 0, this.threshold = void 0, this.native = void 0, console.assert(void 0 !== xw, "Seed must be defined"), this.customOctaves = ww, this.threshold = dw, this.remainingAmplitudes = new Array(ww.length);
            let sw = 0;
            for (let Kw = this.remainingAmplitudes.length - 1; Kw >= 0; Kw--) sw += this.customOctaves[Kw].amplitude, this.remainingAmplitudes[Kw] = sw;
            if (this.native = (0, Yw.bb)(xw, ww, {
                remaining: this.remainingAmplitudes,
                low: dw.low,
                high: dw.high
              }), null === this.native)
              for (let Kw = 0; Kw < ww.length; Kw++) this._simplexes.push(new mw(`${xw}${Kw}`))
          }
          getOctaves(ww, dw) {
            if (null !== this.native) return this.native.getOctaves(ww, dw);
            let xw = 0;
            for (let sw = 0; sw < this.customOctaves.length; sw++) {
              if (xw - this.remainingAmplitudes[sw] > this.threshold.high || xw + this.remainingAmplitudes[sw] < this.threshold.low) return Dw.d;
              const {
                amplitude: Kw,
                frequency: ow
              } = this.customOctaves[sw];
              xw += this._simplexes[sw].noise2D(ww * ow, dw * ow) * Kw
            }
            return xw
          }
        }
        class Jw {
          constructor(ww, dw) {
            let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Int16Array(ww * ww);
            this.chunkBottomLeft = dw, this.array = void 0, this.array = Kw()(xw, [ww, ww])
          }
          set(ww, dw, xw) {
            this.array.set(ww - this.chunkBottomLeft[0], dw - this.chunkBottomLeft[1], xw)
          }
          get(ww, dw) {
            return this.array.get(ww - this.chunkBottomLeft[0], dw - this.chunkBottomLeft[1])
          }
          int16DataAt(ww, dw) {
            return this.chunkBottomLeft[0] === ww && this.chunkBottomLeft[1] === dw ? this.array.data : null
          }
        }
        class pw {
          constructor(ww, dw, xw, sw) {
            let ow = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Int16Array(ww * ww * xw * sw);
            if (this.chunkBottomLeft = dw, this.chunkTopRight = void 0, this.array = void 0, ow.length !== ww * ww * xw * sw) throw new Error(`Int16FourDArray data holds ${ow.length} values, not ${ww*ww*xw*sw}`);
            this.chunkTopRight = [this.chunkBottomLeft[0] + ww - 1, this.chunkBottomLeft[1] + ww - 1], this.array = Kw()(ow, [ww, ww, xw, sw])
          }
          isInBounds(ww, dw) {
            return ww >= this.chunkBottomLeft[0] && ww <= this.chunkTopRight[0] && dw >= this.chunkBottomLeft[1] && dw <= this.chunkTopRight[1]
          }
          set(ww, dw, xw, sw, Kw) {
            this.array.set(ww - this.chunkBottomLeft[0], dw - this.chunkBottomLeft[1], xw, sw, Kw)
          }
          get(ww, dw, xw, sw) {
            return this.array.get(ww - this.chunkBottomLeft[0], dw - this.chunkBottomLeft[1], xw, sw)
          }
          int16DataAt(ww, dw) {
            return this.chunkBottomLeft[0] === ww && this.chunkBottomLeft[1] === dw ? this.array.data : null
          }
          fill(ww) {
            for (let dw = 0; dw < this.array.shape[0]; dw++)
              for (let xw = 0; xw < this.array.shape[1]; xw++)
                for (let sw = 0; sw < this.array.shape[2]; sw++)
                  for (let Kw = 0; Kw < this.array.shape[3]; Kw++) this.array.set(dw, xw, sw, Kw, ww)
          }
        }
        class Tw {
          constructor(ww, dw, xw) {
            let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Int16Array(ww * ww * xw);
            this.chunkBottomLeft = dw, this.chunkTopRight = void 0, this.array = void 0, this.chunkTopRight = [this.chunkBottomLeft[0] + ww - 1, this.chunkBottomLeft[1] + ww - 1], this.array = Kw()(sw, [ww, ww, xw])
          }
          isInBounds(ww, dw) {
            return ww >= this.chunkBottomLeft[0] && ww <= this.chunkTopRight[0] && dw >= this.chunkBottomLeft[1] && dw <= this.chunkTopRight[1]
          }
          set(ww, dw, xw, sw) {
            this.array.set(ww - this.chunkBottomLeft[0], dw - this.chunkBottomLeft[1], xw, sw)
          }
          get(ww, dw, xw) {
            return this.array.get(ww - this.chunkBottomLeft[0], dw - this.chunkBottomLeft[1], xw)
          }
          int16DataAt(ww, dw) {
            return this.chunkBottomLeft[0] === ww && this.chunkBottomLeft[1] === dw ? this.array.data : null
          }
        }
        class Uw {
          constructor(ww, dw) {
            let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.chunkBottomLeft = dw, this.needOutsideChunkDist = xw, this.chunkTopRight = void 0, this.array = void 0;
            const sw = ww + 2 * xw,
              ow = new Array(sw * sw);
            this.chunkTopRight = [this.chunkBottomLeft[0] + ww - 1, this.chunkBottomLeft[1] + ww - 1], this.array = Kw()(ow, [sw, sw])
          }
          isInBounds(ww, dw) {
            return ww >= this.chunkBottomLeft[0] && ww <= this.chunkTopRight[0] && dw >= this.chunkBottomLeft[1] && dw <= this.chunkTopRight[1]
          }
          set(ww, dw, xw) {
            this.array.set(ww - this.chunkBottomLeft[0] + this.needOutsideChunkDist, dw - this.chunkBottomLeft[1] + this.needOutsideChunkDist, xw)
          }
          get(ww, dw) {
            return this.array.get(ww - this.chunkBottomLeft[0] + this.needOutsideChunkDist, dw - this.chunkBottomLeft[1] + this.needOutsideChunkDist)
          }
        }
        class iw {
          constructor(ww, dw) {
            this.innerContiguousArray = ww, this.generator = dw, this.outerSparseArray = []
          }
          static create(ww, dw, xw) {
            const sw = new Uw(ww, dw);
            for (let Kw = dw[0]; Kw < dw[0] + ww; Kw++)
              for (let ow = dw[1]; ow < dw[1] + ww; ow++) {
                const ww = xw.generate(Kw, ow);
                sw.set(Kw, ow, ww)
              }
            return new iw(sw, xw)
          }
          getOrGenerate(ww, dw) {
            var xw;
            if (this.innerContiguousArray.isInBounds(ww, dw)) return this.innerContiguousArray.get(ww, dw);
            let sw = null === (xw = this.outerSparseArray[ww]) || void 0 === xw ? void 0 : xw[dw];
            return void 0 !== sw || (sw = this.generator.generate(ww, dw), this.outerSparseArray[ww] || (this.outerSparseArray[ww] = []), this.outerSparseArray[ww][dw] = sw), sw
          }
        }
        class aw {
          constructor(ww) {
            this.generator = ww, this.cache = new Map
          }
          getOrGenerate(ww, dw) {
            let xw = this.cache.get(ww);
            if (void 0 !== xw) {
              const ww = xw.get(dw);
              if (void 0 !== ww) return ww
            } else xw = new Map, this.cache.set(ww, xw);
            const sw = this.generator.generate(ww, dw);
            return xw.set(dw, sw), sw
          }
        }
        class Aw {
          constructor() {
            this.columns = [], this.lastX = NaN, this.lastZ = NaN, this.lastColumn = void 0
          }
          get(ww, dw) {
            if (ww !== this.lastX || dw !== this.lastZ) {
              var xw;
              const sw = null === (xw = this.columns[ww]) || void 0 === xw ? void 0 : xw[dw];
              if (void 0 === sw) return;
              this.keep(ww, dw, sw)
            }
            return this.lastColumn
          }
          getOrCreate(ww, dw) {
            return ww === this.lastX && dw === this.lastZ || this.keep(ww, dw, (this.columns[ww] ??= [])[dw] ??= []), this.lastColumn
          }
          keep(ww, dw, xw) {
            this.lastX = ww, this.lastZ = dw, this.lastColumn = xw
          }
        }
        class jw {
          constructor() {
            this.columns = new Aw
          }
          get(ww, dw, xw) {
            var sw;
            return null === (sw = this.columns.get(ww, dw)) || void 0 === sw ? void 0 : sw[xw]
          }
          set(ww, dw, xw, sw) {
            this.columns.getOrCreate(ww, dw)[xw] = sw
          }
        }
        class hw {
          constructor(ww, dw) {
            this.outerSparseArray = ww, this.innerContiguousArray = dw
          }
          get(ww, dw, xw) {
            if (this.innerContiguousArray.isInBounds(ww, dw)) return this.innerContiguousArray.get(ww, dw, xw);
            const sw = this.outerSparseArray.get(ww, dw, xw);
            if (void 0 === sw) throw new Error(`Number not found for x=${ww}, z=${dw}, thirdIndex=${xw}`);
            return sw
          }
          int16DataAt(ww, dw) {
            return this.innerContiguousArray.int16DataAt(ww, dw)
          }
        }
        const qw = new class {
          get(ww, dw, xw) {}
        };
        class uw {
          constructor(ww, dw) {
            this.innerContiguousArray = ww, this.generator = dw, this.outerSparseArray = new jw
          }
          static create(ww, dw, xw, sw) {
            const Kw = new Tw(ww, dw, xw);
            for (let ow = dw[0]; ow < dw[0] + ww; ow++)
              for (let xw = dw[1]; xw < dw[1] + ww; xw++) sw.generateAndSet(ow, xw, Kw);
            return new uw(Kw, sw)
          }
          static fromInner(ww, dw, xw, sw, Kw) {
            return new uw(new Tw(dw, xw, sw, ww), Kw)
          }
          getOrGenerate(ww, dw, xw) {
            if (this.innerContiguousArray.isInBounds(ww, dw)) return this.innerContiguousArray.get(ww, dw, xw);
            {
              const sw = this.outerSparseArray.get(ww, dw, xw);
              if (void 0 !== sw) return sw
            }
            return this.generator.generateAndSet(ww, dw, this.outerSparseArray), this.outerSparseArray.get(ww, dw, xw)
          }
          viewJustInnerChunk() {
            return new hw(qw, this.innerContiguousArray)
          }
        }
        class rw {
          constructor() {
            this.columns = new Aw
          }
          get(ww, dw, xw, sw) {
            var Kw, ow;
            return null === (Kw = this.columns.get(ww, dw)) || void 0 === Kw || null === (ow = Kw[xw]) || void 0 === ow ? void 0 : ow[sw]
          }
          set(ww, dw, xw, sw, Kw) {
            const ow = this.columns.getOrCreate(ww, dw);
            ow[xw] || (ow[xw] = []), ow[xw][sw] = Kw
          }
        }
        class lw {
          constructor(ww, dw) {
            this.outerSparseArray = ww, this.innerContiguousArray = dw
          }
          get(ww, dw, xw, sw) {
            if (this.innerContiguousArray.isInBounds(ww, dw)) return this.innerContiguousArray.get(ww, dw, xw, sw);
            const Kw = this.outerSparseArray.get(ww, dw, xw, sw);
            if (void 0 === Kw) throw new Error(`Number not found for x=${ww}, z=${dw}, thirdIndex=${xw}, fourthIndex=${sw}`);
            return Kw
          }
          int16DataAt(ww, dw) {
            return this.innerContiguousArray.int16DataAt(ww, dw)
          }
        }
        const kw = new class {
          get(ww, dw, xw, sw) {}
        };
        class Qw {
          constructor(ww, dw) {
            this.innerContiguousArray = ww, this.generator = dw, this.outerSparseArray = new rw
          }
          static create(ww, dw, xw, sw, Kw) {
            const ow = new pw(ww, dw, xw, sw);
            for (let vw = dw[0]; vw < dw[0] + ww; vw++)
              for (let xw = dw[1]; xw < dw[1] + ww; xw++) Kw.generateAndSet(vw, xw, ow);
            return new Qw(ow, Kw)
          }
          static fromInner(ww, dw, xw, sw, Kw, ow) {
            const vw = new pw(dw, xw, sw, Kw, ww);
            return new Qw(vw, ow)
          }
          getOrGenerate(ww, dw, xw, sw) {
            if (this.innerContiguousArray.isInBounds(ww, dw)) return this.innerContiguousArray.get(ww, dw, xw, sw);
            {
              const Kw = this.outerSparseArray.get(ww, dw, xw, sw);
              if (void 0 !== Kw) return Kw
            }
            return this.generator.generateAndSet(ww, dw, this.outerSparseArray), this.outerSparseArray.get(ww, dw, xw, sw)
          }
          viewJustInnerChunk() {
            return new lw(kw, this.innerContiguousArray)
          }
        }
      },
      66409: (ww, dw, xw) => {
        xw.d(dw, {
          d: () => Ww,
          e: () => vw,
          i: () => Sw,
          l: () => ow,
          p: () => Ow,
          r: () => Kw,
          v: () => sw
        });
        const sw = {
            seaLevel: 0,
            bedrockLevel: -100
          },
          Kw = -1e4,
          ow = 1e4,
          vw = 15,
          Ow = -1e4,
          Ww = -1e4,
          Sw = 2
      },
      66514: (ww, dw, xw) => {
        xw.d(dw, {
          e: () => Kw,
          g: () => sw,
          k: () => Ww,
          m: () => Ow,
          n: () => vw,
          p: () => ow
        });
        let sw = function(ww) {
            return ww[ww.GroundHeight = 0] = "GroundHeight", ww[ww.WaterHeight = 1] = "WaterHeight", ww[ww.CavesAllowedBelowY = 2] = "CavesAllowedBelowY", ww[ww.IsLake = 3] = "IsLake", ww[ww.NumFields = 4] = "NumFields", ww
          }({}),
          Kw = function(ww) {
            return ww[ww.FloorY = 0] = "FloorY", ww[ww.CeilingY = 1] = "CeilingY", ww[ww.NumFields = 2] = "NumFields", ww
          }({});
        const ow = ["Cave Golem", "Draugr Zombie", "Draugr Skeleton", "Frost Golem", "Frost Zombie", "Frost Skeleton", "Draugr Knight", "Draugr Huntress", "Magma Golem"];
        let vw = function(ww) {
            return ww[ww.SURFACE = 0] = "SURFACE", ww[ww.UNDERGROUND = 1] = "UNDERGROUND", ww
          }({}),
          Ow = function(ww) {
            return ww[ww.HIGH = 0] = "HIGH", ww[ww.MEDIUM = 1] = "MEDIUM", ww[ww.VERY_HIGH = 2] = "VERY_HIGH", ww
          }({}),
          Ww = function(ww) {
            return ww[ww.DistanceToNearestFixedPrefab = 0] = "DistanceToNearestFixedPrefab", ww[ww.HeightOfNearestFixedPrefab = 1] = "HeightOfNearestFixedPrefab", ww[ww.NumFields = 2] = "NumFields", ww
          }({})
      },
      4778: (ww, dw, xw) => {
        xw.d(dw, {
          d: () => Ww,
          e: () => ow,
          i: () => sw,
          m: () => Ow,
          n: () => vw,
          r: () => Kw
        });
        class sw {
          constructor(ww) {
            this.a = void 0, this.reseed(ww)
          }
          reseed(ww) {
            let dw = 2166136261;
            for (let xw = 0; xw < ww.length; xw++) dw = Math.imul(dw ^ ww.charCodeAt(xw), 16777619);
            this.a = dw
          }
          next() {
            let ww = this.a += 1831565813;
            return ww = Math.imul(ww ^ ww >>> 15, 1 | ww), ww ^= ww + Math.imul(ww ^ ww >>> 7, 61 | ww), ((ww ^ ww >>> 14) >>> 0) / 4294967296
          }
        }

        function Kw(ww, dw) {
          for (let xw = 0; xw < ww.length; xw++) {
            const sw = xw + Math.floor(dw.next() * (ww.length - xw));
            [ww[xw], ww[sw]] = [ww[sw], ww[xw]]
          }
          return ww
        }
        class ow {
          constructor(ww) {
            if (this.distribution = void 0, ww.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(ww)}`);
            const dw = new Set;
            let xw = 0;
            for (const Kw of ww) {
              const sw = Kw.value;
              if (dw.has(sw)) throw new Error(`Values must be unique: ${JSON.stringify(ww)}`);
              dw.add(sw);
              const ow = Kw.weight;
              if (ow <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(ww)}`);
              xw += ow
            }
            let sw = 0;
            this.distribution = ww.map((ww => {
              let {
                weight: dw,
                value: Kw
              } = ww;
              return sw += dw / xw, {
                cumulativeProbability: sw,
                value: Kw
              }
            }))
          }
          sample(ww) {
            const dw = ww.next();
            for (const xw of this.distribution)
              if (dw < xw.cumulativeProbability) return xw.value;
            return this.distribution[this.distribution.length - 1].value
          }
        }
        class vw {
          constructor(ww, dw) {
            let xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.offset = void 0, this.multiplier = void 0, ww > dw) throw new Error(`Min must be less than or equal to Max, but Min=${ww} and Max=${dw}`);
            xw ? (this.multiplier = ww - dw, this.offset = dw) : (this.multiplier = dw - ww, this.offset = ww)
          }
          sample(ww) {
            return ww.next() * this.multiplier + this.offset
          }
        }
        class Ow {
          constructor(ww, dw) {
            let xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new vw(ww, dw, xw), !Number.isInteger(ww) || !Number.isInteger(dw)) throw new Error(`Min and Max must be integers, but Min=${ww} and Max=${dw}`)
          }
          sample(ww) {
            const dw = this.uniformRealDistribution.sample(ww);
            return Math.floor(dw)
          }
        }
        class Ww {
          constructor(ww) {
            this.probability = ww
          }
          sample(ww) {
            return ww.next() < this.probability
          }
        }
      },
      476: (ww, dw, xw) => {
        xw.d(dw, {
          D: () => Yw,
          G: () => Ww,
          J: () => Sw,
          R: () => bw,
          d: () => Ow,
          g: () => vw,
          j: () => Kw,
          u: () => ow,
          w: () => mw,
          y: () => Cw,
          z: () => Dw
        });
        var sw = xw(483);
        const Kw = 36;
        let ow = function(ww) {
            return ww[ww.Maple = 0] = "Maple", ww[ww.Pine = 1] = "Pine", ww[ww.Plum = 2] = "Plum", ww[ww.Cedar = 4] = "Cedar", ww[ww.Aspen = 5] = "Aspen", ww[ww.Jungle = 6] = "Jungle", ww[ww.Palm = 7] = "Palm", ww[ww.AutumnMaple = 8] = "AutumnMaple", ww[ww.Pear = 9] = "Pear", ww[ww.Cherry = 10] = "Cherry", ww[ww.Spectral = 11] = "Spectral", ww[ww.Mango = 12] = "Mango", ww[ww.AutumnAspen = 13] = "AutumnAspen", ww[ww.Dead = 14] = "Dead", ww[ww.FallenLog = 15] = "FallenLog", ww
          }({}),
          vw = function(ww) {
            return ww[ww.COMMON = 0] = "COMMON", ww[ww.UNCOMMON = 1] = "UNCOMMON", ww[ww.RARE = 2] = "RARE", ww[ww.EPIC = 3] = "EPIC", ww[ww.LEGENDARY = 4] = "LEGENDARY", ww
          }({}),
          Ow = function(ww) {
            return ww[ww.PLAINS = 0] = "PLAINS", ww[ww.AUTUMN = 1] = "AUTUMN", ww[ww.OASIS = 2] = "OASIS", ww
          }({});

        function Ww(ww) {
          return Boolean(ww.treeMinDist && ww.treeMinDist <= 10 && !ww.spectralTreeChance && !ww.pineTreeChance && !ww.jungleTreeChance && !ww.autumnMapleTreeChance)
        }

        function Sw(ww) {
          return void 0 === ww || null === ww
        }
        const Cw = 32,
          Hw = 0 | Math.log2(Cw);

        function bw(ww) {
          return ww >> Hw
        }

        function mw(ww) {
          return ww << Hw
        }

        function Dw(ww) {
          return JSON.stringify(ww)
        }
        Dw(new Array(Kw).fill(null));
        sw.e, Number(atob("NQ==")), Number(atob("MTM="));

        function Yw(ww, dw) {
          if ("Air" === ww) return 0;
          const xw = dw[ww];
          return null === xw || void 0 === xw ? void 0 : xw.id
        }
      },
      483: (ww, dw, xw) => {
        xw.d(dw, {
          e: () => sw
        });
        const sw = 899
      },
      2378: ww => {
        const dw = "object" === typeof performance && performance && "function" === typeof performance.now ? performance : Date,
          xw = () => dw.now(),
          sw = ww => ww === 1 / 0 || (ww => ww && ww === Math.floor(ww) && ww > 0 && isFinite(ww))(ww);
        class Kw {
          constructor() {
            let {
              max: ww = 1 / 0,
              ttl: dw,
              updateAgeOnGet: xw = !1,
              checkAgeOnGet: Kw = !1,
              noUpdateTTL: ow = !1,
              dispose: vw,
              noDisposeOnSet: Ow = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            if (this.expirations = Object.create(null), this.data = new Map, this.expirationMap = new Map, void 0 !== dw && !sw(dw)) throw new TypeError("ttl must be positive integer or Infinity if set");
            if (!sw(ww)) throw new TypeError("max must be positive integer or Infinity");
            if (this.ttl = dw, this.max = ww, this.updateAgeOnGet = !!xw, this.checkAgeOnGet = !!Kw, this.noUpdateTTL = !!ow, this.noDisposeOnSet = !!Ow, void 0 !== vw) {
              if ("function" !== typeof vw) throw new TypeError("dispose must be function if set");
              this.dispose = vw
            }
            this.timer = void 0, this.timerExpiration = void 0
          }
          setTimer(ww, dw) {
            if (this.timerExpiration < ww) return;
            this.timer && clearTimeout(this.timer);
            const sw = setTimeout((() => {
              this.timer = void 0, this.timerExpiration = void 0, this.purgeStale();
              for (const ww in this.expirations) {
                this.setTimer(ww, Math.max(0, ww - xw()));
                break
              }
            }), dw);
            sw.unref && sw.unref(), this.timerExpiration = ww, this.timer = sw
          }
          cancelTimer() {
            this.timer && (clearTimeout(this.timer), this.timerExpiration = void 0, this.timer = void 0)
          }
          cancelTimers() {
            return process.emitWarning('TTLCache.cancelTimers has been renamed to TTLCache.cancelTimer (no "s"), and will be removed in the next major version update'), this.cancelTimer()
          }
          clear() {
            const ww = this.dispose !== Kw.prototype.dispose ? [...this] : [];
            this.data.clear(), this.expirationMap.clear(), this.cancelTimer(), this.expirations = Object.create(null);
            for (const [dw, xw] of ww) this.dispose(xw, dw, "delete")
          }
          setTTL(ww) {
            let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.ttl;
            const sw = this.expirationMap.get(ww);
            if (void 0 !== sw) {
              const dw = this.expirations[sw];
              !dw || dw.length <= 1 ? delete this.expirations[sw] : this.expirations[sw] = dw.filter((dw => dw !== ww))
            }
            if (dw !== 1 / 0) {
              const sw = Math.floor(xw() + dw);
              this.expirationMap.set(ww, sw), this.expirations[sw] || (this.expirations[sw] = [], this.setTimer(sw, dw)), this.expirations[sw].push(ww)
            } else this.expirationMap.set(ww, 1 / 0)
          }
          set(ww, dw) {
            let {
              ttl: xw = this.ttl,
              noUpdateTTL: Kw = this.noUpdateTTL,
              noDisposeOnSet: ow = this.noDisposeOnSet
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            if (!sw(xw)) throw new TypeError("ttl must be positive integer or Infinity");
            if (this.expirationMap.has(ww)) {
              Kw || this.setTTL(ww, xw);
              const sw = this.data.get(ww);
              sw !== dw && (this.data.set(ww, dw), ow || this.dispose(sw, ww, "set"))
            } else this.setTTL(ww, xw), this.data.set(ww, dw);
            for (; this.size > this.max;) this.purgeToCapacity();
            return this
          }
          has(ww) {
            return this.data.has(ww)
          }
          getRemainingTTL(ww) {
            const dw = this.expirationMap.get(ww);
            return dw === 1 / 0 ? dw : void 0 !== dw ? Math.max(0, Math.ceil(dw - xw())) : 0
          }
          get(ww) {
            let {
              updateAgeOnGet: dw = this.updateAgeOnGet,
              ttl: xw = this.ttl,
              checkAgeOnGet: sw = this.checkAgeOnGet
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Kw = this.data.get(ww);
            if (!sw || 0 !== this.getRemainingTTL(ww)) return dw && this.setTTL(ww, xw), Kw;
            this.delete(ww)
          }
          dispose(ww, dw) {}
          delete(ww) {
            const dw = this.expirationMap.get(ww);
            if (void 0 !== dw) {
              const xw = this.data.get(ww);
              this.data.delete(ww), this.expirationMap.delete(ww);
              const sw = this.expirations[dw];
              return sw && (sw.length <= 1 ? delete this.expirations[dw] : this.expirations[dw] = sw.filter((dw => dw !== ww))), this.dispose(xw, ww, "delete"), 0 === this.size && this.cancelTimer(), !0
            }
            return !1
          }
          purgeToCapacity() {
            for (const ww in this.expirations) {
              const dw = this.expirations[ww];
              if (!(this.size - dw.length >= this.max)) {
                const ww = this.size - this.max,
                  xw = [];
                for (const sw of dw.splice(0, ww)) xw.push([sw, this.data.get(sw)]), this.data.delete(sw), this.expirationMap.delete(sw);
                for (const [dw, sw] of xw) this.dispose(sw, dw, "evict");
                return
              } {
                delete this.expirations[ww];
                const xw = [];
                for (const ww of dw) xw.push([ww, this.data.get(ww)]), this.data.delete(ww), this.expirationMap.delete(ww);
                for (const [ww, dw] of xw) this.dispose(dw, ww, "evict")
              }
            }
          }
          get size() {
            return this.data.size
          }
          purgeStale() {
            const ww = Math.ceil(xw());
            for (const dw in this.expirations) {
              if ("Infinity" === dw || dw > ww) return;
              const xw = [...this.expirations[dw] || []],
                sw = [];
              delete this.expirations[dw];
              for (const ww of xw) sw.push([ww, this.data.get(ww)]), this.data.delete(ww), this.expirationMap.delete(ww);
              for (const [ww, dw] of sw) this.dispose(dw, ww, "stale")
            }
            0 === this.size && this.cancelTimer()
          }* entries() {
            for (const ww in this.expirations)
              for (const dw of this.expirations[ww]) yield [dw, this.data.get(dw)]
          }* keys() {
            for (const ww in this.expirations)
              for (const dw of this.expirations[ww]) yield dw
          }* values() {
            for (const ww in this.expirations)
              for (const dw of this.expirations[ww]) yield this.data.get(dw)
          } [Symbol.iterator]() {
            return this.entries()
          }
        }
        ww.exports = Kw
      },
      66394: ww => {
        ww.exports = function(ww) {
          for (var dw = new Array(ww), xw = 0; xw < ww; ++xw) dw[xw] = xw;
          return dw
        }
      },
      66396: ww => {
        function dw(ww) {
          return !!ww.constructor && "function" === typeof ww.constructor.isBuffer && ww.constructor.isBuffer(ww)
        }
        ww.exports = function(ww) {
          return null != ww && (dw(ww) || function(ww) {
            return "function" === typeof ww.readFloatLE && "function" === typeof ww.slice && dw(ww.slice(0, 0))
          }(ww) || !!ww._isBuffer)
        }
      },
      66485: ww => {
        ww.exports = function(ww, dw) {
          dw = dw || 2;
          for (var xw = 2 * (ww = ww || 1) + 1, sw = Math.pow(xw, dw) - 1, Kw = new Array(sw), ow = 0; ow < sw; ow++)
            for (var vw = Kw[ow] = new Array(dw), Ow = ow < sw / 2 ? ow : ow + 1, Ww = 1; Ww <= dw; Ww++) {
              var Sw = Ow % Math.pow(xw, Ww);
              vw[Ww - 1] = Sw / Math.pow(xw, Ww - 1) - ww, Ow -= Sw
            }
          return Kw
        }
      },
      66388: (ww, dw, xw) => {
        var sw = xw(66394),
          Kw = xw(66396),
          ow = "undefined" !== typeof Float64Array;

        function vw(ww, dw) {
          return ww[0] - dw[0]
        }

        function Ow() {
          var ww, dw = this.stride,
            xw = new Array(dw.length);
          for (ww = 0; ww < xw.length; ++ww) xw[ww] = [Math.abs(dw[ww]), ww];
          xw.sort(vw);
          var sw = new Array(xw.length);
          for (ww = 0; ww < sw.length; ++ww) sw[ww] = xw[ww][1];
          return sw
        }

        function Ww(ww, dw) {
          var xw = ["View", dw, "d", ww].join("");
          dw < 0 && (xw = "View_Nil" + ww);
          var Kw = "generic" === ww;
          if (-1 === dw) {
            var ow = "function " + xw + "(a){this.data=a;};var proto=" + xw + ".prototype;proto.dtype='" + ww + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + xw + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + xw + "(a){return new " + xw + "(a);}";
            return new Function(ow)()
          }
          if (0 === dw) {
            ow = "function " + xw + "(a,d) {this.data = a;this.offset = d};var proto=" + xw + ".prototype;proto.dtype='" + ww + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + xw + "_copy() {return new " + xw + "(this.data,this.offset)};proto.pick=function " + xw + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + xw + "_get(){return " + (Kw ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + xw + "_set(v){return " + (Kw ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + xw + "(a,b,c,d){return new " + xw + "(a,d)}";
            return new Function("TrivialArray", ow)(Sw[ww][0])
          }
          ow = ["'use strict'"];
          var vw = sw(dw),
            Ww = vw.map((function(ww) {
              return "i" + ww
            })),
            Cw = "this.offset+" + vw.map((function(ww) {
              return "this.stride[" + ww + "]*i" + ww
            })).join("+"),
            Hw = vw.map((function(ww) {
              return "b" + ww
            })).join(","),
            bw = vw.map((function(ww) {
              return "c" + ww
            })).join(",");
          ow.push("function " + xw + "(a," + Hw + "," + bw + ",d){this.data=a", "this.shape=[" + Hw + "]", "this.stride=[" + bw + "]", "this.offset=d|0}", "var proto=" + xw + ".prototype", "proto.dtype='" + ww + "'", "proto.dimension=" + dw), ow.push("Object.defineProperty(proto,'size',{get:function " + xw + "_size(){return " + vw.map((function(ww) {
            return "this.shape[" + ww + "]"
          })).join("*"), "}})"), 1 === dw ? ow.push("proto.order=[0]") : (ow.push("Object.defineProperty(proto,'order',{get:"), dw < 4 ? (ow.push("function " + xw + "_order(){"), 2 === dw ? ow.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === dw && ow.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : ow.push("ORDER})")), ow.push("proto.set=function " + xw + "_set(" + Ww.join(",") + ",v){"), Kw ? ow.push("return this.data.set(" + Cw + ",v)}") : ow.push("return this.data[" + Cw + "]=v}"), ow.push("proto.get=function " + xw + "_get(" + Ww.join(",") + "){"), Kw ? ow.push("return this.data.get(" + Cw + ")}") : ow.push("return this.data[" + Cw + "]}"), ow.push("proto.index=function " + xw + "_index(", Ww.join(), "){return " + Cw + "}"), ow.push("proto.hi=function " + xw + "_hi(" + Ww.join(",") + "){return new " + xw + "(this.data," + vw.map((function(ww) {
            return ["(typeof i", ww, "!=='number'||i", ww, "<0)?this.shape[", ww, "]:i", ww, "|0"].join("")
          })).join(",") + "," + vw.map((function(ww) {
            return "this.stride[" + ww + "]"
          })).join(",") + ",this.offset)}");
          var mw = vw.map((function(ww) {
              return "a" + ww + "=this.shape[" + ww + "]"
            })),
            Dw = vw.map((function(ww) {
              return "c" + ww + "=this.stride[" + ww + "]"
            }));
          ow.push("proto.lo=function " + xw + "_lo(" + Ww.join(",") + "){var b=this.offset,d=0," + mw.join(",") + "," + Dw.join(","));
          for (var Yw = 0; Yw < dw; ++Yw) ow.push("if(typeof i" + Yw + "==='number'&&i" + Yw + ">=0){d=i" + Yw + "|0;b+=c" + Yw + "*d;a" + Yw + "-=d}");
          ow.push("return new " + xw + "(this.data," + vw.map((function(ww) {
            return "a" + ww
          })).join(",") + "," + vw.map((function(ww) {
            return "c" + ww
          })).join(",") + ",b)}"), ow.push("proto.step=function " + xw + "_step(" + Ww.join(",") + "){var " + vw.map((function(ww) {
            return "a" + ww + "=this.shape[" + ww + "]"
          })).join(",") + "," + vw.map((function(ww) {
            return "b" + ww + "=this.stride[" + ww + "]"
          })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
          for (Yw = 0; Yw < dw; ++Yw) ow.push("if(typeof i" + Yw + "==='number'){d=i" + Yw + "|0;if(d<0){c+=b" + Yw + "*(a" + Yw + "-1);a" + Yw + "=ceil(-a" + Yw + "/d)}else{a" + Yw + "=ceil(a" + Yw + "/d)}b" + Yw + "*=d}");
          ow.push("return new " + xw + "(this.data," + vw.map((function(ww) {
            return "a" + ww
          })).join(",") + "," + vw.map((function(ww) {
            return "b" + ww
          })).join(",") + ",c)}");
          var tw = new Array(dw),
            Mw = new Array(dw);
          for (Yw = 0; Yw < dw; ++Yw) tw[Yw] = "a[i" + Yw + "]", Mw[Yw] = "b[i" + Yw + "]";
          ow.push("proto.transpose=function " + xw + "_transpose(" + Ww + "){" + Ww.map((function(ww, dw) {
            return ww + "=(" + ww + "===undefined?" + dw + ":" + ww + "|0)"
          })).join(";"), "var a=this.shape,b=this.stride;return new " + xw + "(this.data," + tw.join(",") + "," + Mw.join(",") + ",this.offset)}"), ow.push("proto.pick=function " + xw + "_pick(" + Ww + "){var a=[],b=[],c=this.offset");
          for (Yw = 0; Yw < dw; ++Yw) ow.push("if(typeof i" + Yw + "==='number'&&i" + Yw + ">=0){c=(c+this.stride[" + Yw + "]*i" + Yw + ")|0}else{a.push(this.shape[" + Yw + "]);b.push(this.stride[" + Yw + "])}");
          return ow.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), ow.push("return function construct_" + xw + "(data,shape,stride,offset){return new " + xw + "(data," + vw.map((function(ww) {
            return "shape[" + ww + "]"
          })).join(",") + "," + vw.map((function(ww) {
            return "stride[" + ww + "]"
          })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", ow.join("\n"))(Sw[ww], Ow)
        }
        var Sw = {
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
        ww.exports = function(ww, dw, xw, sw) {
          if (void 0 === ww) return (0, Sw.array[0])([]);
          "number" === typeof ww && (ww = [ww]), void 0 === dw && (dw = [ww.length]);
          var vw = dw.length;
          if (void 0 === xw) {
            xw = new Array(vw);
            for (var Ow = vw - 1, Cw = 1; Ow >= 0; --Ow) xw[Ow] = Cw, Cw *= dw[Ow]
          }
          if (void 0 === sw) {
            sw = 0;
            for (Ow = 0; Ow < vw; ++Ow) xw[Ow] < 0 && (sw -= (dw[Ow] - 1) * xw[Ow])
          }
          for (var Hw = function(ww) {
              if (Kw(ww)) return "buffer";
              if (ow) switch (Object.prototype.toString.call(ww)) {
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
              return Array.isArray(ww) ? "array" : "generic"
            }(ww), bw = Sw[Hw]; bw.length <= vw + 1;) bw.push(Ww(Hw, bw.length - 1));
          return (0, bw[vw + 1])(ww, dw, xw, sw)
        }
      },
      66460: (ww, dw, xw) => {
        var sw = xw(66467).integer,
          Kw = xw(66470),
          ow = xw(66478);

        function vw(ww, dw) {
          for (var xw = 0, sw = 0; sw < ww.length; sw++) xw += Math.pow(ww[sw] - dw[sw], 2);
          return xw
        }

        function Ow(ww, dw) {
          if ("function" === typeof ww.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the fixed density implementation with a distanceFunction");
          this.shape = ww.shape, this.minDistance = ww.minDistance, this.maxDistance = ww.maxDistance || 2 * ww.minDistance, this.maxTries = Math.ceil(Math.max(1, ww.tries || 30)), this.rng = dw || Math.random, this.dimension = this.shape.length, this.squaredMinDistance = this.minDistance * this.minDistance, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.minDistance / Math.sqrt(this.dimension), this.neighbourhood = ow(this.dimension), this.currentPoint = null, this.processList = [], this.samplePoints = [], this.gridShape = [];
          for (var xw = 0; xw < this.dimension; xw++) this.gridShape.push(Math.ceil(this.shape[xw] / this.cellSize));
          this.grid = sw(this.gridShape)
        }
        Ow.prototype.shape = null, Ow.prototype.dimension = null, Ow.prototype.minDistance = null, Ow.prototype.maxDistance = null, Ow.prototype.minDistancePlusEpsilon = null, Ow.prototype.squaredMinDistance = null, Ow.prototype.deltaDistance = null, Ow.prototype.cellSize = null, Ow.prototype.maxTries = null, Ow.prototype.rng = null, Ow.prototype.neighbourhood = null, Ow.prototype.currentPoint = null, Ow.prototype.processList = null, Ow.prototype.samplePoints = null, Ow.prototype.gridShape = null, Ow.prototype.grid = null, Ow.prototype.addRandomPoint = function() {
          for (var ww = new Array(this.dimension), dw = 0; dw < this.dimension; dw++) ww[dw] = this.rng() * this.shape[dw];
          return this.directAddPoint(ww)
        }, Ow.prototype.addPoint = function(ww) {
          var dw, xw = !0;
          if (ww.length === this.dimension)
            for (dw = 0; dw < this.dimension && xw; dw++) xw = ww[dw] >= 0 && ww[dw] <= this.shape[dw];
          else xw = !1;
          return xw ? this.directAddPoint(ww) : null
        }, Ow.prototype.directAddPoint = function(ww) {
          var dw, xw = 0,
            sw = this.grid.stride;
          for (this.processList.push(ww), this.samplePoints.push(ww), dw = 0; dw < this.dimension; dw++) xw += (ww[dw] / this.cellSize | 0) * sw[dw];
          return this.grid.data[xw] = this.samplePoints.length, ww
        }, Ow.prototype.inNeighbourhood = function(ww) {
          var dw, xw, sw, Kw, ow = this.dimension,
            Ow = this.grid.stride;
          for (dw = 0; dw < this.neighbourhood.length; dw++) {
            for (xw = 0, sw = 0; sw < ow; sw++) {
              if ((Kw = (ww[sw] / this.cellSize | 0) + this.neighbourhood[dw][sw]) < 0 || Kw >= this.gridShape[sw]) {
                xw = -1;
                break
              }
              xw += Kw * Ow[sw]
            }
            if (-1 !== xw && 0 !== this.grid.data[xw] && vw(ww, this.samplePoints[this.grid.data[xw] - 1]) < this.squaredMinDistance) return !0
          }
          return !1
        }, Ow.prototype.next = function() {
          for (var ww, dw, xw, sw, ow, vw, Ow; this.processList.length > 0;) {
            for (null === this.currentPoint && (this.currentPoint = this.processList.shift()), sw = this.currentPoint, ww = 0; ww < this.maxTries; ww++) {
              for (vw = !0, xw = this.minDistancePlusEpsilon + this.deltaDistance * this.rng(), 2 === this.dimension ? (dw = this.rng() * Math.PI * 2, ow = [Math.cos(dw), Math.sin(dw)]) : ow = Kw(this.dimension, this.rng), Ow = 0; vw && Ow < this.dimension; Ow++) ow[Ow] = sw[Ow] + ow[Ow] * xw, vw = ow[Ow] >= 0 && ow[Ow] < this.shape[Ow];
              if (vw && !this.inNeighbourhood(ow)) return this.directAddPoint(ow)
            }
            ww === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, Ow.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, Ow.prototype.getAllPoints = function() {
          return this.samplePoints
        }, Ow.prototype.getAllPointsWithDistance = function() {
          throw new Error("PoissonDiskSampling: getAllPointsWithDistance() is not available in fixed-density implementation")
        }, Ow.prototype.reset = function() {
          var ww = this.grid.data,
            dw = 0;
          for (dw = 0; dw < ww.length; dw++) ww[dw] = 0;
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, ww.exports = Ow
      },
      66494: (ww, dw, xw) => {
        var sw = xw(66467).array,
          Kw = xw(66470),
          ow = xw(66478);

        function vw(ww, dw) {
          for (var xw = 0, sw = 0; sw < ww.length; sw++) xw += Math.pow(ww[sw] - dw[sw], 2);
          return Math.sqrt(xw)
        }

        function Ow(ww, dw) {
          if ("function" !== typeof ww.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the variable density implementation without a distanceFunction");
          this.shape = ww.shape, this.minDistance = ww.minDistance, this.maxDistance = ww.maxDistance || 2 * ww.minDistance, this.maxTries = Math.ceil(Math.max(1, ww.tries || 30)), this.distanceFunction = ww.distanceFunction, this.bias = Math.max(0, Math.min(1, ww.bias || 0)), this.rng = dw || Math.random, this.dimension = this.shape.length, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.maxDistance / Math.sqrt(this.dimension), this.neighbourhood = ow(this.dimension), this.currentPoint = null, this.currentDistance = 0, this.processList = [], this.samplePoints = [], this.sampleDistance = [], this.gridShape = [];
          for (var xw = 0; xw < this.dimension; xw++) this.gridShape.push(Math.ceil(this.shape[xw] / this.cellSize));
          this.grid = sw(this.gridShape)
        }
        Ow.prototype.shape = null, Ow.prototype.dimension = null, Ow.prototype.minDistance = null, Ow.prototype.maxDistance = null, Ow.prototype.minDistancePlusEpsilon = null, Ow.prototype.deltaDistance = null, Ow.prototype.cellSize = null, Ow.prototype.maxTries = null, Ow.prototype.distanceFunction = null, Ow.prototype.bias = null, Ow.prototype.rng = null, Ow.prototype.neighbourhood = null, Ow.prototype.currentPoint = null, Ow.prototype.currentDistance = null, Ow.prototype.processList = null, Ow.prototype.samplePoints = null, Ow.prototype.sampleDistance = null, Ow.prototype.gridShape = null, Ow.prototype.grid = null, Ow.prototype.addRandomPoint = function() {
          for (var ww = new Array(this.dimension), dw = 0; dw < this.dimension; dw++) ww[dw] = this.rng() * this.shape[dw];
          return this.directAddPoint(ww)
        }, Ow.prototype.addPoint = function(ww) {
          var dw, xw = !0;
          if (ww.length === this.dimension)
            for (dw = 0; dw < this.dimension && xw; dw++) xw = ww[dw] >= 0 && ww[dw] <= this.shape[dw];
          else xw = !1;
          return xw ? this.directAddPoint(ww) : null
        }, Ow.prototype.directAddPoint = function(ww) {
          var dw, xw = 0,
            sw = this.grid.stride,
            Kw = this.samplePoints.length;
          for (this.processList.push(Kw), this.samplePoints.push(ww), this.sampleDistance.push(this.distanceFunction(ww)), dw = 0; dw < this.dimension; dw++) xw += (ww[dw] / this.cellSize | 0) * sw[dw];
          return this.grid.data[xw].push(Kw), ww
        }, Ow.prototype.inNeighbourhood = function(ww) {
          var dw, xw, sw, Kw, ow, Ow, Ww = this.dimension,
            Sw = this.grid.stride,
            Cw = this.distanceFunction(ww);
          for (dw = 0; dw < this.neighbourhood.length; dw++) {
            for (xw = 0, sw = 0; sw < Ww; sw++) {
              if ((Kw = (ww[sw] / this.cellSize | 0) + this.neighbourhood[dw][sw]) < 0 || Kw >= this.gridShape[sw]) {
                xw = -1;
                break
              }
              xw += Kw * Sw[sw]
            }
            if (-1 !== xw && this.grid.data[xw].length > 0)
              for (var Hw = 0; Hw < this.grid.data[xw].length; Hw++) {
                ow = this.samplePoints[this.grid.data[xw][Hw]], Ow = this.sampleDistance[this.grid.data[xw][Hw]];
                var bw = Math.min(Ow, Cw),
                  mw = bw + (Math.max(Ow, Cw) - bw) * this.bias;
                if (vw(ww, ow) < this.minDistance + this.deltaDistance * mw) return !0
              }
          }
          return !1
        }, Ow.prototype.next = function() {
          for (var ww, dw, xw, sw, ow, vw, Ow, Ww; this.processList.length > 0;) {
            if (null === this.currentPoint) {
              var Sw = this.processList.shift();
              this.currentPoint = this.samplePoints[Sw], this.currentDistance = this.sampleDistance[Sw]
            }
            for (sw = this.currentPoint, ow = this.currentDistance, ww = 0; ww < this.maxTries; ww++) {
              for (Ow = !0, xw = this.minDistancePlusEpsilon + this.deltaDistance * (ow + (1 - ow) * this.bias), 2 === this.dimension ? (dw = this.rng() * Math.PI * 2, vw = [Math.cos(dw), Math.sin(dw)]) : vw = Kw(this.dimension, this.rng), Ww = 0; Ow && Ww < this.dimension; Ww++) vw[Ww] = sw[Ww] + vw[Ww] * xw, Ow = vw[Ww] >= 0 && vw[Ww] < this.shape[Ww];
              if (Ow && !this.inNeighbourhood(vw)) return this.directAddPoint(vw)
            }
            ww === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, Ow.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, Ow.prototype.getAllPoints = function() {
          return this.samplePoints
        }, Ow.prototype.getAllPointsWithDistance = function() {
          var ww, dw = new Array(this.samplePoints.length),
            xw = 0,
            sw = 0;
          for (xw = 0; xw < this.samplePoints.length; xw++) {
            for (ww = new Array(this.dimension + 1), sw = 0; sw < this.dimension; sw++) ww[sw] = this.samplePoints[xw][sw];
            ww[this.dimension] = this.sampleDistance[xw], dw[xw] = ww
          }
          return dw
        }, Ow.prototype.reset = function() {
          var ww = this.grid.data,
            dw = 0;
          for (dw = 0; dw < ww.length; dw++) ww[dw] = [];
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, ww.exports = Ow
      },
      66478: (ww, dw, xw) => {
        var sw = xw(66485);
        var Kw = {};
        ww.exports = function(ww) {
          return Kw[ww] || (Kw[ww] = function(ww) {
            var dw, xw = sw(2, ww),
              Kw = [];
            for (xw = xw.filter((function(dw) {
                for (var xw = 0, sw = 0; sw < ww; sw++) xw += Math.pow(Math.max(0, Math.abs(dw[sw]) - 1), 2);
                return xw < ww
              })), dw = 0; dw < ww; dw++) Kw.push(0);
            return xw.push(Kw), xw.sort((function(dw, xw) {
              var sw, Kw = 0,
                ow = 0;
              for (sw = 0; sw < ww; sw++) Kw += Math.pow(dw[sw], 2), ow += Math.pow(xw[sw], 2);
              return Kw < ow ? -1 : Kw > ow ? 1 : 0
            })), xw
          }(ww)), Kw[ww]
        }
      },
      66451: (ww, dw, xw) => {
        var sw = xw(66460),
          Kw = xw(66494);

        function ow(ww, dw) {
          this.shape = ww.shape, "function" === typeof ww.distanceFunction ? this.implementation = new Kw(ww, dw) : this.implementation = new sw(ww, dw)
        }
        ow.prototype.implementation = null, ow.prototype.addRandomPoint = function() {
          return this.implementation.addRandomPoint()
        }, ow.prototype.addPoint = function(ww) {
          return this.implementation.addPoint(ww)
        }, ow.prototype.next = function() {
          return this.implementation.next()
        }, ow.prototype.fill = function() {
          return this.implementation.fill()
        }, ow.prototype.getAllPoints = function() {
          return this.implementation.getAllPoints()
        }, ow.prototype.getAllPointsWithDistance = function() {
          return this.implementation.getAllPointsWithDistance()
        }, ow.prototype.reset = function() {
          this.implementation.reset()
        }, ww.exports = ow
      },
      66470: ww => {
        ww.exports = function(ww, dw) {
          var xw, sw, Kw, ow, vw, Ow = new Array(ww),
            Ww = Math.floor(ww / 2) << 1,
            Sw = 0;
          for (vw = 0; vw < Ww; vw += 2) xw = -2 * Math.log(dw()), sw = Math.sqrt(xw), Kw = 2 * Math.PI * dw(), Sw += xw, Ow[vw] = sw * Math.cos(Kw), Ow[vw + 1] = sw * Math.sin(Kw);
          if (ww % 2) {
            var Cw = Math.sqrt(-2 * Math.log(dw())) * Math.cos(2 * Math.PI * dw());
            Ow[ww - 1] = Cw, Sw += Math.pow(Cw, 2)
          }
          for (ow = 1 / Math.sqrt(Sw), vw = 0; vw < ww; ++vw) Ow[vw] *= ow;
          return Ow
        }
      },
      66467: ww => {
        ww.exports = {
          integer: function(ww) {
            var dw, xw = ww.length,
              sw = 1,
              Kw = new Array(xw);
            for (dw = xw; dw > 0; dw--) Kw[dw - 1] = sw, sw *= ww[dw - 1];
            return {
              stride: Kw,
              data: new Uint32Array(sw)
            }
          },
          array: function(ww) {
            var dw, xw, sw = ww.length,
              Kw = 1,
              ow = new Array(sw),
              vw = [];
            for (dw = sw; dw > 0; dw--) ow[dw - 1] = Kw, Kw *= ww[dw - 1];
            for (xw = 0; xw < Kw; xw++) vw.push([]);
            return {
              stride: ow,
              data: vw
            }
          }
        }
      },
      43742: (ww, dw, xw) => {
        var sw = xw(43748);

        function Kw(ww) {
          for (var dw, xw, Kw = 0, ow = ww.length, vw = 0; vw < ww.length;) {
            for (dw = ww[vw], xw = 0; vw < ow && ww[vw] === dw;) ++vw, ++xw;
            Kw += sw.log2(xw) / 7 | 0, Kw += sw.log2(dw >>> 0) / 7 | 0, Kw += 2
          }
          return Kw
        }
        dw.size = Kw, dw.encode = function(ww, dw) {
          dw || (dw = new Uint8Array(Kw(ww)));
          for (var xw, sw, ow = 0, vw = dw.length, Ow = 0; Ow < ww.length;) {
            for (xw = ww[Ow], sw = 0; Ow < ww.length && ww[Ow] === xw;) ++Ow, ++sw;
            for (; ow < vw && sw >= 128;) dw[ow++] = 128 + (127 & sw), sw >>>= 7;
            if (ow >= vw) throw new Error("RLE buffer overflow");
            for (dw[ow++] = sw, xw >>>= 0; ow < vw && xw >= 128;) dw[ow++] = 128 + (127 & xw), xw >>>= 7;
            if (ow >= vw) throw new Error("RLE buffer overflow");
            dw[ow++] = xw
          }
          return dw
        }, dw.decode = function(ww, dw) {
          for (var xw, sw, Kw, ow, vw = dw.length, Ow = ww.length, Ww = 0, Sw = 0; Sw < Ow;) {
            for (xw = 0, sw = 0; Sw < Ow && ww[Sw] >= 128;) xw += (127 & ww[Sw++]) << sw, sw += 7;
            if (xw += ww[Sw++] << sw, Sw >= Ow) throw new Error("RLE buffer underrun");
            if (Ww + xw > vw) throw new Error("Chunk buffer overflow");
            for (Kw = 0, sw = 0; Sw < Ow && ww[Sw] >= 128;) Kw += (127 & ww[Sw++]) << sw, sw += 7;
            if (Sw >= Ow) throw new Error("RLE buffer underrun");
            for (Kw += ww[Sw++] << sw, ow = 0; ow < xw; ++ow) dw[Ww++] = Kw
          }
          return dw
        }
      },
      43748: (ww, dw) => {
        function xw(ww) {
          var dw = 32;
          return (ww &= -ww) && dw--, 65535 & ww && (dw -= 16), 16711935 & ww && (dw -= 8), 252645135 & ww && (dw -= 4), 858993459 & ww && (dw -= 2), 1431655765 & ww && (dw -= 1), dw
        }
        dw.INT_BITS = 32, dw.INT_MAX = 2147483647, dw.INT_MIN = -1 << 31, dw.sign = function(ww) {
          return (ww > 0) - (ww < 0)
        }, dw.abs = function(ww) {
          var dw = ww >> 31;
          return (ww ^ dw) - dw
        }, dw.min = function(ww, dw) {
          return dw ^ (ww ^ dw) & -(ww < dw)
        }, dw.max = function(ww, dw) {
          return ww ^ (ww ^ dw) & -(ww < dw)
        }, dw.isPow2 = function(ww) {
          return !(ww & ww - 1) && !!ww
        }, dw.log2 = function(ww) {
          var dw, xw;
          return dw = (ww > 65535) << 4, dw |= xw = ((ww >>>= dw) > 255) << 3, dw |= xw = ((ww >>>= xw) > 15) << 2, (dw |= xw = ((ww >>>= xw) > 3) << 1) | (ww >>>= xw) >> 1
        }, dw.log10 = function(ww) {
          return ww >= 1e9 ? 9 : ww >= 1e8 ? 8 : ww >= 1e7 ? 7 : ww >= 1e6 ? 6 : ww >= 1e5 ? 5 : ww >= 1e4 ? 4 : ww >= 1e3 ? 3 : ww >= 100 ? 2 : ww >= 10 ? 1 : 0
        }, dw.popCount = function(ww) {
          return 16843009 * ((ww = (858993459 & (ww -= ww >>> 1 & 1431655765)) + (ww >>> 2 & 858993459)) + (ww >>> 4) & 252645135) >>> 24
        }, dw.countTrailingZeros = xw, dw.nextPow2 = function(ww) {
          return ww += 0 === ww, --ww, ww |= ww >>> 1, ww |= ww >>> 2, ww |= ww >>> 4, ww |= ww >>> 8, (ww |= ww >>> 16) + 1
        }, dw.prevPow2 = function(ww) {
          return ww |= ww >>> 1, ww |= ww >>> 2, ww |= ww >>> 4, ww |= ww >>> 8, (ww |= ww >>> 16) - (ww >>> 1)
        }, dw.parity = function(ww) {
          return ww ^= ww >>> 16, ww ^= ww >>> 8, ww ^= ww >>> 4, 27030 >>> (ww &= 15) & 1
        };
        var sw = new Array(256);
        ! function(ww) {
          for (var dw = 0; dw < 256; ++dw) {
            var xw = dw,
              sw = dw,
              Kw = 7;
            for (xw >>>= 1; xw; xw >>>= 1) sw <<= 1, sw |= 1 & xw, --Kw;
            ww[dw] = sw << Kw & 255
          }
        }(sw), dw.reverse = function(ww) {
          return sw[255 & ww] << 24 | sw[ww >>> 8 & 255] << 16 | sw[ww >>> 16 & 255] << 8 | sw[ww >>> 24 & 255]
        }, dw.interleave2 = function(ww, dw) {
          return (ww = 1431655765 & ((ww = 858993459 & ((ww = 252645135 & ((ww = 16711935 & ((ww &= 65535) | ww << 8)) | ww << 4)) | ww << 2)) | ww << 1)) | (dw = 1431655765 & ((dw = 858993459 & ((dw = 252645135 & ((dw = 16711935 & ((dw &= 65535) | dw << 8)) | dw << 4)) | dw << 2)) | dw << 1)) << 1
        }, dw.deinterleave2 = function(ww, dw) {
          return (ww = 65535 & ((ww = 16711935 & ((ww = 252645135 & ((ww = 858993459 & ((ww = ww >>> dw & 1431655765) | ww >>> 1)) | ww >>> 2)) | ww >>> 4)) | ww >>> 16)) << 16 >> 16
        }, dw.interleave3 = function(ww, dw, xw) {
          return ww = 1227133513 & ((ww = 3272356035 & ((ww = 251719695 & ((ww = 4278190335 & ((ww &= 1023) | ww << 16)) | ww << 8)) | ww << 4)) | ww << 2), (ww |= (dw = 1227133513 & ((dw = 3272356035 & ((dw = 251719695 & ((dw = 4278190335 & ((dw &= 1023) | dw << 16)) | dw << 8)) | dw << 4)) | dw << 2)) << 1) | (xw = 1227133513 & ((xw = 3272356035 & ((xw = 251719695 & ((xw = 4278190335 & ((xw &= 1023) | xw << 16)) | xw << 8)) | xw << 4)) | xw << 2)) << 2
        }, dw.deinterleave3 = function(ww, dw) {
          return (ww = 1023 & ((ww = 4278190335 & ((ww = 251719695 & ((ww = 3272356035 & ((ww = ww >>> dw & 1227133513) | ww >>> 2)) | ww >>> 4)) | ww >>> 8)) | ww >>> 16)) << 22 >> 22
        }, dw.nextCombination = function(ww) {
          var dw = ww | ww - 1;
          return dw + 1 | (~dw & -~dw) - 1 >>> xw(ww) + 1
        }
      },
      792: ww => {
        function dw(ww) {
          var dw = new Error("Cannot find module '" + ww + "'");
          throw dw.code = "MODULE_NOT_FOUND", dw
        }
        dw.keys = () => [], dw.resolve = dw, dw.id = 792, ww.exports = dw
      }
    },
    dw = {};

  function xw(sw) {
    var Kw = dw[sw];
    if (void 0 !== Kw) return Kw.exports;
    var ow = dw[sw] = {
      exports: {}
    };
    return ww[sw](ow, ow.exports, xw), ow.exports
  }
  xw.m = ww, xw.n = ww => {
    var dw = ww && ww.__esModule ? () => ww.default : () => ww;
    return xw.d(dw, {
      a: dw
    }), dw
  }, xw.d = (ww, dw) => {
    for (var sw in dw) xw.o(dw, sw) && !xw.o(ww, sw) && Object.defineProperty(ww, sw, {
      enumerable: !0,
      get: dw[sw]
    })
  }, xw.f = {}, xw.e = ww => Promise.all(Object.keys(xw.f).reduce(((dw, sw) => (xw.f[sw](ww, dw), dw)), [])), xw.u = ww => "static/js/damc28." + (97 === ww ? "worldgenTables" : ww) + "." + {
    97: "93ebcbde",
    101: "b51a155d",
    102: "8a9a0aea",
    103: "ab5f6287",
    104: "3f5fee09",
    105: "ac89d0fd"
  } [ww] + ".chunk.js", xw.miniCssF = ww => {}, xw.o = (ww, dw) => Object.prototype.hasOwnProperty.call(ww, dw), xw.r = ww => {
    "undefined" !== typeof Symbol && Symbol.toStringTag && Object.defineProperty(ww, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty(ww, "__esModule", {
      value: !0
    })
  }, xw.j = 98, xw.p = "/", (() => {
    var ww = xw.u,
      dw = xw.e,
      sw = {},
      Kw = {};
    xw.u = function(dw) {
      return ww(dw) + (sw.hasOwnProperty(dw) ? "?" + sw[dw] : "")
    }, xw.e = function(ow) {
      return dw(ow).catch((function(dw) {
        var vw = Kw.hasOwnProperty(ow) ? Kw[ow] : 4;
        if (vw < 1) {
          var Ow = ww(ow);
          if (dw.message = "Loading chunk " + ow + " failed after 4 retries.\n(" + Ow + ")", dw.request = Ow, sw[ow] = "cache-bust=" + Date.now(), setTimeout((function() {
              delete Kw[ow]
            }), 0), "CSS_CHUNK_LOAD_FAILED" === dw.code) {
            var Ww = xw.miniCssF(ow);
            dw.message = dw.message.replace("Loading chunk", "Loading CSS chunk").replace(Ow, Ww), dw.request = Ww, "function" === typeof reportError ? reportError(dw) : console.error(dw);
            var Sw = [];
            return xw.f.j(ow, Sw), Promise.all(Sw)
          }
          throw dw
        }
        return new Promise((function(ww) {
          var dw = 4 - vw + 1;
          setTimeout((function() {
            var dw = "cache-bust=" + Date.now();
            sw[ow] = dw, Kw[ow] = vw - 1, ww(xw.e(ow))
          }), function(ww) {
            return 500 * Math.pow(2, ww)
          }(dw))
        }))
      }))
    }
  })(), (() => {
    var ww = {
        98: 0
      },
      dw = dw => {
        var sw, Kw, ow = dw.ids,
          vw = dw.modules,
          Ow = dw.runtime,
          Ww = 0;
        for (sw in vw) xw.o(vw, sw) && (xw.m[sw] = vw[sw]);
        for (Ow && Ow(xw); Ww < ow.length; Ww++) Kw = ow[Ww], xw.o(ww, Kw) && ww[Kw] && ww[Kw][0](), ww[ow[Ww]] = 0
      };
    xw.f.j = (sw, Kw) => {
      var ow = xw.o(ww, sw) ? ww[sw] : void 0;
      if (0 !== ow)
        if (ow) Kw.push(ow[1]);
        else {
          var vw = import("../../" + xw.u(sw)).then(dw, (dw => {
            throw 0 !== ww[sw] && (ww[sw] = void 0), dw
          }));
          vw = Promise.race([vw, new Promise((dw => ow = ww[sw] = [dw]))]);
          Kw.push(ow[1] = vw)
        }
    }
  })();
  var sw = {};

  function Kw(ww, dw, xw) {
    dw in ww || Object.defineProperty(ww, dw, {
      value: xw,
      writable: !0,
      configurable: !0
    })
  }

  function ow(ww) {
    const dw = Math.trunc(ww) || 0,
      xw = dw < 0 ? this.length + dw : dw;
    return xw < 0 || xw >= this.length ? void 0 : this[xw]
  }

  function vw(ww, dw) {
    for (let xw = this.length - 1; xw >= 0; xw--)
      if (ww.call(dw, this[xw], xw, this)) return xw;
    return -1
  }

  function Ow(ww, dw) {
    const xw = vw.call(this, ww, dw);
    return -1 === xw ? void 0 : this[xw]
  }
  xw.r(sw), xw.d(sw, {
    wm: () => bw,
    dm: () => mw,
    xm: () => Ld,
    md: () => Dw,
    default: () => Bd,
    initSync: () => Xd,
    td: () => Yw,
    sm: () => tw,
    Km: () => Mw,
    om: () => nw,
    Om: () => Vw,
    Wm: () => Iw,
    Sm: () => Nw,
    Cm: () => Pw,
    Hm: () => yw,
    bm: () => Ew,
    Dm: () => fw,
    Ym: () => Jw,
    tm: () => pw,
    Mm: () => Tw,
    nm: () => Uw,
    Vm: () => iw,
    Im: () => aw,
    Nm: () => Aw,
    Pm: () => jw,
    ym: () => hw,
    Em: () => qw,
    fm: () => uw,
    Jm: () => rw,
    pm: () => lw,
    Tm: () => kw,
    Um: () => Qw,
    im: () => Rw,
    am: () => zw,
    Am: () => ew,
    jm: () => Gw,
    hm: () => Fw,
    qm: () => Zw,
    um: () => Xw,
    rm: () => Bw,
    lm: () => Lw,
    km: () => gw,
    Qm: () => wd,
    Rm: () => dd,
    zm: () => xd,
    Gm: () => sd,
    Fm: () => Kd,
    Zm: () => od,
    Xm: () => vd,
    Bm: () => Od,
    Lm: () => Wd,
    gm: () => Sd,
    wD: () => Cd,
    dD: () => Hd,
    xD: () => bd,
    sD: () => md
  }), Kw(Object, "hasOwn", ((ww, dw) => Object.prototype.hasOwnProperty.call(ww, dw)));
  const Ww = Object.getPrototypeOf(Uint8Array.prototype);
  for (const dK of [Array.prototype, Ww]) Kw(dK, "at", ow), Kw(dK, "findLast", Ow), Kw(dK, "findLastIndex", vw);
  Kw(String.prototype, "at", ow), Kw(String.prototype, "toWellFormed", (function() {
    return String(this).replace(/[\uD800-\uDFFF]/gu, "\ufffd")
  }));
  var Sw = xw(66388),
    Cw = xw.n(Sw);

  function Hw(ww, dw, xw) {
    const sw = function(ww) {
      return ww instanceof WebAssembly.RuntimeError ? /unreachable/i.test(ww.message) ? "unreachable" : /out of bounds/i.test(ww.message) ? "out_of_bounds" : "runtime_error" : (ww instanceof RangeError || ww instanceof Error && "InternalError" === ww.name) && /call stack|recursion/i.test(ww.message) ? "stack_overflow" : "js_error"
    }(ww);
    if ("unreachable" !== sw) return {
      kind: sw,
      panic: null,
      refusedBytes: 0
    };
    const Kw = dw(),
      ow = xw();
    return {
      kind: sw,
      panic: ow > 0 ? null : Kw,
      refusedBytes: ow
    }
  }
  class bw {
    __destroy_into_raw() {
      this.__wbg_generation !== Yd && cd("wm");
      const ww = this.__wbg_ptr;
      return this.__wbg_ptr = 0, Md.unregister(this), ww
    }
    free() {
      if (this.__wbg_generation !== Yd) return void(this.__wbg_ptr = 0);
      const ww = this.__destroy_into_raw();
      Gd.fkIP(ww, 0)
    }
    encode(ww) {
      this.__wbg_generation !== Yd && cd("wm");
      const dw = qd(ww, Gd.plph, Gd.dHSN),
        xw = Fd;
      Gd.aR9B(this.__wbg_ptr, dw, xw)
    }
    OD(ww) {
      this.__wbg_generation !== Yd && cd("wm");
      const dw = qd(ww, Gd.plph, Gd.dHSN),
        xw = Fd;
      Gd.TGaq(this.__wbg_ptr, dw, xw)
    }
    WD() {
      this.__wbg_generation !== Yd && cd("wm");
      return Gd.bbNW(this.__wbg_ptr) >>> 0
    }
    constructor() {
      const ww = Gd.MyTd();
      return this.__wbg_ptr = ww, this.__wbg_generation = Yd, Md.register(this, this.__wbg_ptr, this), this
    }
    HD() {
      this.__wbg_generation !== Yd && cd("wm");
      return Gd.Z4RE(this.__wbg_ptr) >>> 0
    }
    bD() {
      this.__wbg_generation !== Yd && cd("wm");
      return Gd.f9eW(this.__wbg_ptr) >>> 0
    }
    vD() {
      this.__wbg_generation !== Yd && cd("wm");
      return Gd.GgDn(this.__wbg_ptr) >>> 0
    }
  }
  Symbol.dispose && (bw.prototype[Symbol.dispose] = bw.prototype.free);
  class mw {
    __destroy_into_raw() {
      this.__wbg_generation !== Yd && cd("dm");
      const ww = this.__wbg_ptr;
      return this.__wbg_ptr = 0, nd.unregister(this), ww
    }
    free() {
      if (this.__wbg_generation !== Yd) return void(this.__wbg_ptr = 0);
      const ww = this.__destroy_into_raw();
      Gd.IFnz(ww, 0)
    }
    init(ww) {
      this.__wbg_generation !== Yd && cd("dm");
      return Gd.TPBF(this.__wbg_ptr, ww) >>> 0
    }
    mD(ww) {
      this.__wbg_generation !== Yd && cd("dm");
      return Gd.LmpL(this.__wbg_ptr, ww) >>> 0
    }
    constructor(ww) {
      const dw = Gd.Z9rm(void 0 === (xw = ww) || null === xw ? Number.MAX_SAFE_INTEGER : ww >>> 0);
      var xw;
      return this.__wbg_ptr = dw, this.__wbg_generation = Yd, nd.register(this, this.__wbg_ptr, this), this
    }
    DD() {
      this.__wbg_generation !== Yd && cd("dm");
      return Gd.rpZ3(this.__wbg_ptr) >>> 0
    }
    YD() {
      this.__wbg_generation !== Yd && cd("dm");
      return Gd.XjZJ(this.__wbg_ptr) >>> 0
    }
    run(ww) {
      this.__wbg_generation !== Yd && cd("dm");
      return Gd.Pw7z(this.__wbg_ptr, ww) >>> 0
    }
  }

  function Dw(ww, dw) {
    const xw = qd(ww, Gd.plph, Gd.dHSN),
      sw = Fd,
      Kw = Gd.AD5d(xw, sw, dw);
    if (Kw[1]) throw rd(Kw[0])
  }

  function Yw() {
    Gd.FIzb()
  }

  function tw() {
    return Gd.qm4G() >>> 0
  }

  function Mw(ww) {
    return 0 !== Gd.iQeP(ww)
  }

  function nw(ww) {
    return 0 !== Gd.Fyvp(ww)
  }

  function Vw(ww) {
    Gd.X0tq(ww)
  }

  function Iw() {
    return Gd.wnrG() >>> 0
  }

  function Nw() {
    return Gd.B8cJ() >>> 0
  }

  function Pw() {
    return 0 !== Gd.Xd1v()
  }

  function yw() {
    return Gd.ANTn() >>> 0
  }

  function Ew() {
    let ww, dw;
    try {
      const xw = Gd.mnXG();
      return ww = xw[0], dw = xw[1], yd(xw[0], xw[1])
    } finally {
      Gd.UsEu(ww, dw, 1)
    }
  }

  function fw(ww) {
    Gd.mB1J(Vd(ww))
  }

  function Jw(ww) {
    const dw = Ad(ww, Gd.plph),
      xw = Fd;
    return Gd.EIus(dw, xw) >>> 0
  }

  function pw(ww, dw, xw) {
    return Gd.upNt(ww, dw, xw) >>> 0
  }

  function Tw() {
    return Gd.qfMY() >>> 0
  }

  function Uw(ww, dw, xw, sw, Kw) {
    return Gd.RPUx(ww, dw, xw, sw, Kw) >>> 0
  }

  function iw() {
    return Gd.uCha() >>> 0
  }

  function aw() {
    return Gd.gxw9() >>> 0
  }

  function Aw(ww, dw, xw, sw, Kw) {
    const ow = jd(Kw, Gd.plph),
      vw = Fd;
    return Gd.ZfER(ww, dw, xw, sw, ow, vw) >>> 0
  }

  function jw(ww, dw, xw, sw, Kw, ow, vw, Ow) {
    return Gd.bcAI(ww, dw, xw, sw, Kw, ow, vw, Ow) >>> 0
  }

  function hw() {
    return Gd.LkU8() >>> 0
  }

  function qw() {
    return Gd.h50j() >>> 0
  }

  function uw(ww, dw) {
    const xw = hd(ww, Gd.plph),
      sw = Fd,
      Kw = Ad(dw, Gd.plph),
      ow = Fd;
    return Gd.GSYF(xw, sw, Kw, ow) >>> 0
  }

  function rw() {
    return Gd.Xjhw() >>> 0
  }

  function lw(ww, dw, xw, sw, Kw, ow) {
    return Gd.QKqy(ww, dw, xw, sw, Kw, ow) >>> 0
  }

  function kw(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw, Hw, bw, mw, Dw, Yw, tw, Mw, nw, Vw, Iw) {
    const Nw = Ad(sw, Gd.plph),
      Pw = Fd,
      yw = Ad(Kw, Gd.plph),
      Ew = Fd,
      fw = Ad(ow, Gd.plph),
      Jw = Fd,
      pw = Ad(vw, Gd.plph),
      Tw = Fd,
      Uw = jd(Ow, Gd.plph),
      iw = Fd,
      aw = hd(Ww, Gd.plph),
      Aw = Fd,
      jw = jd(Sw, Gd.plph),
      hw = Fd,
      qw = jd(Cw, Gd.plph),
      uw = Fd,
      rw = jd(Hw, Gd.plph),
      lw = Fd,
      kw = jd(bw, Gd.plph),
      Qw = Fd,
      Rw = jd(mw, Gd.plph),
      zw = Fd,
      ew = jd(Yw, Gd.plph),
      Gw = Fd;
    return Gd.C6DP(ww, dw, xw, Nw, Pw, yw, Ew, fw, Jw, pw, Tw, Uw, iw, aw, Aw, jw, hw, qw, uw, rw, lw, kw, Qw, Rw, zw, Dw, ew, Gw, tw, Mw, nw, Vw, Iw) >>> 0
  }

  function Qw(ww, dw, xw) {
    const sw = Ad(dw, Gd.plph),
      Kw = Fd,
      ow = Ad(xw, Gd.plph),
      vw = Fd;
    return Gd.boBj(ww, sw, Kw, ow, vw)
  }

  function Rw() {
    return Gd.K7Zf() >>> 0
  }

  function zw(ww, dw, xw, sw, Kw) {
    const ow = function(ww, dw) {
        const xw = dw(1 * ww.length, 1) >>> 0;
        return pd().set(ww, xw / 1), Fd = ww.length, xw
      }(sw, Gd.plph),
      vw = Fd,
      Ow = jd(Kw, Gd.plph),
      Ww = Fd;
    return Gd.biPK(ww, dw, xw, ow, vw, Ow, Ww)
  }

  function ew(ww, dw, xw, sw, Kw) {
    const ow = jd(ww, Gd.plph),
      vw = Fd,
      Ow = jd(dw, Gd.plph),
      Ww = Fd,
      Sw = jd(xw, Gd.plph),
      Cw = Fd,
      Hw = jd(sw, Gd.plph),
      bw = Fd,
      mw = jd(Kw, Gd.plph),
      Dw = Fd;
    Gd.H5zv(ow, vw, Ow, Ww, Sw, Cw, Hw, bw, mw, Dw)
  }

  function Gw(ww, dw, xw, sw) {
    Gd.vVUC(ww, dw, xw, sw)
  }

  function Fw(ww, dw) {
    const xw = hd(ww, Gd.plph),
      sw = Fd,
      Kw = Ad(dw, Gd.plph),
      ow = Fd;
    return Gd.QPPj(xw, sw, Kw, ow) >>> 0
  }

  function Zw(ww, dw, xw, sw, Kw) {
    return Gd.Axdf(ww, dw, xw, sw, Kw) >>> 0
  }

  function Xw() {
    return Gd.rBod() >>> 0
  }

  function Bw(ww, dw, xw, sw) {
    const Kw = Ad(ww, Gd.plph),
      ow = Fd,
      vw = jd(dw, Gd.plph),
      Ow = Fd,
      Ww = hd(xw, Gd.plph),
      Sw = Fd,
      Cw = hd(sw, Gd.plph),
      Hw = Fd;
    return Gd.U6ac(Kw, ow, vw, Ow, Ww, Sw, Cw, Hw) >>> 0
  }

  function Lw(ww, dw, xw, sw, Kw, ow, vw) {
    const Ow = Ad(ww, Gd.plph),
      Ww = Fd,
      Sw = jd(dw, Gd.plph),
      Cw = Fd,
      Hw = hd(xw, Gd.plph),
      bw = Fd,
      mw = hd(sw, Gd.plph),
      Dw = Fd,
      Yw = hd(Kw, Gd.plph),
      tw = Fd;
    return Gd.hHDD(Ow, Ww, Sw, Cw, Hw, bw, mw, Dw, Yw, tw, ow, vw) >>> 0
  }

  function gw(ww, dw, xw) {
    return Gd.KTcw(ww, dw, xw)
  }

  function wd() {
    Gd.zjPv()
  }

  function dd(ww, dw, xw, sw, Kw) {
    const ow = Ad(ww, Gd.plph),
      vw = Fd,
      Ow = Gd.I2bQ(ow, vw, dw, xw, sw, Kw);
    let Ww;
    return 0 !== Ow[0] && (Ww = Id(Ow[0], Ow[1]).slice(), Gd.UsEu(Ow[0], 8 * Ow[1], 8)), Ww
  }

  function xd(ww, dw, xw, sw, Kw, ow, vw) {
    try {
      const Ow = Ad(ww, Gd.plph),
        Ww = Fd,
        Sw = Gd.YgCI(Ow, Ww, dw, xw, sw, Kw, ow, function(ww) {
          if (1 == ud) throw new Error("out of js stack");
          return Ud[--ud] = ww, ud
        }(vw));
      let Cw;
      return 0 !== Sw[0] && (Cw = Id(Sw[0], Sw[1]).slice(), Gd.UsEu(Sw[0], 8 * Sw[1], 8)), Cw
    } finally {
      Ud[ud++] = void 0
    }
  }

  function sd(ww, dw, xw, sw, Kw, ow, vw) {
    const Ow = hd(ww, Gd.plph),
      Ww = Fd,
      Sw = Ad(dw, Gd.plph),
      Cw = Fd,
      Hw = hd(sw, Gd.plph),
      bw = Fd,
      mw = Ad(Kw, Gd.plph),
      Dw = Fd,
      Yw = hd(ow, Gd.plph),
      tw = Fd,
      Mw = Ad(vw, Gd.plph),
      nw = Fd;
    return Gd.xodF(Ow, Ww, Sw, Cw, xw, Hw, bw, mw, Dw, Yw, tw, Mw, nw) >>> 0
  }

  function Kd() {
    return Gd.wBC2() >>> 0
  }

  function od() {
    return Gd.uLSN() >>> 0
  }

  function vd(ww, dw, xw, sw, Kw, ow) {
    return Gd.OayI(ww, dw, xw, sw, Kw, ow) >>> 0
  }

  function Od(ww, dw, xw, sw, Kw, ow, vw, Ow) {
    return Gd.ElUn(ww, dw, xw, sw, Kw, ow, vw, Ow) >>> 0
  }

  function Wd() {
    return Gd.XfkF() >>> 0
  }

  function Sd() {
    return Gd.MxIR() >>> 0
  }

  function Cd() {
    return Gd.Qntj() >>> 0
  }

  function Hd() {
    return Gd.sx3V() >>> 0
  }

  function bd(ww, dw, xw, sw) {
    return Gd.qsqb(ww, dw, xw, sw) >>> 0
  }

  function md() {
    return Gd.iH7C() >>> 0
  }

  function Dd() {
    return {
      __proto__: null,
      sC1e: {
        __proto__: null,
        Xxbq: function(ww, dw) {
          return Vd(Error(yd(ww, dw)))
        },
        ud4j: function(ww, dw) {
          throw new Error(yd(ww, dw))
        },
        hekC: function(ww, dw, xw, sw) {
          return Td(ww).call(Td(dw), xw, sw)
        },
        DJSh: function(ww) {
          Td(ww).call()
        },
        ecKv: function(ww, dw) {
          console.error(yd(ww, dw))
        },
        gVQF: function(ww) {
          rd(ww)
        }
      }
    }
  }
  Symbol.dispose && (mw.prototype[Symbol.dispose] = mw.prototype.free);
  let Yd = 0;

  function td(ww) {
    if ("undefined" === typeof FinalizationRegistry) return {
      register: () => {},
      unregister: () => {}
    };
    const dw = Yd;
    return new FinalizationRegistry((xw => {
      dw === Yd && void 0 !== Gd && ww(xw)
    }))
  }

  function cd(ww) {
    throw new Error(`@bloxd/wasm: bloxd_wasm_workers's ${ww} was used after its instance was recycled (__wbg_reset)`)
  }
  let Md = td((ww => Gd.fkIP(ww, 1))),
    nd = td((ww => Gd.IFnz(ww, 1)));

  function Vd(ww) {
    id === Ud.length && Ud.push(Ud.length + 1);
    const dw = id;
    return id = Ud[dw], Ud[dw] = ww, dw
  }

  function Id(ww, dw) {
    return ww >>>= 0, Pd().subarray(ww / 8, ww / 8 + dw)
  }
  let Nd = null;

  function Pd() {
    return null !== Nd && 0 !== Nd.byteLength || (Nd = new Float64Array(Gd.memory.buffer)), Nd
  }

  function yd(ww, dw) {
    return function(ww, dw) {
      Qd += dw, Qd >= kd && (ld = new TextDecoder("utf-8", {
        ignoreBOM: !0,
        fatal: !0
      }), ld.decode(), Qd = dw);
      return ld.decode(pd().subarray(ww, ww + dw))
    }(ww >>> 0, dw)
  }
  let Ed = null;
  let fd = null;
  let Jd = null;

  function pd() {
    return null !== Jd && 0 !== Jd.byteLength || (Jd = new Uint8Array(Gd.memory.buffer)), Jd
  }

  function Td(ww) {
    return Ud[ww]
  }
  let Ud = new Array(1024).fill(void 0);
  Ud.push(void 0, null, !0, !1);
  let id = Ud.length;

  function Ad(ww, dw) {
    const xw = dw(2 * ww.length, 2) >>> 0;
    return (null !== Ed && 0 !== Ed.byteLength || (Ed = new Uint16Array(Gd.memory.buffer)), Ed).set(ww, xw / 2), Fd = ww.length, xw
  }

  function jd(ww, dw) {
    const xw = dw(4 * ww.length, 4) >>> 0;
    return (null !== fd && 0 !== fd.byteLength || (fd = new Uint32Array(Gd.memory.buffer)), fd).set(ww, xw / 4), Fd = ww.length, xw
  }

  function hd(ww, dw) {
    const xw = dw(8 * ww.length, 8) >>> 0;
    return Pd().set(ww, xw / 8), Fd = ww.length, xw
  }

  function qd(ww, dw, xw) {
    if (void 0 === xw) {
      const xw = Rd.encode(ww),
        sw = dw(xw.length, 1) >>> 0;
      return pd().subarray(sw, sw + xw.length).set(xw), Fd = xw.length, sw
    }
    let sw = ww.length,
      Kw = dw(sw, 1) >>> 0;
    const ow = pd();
    let vw = 0;
    for (; vw < sw; vw++) {
      const dw = ww.charCodeAt(vw);
      if (dw > 127) break;
      ow[Kw + vw] = dw
    }
    if (vw !== sw) {
      0 !== vw && (ww = ww.slice(vw)), Kw = xw(Kw, sw, sw = vw + 3 * ww.length, 1) >>> 0;
      const dw = pd().subarray(Kw + vw, Kw + sw);
      vw += Rd.encodeInto(ww, dw).written, Kw = xw(Kw, sw, vw, 1) >>> 0
    }
    return Fd = vw, Kw
  }
  let ud = 1024;

  function rd(ww) {
    const dw = Td(ww);
    return function(ww) {
      ww < 1028 || (Ud[ww] = id, id = ww)
    }(ww), dw
  }
  let ld = new TextDecoder("utf-8", {
    ignoreBOM: !0,
    fatal: !0
  });
  ld.decode();
  const kd = 2146435072;
  let Qd = 0;
  const Rd = new TextEncoder;
  "encodeInto" in Rd || (Rd.encodeInto = function(ww, dw) {
    const xw = Rd.encode(ww);
    return dw.set(xw), {
      read: ww.length,
      written: xw.length
    }
  });
  let zd, ed, Gd, Fd = 0;

  function Zd(ww, dw) {
    return ed = ww, Gd = ww.exports, zd = dw, Nd = null, Ed = null, fd = null, Jd = null, Gd.eevT(), Gd
  }

  function Xd(ww) {
    if (void 0 !== Gd) return Gd;
    void 0 !== ww && (Object.getPrototypeOf(ww) === Object.prototype ? ({
      module: ww
    } = ww) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
    const dw = Dd();
    ww instanceof WebAssembly.Module || (ww = new WebAssembly.Module(ww));
    return Zd(new WebAssembly.Instance(ww, dw), ww)
  }
  async function Bd(ww) {
    if (void 0 !== Gd) return Gd;
    void 0 !== ww && (Object.getPrototypeOf(ww) === Object.prototype ? ({
      module_or_path: ww
    } = ww) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
    const dw = Dd();
    ("string" === typeof ww || "function" === typeof Request && ww instanceof Request || "function" === typeof URL && ww instanceof URL) && (ww = fetch(ww));
    const {
      instance: xw,
      module: sw
    } = await async function(ww, dw) {
      if ("function" === typeof Response && ww instanceof Response) {
        if (!ww.ok) throw new Error(`failed to fetch Wasm: ${ww.status} ${ww.statusText} fetching '${ww.url}'`);
        if ("function" === typeof WebAssembly.instantiateStreaming) try {
          return await WebAssembly.instantiateStreaming(ww, dw)
        } catch (xw) {
          if (! function(ww) {
              switch (ww) {
                case "basic":
                case "cors":
                case "default":
                  return !0
              }
              return !1
            }(ww.type) || "application/wasm" === ww.headers.get("Content-Type")) throw xw;
          console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", xw)
        }
        const sw = await ww.arrayBuffer();
        return await WebAssembly.instantiate(sw, dw)
      } {
        const xw = await WebAssembly.instantiate(ww, dw);
        return xw instanceof WebAssembly.Instance ? {
          instance: xw,
          module: ww
        } : xw
      }
    }(await ww, dw);
    return Zd(xw, sw)
  }

  function Ld() {
    Gd = void 0, ed = void 0, Nd = null, Ed = null, fd = null, Jd = null, Ud = new Array(1024).fill(void 0), Ud.push(void 0, null, !0, !1), id = Ud.length, Yd++, Md = td((ww => Gd.fkIP(ww, 1))), nd = td((ww => Gd.IFnz(ww, 1)))
  }
  class gd extends Error {
    retryable;
    constructor(ww, dw, xw) {
      super(ww, xw), this.retryable = dw
    }
  }
  class wx extends gd {
    linkAlive;
    constructor(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      super(ww, dw), this.linkAlive = xw
    }
  }
  class dx extends Error {}
  globalThis.crypto, globalThis.isSecureContext, Reflect.apply, Object.defineProperty, "undefined" === typeof Response || Response.prototype.arrayBuffer, Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get, "undefined" === typeof Response || Response.prototype.clone, "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "body"), "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "type"), "undefined" === typeof ReadableStream || ReadableStream.prototype.getReader, "undefined" === typeof ReadableStreamDefaultReader || ReadableStreamDefaultReader.prototype.read, Uint8Array.prototype.set, "undefined" === typeof fetch || fetch, "undefined" === typeof WebAssembly || WebAssembly, Array.from({
    length: 256
  }, ((ww, dw) => dw.toString(16).padStart(2, "0"))), new Set;
  let xx = "unloaded",
    sx = null,
    Kx = null,
    ox = !1,
    vx = null,
    Ox = null;
  const Wx = new Set;
  new Set;
  let Sx = null,
    Cx = null,
    Hx = null,
    bx = !1,
    mx = 0;

  function Dx() {
    return "ready" === xx
  }

  function Yx() {
    return xx
  }

  function tx() {
    return null === sx ? "not failed" : `${sx}: ${(ww=Kx)instanceof Error?`${ww.name}: ${ww.message}`:String(ww)}`;
    var ww
  }

  function cx() {
    if (!Dx()) throw new Error(`Bloxd wasm is not ready (${Yx()}): check isBloxdWasmReady() first`);
    return Sx
  }

  function Mx() {
    return Hx
  }

  function nx() {
    if (!Ox || 0 === mx) return 0;
    const ww = new Uint32Array(Ox.buffer, mx, 1),
      dw = ww[0] ?? 0;
    return ww[0] = 0, dw
  }

  function Vx() {
    if (!Ox) throw new Error("Bloxd wasm has not been instantiated");
    return Ox
  }

  function Ix(ww, dw) {
    let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    if (Nx()) {
      let Kw;
      try {
        Kw = ww()
      } catch (sw) {
        return yx(sw, function(ww) {
          return ww instanceof dx ? "integrity" : ww instanceof wx ? "timeout" : ww instanceof gd ? "fetch" : "compile"
        }(sw)), !1
      }
      try {
        Px(xw, dw, Kw, dw.initSync({
          module: Kw
        }))
      } catch (sw) {
        yx(sw, "instantiate")
      }
    }
    return Dx()
  }

  function Nx() {
    return "unloaded" === xx && (xx = "loading", !0)
  }

  function Px(ww, dw, xw, sw) {
    Cx = ww, Sx = dw, vx = xw, Ox = sw.memory;
    const {
      Hm: Kw
    } = dw;
    mx = "function" === typeof Kw ? Kw() : 0, xx = "ready",
      function() {
        if (bx) return;
        bx = !0;
        const ww = console.error;
        console.error = function() {
          for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
          const [Kw] = xw;
          "string" === typeof Kw && Kw.startsWith("panicked at") && (Hx = Kw, nx()), ww.apply(console, xw)
        }
      }()
  }

  function yx(ww, dw) {
    xx = "failed", sx = dw, Kx = ww, ox = !1, console.error(`Bloxd wasm failed (${dw}):`, ww);
    const xw = [...Wx];
    Wx.clear();
    for (const sw of xw) Ex(sw)
  }

  function Ex(ww) {
    try {
      ww()
    } catch (dw) {
      console.error("A Bloxd wasm failure listener threw:", dw)
    }
  }

  function fx() {
    return function(ww, dw) {
      if (!Dx()) throw new Error(`Bloxd wasm is not ready (${Yx()}): check isBloxdWasmReady() first`);
      if (Sx !== ww) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${dw}`)
    }(sw, "the workers' module's exports"), sw
  }
  const Jx = ["none", "idle", "now"];

  function px() {
    const ww = () => cx();
    return {
      memoryBytes: () => Vx().buffer.byteLength,
      reserveUpFront: dw => ww().om(dw),
      reserveAhead: dw => ww().Km(dw),
      setCeiling: dw => {
        ww().Om(dw)
      },
      lowWater: () => Jx[ww().sm()] ?? "none",
      stats: () => function(ww) {
        const dw = new Uint32Array(Vx().buffer, ww, 17),
          xw = ww => dw[ww] ?? 0,
          sw = ww => ({
            upFront: xw(ww),
            ahead: xw(ww + 1),
            onDemandInFrame: xw(ww + 2),
            onDemand: xw(ww + 3)
          });
        return {
          memoryBytes: xw(0),
          initialBytes: xw(1),
          liveBytes: xw(2),
          peakLiveBytes: xw(3),
          headroomBytes: xw(4),
          unusedBytes: xw(5),
          ceilingBytes: xw(6),
          reservesRefused: xw(7),
          grows: sw(8),
          grownBytes: sw(12),
          allocationsRefused: xw(16)
        }
      }(ww().Wm()),
      takeBallast: () => ww().Sm(),
      takePressure: () => ww().Cm()
    }
  }

  function Tx(ww, dw, xw) {
    return new ww(Vx().buffer, dw, xw)
  }
  class Ux {
    type;
    ptr;
    length;
    currentView;
    constructor(ww, dw, xw) {
      this.type = ww, this.ptr = dw, this.length = xw, this.currentView = Tx(ww, dw, xw)
    }
    view() {
      return this.currentView.length !== this.length && (this.currentView = Tx(this.type, this.ptr, this.length)), this.currentView
    }
  }
  var ix = xw(66445),
    ax = xw(476);
  const Ax = {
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
    jx = new Set(["plains", "meadowPlains", "snowyPlains", "tallGrassPlains", "desert", "manyCactusDesert", "oasis", "redDesert"]);
  var hx = function(ww) {
    return ww[ww.Other = 0] = "Other", ww[ww.Forest = 1] = "Forest", ww[ww.Open = 2] = "Open", ww
  }(hx || {});

  function qx(ww) {
    return (0, ax.G)(ww) ? hx.Forest : jx.has(ww.key) ? hx.Open : hx.Other
  }
  const ux = Math.ceil((Ax.searchRadius + Ax.surroundingsRadius) / Ax.sampleStep),
    rx = 2 * ux + 1;

  function lx(ww) {
    const dw = Math.floor(ww / Ax.sampleStep),
      xw = [];
    for (let sw = -dw; sw <= dw; sw++)
      for (let Kw = -dw; Kw <= dw; Kw++) {
        const dw = Math.hypot(sw, Kw) * Ax.sampleStep;
        dw <= ww && xw.push({
          i: sw,
          k: Kw,
          OW: dw
        })
      }
    return xw.sort(((ww, dw) => ww.OW - dw.OW))
  }

  function kx(ww) {
    return Int32Array.from(ww, (ww => {
      let {
        i: dw,
        k: xw
      } = ww;
      return dw * rx + xw
    }))
  }
  let Qx = null;

  function Rx() {
    return Qx ??= function() {
      const ww = lx(Ax.maxForestDist);
      return {
        search: lx(Ax.searchRadius),
        surroundings: kx(lx(Ax.surroundingsRadius)),
        build: kx(lx(Ax.buildRadius)),
        nearForest: kx(ww),
        firstFarEnough: ww.findIndex((ww => {
          let {
            OW: dw
          } = ww;
          return dw >= Ax.minForestDist
        }))
      }
    }(), Qx
  }
  class zx {
    constructor(ww, dw, xw) {
      this.biomeAt = ww, this.pointX = dw, this.pointZ = xw, this.lands = new Uint8Array(rx * rx).fill(255), this.offsets = Rx()
    }
    isOpenBesideForest(ww, dw) {
      const xw = ex(ww, dw);
      if (this.landAt(xw) !== hx.Open) return !1;
      const {
        nearForest: sw,
        firstFarEnough: Kw
      } = this.offsets;
      for (let ow = 0; ow < sw.length; ow++)
        if (this.landAt(xw + sw[ow]) === hx.Forest) return ow >= Kw;
      return !1
    }* hasEnoughOfBothSteps(ww, dw) {
      const xw = ex(ww, dw),
        {
          surroundings: sw
        } = this.offsets;
      let Kw = 0,
        ow = 0;
      for (let vw = 0; vw < sw.length; vw++) {
        vw % 64 === 0 && (yield);
        const ww = this.landAt(xw + sw[vw]);
        ww === hx.Forest ? Kw++ : ww === hx.Open && ow++
      }
      return Kw / sw.length >= Ax.minForestShare && ow / sw.length >= Ax.minOpenShare
    }* hasRoomToBuildSteps(ww, dw, xw) {
      const sw = ex(ww, dw),
        {
          build: Kw
        } = this.offsets;
      let ow = 0;
      for (let vw = 0; vw < Kw.length; vw++) this.landAt(sw + Kw[vw]) === hx.Open && (yield, xw(this.worldX(sw + Kw[vw]), this.worldZ(sw + Kw[vw])) && ow++);
      return ow / Kw.length >= Ax.minBuildShare
    }
    landAt(ww) {
      return 255 === this.lands[ww] && (this.lands[ww] = qx(this.biomeAt(this.worldX(ww), this.worldZ(ww)))), this.lands[ww]
    }
    worldX(ww) {
      return this.pointX + (Math.floor(ww / rx) - ux) * Ax.sampleStep
    }
    worldZ(ww) {
      return this.pointZ + (ww % rx - ux) * Ax.sampleStep
    }
  }

  function ex(ww, dw) {
    return (ww + ux) * rx + dw + ux
  }

  function* Gx(ww, dw, xw) {
    if (!(yield* function*(ww, dw, xw) {
        const sw = Ax.searchRadius + Ax.surroundingsRadius;
        let Kw = !1,
          ow = !1;
        for (let vw = -sw; vw <= sw; vw += 30) {
          yield;
          for (let Ow = -sw; Ow <= sw; Ow += 30) {
            const sw = qx(ww(dw + vw, xw + Ow));
            if (Kw ||= sw === hx.Forest, ow ||= sw === hx.Open, Kw && ow) return !0
          }
        }
        return !1
      }(ww, dw, xw))) return null;
    const sw = new zx(ww, dw, xw);
    return yield* function*(ww, dw) {
      const {
        sampleStep: xw,
        groundCheckSpacing: sw,
        maxGroundChecks: Kw
      } = Ax, {
        search: ow
      } = Rx(), vw = [];
      for (let Ow = 0; Ow < ow.length; Ow++) {
        Ow % 8 === 0 && (yield);
        const Ww = ow[Ow];
        if (ww.isOpenBesideForest(Ww.i, Ww.k) && (yield* ww.hasEnoughOfBothSteps(Ww.i, Ww.k)) && !vw.some((ww => {
            let {
              i: dw,
              k: Kw
            } = ww;
            return Math.hypot(Ww.i - dw, Ww.k - Kw) * xw < sw
          }))) {
          if (yield* dw(Ww.i, Ww.k)) return [ww.pointX + Ww.i * xw, ww.pointZ + Ww.k * xw];
          if (vw.push(Ww), vw.length >= Kw) return null
        }
      }
      return null
    }(sw, ((ww, dw) => sw.hasRoomToBuildSteps(ww, dw, (() => !0))))
  }
  var Fx = function(ww) {
    return ww[ww.Water = 1] = "Water", ww[ww.CaveOpening = 2] = "CaveOpening", ww[ww.Occupied = 4] = "Occupied", ww
  }(Fx || {});
  class Zx {
    constructor(ww, dw, sw, Kw, ow, vw, Ow, Ww, Sw) {
      var Cw, Hw, bw;
      let mw = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : {
        ox: !1
      };
      this.defaultGenerator = void 0, this.layerEntries = void 0;
      const {
        ox: Dw
      } = mw, Yw = null !== (Cw = null === Ow || void 0 === Ow ? void 0 : Ow.wx) && void 0 !== Cw ? Cw : null, {
        WorldGenerator: tw
      } = xw(66562), Mw = function(ww, dw, xw) {
        if (null === ww) return null;
        for (const Ow of ww.gd) ds(Ow, xw);
        const sw = ww.terrain;
        if (null === sw) return {
          gd: ww.gd,
          buildBiomes: null
        };
        const Kw = Object.hasOwn(dw, sw.name) ? dw[sw.name] : void 0;
        if (void 0 === Kw) {
          const ww = Object.keys(dw);
          throw new Error(`Custom world-gen terrain "${sw.name}" is not in this generator's catalogue (${ww.length>0?ww.join(", "):"empty"})`)
        }
        const ow = Kw(),
          vw = function(ww, dw) {
            if (!dw.parseOptions) {
              if (null !== ww.Ld) throw new Error(`Custom world-gen terrain "${ww.name}" takes no options`);
              return null
            }
            let xw = null;
            if (null !== ww.Ld) try {
              xw = JSON.parse(ww.Ld)
            } catch (sw) {
              throw new Error(`Custom world-gen terrain "${ww.name}" has invalid optionsJson: ${String(sw)}`, {
                cause: sw
              })
            }
            return dw.parseOptions(xw)
          }(sw, ow);
        return {
          gd: ww.gd,
          buildBiomes: ww => ow.buildBiomes(ww, vw)
        }
      }(null !== (Hw = null === Ow || void 0 === Ow ? void 0 : Ow.Zd) && void 0 !== Hw ? Hw : null, Ww, dw);
      this.defaultGenerator = new tw(ww, dw, sw, Kw, ow, vw, null, Mw, Sw, Dw, Yw);
      const nw = null !== (bw = null === Ow || void 0 === Ow ? void 0 : Ow.layers) && void 0 !== bw ? bw : [];
      ! function(ww, dw) {
        for (const sw of ww) Xx(sw, dw);
        const xw = [...ww].sort(((ww, dw) => ww.bd - dw.bd));
        for (let sw = 1; sw < xw.length; sw++)
          if (xw[sw].bd < xw[sw - 1].Dd) throw new Error(`Custom world-gen layers overlap: [${xw[sw-1].bd}, ${xw[sw-1].Dd}) and [${xw[sw].bd}, ${xw[sw].Dd})`)
      }(nw, dw), this.layerEntries = nw.map((xw => ({
        layer: xw,
        generator: new tw(ww, dw, sw, Kw, ow, vw, xw, null, Sw, Dw, Yw)
      })))
    }
    getChunk(ww, dw, xw, sw) {
      for (const {
          layer: Kw,
          generator: ow
        }
        of this.layerEntries)
        if (xw >= Kw.bd && xw < Kw.Dd) return ow.getChunk(ww, dw, xw - Kw.Yd, sw);
      return this.defaultGenerator.getChunk(ww, dw, xw, sw)
    }
    setCaveFreeStarts(ww) {
      this.defaultGenerator.setCaveFreeStarts(ww);
      for (const {
          generator: dw
        }
        of this.layerEntries) dw.setCaveFreeStarts(ww)
    }
    getBiomeSelector() {
      return this.defaultGenerator.biomeSelector
    }
    getPrefabLootChests(ww, dw, xw, sw, Kw) {
      return this.defaultGenerator.getPrefabLootChests(ww, dw, xw, sw, Kw)
    }
    getGroundColumn(ww, dw) {
      return this.defaultGenerator.getGroundColumn(ww, dw)
    }
    getGroundColumns(ww, dw) {
      return function(ww) {
        const dw = new Int16Array(ax.y * ax.y * 2);
        let xw = 0;
        for (let sw = 0; sw < ax.y; sw++)
          for (let Kw = 0; Kw < ax.y; Kw++) {
            const {
              Yd: ow,
              hasWater: vw,
              hasCaveOpening: Ow,
              isOccupied: Ww
            } = ww(sw, Kw);
            dw[xw++] = ow, dw[xw++] = (vw ? Fx.Water : 0) | (Ow ? Fx.CaveOpening : 0) | (Ww ? Fx.Occupied : 0)
          }
        return dw
      }(((xw, sw) => this.getGroundColumn(ww + xw, dw + sw)))
    }
    getBiomeForestEdge(ww, dw) {
      const xw = Gx(((ww, dw) => this.getBiomeSelector().getBiome(ww, dw).biome), ww, dw);
      for (;;) {
        const ww = xw.next();
        if (!0 === ww.done) return ww.value
      }
    }
    getTreeGenerator() {
      return this.defaultGenerator.treeGenerator
    }
    getOresForChunkColumn(ww, dw) {
      return this.defaultGenerator.getOresForChunkColumn(ww, dw)
    }
  }

  function Xx(ww, dw) {
    if (ww.bd >= ww.Dd) throw new Error(`Custom world-gen layer has minY (${ww.bd}) >= maxY (${ww.Dd})`);
    if (ww.bd % ax.y !== 0 || ww.Dd % ax.y !== 0 || ww.Yd % ax.y !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${ax.y}); got minY=${ww.bd}, maxY=${ww.Dd}, groundY=${ww.Yd}`);
    if (function(ww, dw) {
        if (void 0 === (0, ax.D)(ww.Id, dw)) throw new Error(`Custom world-gen caves lavaPitBlock "${ww.Id}" not found in blockMetadata`);
        if (ww.Nd)
          for (const xw of ww.Nd) Bx(xw, dw)
      }(ww.nd, dw), 0 === ww.ud.length) throw new Error("Custom world-gen layer must have at least one biome");
    let xw = 0;
    for (const sw of ww.ud) ws(sw, dw), xw += sw.frequency;
    if (xw <= 0) throw new Error("Custom world-gen layer biome frequencies must sum to > 0");
    for (const sw of ww.zd) ds(sw, dw)
  }

  function Bx(ww, dw) {
    const {
      blockName: xw,
      yd: sw,
      Ed: Kw,
      fd: ow
    } = ww;
    if (void 0 === (0, ax.D)(xw, dw)) throw new Error(`Custom world-gen cave decoration blockName "${xw}" not found in blockMetadata`);
    if (!sw && !Kw && !ow) throw new Error(`Custom world-gen cave decoration "${xw}" must allow at least one of floor/walls/ceiling anchoring`);
    if (Kw)
      for (const vw of ["meta|rot1|side", "meta|rot2|side", "meta|rot3|side", "meta|rot4|side"]) Lx(xw, vw, dw);
    if (ow && Lx(xw, "meta|rot1|top", dw), gx(ww.Jd, xw, "Jd"), gx(ww.pd, xw, "pd"), !Number.isInteger(ww.Td) || ww.Td < 0) throw new Error(`Custom world-gen cave decoration "${xw}" minPlacements must be a non-negative integer, got ${ww.Td}`);
    if (!(0, ax.J)(ww.Ud) && (gx(ww.Ud.jd, xw, "depthRamp.deepClusterChance"), ww.Ud.hd <= ww.Ud.qd)) throw new Error(`Custom world-gen cave decoration "${xw}" deepY must be strictly smaller than shallowY, but ${ww.Ud.hd} <= ${ww.Ud.qd} `)
  }

  function Lx(ww, dw, xw) {
    const sw = `${ww}|${dw}`;
    if (void 0 === (0, ax.D)(sw, xw)) throw new Error(`Custom world-gen cave decoration "${ww}" is missing directional variant "${sw}" required for wall/ceiling anchoring`)
  }

  function gx(ww, dw, xw) {
    if (ww < 0 || ww > 1) throw new Error(`Custom world-gen cave decoration "${dw}" ${xw} must be in [0, 1], got ${ww}`)
  }

  function ws(ww, dw) {
    if (ww.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${ww.frequency}`);
    if (void 0 === (0, ax.D)(ww.ld, dw)) throw new Error(`Custom world-gen biome topsoilBlock "${ww.ld}" not found in blockMetadata`);
    if (void 0 === (0, ax.D)(ww.kd, dw)) throw new Error(`Custom world-gen biome lowsoilBlock "${ww.kd}" not found in blockMetadata`);
    if (0 === ww.Qd.length) throw new Error("Custom world-gen biome must have at least one stoneType");
    for (const xw of ww.Qd) {
      if (xw.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${xw.frequency}`);
      if (void 0 === (0, ax.D)(xw.blockName, dw)) throw new Error(`Custom world-gen biome stoneType blockName "${xw.blockName}" not found in blockMetadata`)
    }
  }

  function ds(ww, dw) {
    if (void 0 === (0, ax.D)(ww.blockName, dw)) throw new Error(`Custom world-gen ore blockName "${ww.blockName}" not found in blockMetadata`);
    if (ww.radius < 0) throw new Error(`Custom world-gen ore "${ww.blockName}" radius must be >= 0, got ${ww.radius}`);
    if (ww.Gd <= 0) throw new Error(`Custom world-gen ore "${ww.blockName}" minDistBetweenDeposits must be > 0, got ${ww.Gd}`);
    if (ww.bd > ww.Dd) throw new Error(`Custom world-gen ore "${ww.blockName}" minY (${ww.bd}) must be <= maxY (${ww.Dd})`);
    if (ww.Fd < 0 || ww.Fd > 1) throw new Error(`Custom world-gen ore "${ww.blockName}" spawnChance must be in [0, 1], got ${ww.Fd}`)
  }
  class xs {
    constructor() {
      this.numbers = [], this.units = []
    }
    f() {
      for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
      for (const sw of dw) this.numbers.push(sw)
    }
    bool(ww) {
      this.numbers.push(ww ? 1 : 0)
    }
    opt(ww) {
      this.bool(null !== ww), null !== ww && this.f(ww)
    }
    str(ww) {
      this.numbers.push(ww.length);
      for (let dw = 0; dw < ww.length; dw++) this.units.push(ww.charCodeAt(dw))
    }
    octaves(ww) {
      this.numbers.push(ww.seeds.length), ww.seeds.forEach(((dw, xw) => {
        this.str(dw), this.f(ww.amplitudes[xw], ww.frequencies[xw])
      }))
    }
    points(ww) {
      this.str(ww.seed), this.f(ww.gridSize, ww.minDistance, ww.shapeSize)
    }
    jitter(ww) {
      this.str(ww.seed), this.f(ww.gridSize, ww.minDistance)
    }
    OW(ww) {
      this.f(ww.cumulative.length, ...ww.cumulative)
    }
    encoded() {
      return [Float64Array.from(this.numbers), Uint16Array.from(this.units)]
    }
  }
  const ss = new Int32Array(0);

  function Ks(ww, dw) {
    const xw = new Error(dw);
    throw ww(xw), xw
  }

  function os(ww) {
    return dw => {
      try {
        return dw()
      } catch (xw) {
        throw ww(xw), xw
      }
    }
  }

  function vs(ww, dw, xw) {
    let {
      wasmView: sw,
      WasmBufferView: Kw
    } = dw;
    const ow = ww.pm;
    let vw = null;
    const Ow = ww => Ks(xw, `world-gen fill has no fill ${ww}`),
      Ww = os(xw);
    return {
      addFill: dw => {
        const [xw, sw] = function(ww) {
          const dw = new xs;
          dw.f(ww.ud.length);
          for (const xw of ww.ud) "wasteland" in xw ? dw.f(2) : "snow" in xw ? dw.f(1, xw.snow, xw.stone, xw.grass, xw.rockyDirt, xw.dirt) : dw.f(0, xw.topsoil, xw.lowsoil);
          dw.f(ww.nd.length);
          for (const xw of ww.nd) "OW" in xw ? (dw.bool(!0), dw.OW(xw.OW), dw.f(...xw.values)) : (dw.bool(!1), dw.f(xw.block));
          return dw.f(ww.priority.length, ...ww.priority), dw.f(ww.bedrock, ww.dirt, ww.grass), dw.bool(null !== ww.overlays), null !== ww.overlays && function(ww, dw) {
            const {
              trees: xw
            } = dw;
            ww.f(xw.maxHeight, xw.types.length);
            for (const sw of xw.types) ww.bool(null !== sw), null !== sw && (ww.f(sw.trunk, sw.trunkBase, sw.leaves), ww.bool(null !== sw.leavesWithDrop), null !== sw.leavesWithDrop && ww.f(sw.leavesWithDrop), ww.f(sw.canopy));
            for (const {
                bottomOffset: sw,
                topOffset: Kw,
                radius: ow,
                levels: vw
              }
              of xw.canopies) {
              ww.f(sw, Kw, ow);
              for (const dw of vw) ww.bool(null !== dw), null !== dw && ww.f(dw.length, ...dw)
            }
            ww.f(xw.dead, xw.fallenLog, xw.deadWoods.length, ...xw.deadWoods, ...xw.vines), ww.str(dw.seed), ww.jitter(dw.riverbed), ww.f(dw.spanWater, dw.stillWater, dw.sand, dw.clay, dw.chalk)
          }(dw, ww.overlays), dw.encoded()
        }(dw);
        return Ww((() => ww.fm(xw, sw)))
      },
      addSchematic: (dw, xw, sw, Kw, ow) => Ww((() => ww.am(dw, xw, sw, Kw, ow))),
      addLook: (dw, xw, sw) => Ww((() => ww.Um(dw, xw, sw))),
      fillColumn: (dw, xw, sw, Kw, ow) => {
        const vw = Ww((() => {
          var vw, Ow, Ww;
          return ww.Tm(dw, xw, sw, ow.heightmap, ow.biomeIds, ow.stoneIds, ow.nd, ow.zd, ow.Nd, ow.banks, ow.flora, ow.trees, ow.water, ow.lilyPads, ow.hasWater, null !== (vw = ow.prefabs) && void 0 !== vw ? vw : ss, null !== ow.prefabs, ow.minTerrainHeight, ow.maxTerrainHeight, null !== (Ow = null === Kw || void 0 === Kw ? void 0 : Kw.x) && void 0 !== Ow ? Ow : NaN, null !== (Ww = null === Kw || void 0 === Kw ? void 0 : Kw.z) && void 0 !== Ww ? Ww : NaN)
        }));
        return 3 === vw && Ow(dw), vw === ix.p
      },
      fillChunk: (ww, dw, sw, Kw, vw) => {
        let Ww;
        try {
          var Sw, Cw;
          Ww = ow(ww, dw, sw, Kw, null !== (Sw = null === vw || void 0 === vw ? void 0 : vw.x) && void 0 !== Sw ? Sw : NaN, null !== (Cw = null === vw || void 0 === vw ? void 0 : vw.z) && void 0 !== Cw ? Cw : NaN)
        } catch (Hw) {
          throw xw(Hw), Hw
        }
        return 3 === Ww ? Ow(ww) : Ww
      },
      fillOut: () => Ww((() => (vw ??= new Kw(Uint16Array, ww.im(), 32768), vw.view()))),
      fillChests: dw => Ww((() => sw(Int32Array, ww.Jm(), 4 * dw)))
    }
  }

  function Os(ww, dw, xw, sw) {
    let {
      wasmView: Kw
    } = dw;
    const ow = os(xw),
      vw = (ww, dw) => 3 === ww ? Ks(xw, `world-gen has no ${dw}`) : ww;
    return {
      makeChunk: (dw, xw, Kw, Ow, Ww, Sw, Cw) => {
        const Hw = ow((() => {
          var ow, vw;
          return 0 !== Sw.length && sw(Sw), ww.Pm(dw, xw, Kw, Ow, Ww, Sw.length, null !== (ow = null === Cw || void 0 === Cw ? void 0 : Cw.x) && void 0 !== ow ? ow : NaN, null !== (vw = null === Cw || void 0 === Cw ? void 0 : Cw.z) && void 0 !== vw ? vw : NaN)
        }));
        return vw(Hw, `terrain ${dw} or fill ${xw}`)
      },
      chunkPrefabs: () => ow((() => Kw(Float64Array, ww.Em(), ww.ym()).slice())),
      finishChunk: (dw, xw, sw, Kw, Ow) => {
        const Ww = ow((() => ww.Nm(dw, xw, sw, Kw, Ow)));
        return vw(Ww, `fill ${dw}`)
      }
    }
  }

  function Ws(ww, dw) {
    ww.f(dw.multiplier, dw.offset)
  }

  function Ss(ww) {
    const dw = new xs;
    return dw.str(ww.seed),
      function(ww, dw) {
        ww.f(dw.slots, dw.qualities.length);
        for (const xw of dw.qualities) {
          ww.f(xw.categories.length);
          for (const dw of xw.categories) {
            Ws(ww, dw.numItems), ww.OW(dw.OW), ww.f(dw.items.length);
            for (const xw of dw.items) {
              ww.str(xw.name), ww.bool(null !== xw.amount), null !== xw.amount && Ws(ww, xw.amount), ww.bool(null !== xw.mob), null !== xw.mob && ww.str(xw.mob), ww.f(xw.perks.length);
              for (const dw of xw.perks) ww.str(dw)
            }
          }
          ww.f(xw.enchantProbability), ww.str(xw.tier), ww.f(xw.enchantments)
        }
        ww.OW(dw.adjectives), ww.f(dw.adjectiveNames.length);
        for (const xw of dw.adjectiveNames) ww.str(xw);
        ww.str(dw.alphabet)
      }(dw, ww), dw.encoded()
  }
  const Cs = new Float64Array(0),
    Hs = new Uint16Array(0);
  const bs = new WeakMap;

  function ms(ww, dw, xw) {
    var sw;
    const {
      wasmView: Kw,
      WasmBufferView: ow
    } = dw, vw = ww.km, Ow = ww.nm;
    let Ww = null;
    const Sw = () => (Ww ??= {
        heights: new ow(Float64Array, ww.Im(), 2048),
        chunk: new ow(Int16Array, ww.Mm(), 32768),
        column: new ow(Float64Array, ww.Vm(), 32)
      }, Ww),
      Cw = (ww, dw) => 1 === ww || 0 !== ww && Ks(xw, `world-gen caves has no generator ${dw}`);
    let Hw = null;
    const bw = () => (Hw ??= {
        fixed: new ow(Float64Array, ww.gm(), 5 * ix.v),
        heightmap: new ow(Int16Array, ww.wD(), 4096),
        biomeIds: new ow(Int16Array, ww.Fm(), 1024),
        stoneIds: new ow(Int16Array, ww.dD(), 1024),
        nd: new ow(Int16Array, ww.Zm(), 32768),
        column: new ow(Float64Array, ww.Lm(), 6)
      }, Hw),
      mw = (ww, dw) => {
        if (0 === dw.length) return;
        const xw = ww.fixed.view();
        dw.forEach(((ww, dw) => {
          const sw = 5 * dw;
          xw[sw] = ww.bottomLeftX, xw[sw + 1] = ww.bottomLeftZ, xw[sw + 2] = ww.topRightX, xw[sw + 3] = ww.topRightZ, xw[sw + 4] = ww.floorY
        }))
      },
      Dw = ww => Ks(xw, `world-gen terrain has no generator ${ww}`),
      Yw = (ww, dw) => 1 === ww || 3 === ww || 0 === ww ? ww : Dw(dw),
      tw = ww.Bm,
      Mw = ww.xD;
    let nw = null,
      Vw = null;
    const Iw = new TextDecoder,
      Nw = os(xw),
      Pw = ww.Qm,
      yw = null !== (sw = bs.get(Pw)) && void 0 !== sw ? sw : {
        value: 0
      };
    return bs.set(Pw, yw), {
      fill: vs(ww, dw, xw),
      chunk: Os(ww, dw, xw, (ww => {
        mw(bw(), ww)
      })),
      generation: yw,
      reset: () => {
        yw.value++, Nw((() => {
          Pw()
        }))
      },
      addOctaves: (dw, xw, sw) => {
        const [Kw, ow] = Ys(dw);
        return Nw((() => ww.rm(Kw, ow, Float64Array.from(xw), Float64Array.from(sw))))
      },
      addThreshold: (dw, xw, sw, Kw, ow, vw) => {
        const [Ow, Ww] = Ys(dw);
        return Nw((() => ww.lm(Ow, Ww, Float64Array.from(xw), Float64Array.from(sw), Float64Array.from(Kw), ow, vw)))
      },
      octaves: (ww, dw, sw) => {
        let Kw;
        try {
          Kw = vw(ww, dw, sw)
        } catch (ow) {
          throw xw(ow), ow
        }
        return Kw !== Kw && dw - dw === 0 && sw - sw === 0 ? Ks(xw, `world-gen noise has no octaves ${ww}`) : Kw
      },
      poissonCell: (dw, xw, sw, Kw, ow) => {
        var vw;
        const Ow = Ds(dw);
        return null !== (vw = Nw((() => ww.Rm(Ow, xw, sw, Kw, ow)))) && void 0 !== vw ? vw : null
      },
      poissonCellVariable: (dw, xw, sw, Kw, ow, vw, Ow) => {
        const Ww = Ds(dw),
          Sw = {
            threw: !1,
            error: void 0
          },
          Cw = (ww, dw) => {
            try {
              return Ow(ww, dw)
            } catch (xw) {
              return Sw.threw = !0, Sw.error = xw, NaN
            }
          },
          Hw = Nw((() => ww.zm(Ww, xw, sw, Kw, ow, vw, Cw)));
        if (Sw.threw) throw Sw.error;
        return null !== Hw && void 0 !== Hw ? Hw : null
      },
      addCaves: dw => {
        const xw = Ds(dw);
        return Nw((() => ww.Ym(xw)))
      },
      cavesChunk: (dw, xw, sw, Kw) => {
        const ow = Nw((() => (Sw().heights.view().set(Kw), ww.tm(dw, xw, sw))));
        return Cw(ow, dw) ? Sw().chunk.view().slice() : null
      },
      cavesColumn: (ww, dw, sw, Kw, ow) => {
        let vw, Ww;
        try {
          Ww = Sw().column, vw = Ow(ww, dw, sw, Kw, ow)
        } catch (Hw) {
          throw xw(Hw), Hw
        }
        return Cw(vw, ww) ? Ww.view() : null
      },
      addTerrain: (dw, xw, sw, Kw) => {
        const [ow, vw] = function(ww) {
          const dw = new xs;
          dw.str(ww.seed), dw.f(ww.ud.length);
          for (const ow of ww.ud) {
            const {
              height: ww
            } = ow;
            if ("octaves" === ww.kind) dw.f(0), dw.octaves(ww.octaves);
            else if ("wasteland" === ww.kind) {
              const {
                tables: xw
              } = ww;
              dw.f(2, xw.look, xw.heights.length);
              for (const ww of xw.heights) dw.octaves(ww);
              dw.f(xw.canyonCut, xw.outcropChance, xw.lowsoil, xw.strataDepth)
            } else dw.f(1, ww.ridgedAmplitude), dw.octaves(ww.ridged1), dw.octaves(ww.ridged2), dw.octaves(ww.nonRidged);
            dw.f(ow.offsettedHeight), dw.bool(ow.hasScatteredLakes), dw.f(ow.minDistanceFromOrigin, ow.waterKept)
          }
          dw.f(ww.entries.length);
          for (const ow of ww.entries) dw.f(ow.biome, ow.frequency, ow.altEntry, ow.stoneIds.length, ...ow.stoneIds, ...ow.stoneFrequencies, ow.stonesTotalFrequency);
          dw.f(ww.biomesTotalFrequency), dw.points(ww.biomePoints), dw.octaves(ww.biomeOffset), dw.f(ww.biomeOffsetBound), dw.octaves(ww.globalOffset), dw.octaves(ww.perturb), dw.bool(ww.Md);
          const {
            water: xw
          } = ww;
          dw.str(xw.seed), dw.f(xw.gridSize, xw.cellCenterMaxOffset, xw.riverMaxWidth, xw.riverMaxWidthAtFlux, xw.lakeMinRadius, xw.lakeMaxRadius, xw.lakeMaxRadiusAtFlux, xw.noLakeFluxCutoff, xw.widthOffset, xw.needOutsideWaterDist), dw.octaves(xw.lakeRadiusNoise), dw.f(xw.lakeRadiusNoiseAmplitude);
          const sw = ww.scatteredLakes;
          dw.str(sw.seed), dw.points(sw.points), dw.f(sw.minRadius, sw.maxRadius, sw.minGapFromHydrologyWater, sw.needOutsideWaterDist), dw.octaves(sw.lakeRadiusNoise), dw.f(sw.lakeRadiusNoiseAmplitude);
          const {
            wasteland: Kw
          } = ww;
          if (dw.bool(null !== Kw), null !== Kw) {
            dw.f(Kw.salt);
            for (const ww of [Kw.globalHeight, Kw.canyon, Kw.canyonWarp, Kw.canyonMask, Kw.patch, Kw.fine]) dw.octaves(ww);
            dw.f(...Kw.blocks)
          }
          return dw.encoded()
        }(dw), [Ow, Ww] = null === sw ? [Cs, Hs] : function(ww) {
          const dw = new xs;
          dw.str(ww.seed), dw.f(ww.zd.length);
          for (const sw of ww.zd) dw.f(sw.eW, sw.radius, sw.bd, sw.Dd, sw.Fd), dw.jitter(sw.points);
          const {
            Nd: xw
          } = ww;
          dw.jitter(xw.points), dw.f(xw.configs.length);
          for (const sw of xw.configs) {
            dw.f(sw.anchors.length);
            for (const ww of sw.anchors) dw.f(...ww.offset, ww.eW), dw.bool(ww.below);
            dw.f(sw.clusterBoxSize, sw.pd, sw.Td, sw.Jd), dw.bool(null !== sw.ramp), null !== sw.ramp && dw.f(...sw.ramp)
          }
          dw.f(xw.maxHalfBox, xw.air.length);
          for (const sw of xw.air) dw.bool(sw);
          dw.f(ww.floras.length);
          for (const sw of ww.floras) {
            dw.str(sw.seed), dw.f(...sw.chances, ...sw.ids, sw.cactusChance, sw.maxCactusHeight);
            const {
              flowers: ww
            } = sw;
            if (dw.bool(null !== ww), null !== ww) {
              dw.points(ww.points), dw.f(ww.flowers.length);
              for (const xw of ww.flowers) dw.f(xw.patchChance, xw.insidePatchSpawnChance, xw.patchRadius, xw.eW);
              dw.f(ww.maxPatchRadius, ww.totalPatchChance)
            }
          }
          dw.f(ww.ud.length);
          for (const sw of ww.ud) {
            dw.f(sw.topwaterBlock), dw.bool(sw.hasScatteredLakes), dw.f(sw.maxFloraHeight);
            const {
              flora: ww
            } = sw;
            dw.bool("number" !== typeof ww), "number" === typeof ww ? dw.f(ww) : dw.f(ww.salt, ...ww.chances, ww.outcropChance)
          }
          return dw.f(ww.baseFlora, ww.lilyPadId), dw.encoded()
        }(sw), [Sw, Cw] = null === Kw ? [Cs, Hs] : function(ww) {
          const dw = new xs;
          dw.str(ww.seed), dw.f(ww.prefabRadius, ww.Cp.length);
          for (const xw of ww.Cp) dw.f(xw.prefabType, xw.density), dw.jitter(xw.points);
          dw.OW(ww.rotation), dw.OW(ww.mirror), dw.f(ww.rotationValues.length, ...ww.rotationValues), dw.f(ww.mirrorValues.length);
          for (const xw of ww.mirrorValues) dw.bool(xw);
          dw.f(ww.prefabs.length);
          for (const xw of ww.prefabs) {
            dw.f(...xw.dims), dw.bool(xw.centreGrounding), dw.f(xw.groundingPoints.length);
            for (const ww of xw.groundingPoints) dw.f(...ww);
            dw.f(xw.groundingRadius), dw.bool(null !== xw.underground), null !== xw.underground && dw.f(...xw.underground), dw.f(xw.yOffset), dw.bool(xw.transformations), dw.f(xw.clearingRadiusSq);
            for (const ww of [xw.chests, xw.spawners]) {
              dw.f(ww.length);
              for (const xw of ww) dw.f(...xw.local), dw.OW(xw.OW)
            }
          }
          dw.f(ww.ud.length);
          for (const xw of ww.ud) {
            for (const ww of xw.tables) dw.bool(null !== ww), null !== ww && (dw.f(ww.density), dw.OW(ww.OW), dw.f(ww.prefabs.length, ...ww.prefabs));
            dw.opt(xw.lakeEdgeMax), dw.opt(xw.maxRelief), dw.bool(xw.clearsSinkholes), dw.opt(xw.treeMinDist), dw.f(xw.densityDist, xw.treeChances.length);
            for (const ww of xw.treeChances) dw.f(...ww);
            dw.f(xw.totalTreeChance)
          }
          dw.points(ww.treePoints), dw.f(ww.treeMin, ww.treeMax, ww.maxTreeRadius, ww.treeInfos.length);
          for (const xw of ww.treeInfos) dw.f(xw.minHeight, xw.maxHeight, xw.vineProbability);
          return dw.f(ww.fallenLogType), dw.encoded()
        }(Kw);
        return Nw((() => ww.Gm(ow, vw, null !== xw && void 0 !== xw ? xw : 4294967295, Ow, Ww, Sw, Cw)))
      },
      terrainChunk: (dw, xw, sw, Kw, ow) => {
        const vw = Nw(bw),
          Ow = Nw((() => {
            var Ow, Ww;
            return mw(vw, Kw), ww.Xm(dw, xw, sw, Kw.length, null !== (Ow = null === ow || void 0 === ow ? void 0 : ow.x) && void 0 !== Ow ? Ow : NaN, null !== (Ww = null === ow || void 0 === ow ? void 0 : ow.z) && void 0 !== Ww ? Ww : NaN)
          }));
        return 0 === Yw(Ow, dw) ? null : {
          heightmap: vw.heightmap.view(),
          biomeIds: vw.biomeIds.view(),
          stoneIds: vw.stoneIds.view(),
          nd: 1 === Ow ? vw.nd.view() : null
        }
      },
      terrainColumn: (ww, dw, sw, Kw, ow, vw, Ow) => {
        let Ww, Sw;
        try {
          var Cw, Hw;
          const xw = bw();
          Sw = xw.column, mw(xw, vw), Ww = tw(ww, dw, sw, Kw, ow, vw.length, null !== (Cw = null === Ow || void 0 === Ow ? void 0 : Ow.x) && void 0 !== Cw ? Cw : NaN, null !== (Hw = null === Ow || void 0 === Ow ? void 0 : Ow.z) && void 0 !== Hw ? Hw : NaN)
        } catch (Dw) {
          throw xw(Dw), Dw
        }
        return 1 === Yw(Ww, ww) ? Sw.view() : null
      },
      terrainSurface: (dw, xw, sw, vw) => 1 !== ((ww, dw) => 1 === ww || 0 === ww ? ww : Dw(dw))(Nw((() => Mw(dw, xw, sw, vw))), dw) ? null : Nw((() => (nw ??= new ow(Float64Array, ww.sD(), 15), function(ww, dw, xw) {
        const [sw, Kw, ow, vw, Ow, Ww, Sw, Cw] = dw, Hw = dw[8], bw = dw[9], mw = 1 === dw[10], Dw = ww(Int32Array, sw, ow + vw + Ow + Ww + Sw);
        let Yw = 0;
        const tw = ww => {
            const dw = Dw.slice(Yw, Yw + ww);
            return Yw += ww, dw
          },
          Mw = tw(ow),
          nw = tw(vw),
          Vw = tw(Ow),
          Iw = tw(Ww),
          Nw = tw(Sw);
        let Pw = null;
        if (xw & ix.O) {
          const dw = ww(Float64Array, Kw, Cw);
          Pw = [];
          for (let ww = 0; ww + 3 < dw.length; ww += 4) Pw.push({
            x: dw[ww],
            y: dw[ww + 1],
            z: dw[ww + 2],
            eW: dw[ww + 3]
          })
        }
        const [yw, Ew, fw, Jw] = dw.subarray(11, 15), pw = 0 === Jw ? null : ww(Float64Array, yw, Ew + fw);
        return {
          zd: xw & ix.R ? Mw : null,
          Nd: Pw,
          surface: xw & ix.V ? {
            minTerrainHeight: Hw,
            maxTerrainHeight: bw,
            hasWater: mw,
            water: nw,
            banks: Vw,
            flora: Iw,
            lilyPads: Nw
          } : null,
          prefabs: null !== pw && Jw & ix.K ? pw.slice(0, Ew) : null,
          trees: null !== pw && Jw & ix.N ? pw.slice(Ew, Ew + fw) : null
        }
      }(Kw, nw.view(), vw)))),
      addLoot: dw => {
        const [xw, sw] = Ss(dw);
        return Nw((() => ww.hm(xw, sw)))
      },
      lootChest: (dw, sw, vw, Ow, Ww) => {
        let Sw, Cw = null;
        try {
          if (Sw = ww.qm(dw, sw, vw, Ow, Ww), 1 === Sw) {
            Vw ??= new ow(Float64Array, ww.um(), 2);
            const [dw, xw] = Vw.view();
            Cw = Iw.decode(Kw(Uint8Array, dw, xw))
          }
        } catch (Hw) {
          throw xw(Hw), Hw
        }
        return 1 === Sw || 0 === Sw ? Cw : Ks(xw, `world-gen loot has no generator ${dw}`)
      }
    }
  }

  function Ds(ww) {
    const dw = new Uint16Array(ww.length);
    return ts(ww, dw, 0), dw
  }

  function Ys(ww) {
    let dw = 0;
    for (const ow of ww) dw += ow.length;
    const xw = new Uint16Array(dw),
      sw = new Uint32Array(ww.length);
    let Kw = 0;
    return ww.forEach(((ww, dw) => {
      Kw = ts(ww, xw, Kw), sw[dw] = ww.length
    })), [xw, sw]
  }

  function ts(ww, dw, xw) {
    for (let sw = 0; sw < ww.length; sw++) dw[xw + sw] = ww.charCodeAt(sw);
    return xw + ww.length
  }
  const cs = "buildAFactory2/wasteland",
    Ms = {
      blockName: "Uranium Ore",
      radius: 2,
      Gd: 10,
      bd: -98,
      Dd: -78,
      Fd: .4
    },
    ns = [{
      blockName: "Copper Ore",
      radius: 2,
      Gd: 6,
      bd: -40,
      Dd: 20,
      Fd: .6
    }, {
      blockName: "Voltite Ore",
      radius: 2,
      Gd: 10,
      bd: -75,
      Dd: -55,
      Fd: .4
    }],
    Vs = {
      name: cs,
      Ld: null
    };
  const Is = {
    [cs]: () => xw(66401).e
  };
  Math.round(29.999999999999996);
  const Ns = 0,
    Ps = 1,
    ys = 2,
    Es = 32;
  const fs = "1336701983750492191";

  function ps() {
    {
      if ("undefined" === typeof window) return !1;
      const ww = window.location.hostname;
      return ww.includes("preprod") || ww.includes(fs)
    }
  }
  const Ts = [8, 11, 15, 16, 17, 18, 19],
    Us = [];
  for (let dK = 0; dK <= 30; dK++) Ts.includes(dK) || Us.push(10 * dK);
  const as = Us;
  as.filter((ww => 0 !== ww));
  const As = function(ww) {
      if (void 0 === ww || "" === ww) return 0;
      const dw = Number(ww);
      if (!as.includes(dw)) throw new Error(`Invalid port offset "${ww}". Must be one of: ${as.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
      return dw
    }("0"),
    hs = 4500;

  function qs(ww, dw) {
    const xw = {};
    for (const sw of Object.keys(ww)) xw[sw] = ww[sw] + dw;
    return xw
  }
  const us = {
      1: 6585,
      2: 6586,
      3: 6587
    },
    rs = {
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
    ls = {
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
  ! function(ww) {
    const dw = ps() ? us : rs;
    qs(dw, ww), qs(ls, ww)
  }(As);
  const ks = {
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
  !0 === ks.offlineMode && (console.log("Booting in offline mode..."), !1 === ks.useLocalDatabase && console.log("useLocalDatabase is false in offline mode. Setting useLocalDatabase to true."), ks.useLocalDatabase = !0, !0 === ks.greenlightChecksEnabled && console.log("greenlightChecksEnabled is true in offline mode. Setting greenlightChecksEnabled to false."), ks.greenlightChecksEnabled = !1, ks.useBillingSandbox = !0);
  const Qs = 10,
    Rs = 3,
    zs = (ks.greenlightChecksEnabled, ks.greenlightChecksEnabled, {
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
  const es = new Set;
  for (const dK in zs) {
    const ww = zs[dK].code;
    if (es.has(ww)) throw new Error(`Duplicate leave code: ${ww}`);
    es.add(ww)
  }! function() {
    const ww = Fs(Qs + 1, Rs + 1);
    let dw = ww;
    for (; Gs(dw) < ww;) dw++
  }();

  function Gs(ww) {
    return ww - Math.floor(ww / 6)
  }

  function Fs(ww, dw) {
    const xw = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && dw >= 2 && ww >= 2.5,
      sw = Math.max(ww, dw);
    let Kw = 0;
    for (let ow = -sw; ow <= sw; ow++)
      for (let vw = -sw; vw <= sw; vw++)
        for (let Ow = -sw; Ow <= sw; Ow++) Zs(ww, dw, ow, xw && 1 === Math.abs(vw) ? 0 : vw, Ow) && Kw++;
    return Kw
  }

  function Zs(ww, dw, xw, sw, Kw) {
    const ow = xw * xw + Kw * Kw;
    return ww === dw ? ow + sw * sw <= ww * ww : ww > dw ? Math.abs(sw) <= dw && ow + sw * sw <= ww * ww : ow <= ww * ww && ow + sw * sw <= dw * dw
  }
  const Xs = 65536;
  ! function(ww) {
    const dw = 6815744 + (xw = ww, Math.floor(33554432 * xw / 6144)) + 135680 * ww;
    var xw;
    Math.ceil((85983232 + dw) / Xs)
  }(6144);
  const Bs = 67108864;
  const Ls = "the block and item tables did not load";

  function gs(ww) {
    return function(ww) {
      return Ix((() => ww), sw)
    }(ww)
  }
  const wK = globalThis.WorkerGlobalScope;
  if (void 0 !== wK && globalThis instanceof wK) {
    const ww = Promise.all([xw.e(102), xw.e(104), xw.e(103), xw.e(105), xw.e(101), xw.e(97)]).then((() => xw(68372))).then((ww => {
      let {
        worldGenMetadata: dw
      } = ww;
      return dw
    }));
    ww.catch((() => {})),
      function(ww, dw) {
        let {
          initWasm: xw = gs,
          terrains: sw,
          loadTables: Kw,
          now: ow,
          loadNoise: vw = fx
        } = dw, Ow = 0, Ww = null, Sw = null, bw = null, mw = null, Dw = new Uint16Array(0), Yw = !1, tw = null;
        const Mw = ww => (tw ??= function(ww) {
            return {
              ...Hw(ww, Mx, nx),
              memoryBytes: Vx().buffer.byteLength
            }
          }(ww), tw),
          nw = function(ww, dw, xw) {
            let sw = 0,
              Kw = -1,
              ow = !1;
            const vw = () => {
              if (ow) return;
              let vw;
              sw = 0;
              try {
                vw = ww.stats()
              } catch (Ow) {
                return ow = !0, void xw(Ow)
              }
              Kw = vw.memoryBytes, dw(vw)
            };
            return {
              now: vw,
              afterJob: () => {
                sw++, (sw >= 64 || ww.memoryBytes() !== Kw) && vw()
              }
            }
          }(px(), (dw => {
            ww.postMessage({
              type: "memory",
              stats: dw
            })
          }), (dw => {
            Sw = null, ww.postMessage({
              type: "lost",
              reason: `its memory stats trapped (${String(dw)})`,
              trap: Mw(dw)
            })
          })),
          Vw = (ww, dw) => {
            if (!Sw) throw new Error("no encoder");
            try {
              var xw, sw;
              if (ww !== Dw && ww === (null === (xw = bw) || void 0 === xw || null === (sw = xw.fill) || void 0 === sw ? void 0 : sw.fillOut())) Sw.OD(dw);
              else {
                const xw = Sw.vD();
                new Uint16Array(Vx().buffer, xw, ww.length).set(ww), Sw.encode(dw)
              }
              const Kw = function(ww) {
                return String.fromCharCode(...new Uint8Array(Vx().buffer, ww.WD(), 32))
              }(Sw);
              return Yw = !0, Kw
            } catch (Kw) {
              throw Mw(Kw), Kw
            }
          };
        ww.onmessage = dw => {
          let {
            data: Hw
          } = dw;
          switch (Hw.type) {
            case "start":
              Ow = Hw.Ub, Dw = new Uint16Array(Ow * Ow * Ow),
                function(dw) {
                  if (32 === Ow)
                    if (xw(dw)) {
                      try {
                        px().setCeiling(Bs)
                      } catch (sw) {
                        return void ww.postMessage({
                          type: "lost",
                          reason: `the memory ceiling was not set (${String(sw)})`
                        })
                      }
                      try {
                        bw = ms(vw(), {
                          wasmView: Tx,
                          WasmBufferView: Ux
                        }, Mw)
                      } catch (sw) {
                        return void ww.postMessage({
                          type: "lost",
                          reason: `world-gen noise did not start (${String(sw)})`
                        })
                      }
                      try {
                        Sw = new(fx().wm)
                      } catch (sw) {
                        return void ww.postMessage({
                          type: "lost",
                          reason: `GeneratedChunkEncoder did not start (${String(sw)})`
                        })
                      }
                      Kw().then((dw => {
                        Ww = dw, ww.postMessage({
                          type: "started"
                        }), nw.now()
                      }), (dw => {
                        ww.postMessage({
                          type: "lost",
                          reason: `${Ls} (${String(dw)})`
                        })
                      }))
                    } else ww.postMessage({
                      type: "lost",
                      reason: `wasm did not start (${tx()})`
                    });
                  else ww.postMessage({
                    type: "lost",
                    reason: `chunk size ${Ow} is not the encoder's 32`
                  })
                }(Hw.module);
              break;
            case "seed": {
              const {
                settings: ww
              } = Hw;
              if (mw = null, null === ww) break;
              if (null === Ww || null === bw) throw new Error("a map's seed before the worker started");
              try {
                bw.reset();
                const dw = Ww;
                mw = (0, ix.gb)(bw, (() => new Zx(Ow, dw.blockMetadata, dw.itemMetadata, ww.vd, !1, ww.Od, ww.Sd, sw, Vw, {
                  ox: ww.ox
                })))
              } catch (Iw) {
                console.error("[bloxd-wasm-client] the map's world generator did not start", Iw)
              }
              break
            }
            case "generate":
              ! function(dw, xw, sw, Kw, vw) {
                var Ww;
                if (null !== tw || !Sw) return void ww.postMessage({
                  type: "result",
                  ticket: dw,
                  status: ys,
                  workerUs: 0,
                  bytes: vw,
                  len: 0,
                  trap: null !== (Ww = tw) && void 0 !== Ww ? Ww : Mw(new Error("no encoder"))
                }, [vw]);
                Yw = !1;
                const Hw = ow();
                let Vw = !1;
                if (mw && bw) {
                  Dw.fill(0);
                  const ww = mw;
                  Vw = void 0 !== (0, ix.gb)(bw, (() => ww.getChunk(Cw()(Dw, [Ow, Ow, Ow]), xw, sw, Kw)))
                }
                const Nw = (Pw = Hw, yw = ow(), Math.min(4294967295, Math.max(0, Math.round(1e3 * (yw - Pw)))));
                var Pw, yw;
                let Ew = null;
                if (null === tw && Vw && Yw) try {
                  Ew = function(ww, dw) {
                    const xw = ww.HD(),
                      sw = Es + xw,
                      Kw = dw.byteLength >= sw ? dw : new ArrayBuffer(sw),
                      ow = Vx().buffer,
                      vw = new Uint8Array(Kw, 0, sw);
                    return vw.set(new Uint8Array(ow, ww.WD(), Es)), vw.set(new Uint8Array(ow, ww.bD(), xw), Es), {
                      bytes: Kw,
                      len: sw
                    }
                  }(Sw, vw)
                } catch (Iw) {
                  Mw(Iw)
                }
                null !== tw ? (Sw = null, ww.postMessage({
                  type: "result",
                  ticket: dw,
                  status: ys,
                  workerUs: Nw,
                  bytes: vw,
                  len: 0,
                  trap: tw
                }, [vw])) : null === Ew ? ww.postMessage({
                  type: "result",
                  ticket: dw,
                  status: Ps,
                  workerUs: Nw,
                  bytes: vw,
                  len: 0
                }, [vw]) : Ew.bytes === vw ? ww.postMessage({
                  type: "result",
                  ticket: dw,
                  status: Ns,
                  workerUs: Nw,
                  bytes: vw,
                  len: Ew.len
                }, [vw]) : ww.postMessage({
                  type: "result",
                  ticket: dw,
                  status: Ns,
                  workerUs: Nw,
                  bytes: Ew.bytes,
                  len: Ew.len,
                  spare: vw
                }, [Ew.bytes, vw]), null === tw && nw.afterJob()
              }(Hw.ticket, Hw.x, Hw.y, Hw.z, Hw.bytes)
          }
        }
      }(globalThis, {
        terrains: Is,
        loadTables: () => ww,
        now: () => performance.now()
      })
  }
})();