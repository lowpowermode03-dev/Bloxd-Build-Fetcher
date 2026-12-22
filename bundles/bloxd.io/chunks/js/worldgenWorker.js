/*! For license information please see n07lhx.worldgenWorker.46d10a38.chunk.js.LICENSE.txt */
(() => {
  var kk = {
      66127: (kk, mk, Gk) => {
        Gk.d(mk, {
          b: () => jm
        });
        var Qk = Gk(66156),
          hk = Gk(66134),
          ck = Gk(66264);

        function xk(kk) {
          let mk = 2166136261;
          for (let Gk = 0; Gk < kk.length; Gk++) mk = Math.imul(mk ^ kk.charCodeAt(Gk), 16777619);
          return mk
        }

        function Hk(kk) {
          return xk(`${kk}Wasteland`)
        }

        function Jk(kk, mk, Gk) {
          let Qk = Math.imul(kk, 668265261) ^ Math.imul(mk, 374761393) ^ Gk;
          return Qk = Math.imul(Qk ^ Qk >>> 15, 2246822507), Qk = Math.imul(Qk ^ Qk >>> 13, 3266489909), Qk ^= Qk >>> 16, (Qk >>> 0) / 4294967296
        }

        function dk(kk, mk, Gk, Qk) {
          return Jk(kk, Gk, Qk ^ Math.imul(mk, 1540483477))
        }
        const Zk = {
          dustFlats: 30,
          scorchedMesa: 18,
          shatteredHighlands: 14,
          ruinFields: 12,
          saltFlats: 7,
          survivorGrove: 5
        };
        const jk = .3,
          Mk = 528734635,
          nk = {
            dustFlats: .75,
            scorchedMesa: jk,
            shatteredHighlands: jk,
            ruinFields: jk,
            saltFlats: jk,
            survivorGrove: 0
          };

        function ek(kk, mk, Gk) {
          return Jk(kk, mk, Gk ^ Mk)
        }

        function Xk(kk, mk, Gk, Qk) {
          return 36 * (1 === Qk ? kk : mk) + 2 + Math.floor(32 * Jk(kk, mk, Gk ^ Mk ^ Qk))
        }
        var Uk = Gk(66130),
          gk = Gk(66142);
        const lk = 160,
          pk = 10,
          qk = 3 * (Math.ceil(50 / 6) + 1) + 2 + pk,
          Ck = .9238795325112867,
          Rk = .7071067811865476,
          Pk = .3826834323650898,
          Lk = [
            [1, 0],
            [Ck, Pk],
            [Rk, Rk],
            [Pk, Ck]
          ].flatMap((kk => {
            let [mk, Gk] = kk;
            return [
              [mk, Gk],
              [-Gk, mk],
              [-mk, -Gk],
              [Gk, -mk]
            ]
          }));
        let ik = null,
          Ik = null,
          Tk = 0;

        function vk(kk, mk, Gk) {
          ! function(kk) {
            kk !== ik && (ik = kk, Ik = (0, Uk.l)(kk), Tk = Hk(kk))
          }(kk);
          const Qk = 625341585 ^ Tk,
            hk = lk - 2 * qk,
            ck = mk * lk + qk + Math.floor(Jk(mk, Gk, 1 ^ Qk) * hk),
            xk = Gk * lk + qk + Math.floor(Jk(mk, Gk, 2 ^ Qk) * hk),
            dk = Math.round(-8 + Ik.getOctaves(ck, xk)),
            Zk = -46 + Math.floor(7 * Jk(mk, Gk, 3 ^ Qk)),
            jk = dk - Zk;
          if (jk < 20 || jk > 50) return null;
          const Mk = Math.ceil(jk / 6);
          return {
            x: ck,
            z: xk,
            topY: dk,
            floorY: Zk,
            turns: Mk,
            pitch: jk / Mk,
            radius: 3 * (Mk + 1) + 2
          }
        }

        function Sk(kk, mk, Gk, Qk) {
          const hk = vk(kk, mk, Gk);
          if (!hk || "saltFlats" !== Qk(hk.x, hk.z)) return null;
          const ck = hk.radius + pk + 2;
          for (const [xk, Hk] of Lk)
            for (const kk of [ck, ck / 2])
              if ("saltFlats" !== Qk(Math.round(hk.x + xk * kk), Math.round(hk.z + Hk * kk))) return null;
          return hk
        }

        function uk(kk, mk, Gk, Qk) {
          const hk = mk - kk.x,
            ck = Gk - kk.z,
            xk = Math.sqrt(hk * hk + ck * ck);
          if (xk >= kk.radius + pk) return null;
          if (xk >= kk.radius) {
            const mk = xk - kk.radius,
              Gk = Math.floor(mk),
              hk = Math.min(Math.max(Qk, kk.topY - Gk), kk.topY + Gk);
            return hk + Math.round((Qk - hk) * mk / pk)
          }
          const Hk = function(kk, mk) {
              const Gk = Math.abs(kk),
                Qk = Math.abs(mk);
              if (0 === Gk && 0 === Qk) return 0;
              const hk = Math.min(Gk, Qk) / Math.max(Gk, Qk);
              let ck = hk * (Math.PI / 4 + .273 * (1 - hk)) / (2 * Math.PI);
              return Qk > Gk && (ck = .25 - ck), kk < 0 && (ck = .5 - ck), mk < 0 ? 1 - ck : ck
            }(hk, ck),
            Jk = (kk.radius - xk) / 3 - Hk,
            dk = Math.floor(Jk);
          if (dk < 0) return kk.topY;
          if (dk >= kk.turns) return kk.floorY;
          const Zk = 3 * (Jk - dk) >= 2 ? 1 : 0;
          return Math.round(kk.topY - kk.pitch * (dk + Hk)) + Zk
        }

        function Dk(kk, mk, Gk) {
          const Qk = kk.radius + pk,
            hk = mk - kk.x,
            ck = Gk - kk.z;
          return hk * hk + ck * ck < Qk * Qk
        }
        const ak = ["White Baked Clay", "Clay", "Sand", "Light Gray Baked Clay", "Clay", "White Baked Clay", "Andesite", "Light Gray Baked Clay", "Stone", "Andesite", "Stone"],
          wk = ["Chalk", "Sand", "Clay"],
          Ek = -40,
          Yk = -20,
          Ok = .05;
        class Kk {
          constructor(kk, mk, Gk, Qk) {
            this.seed = kk, this.fine = Gk, this.lookAt = Qk, this.salt = void 0, this.cells = new Map, this.lastCellX = NaN, this.lastCellZ = NaN, this.lastHole = null, this.upperBandIds = void 0, this.bandIds = void 0, this.copperId = void 0, this.clayId = void 0, this.gravelId = void 0, this.salt = Hk(kk);
            const hk = kk => mk[kk].id;
            this.upperBandIds = wk.map(hk), this.bandIds = ak.map(hk), this.copperId = hk("Copper Ore"), this.clayId = hk("Clay"), this.gravelId = hk("Gravel")
          }
          carveGround(kk, mk, Gk) {
            const Qk = this.cellHole(kk, mk);
            return Qk ? uk(Qk, kk, mk, Gk) : null
          }
          taking(kk, mk) {
            const Gk = this.cellHole(kk, mk);
            return Gk && Dk(Gk, kk, mk) ? Gk : null
          }
          clearsPrefab(kk, mk, Gk, Qk, hk) {
            const ck = Gk + qk;
            for (let xk = Math.floor((kk - ck) / lk); xk <= Math.floor((kk + ck) / lk); xk++)
              for (let Hk = Math.floor((mk - ck) / lk); Hk <= Math.floor((mk + ck) / lk); Hk++) {
                const ck = this.holeIn(xk, Hk);
                if (ck && hk >= ck.floorY - gk.f && Qk <= ck.topY + pk) {
                  const Qk = ck.radius + pk + Gk;
                  if ((ck.x - kk) ** 2 + (ck.z - mk) ** 2 < Qk * Qk) return !1
                }
              }
            return !0
          }
          wallBlock(kk, mk, Gk, Qk) {
            const hk = this.taking(kk, Gk);
            if (!hk || Qk >= hk.topY) return 0;
            if (mk === Qk && mk <= hk.floorY) return this.fine(kk, Gk) > .2 ? this.clayId : this.gravelId;
            if (mk >= Ek && mk <= Yk && dk(kk, mk, Gk, 1779033703 ^ this.salt) < Ok) return this.copperId;
            const ck = Math.floor((-10 - mk - Math.round(this.fine(kk, Gk))) / 3);
            return ck < 0 ? this.upperBandIds[-ck % this.upperBandIds.length] : this.bandIds[Math.min(ck, this.bandIds.length - 1)]
          }
          cellHole(kk, mk) {
            return this.holeIn(Math.floor(kk / lk), Math.floor(mk / lk))
          }
          holeIn(kk, mk) {
            if (kk === this.lastCellX && mk === this.lastCellZ) return this.lastHole;
            const Gk = 65536 * kk + mk;
            let Qk = this.cells.get(Gk);
            return void 0 === Qk && (this.cells.size >= 4096 && this.cells.clear(), Qk = Sk(this.seed, kk, mk, this.lookAt), this.cells.set(Gk, Qk)), this.lastCellX = kk, this.lastCellZ = mk, this.lastHole = Qk, Qk
          }
        }
        var bk = Gk(66189);
        const tk = new Set(["rock", "rubble", "dryCactus", "bone"]);
        class Bk {
          constructor(kk, mk, Gk, Qk, hk, ck) {
            this.Nj = mk, this.chances = hk, this.mound = ck, this.order = ["deadBush", "rock", "rubble", "dryCactus", "bone", "grass", "tallGrass"], this.ids = void 0, this.salt = void 0, this.sinkholes = void 0, this.salt = Gk.salt ^ xk(Qk), this.sinkholes = Gk.sinkholes;
            const Hk = mk => kk[mk].id;
            this.ids = {
              deadBush: Hk("Dead Bush"),
              rock1: Hk("Andesite"),
              rock2: Hk("Stone"),
              rock3: Hk("Messy Stone"),
              rubble1: Hk("Mossy Messy Stone"),
              rubble2: Hk("Cracked Stone Bricks"),
              rubble3: Hk("Messy Stone"),
              dryCactus: Hk("Dry Fat Cactus"),
              bone: Hk("Bone Block"),
              grass: Hk("Grass"),
              tallGrass: Hk("Tall Grass"),
              tallGrassTop: Hk("Tall Grass|Top")
            }
          }
          addBiomeFloraToColumn(kk, mk, Gk, Qk, hk, ck, xk) {
            const Hk = this.mound(Qk, ck);
            if (Hk) {
              const Jk = xk + 1 - hk;
              for (let hk = 0; hk < Hk.height && Jk + hk < this.Nj; hk++) Jk + hk >= 0 && kk.set(Qk - mk, Jk + hk, ck - Gk, Hk.block);
              return
            }
            const dk = Jk(Qk, ck, this.salt);
            let Zk = 0;
            for (const Mk of this.order) {
              var jk;
              if (Zk += null !== (jk = this.chances[Mk]) && void 0 !== jk ? jk : 0, dk < Zk) return void(tk.has(Mk) && this.sinkholes.taking(Qk, ck) || this.place(kk, Qk - mk, xk + 1 - hk, ck - Gk, Mk, Jk(Qk, ck, 1540483477 ^ this.salt)))
            }
          }
          place(kk, mk, Gk, Qk, hk, ck) {
            const xk = (hk, ck) => {
                Gk + hk >= 0 && Gk + hk < this.Nj && kk.set(mk, Gk + hk, Qk, ck)
              },
              Hk = this.ids;
            if ("rock" === hk) {
              const kk = ck < .5 ? Hk.rock1 : ck < .8 ? Hk.rock2 : Hk.rock3;
              xk(0, kk), ck < .3 && xk(1, kk)
            } else "rubble" === hk ? xk(0, ck < .55 ? Hk.rubble1 : ck < .75 ? Hk.rubble2 : Hk.rubble3) : "dryCactus" === hk ? (xk(0, Hk.dryCactus), ck < .5 && xk(1, Hk.dryCactus)) : "tallGrass" === hk ? (xk(0, Hk.tallGrass), xk(1, Hk.tallGrassTop)) : xk(0, Hk[hk])
          }
        }
        class Nk extends bk.g {
          constructor(kk, mk, Gk, Qk, hk, ck) {
            super(kk, mk, Gk, Qk, hk, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null), this.noise = ck, this.grassChance = 0, this.tallGrassChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = null, this.maxFloraHeight = 3, this.waterKept = .25, this.maxSurfacePrefabRelief = 6, this.floraChances = void 0, this.canyonStrength = 1, this.canyonDepth = 26, this.outcropChance = void 0, this.ids = void 0;
            const xk = {};
            for (const Hk of ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "Brown Baked Clay", "Red Baked Clay", "Yellow Baked Clay", "Light Gray Baked Clay", "White Baked Clay", "Copper Ore", "Gold Ore", "Coal Ore", "Iron Ore"]) xk[Hk] = mk[Hk].id;
            this.ids = xk, this.lowsoilBlockType = xk.Dirt
          }
          init() {
            super.init(), this.floraGenerator = new Bk(this.blockMetadata, this.Nj, this.noise, this.seed, this.floraChances, ((kk, mk) => this.mound(kk, mk)))
          }
          getHeightmapVal(kk, mk) {
            const Gk = this.getGroundHeight(kk, mk);
            return this.canyonStrength > 0 ? Gk - this.canyonStrength * this.canyonDepth * this.noise.canyonDepth(kk, mk) : Gk
          }
          carveGround(kk, mk, Gk) {
            return this.noise.sinkholes.carveGround(kk, mk, Gk)
          }
          allowsPrefab(kk, mk, Gk, Qk, hk) {
            return this.noise.sinkholes.clearsPrefab(kk, mk, Gk, Qk, hk)
          }
          getTopsoilBlock(kk, mk, Gk) {
            const Qk = this.noise.sinkholes.wallBlock(kk, mk, Gk, mk);
            return Qk || (this.outcropDistance(kk, Gk) <= 2 ? function(kk, mk, Gk, Qk) {
              return dk(kk, mk, Gk, Qk ^ Mk) < .85
            }(kk, mk, Gk, this.noise.salt) ? this.ids["Copper Ore"] : this.ids.Andesite : this.soilTop(kk, mk, Gk))
          }
          soilTop(kk, mk, Gk) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(kk, mk, Gk, Qk) {
            const hk = this.noise.sinkholes.wallBlock(kk, mk, Gk, Qk);
            return hk || (mk >= Qk - 2 && this.outcropDistance(kk, Gk) <= 1 ? this.ids["Copper Ore"] : this.soilBelow(kk, mk, Gk, Qk))
          }
          soilBelow(kk, mk, Gk, Qk) {
            return this.copperSeam(kk, mk, Gk) || this.lowsoilBlockType
          }
          outcropDistance(kk, mk) {
            const Gk = function(kk, mk, Gk, Qk) {
              const hk = Math.floor(kk / 36),
                ck = Math.floor(mk / 36);
              return ek(hk, ck, Gk) >= Qk ? 1 / 0 : Math.abs(kk - Xk(hk, ck, Gk, 1)) + Math.abs(mk - Xk(hk, ck, Gk, 2))
            }(kk, mk, this.noise.salt, this.outcropChance);
            return Gk <= 2 && this.noise.sinkholes.taking(kk, mk) ? 1 / 0 : Gk
          }
          mound(kk, mk) {
            const Gk = function(kk, mk, Gk, Qk) {
              return 0 === Qk || 1 === Qk && Jk(kk, mk, Gk ^ Mk ^ 3) < .5 ? 2 - Qk : 0
            }(kk, mk, this.noise.salt, this.outcropDistance(kk, mk));
            return Gk > 0 ? {
              block: this.ids["Copper Ore"],
              height: Gk
            } : null
          }
          copperSeam(kk, mk, Gk) {
            return function(kk, mk, Gk, Qk, hk) {
              const ck = 1013904242 ^ Qk;
              if ((7 & mk) !== (7 & ck) || dk(kk >> 3, mk, Gk >> 3, ck) >= .5) return !1;
              const xk = hk(kk, Gk);
              return xk > .05 && xk < .95 && dk(kk, mk, Gk, ck) < .75
            }(kk, mk, Gk, this.noise.salt, ((kk, mk) => this.noise.canyonDepth(kk, mk))) ? this.ids["Copper Ore"] : 0
          }
          getDryBedBlock(kk, mk, Gk) {
            const Qk = this.noise.patch(kk + 900, Gk);
            return Qk > .45 ? this.ids.Sand : Qk < -.6 ? this.ids.Clay : this.ids.Gravel
          }
        }

        function Wk(kk) {
          return kk < 0 ? 0 : kk > 1 ? 1 : kk
        }
        class Vk {
          constructor(kk, mk, Gk) {
            this.salt = void 0, this.sinkholes = void 0, this.canyon = void 0, this.canyonWarp = void 0, this.canyonMask = void 0, this.patchNoise = void 0, this.fineNoise = void 0, this.canyonAtX = NaN, this.canyonAtZ = NaN, this.canyonAt = 0, this.salt = Hk(kk), this.sinkholes = new Kk(kk, mk, ((kk, mk) => this.fine(kk, mk)), ((kk, mk) => {
              return Qk = Gk(kk, mk), Object.hasOwn(Zk, Qk.key) ? Qk.key : null;
              var Qk
            })), this.canyon = new hk.k([{
              amplitude: 1,
              frequency: 1 / 260
            }], `${kk}WastelandCanyon`), this.canyonWarp = new hk.k([{
              amplitude: 28,
              frequency: 1 / 90
            }], `${kk}WastelandCanyonWarp`), this.canyonMask = new hk.k([{
              amplitude: 1,
              frequency: 1 / 650
            }], `${kk}WastelandCanyonMask`), this.patchNoise = new hk.k([{
              amplitude: 1,
              frequency: 1 / 48
            }, {
              amplitude: .4,
              frequency: 1 / 14
            }], `${kk}WastelandPatch`), this.fineNoise = new hk.k([{
              amplitude: .75,
              frequency: 1 / 16
            }, {
              amplitude: .25,
              frequency: .2
            }], `${kk}WastelandFine`)
          }
          canyonDepth(kk, mk) {
            if (kk === this.canyonAtX && mk === this.canyonAtZ) return this.canyonAt;
            let Gk = 0;
            const Qk = Wk(2.5 * (this.canyonMask.getOctaves(kk, mk) + .15));
            if (Qk > 0) {
              const hk = Math.abs(this.canyon.getOctaves(kk + this.canyonWarp.getOctaves(kk, mk), mk + this.canyonWarp.getOctaves(kk + 311, mk - 173))),
                ck = .09 * Qk;
              if (hk < ck) {
                const kk = Wk((ck - hk) / (.45 * ck));
                Gk = kk * kk * (3 - 2 * kk)
              }
            }
            return this.canyonAtX = kk, this.canyonAtZ = mk, this.canyonAt = Gk, Gk
          }
          patch(kk, mk) {
            return this.patchNoise.getOctaves(kk, mk)
          }
          fine(kk, mk) {
            return this.fineNoise.getOctaves(kk, mk)
          }
        }
        var zk = Gk(3938),
          Ak = Gk(745),
          yk = Gk(66181),
          Fk = Gk(66172);
        const fk = "oldWorks";

        function rk(kk) {
          return Uint8Array.from(atob(kk), (kk => kk.charCodeAt(0)))
        }
        let sk = null;

        function km() {
          return sk ??= function() {
            const kk = new yk.b;
            return kk.set(0, 0, 0, rk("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")), kk.set(0, 1, 0, rk("isgBAAOAAR0AA4ABHQADgAEdAAOAAR0AAYABAlYdAAJWAYABHQADVh4AAYABngYAAYABAX8BgAEdAAGAAQF/AYABHQABgAEBfwGAAR0AAYABAX8BgAEdAAGAAQF/AVYdAAFWAX8BgAEdAAFWAX8eAAFWAX8BVp0GAAOAAR0AA4ABHQADgAEdAAOAAR0AA1YdAAGAAQJWHQADgAEeAAFWlCYA")), new Fk.b(fk, {
              x: 0,
              y: 0,
              z: 0
            }, {
              x: 29,
              y: 40,
              z: 29
            }, kk)
          }(), sk
        }
        const mm = 3,
          Gm = 6,
          Qm = {
            name: fk,
            get schematic() {
              return km()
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
              qualityDistribution: new zk.e([{
                value: Ak.h.UNCOMMON,
                weight: 1
              }, {
                value: Ak.h.RARE,
                weight: 2
              }, {
                value: Ak.h.EPIC,
                weight: 1
              }])
            }],
            spawnerBlockLocations: [{
              localX: 10,
              localY: 2,
              localZ: 16,
              mobTypeDistribution: new zk.e([{
                value: "Draugr Zombie",
                weight: 1
              }])
            }]
          };

        function hm(kk, mk, Gk) {
          return (0, bk.fb)(kk, [{
            prefab: Qm,
            frequency: Gk
          }, ...bk.e.map((kk => ({
            prefab: kk,
            frequency: mk
          })))])
        }
        class cm extends Nk {
          constructor(kk, mk, Gk, ck, xk, Hk) {
            super(kk, mk, Gk, `${ck}DustFlats`, xk, Hk, hm(Qk.m.MEDIUM, 1.25, mm)), this.key = "dustFlats", this.floraChances = {
              deadBush: .012,
              rock: .0015,
              bone: 2e-4
            }, this.deadTreeChance = 3, this.fallenLogChance = 1, this.outcropChance = nk.dustFlats, this.height = void 0, this.treeMinDist = 20, this.topsoilBlockType = this.ids["Dry Grass Block"], this.height = new hk.k([{
              amplitude: 5,
              frequency: 1 / 90
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${ck}DustFlatsHeight`)
          }
          getGroundHeight(kk, mk) {
            return -2 + this.height.getOctaves(kk, mk)
          }
          soilTop(kk, mk, Gk) {
            const Qk = this.noise.patch(kk, Gk);
            if (Qk > .45) return this.ids.Gravel;
            if (Qk < -.55) return this.ids.Sand;
            const hk = this.noise.fine(kk, Gk);
            return hk > .3 ? this.ids["Messy Dirt"] : hk < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
        }
        class xm extends Nk {
          constructor(kk, mk, Gk, Qk, ck, xk) {
            super(kk, mk, Gk, `${Qk}ScorchedMesa`, ck, xk), this.key = "scorchedMesa", this.floraChances = {
              deadBush: .015,
              dryCactus: .0012,
              rock: 8e-4
            }, this.outcropChance = nk.scorchedMesa, this.deadTreeChance = 1, this.strataDepth = 90, this.canyonStrength = 1.3, this.height = void 0, this.bandPalette = void 0, this.treeMinDist = 45, this.topsoilBlockType = this.ids["Red Sand"], this.lowsoilBlockType = this.ids["Orange Baked Clay"], this.height = new hk.k([{
              amplitude: 40,
              frequency: 1 / 300
            }, {
              amplitude: 12,
              frequency: 1 / 80
            }], `${Qk}ScorchedMesaHeight`);
            const Hk = this.ids;
            this.bandPalette = [Hk["Orange Baked Clay"], Hk["Baked Clay"], Hk["Orange Baked Clay"], Hk["Brown Baked Clay"], Hk["Red Baked Clay"], Hk["Orange Baked Clay"], Hk["Yellow Baked Clay"], Hk["Baked Clay"], Hk["Light Gray Baked Clay"], Hk["Red Baked Clay"], Hk["White Baked Clay"], Hk["Brown Baked Clay"]]
          }
          getGroundHeight(kk, mk) {
            const Gk = this.height.getOctaves(kk, mk) + 8;
            if (Gk <= 6) return .6 * Gk;
            const Qk = (Gk - 6) / 9,
              hk = Math.floor(Qk);
            return 3.6 + 9 * (hk + Wk((Qk - hk - .7) / .3)) * 1.5
          }
          soilTop(kk, mk, Gk) {
            return mk >= 12 ? this.ids["Red Sand"] : this.noise.fine(kk, Gk) > .45 ? this.ids["Messy Dirt"] : this.ids["Red Sand"]
          }
          soilBelow(kk, mk, Gk, Qk) {
            return mk >= Qk - 1 ? this.ids["Red Sand"] : this.getStrataBlock(kk, mk, Gk, Qk) || this.lowsoilBlockType
          }
          getStrataBlock(kk, mk, Gk, Qk) {
            if (mk < -8) return 0;
            const hk = this.noise.patch(.25 * kk, .25 * Gk),
              ck = Math.floor((mk + 4 * hk) / 3);
            return function(kk, mk, Gk, Qk, hk, ck, xk) {
              const Hk = 1541459225 ^ Qk;
              return hk > .15 && mk >= xk - 16 && Jk(ck, 1, Hk) < .25 && dk(kk, mk, Gk, Hk) < .06
            }(kk, mk, Gk, this.noise.salt, hk, ck, Qk) ? this.ids["Gold Ore"] : this.bandPalette[Math.floor(Jk(ck, 0, this.noise.salt) * this.bandPalette.length)]
          }
          getDryBedBlock(kk, mk, Gk) {
            return this.ids["Red Sand"]
          }
        }
        class Hm extends Nk {
          constructor(kk, mk, Gk, Qk, ck, xk) {
            super(kk, mk, Gk, `${Qk}ShatteredHighlands`, ck, xk), this.key = "shatteredHighlands", this.floraChances = {
              deadBush: .006,
              rock: .004
            }, this.outcropChance = nk.shatteredHighlands, this.deadTreeChance = 2, this.fallenLogChance = 1, this.strataDepth = 24, this.canyonStrength = .3, this.ridge1 = void 0, this.ridge2 = void 0, this.bumps = void 0, this.treeMinDist = 30, this.topsoilBlockType = this.ids["Rocky Dirt"], this.ridge1 = new hk.k([{
              amplitude: 60,
              frequency: 1 / 240
            }], `${Qk}HighlandsRidge1`), this.ridge2 = new hk.k([{
              amplitude: 25,
              frequency: 1 / 110
            }], `${Qk}HighlandsRidge2`), this.bumps = new hk.k([{
              amplitude: 6,
              frequency: .02
            }], `${Qk}HighlandsBumps`)
          }
          getGroundHeight(kk, mk) {
            return 1.2 * (85 - Math.abs(this.ridge1.getOctaves(kk, mk)) - Math.abs(this.ridge2.getOctaves(kk, mk))) - 25 + this.bumps.getOctaves(kk, mk)
          }
          soilTop(kk, mk, Gk) {
            const Qk = this.noise.fine(kk, Gk);
            return mk > 58 ? Qk > .35 ? this.ids.Gravel : Qk < -.4 ? this.ids.Andesite : this.ids.Stone : mk > 36 ? Qk > .25 ? this.ids.Gravel : Qk < -.45 ? this.ids.Stone : this.ids["Rocky Dirt"] : Qk > .3 ? this.ids["Messy Dirt"] : Qk < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
          soilBelow(kk, mk, Gk, Qk) {
            const hk = this.peakSeam(kk, mk, Gk);
            return 0 !== hk ? hk : mk > 50 ? this.ids.Stone : mk > 34 ? this.ids["Rocky Dirt"] : this.ids.Dirt
          }
          getStrataBlock(kk, mk, Gk, Qk) {
            return this.peakSeam(kk, mk, Gk)
          }
          peakSeam(kk, mk, Gk) {
            const Qk = function(kk, mk, Gk, Qk) {
              if (mk <= 40 || mk % 3 !== 0) return null;
              const hk = 2600822924 ^ Qk,
                ck = Jk(mk, 0, hk),
                xk = ck < .4 ? "Coal Ore" : ck < .7 ? "Iron Ore" : null;
              return null === xk || dk(kk >> 2, mk, Gk >> 2, hk) >= .25 ? null : dk(kk, mk, Gk, hk) < .65 ? xk : null
            }(kk, mk, Gk, this.noise.salt);
            return Qk ? this.ids[Qk] : 0
          }
        }
        class Jm extends Nk {
          constructor(kk, mk, Gk, ck, xk, Hk) {
            super(kk, mk, Gk, `${ck}RuinFields`, xk, Hk, hm(Qk.m.HIGH, 2.25, Gm)), this.key = "ruinFields", this.floraChances = {
              deadBush: .02,
              rubble: .008,
              rock: .001,
              bone: 3e-4
            }, this.outcropChance = nk.ruinFields, this.deadTreeChance = 3, this.fallenLogChance = 2, this.canyonStrength = .45, this.height = void 0, this.treeMinDist = 12, this.topsoilBlockType = this.ids["Overgrown Dry Grass Block"], this.height = new hk.k([{
              amplitude: 3,
              frequency: 1 / 80
            }, {
              amplitude: 1.5,
              frequency: .04
            }], `${ck}RuinFieldsHeight`)
          }
          getGroundHeight(kk, mk) {
            return -3 + this.height.getOctaves(kk, mk)
          }
          soilTop(kk, mk, Gk) {
            const Qk = Jk(kk, Gk, 461845907 ^ this.noise.salt);
            return Qk < .05 ? this.ids["Mossy Messy Stone"] : Qk < .08 ? this.ids["Messy Stone"] : Qk < .09 ? this.ids["Cracked Stone Bricks"] : this.noise.fine(kk, Gk) > -.1 ? this.ids["Overgrown Dry Grass Block"] : this.ids["Dry Grass Block"]
          }
        }
        class dm extends Nk {
          constructor(kk, mk, Gk, Qk, ck, xk) {
            super(kk, mk, Gk, `${Qk}SaltFlats`, ck, xk), this.key = "saltFlats", this.floraChances = {
              deadBush: .002,
              bone: 6e-4
            }, this.outcropChance = nk.saltFlats, this.canyonStrength = 0, this.strataDepth = 6, this.height = void 0, this.treeMinDist = null, this.topsoilBlockType = this.ids.Chalk, this.lowsoilBlockType = this.ids.Sand, this.height = new hk.k([{
              amplitude: 1.5,
              frequency: 1 / 120
            }, {
              amplitude: .6,
              frequency: .05
            }], `${Qk}SaltFlatsHeight`)
          }
          getGroundHeight(kk, mk) {
            return -8 + this.height.getOctaves(kk, mk)
          }
          soilTop(kk, mk, Gk) {
            const Qk = this.noise.patch(kk, Gk);
            return Qk > .5 ? this.ids.Sand : Qk < -.55 ? this.ids.Clay : this.ids.Chalk
          }
          soilBelow(kk, mk, Gk, Qk) {
            return mk >= Qk - 2 ? this.ids.Sand : this.ids.Clay
          }
          getStrataBlock(kk, mk, Gk, Qk) {
            return this.noise.sinkholes.wallBlock(kk, mk, Gk, Qk)
          }
        }
        class Zm extends Nk {
          constructor(kk, mk, Gk, Qk, ck, xk) {
            super(kk, mk, Gk, `${Qk}SurvivorGrove`, ck, xk), this.key = "survivorGrove", this.floraChances = {
              grass: .12,
              tallGrass: .015,
              deadBush: .004
            }, this.mapleTreeChance = 6, this.deadTreeChance = 1, this.canyonStrength = .3, this.outcropChance = nk.survivorGrove, this.height = void 0, this.treeMinDist = 9, this.topsoilBlockType = this.ids["Grass Block"], this.height = new hk.k([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${Qk}SurvivorGroveHeight`)
          }
          getGroundHeight(kk, mk) {
            return -3 + this.height.getOctaves(kk, mk)
          }
          soilTop(kk, mk, Gk) {
            return this.noise.fine(kk, Gk) < -.6 ? this.ids["Dry Grass Block"] : this.ids["Grass Block"]
          }
          getDryBedBlock(kk, mk, Gk) {
            return this.ids.Dirt
          }
        }
        const jm = {
          buildBiomes: function(kk) {
            let {
              Nj: mk,
              blockMetadata: Gk,
              worldGenerator: Qk,
              seed: hk,
              biomeOpts: xk,
              biomeAt: Hk
            } = kk;
            const Jk = [mk, Gk, Qk, hk, xk, new Vk(hk, Gk, Hk)],
              dk = {
                dustFlats: new cm(...Jk),
                scorchedMesa: new xm(...Jk),
                shatteredHighlands: new Hm(...Jk),
                ruinFields: new Jm(...Jk),
                saltFlats: new dm(...Jk),
                survivorGrove: new Zm(...Jk)
              },
              jk = (0, ck.j)(Gk);
            return Object.keys(Zk).map((kk => ({
              biome: dk[kk],
              frequency: Zk[kk],
              altBiome: null,
              ...jk
            })))
          }
        }
      },
      715: (kk, mk, Gk) => {
        Gk.d(mk, {
          e: () => Qk
        });
        class Qk {
          constructor(kk, mk) {
            this.keyToValueTable = kk, this.valueToKeyTable = void 0;
            const Gk = {};
            for (const Qk in this.keyToValueTable) {
              const kk = this.keyToValueTable[Qk];
              if (void 0 !== Gk[kk]) throw new Error(`Duplicate value found in bi-directional table: ${String(kk)}`);
              Gk[kk] = "string" === mk ? Qk : Number(Qk)
            }
            this.valueToKeyTable = Gk
          }
          get(kk) {
            return this.keyToValueTable[kk]
          }
          reverseGet(kk) {
            return this.valueToKeyTable[kk]
          }
        }
      },
      66172: (kk, mk, Gk) => {
        Gk.d(mk, {
          b: () => hk
        });
        var Qk = Gk(66181);
        class hk {
          constructor(kk, mk, Gk, hk) {
            let ck = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Qk.b,
              xk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {
                x: 0,
                y: 0,
                z: 0
              },
              Hk = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              Jk = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
            this.name = kk, this.startOffset = mk, this.dimensions = Gk, this.rleChunkStorage = hk, this.blockData = ck, this.pasteOffset = xk, this.lobbyCode = Hk, this.disjoint = Jk
          }
          getRLEChunk(kk, mk, Gk) {
            return this.rleChunkStorage.get(kk, mk, Gk)
          }
          getNumRLEChunks() {
            return this.rleChunkStorage.getNumItems()
          }* getRLECoords() {
            const kk = [0, 0, 0];
            for (const {
                x: mk,
                y: Gk,
                z: Qk
              }
              of this.rleChunkStorage) kk[0] = mk, kk[1] = Gk, kk[2] = Qk, yield kk
          }
        }
      },
      66181: (kk, mk, Gk) => {
        Gk.d(mk, {
          b: () => Qk
        });
        class Qk {
          constructor() {
            this.storage = new Map, this.zeroStorage = new Map, this.mutationCountMask = 2147483647, this.mutationCount = 0, this.itemCount = 0, this.hasBoxes = !1
          }
          set(kk, mk, Gk, Qk) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const hk = 1023 & kk | (1023 & mk) << 10 | (1023 & Gk) << 20;
            let ck = Qk;
            if (Jk(kk) && Jk(mk) && Jk(Gk) || (ck = new dk(kk, mk, Gk, Qk), this.hasBoxes = !0), Math.abs(kk) < 512 && Math.abs(mk) < 512 && Math.abs(Gk) < 512) {
              const kk = this.unbox(this.zeroStorage.get(hk));
              return this.zeroStorage.has(hk) || this.itemCount++, this.zeroStorage.set(hk, ck), kk
            }
            const xk = kk >> 10 & 1023 | (mk >> 10 & 1023) << 10 | (Gk >> 10 & 1023) << 20;
            let Hk = this.storage.get(xk);
            Hk || (Hk = new Map, this.storage.set(xk, Hk));
            const Zk = this.unbox(Hk.get(hk));
            return Hk.has(hk) || this.itemCount++, Hk.set(hk, ck), Zk
          }
          get(kk, mk, Gk) {
            var Qk;
            const hk = 1023 & kk | (1023 & mk) << 10 | (1023 & Gk) << 20;
            if (Math.abs(kk) < 512 && Math.abs(mk) < 512 && Math.abs(Gk) < 512) return this.unbox(this.zeroStorage.get(hk));
            const ck = kk >> 10 & 1023 | (mk >> 10 & 1023) << 10 | (Gk >> 10 & 1023) << 20;
            return this.unbox(null === (Qk = this.storage.get(ck)) || void 0 === Qk ? void 0 : Qk.get(hk))
          }
          remove(kk, mk, Gk) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const Qk = 1023 & kk | (1023 & mk) << 10 | (1023 & Gk) << 20;
            if (Math.abs(kk) < 512 && Math.abs(mk) < 512 && Math.abs(Gk) < 512) return void(this.zeroStorage.delete(Qk) && this.itemCount--);
            const hk = kk >> 10 & 1023 | (mk >> 10 & 1023) << 10 | (Gk >> 10 & 1023) << 20,
              ck = this.storage.get(hk);
            ck && ck.delete(Qk) && this.itemCount--
          }
          removeBy(kk) {
            for (const {
                x: mk,
                y: Gk,
                z: Qk,
                val: hk
              }
              of this.iterate(!0)) {
              kk(mk, Gk, Qk, hk) && this.remove(mk, Gk, Qk)
            }
          }
          unbox(kk) {
            return this.hasBoxes && jk(kk) ? kk.val : kk
          }* iterate(kk) {
            let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nk;
            const Gk = this.mutationCount;
            for (const Qk of mk(this.zeroStorage)) {
              if (!this.zeroStorage.has(Qk)) continue;
              const mk = this.zeroStorage.get(Qk);
              if (this.hasBoxes && jk(mk) ? yield {
                  x: mk.x,
                  y: mk.y,
                  z: mk.z,
                  val: mk.val
                } : yield {
                  x: hk(Qk),
                  y: ck(Qk),
                  z: xk(Qk),
                  val: mk
                }, !kk && Gk !== this.mutationCount) throw new ek
            }
            for (const Qk of mk(this.storage)) {
              const hk = this.storage.get(Qk);
              if (hk)
                for (const ck of mk(hk)) {
                  if (!hk.has(ck)) continue;
                  const mk = hk.get(ck);
                  if (this.hasBoxes && jk(mk) ? yield {
                      x: mk.x,
                      y: mk.y,
                      z: mk.z,
                      val: mk.val
                    } : yield {
                      x: Hk(Qk, ck, 0),
                      y: Hk(Qk, ck, 10),
                      z: Hk(Qk, ck, 20),
                      val: mk
                    }, !kk && Gk !== this.mutationCount) throw new ek
                }
            }
          }
          entries() {
            return Array.from(this.iterate(!0))
          }
          iterateUnorderedAllowingMutation() {
            return this.iterate(!0, Mk)
          }
          forEachUnordered(kk) {
            this.zeroStorage.forEach(((mk, Gk) => {
              this.hasBoxes && jk(mk) ? kk(mk.x, mk.y, mk.z, mk.val) : kk(hk(Gk), ck(Gk), xk(Gk), mk)
            })), this.storage.forEach(((mk, Gk) => {
              mk.forEach(((mk, Qk) => {
                this.hasBoxes && jk(mk) ? kk(mk.x, mk.y, mk.z, mk.val) : kk(Hk(Gk, Qk, 0), Hk(Gk, Qk, 10), Hk(Gk, Qk, 20), mk)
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
            let kk = 0;
            for (const mk of this.storage.values()) kk += mk.size;
            return kk += this.zeroStorage.size, kk
          }
        }

        function hk(kk) {
          return kk << 22 >> 22
        }

        function ck(kk) {
          return kk << 12 >> 22
        }

        function xk(kk) {
          return kk << 2 >> 22
        }

        function Hk(kk, mk, Gk) {
          return ((kk >> Gk & 1023) << 10 | mk >> Gk & 1023) << 12 >> 12
        }

        function Jk(kk) {
          return kk << 12 >> 12 === kk && (0 !== kk || 1 / kk > 0)
        }
        class dk {
          constructor(kk, mk, Gk, Qk) {
            this.x = kk, this.y = mk, this.z = Gk, this.val = Qk, Zk.add(this)
          }
        }
        const Zk = new WeakSet;

        function jk(kk) {
          return "object" === typeof kk && null !== kk && Zk.has(kk)
        }

        function Mk(kk) {
          return Array.from(kk.keys())
        }

        function nk(kk) {
          return Array.from(kk.keys()).sort(((kk, mk) => kk - mk))
        }
        class ek extends Error {
          constructor() {
            super(`${Qk.name} has been mutated during iteration`)
          }
        }
      },
      66256: (kk, mk, Gk) => {
        Gk.d(mk, {
          c: () => Qk,
          g: () => xk
        });
        class Qk {
          constructor(kk, mk, Gk) {
            var Qk;
            this.name = kk, this.max = mk, this.jK = Gk, this.head = new Hk(0, null, null), this.size = 0, this.epoch = 0, this.epochStartMs = Date.now(), this.hits = 0, this.misses = 0;
            const hk = setInterval((() => {
              this.dropIdleEntriesIfDue(Date.now())
            }), Gk);
            null === (Qk = hk.unref) || void 0 === Qk || Qk.call(hk)
          }
          setMax(kk) {
            for (this.max = kk; this.size > kk;) this.drop(this.head.prev)
          }
          partition() {
            return new hk(this)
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
          recordLookup(kk) {
            if (void 0 !== kk) return this.hits++, kk.epoch = this.epoch, this.head.next !== kk && (Jk(kk), this.linkFirst(kk)), kk.value;
            this.misses++
          }
          add(kk) {
            this.dropIdleEntriesIfDue(Date.now()), kk.epoch = this.epoch, this.linkFirst(kk), this.size++, this.size > this.max && this.drop(this.head.prev)
          }
          replace(kk, mk) {
            Jk(kk), this.size--, this.add(mk)
          }
          dropIdleEntriesIfDue(kk) {
            kk - this.epochStartMs >= this.jK && (this.dropEntriesIdleSince(this.epoch - 1), this.epoch++, this.epochStartMs = kk)
          }
          dropEntriesIdleSince(kk) {
            for (; this.size > 0 && this.head.prev.epoch < kk;) this.drop(this.head.prev)
          }
          drop(kk) {
            Jk(kk), kk.entries.delete(kk.key), this.size--
          }
          linkFirst(kk) {
            const mk = this.head.next;
            kk.prev = this.head, kk.next = mk, mk.prev = kk, this.head.next = kk
          }
        }
        class hk {
          constructor(kk) {
            this.partitioner = kk, this.entries = new Map
          }
          get(kk, mk) {
            return this.partitioner.recordLookup(this.entries.get(xk(kk, mk)))
          }
          set(kk, mk, Gk) {
            const Qk = xk(kk, mk),
              hk = new Hk(Qk, Gk, this.entries),
              ck = this.entries.get(Qk);
            this.entries.set(Qk, hk), void 0 === ck ? this.partitioner.add(hk) : this.partitioner.replace(ck, hk)
          }
        }
        const ck = 2 ** 25;

        function xk(kk, mk) {
          return kk > -ck && kk < ck && mk > -ck && mk < ck ? kk * (2 * ck) + mk : `${kk}|${mk}`
        }
        class Hk {
          constructor(kk, mk, Gk) {
            this.key = kk, this.value = mk, this.entries = Gk, this.prev = this, this.next = this, this.epoch = 0
          }
        }

        function Jk(kk) {
          kk.prev.next = kk.next, kk.next.prev = kk.prev
        }
      },
      66185: (kk, mk, Gk) => {
        function Qk(kk) {
          const mk = atob(kk),
            Gk = new Uint8Array(mk.length);
          for (let Qk = 0; Qk < mk.length; Qk++) Gk[Qk] = mk.charCodeAt(Qk);
          return Gk
        }
        Gk.d(mk, {
          d: () => Qk
        })
      },
      66189: (kk, mk, Gk) => {
        Gk.d(mk, {
          d: () => Bk,
          e: () => ik,
          g: () => vk,
          i: () => zk,
          j: () => Ak,
          n: () => sk,
          q: () => Sk,
          r: () => Kk,
          v: () => rk,
          w: () => fk,
          y: () => Nk,
          A: () => uk,
          E: () => Yk,
          I: () => Dk,
          J: () => tk,
          K: () => Wk,
          O: () => wk,
          Q: () => bk,
          S: () => ak,
          W: () => yk,
          X: () => Fk,
          $: () => Vk,
          bb: () => Ok,
          cb: () => Ek,
          fb: () => Tk
        });
        var Qk = Gk(66134),
          hk = Gk(745),
          ck = Gk(66196),
          xk = Gk(66156),
          Hk = Gk(66172),
          Jk = Gk(66181),
          dk = Gk(66185);

        function Zk(kk, mk, Gk) {
          const Qk = new Jk.b;
          for (const ck of Gk) {
            const kk = Qk.get(ck.chunkX, ck.chunkY, ck.chunkZ);
            if (!(0, hk.F)(kk)) throw new Error(`Duplicate chunk at ${ck.chunkX}, ${ck.chunkY}, ${ck.chunkZ}`);
            Qk.set(ck.chunkX, ck.chunkY, ck.chunkZ, ck.rle)
          }
          return new Hk.b(kk, {
            x: 0,
            y: 0,
            z: 0
          }, mk, Qk)
        }
        const jk = {
          treeJungleLarge1: Zk("treeJungleLarge1", {
            x: 31,
            y: 33,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, dk.d)("gIACAA==")
          }]),
          treeJungleLarge2: Zk("treeJungleLarge2", {
            x: 28,
            y: 35,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, dk.d)("gIACAA==")
          }]),
          treeMapleLarge1: Zk("treeMapleLarge1", {
            x: 24,
            y: 27,
            z: 24
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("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")
          }]),
          treeMapleLarge2: Zk("treeMapleLarge2", {
            x: 32,
            y: 34,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("iB4AAdIBAgAB0gEdAAHSAQEAAdIBHAAB0gGeBwAB0gEeAATSAQIAAdIBGQAB4w8BAALSAQIAAdIBGQAG0gEeAAHSAeoFAAHSAQIAAeMPAQAC0gEaAAHSAQIAAdIBAQAB0gEZAAHSARkAAdIBBAAB4w8B0gEZAAHSAQQAAdIBEQAB0gEDAAHSARwABdIBGQAB0gEBAAXSARoACNIBGQAB0gEBAAHSAQEAAtIBHAAB0gEBAAHSAY0FAALSAR0AAdIBAgAB0gEYAAHSAQEAAdIBAQAE0gEXAAjSARMAAtIBAgAB0gECAAHSAQQAAtIBEgAB0gEBAAHSAQMAA9IBAwAB0gETAAHSAQoAAdIBDAAD0gECAAHSAQEAAdIBGAAD0gEBAATSARkAAtIBAeMPAdIBAQAD0gEWAAHSAQEAAtIBBQAB4w8YAAHjDwHSAQEAAdIBHwAB0gEBAAHSAaoFAAHSAQIAAdIBAQAB0gEOAAHSAQYAAdIBAwAB0gECAALSAQHjDw0AAdIBBAAC0gEEAAHSAQIAA9IBAQAC0gENAAHSAQQAAeMPAQAB0gEBAAfSARQABNIBAQAC0gEBAAPSAQEAAtIBFAAC0gECAAPSAQEAAdIBAQAB0gEMAAHSAQEAAdIBAeMPAdIBAwAB0gEBAAHSAQMAAdIBEQAB0gECAAHSAQHjDwEAAtIBFgAD0gEBAAHSAQMAAtIBFgAB0gECAALSAQEAAdIBGQAB0gEFAALSAQEAAdIBHAAD0gEdAAHSAR8AAdIB3QQAAdIBAQAB0gEGAAHSAQUAAQkDAAHSAQwAA9IBBAAB0gEBAALSAQMAAdIBAQAB0gEBAAHSAQ4AAtIBBAAB0gEBAAHSAQMAAuMPAQAB0gEB4w8B0gEB4w8MAAHSAQUAAdIBAQAB0gECAAHSAQEABdIBFAAB0gEBAAHSAQMABdIBAgAB4w8UAAHSAQIAAtIBAQAD0gEPAAHjDwcAAdIBBAAC0gEQAALSAQEAAtIBAQAB0gEXAAHjDwEABdIBAQAB0gEYAAHSAQHjDwHSAQEAAtIBAQAC0gEWAAXSAQIAAdIBGgAC0gEfAAHSAQIAAdIBAQAB0gEdAAHSAb0DAAHSAQIAAdIBHQAB0gF9AALSAQEAAdIBBgAC0gEBAAHSAQEAAQkBAAHSAQ0AAdIBAgABCQHSAQQAAtIBAQAB0gEBAAHSAQMAAtIBDgAC0gEGAALSAQIAAtIBAgAB0gENAAHSAQEAAdIBAQAB0gECAAEJAtIBAQAB0gECAAHSAQEAAtIBAQAB0gEMAAHSAQcAAdIBAwAG0gEVAAHSAQQAA9IBAQAB4w8B0gEcAAHjDwLSAQ4AAtIBAeMPAQAB0gEBCQIAAtIBFgAE0gEBAAHSAQEAA9IBFwAB0gEBAAPSAQEAAdIBAQAB0gEWAALSAQEABNIBGQAB0gEBAAXSARkAAdIBAQAC0gEBAAPSARsAAdIBAgAB4w+9AwAC0gEdAAPSAQEAAdIBHAAB0gFgAALSAQMAAQkB0gEBAAHSAQIAAgkDAAHSAQsAAdIBAQkB0gEBCQYABtIBAQABCQEAA9IBCQAB0gEBAAXSAQQABNIBAeMPBAAB4w8B0gEMAAHjDwHSAQEAAtIBAgkD0gEDAAHSAQYAAdIBCwAB0gEFAAHSAQEJBAAC0gEBAAHSAQQAAdIBEQAD0gEDAAPSAREAAtIBAQkDAAHSAQEAAdIBBQAC0gENAAHSAQEAAtIBAgABCQHSAQEAAdIBFgAB0gEB4w8G0gEBAAHSAQEAAdIBFQAC0gECAAPSAQEAAdIBFwAC0gEBAATSARkAAtIBAQAG0gEYAAHSAQEABNIBGwAB4w8BAAHSAQEAAdIBvAMAAdIBAQAD0gEbAAPSAR4AAtIBAeMPSQAB0gERAALSAQIJBAABCQMAAgkB4w8DAAHSAQwAAtIBAQkB0gEBAAHSAQEJBAAB0gEDAALSAQIAAeMPAdIBDgAD0gEBCQMAAdIBAwAC0gECAAHSAQEAAtIBCgAB0gEBAATSAQIAA9IBAgAC0gEB4w8BAAHSAQEABNIBCwAB0gELAAHSAQIAAdIBAgAB4w8C0gERAAHjDwLSAQMAAdIBAgAB0gEBAALSAQ0AAdIBAQkBAAHjDwIAAdIBAeMPAwAB4w8B0gEQAALSAQEABdIBAeMPAQAB0gEVAALSAQMABdIBGgAC0gEB4w8B0gECAAHSARUAAdIBAwAB0gEBAALSARkAAeMPAdIBAeMPAdIBAQAB0gEcAAXSARsABNIBHgAB4w+eAwAB0gEBCQHSAR0AAdIBAQAC0gEbAALSAQEAAdIBHQAB0gEFAAEJHwADCQQAAdIBEQAB0gEBAAEJBwABCQEAAdIBAQAB0gEQAAPSAQEAAdIBAQkHAAHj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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, dk.d)("gIACAA==")
          }]),
          treePalmLarge1: Zk("treePalmLarge1", {
            x: 11,
            y: 14,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("xQoAAeYP/gcAA/ADnQgAA/AD2wcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AOdBQAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMbAAHmDwHwAwIAAfYDAgAB8AMB5g8ZAAXwAx0AAfADvAcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AP8BwAD8APdBwAD8AP+BwAB5g+6tQEA")
          }]),
          treePalmLarge2: Zk("treePalmLarge2", {
            x: 13,
            y: 16,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("hgsAAeYP/gcAA/ADnQgAA/AD/QcAA/AD2gcAAfADBwAB8AMYAALwAwEAAfADAQAC8APcBAAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDGgAB5g8B8AMDAAH2AwMAAfADAeYPFwAH8AMcAAHwA7sHAAHwAwcAAfADGAAC8AMBAAHwAwEAAvAD+wcAA/AD/QcAA/AD3QcAA/AD/gcAAeYP+aQBAA==")
          }]),
          treePineLarge1: Zk("treePineLarge1", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, dk.d)("zUgAA9AB/AcAAdABAagNBNABGwAD0AGdBwAB0AEgAALQARsAAeQPBtABGgAD0AEBCgHQAR0AAtABHgAC0AEfAAHkD7wGAALQAQIKHQAB0AECCgHQARsAAtABAgoC0AEBqA0ZAAHQAQMKAtABGwAC0AEBCgHQAR0AAdABAQoB0AEdAAPQAR4AAeQPnQYAAdABAgoB0AEbAAHQAQHkDwIKAtABGQAD0AECCgPQARkAAtABAwoB0AEcAAPQAR4AAtABHgAB0AEfAAHQAb0GAAHQAQEAAagNAdABGgAD0AEB5A8E0AEaAAHQAQEKA9ABHAAD0AG7BwAG0AEcAAHQAQEAAdABj4cBAA==")
          }]),
          treePineLarge2: Zk("treePineLarge2", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("qwIAAdABAagNAtABHAAE0AG7BwAD0AEB5A8B0AEB5A8aAAHkDwbQARkABdABuwcABtABFgAL0AEUAAHQAQHkDwPQAQkAAdABsgcABtABAeQPBNABFAAM0AEB5A8C0AEPAAPQAQHkDwLQAQQAAtABAgAF0AEOAAHQAQIAAdABCwAC0AGVAQAC0AEB5A8eAAHQAbwFAAHQAQGoDQTQAQGoDRYAAagNC9ABEwAQ0AEOAAHQAQEKBtABAgAB5A8B0AEB5A8CAAPQAQEKAdABDAAC0AEB5A8B0AEBAAHkDwsAA9ABdQAB0AEdAAXQARwAAeQPAtABuwUACNABFQAF0AEB5A8H0AERAAHQAQEKAeQPDdABAQoB0AEMAAnQAQIAA9ABAwAF0AELAALQAREAAdABdAAB0AEBqA0B0AEcAAXQARsABdABuQUACdABFAAB0AEBCgHQAQHkDwrQAQEKAdABDgAT0AEBqA0LAA7QAQQAA9ABAeQPkgEABdABGwAE0AEYAAPQAQEAA9ABAeQPAwAB5A8C0AG4AQABqA0fAAPQAdkDAArQAREABNABAQoB0AEB5A8E0AEB5A8D0AEBCgPQAQ0AFNABDAAE0AECAAfQAQQABdABcQAB0AEBqA0C0AEbAAfQAQEAAagNFwAG0AEBAAPQAQEKEQAB0AEBCgPQAQHkDwjQAQEKAdABEgAH0AEDAALQAZcBAAPQAQHkDxwABdABAeQPGwAD0AH+AQADCh0AAagNmAEAAdABAQAF0AEBqA0D0AEB5A8C0AEPAArQAQHkDwTQAQHkDwTQAQwAB9ABAeQPCNABAeQPAtABAeQPAdABAagNEAAE0AEB5A8E0AEGAAPQARMAAdABPQAC0AEcAAHQAQHkDwPQAQEAAdABGAAK0AEBChQAAQoM0AERAALQAQEKAtABAuQPBtABAQoC0AESAAPQAQHkDwPQAQQAAtABeAAD0AEaAAHQAQGoDQXQARgACdABAeQPFwAH0AF8AAHQAQHkD30ABQocAAMKfQAC0AEVAAGoDQPQAQHkDwrQAQGoDQLQAQ0ACNABAeQPC9ABCwAC0AEB5A8O0AEC5A8F0AEOAAPQAQIABtABAeQPBQAD0AERAAPQAR4AAtABGwAD0AEBqA0C0AEYAAnQARcAAQoI0AEBCgHQARMAAtABAQoH0AEB5A8BCgLQAREAD9ABAeQPEQAG0AEB5A8D0AEDAAHQAXcAAtABAagNGwAC0AEB5A8D0AEB5A8BqA0WAAzQARUAAeQPCdABeQABqA0D0AEcAAPQAVwABwoaAAUKHAADCgGnDRwAAwodAAMKHAAC0AEBCgHQARQAE9ABCwAN0AEB5A8J0AEJAAnQAQIKAeQPCdABAQAD0AENAALQAQMAAwoB5A8B0AEB5A8B0AEEAATQARIAAagNAQoB0AEeAAEKAdABGQAB5A8B0AEEAALQARcAAagNA9ABBAAD0AETAALQAQHkDwEKBNABAgABCgHkDwEAAdABEQAP0AESAAHkDwrQAQHkDwLQARIAC9ABHAAD0AE+AAHQARwAAuQPBNABFwAL0AEUAAHQAQHkDwEKAtABAeQPBdABAeQPFQAB5A8E0AEB5A8E0AEbAATQAVkAAtABAagNAdABAagNAdABGgAF0AFbAAcKGQAHChoABQobAAUKAdsBGAACvgcFCgHbARkAAagNBQoB2wERAATQAQGoDQTQAQQKCNABCgAF0AEB5A8D0AEB5A8ECgvQAQGoDQYAAdABAgAD0AEC5A8C0AEDCgbQAQHkDwPQAQHkDwLQAQsAA9ABAwAECgPQAQQABdABDAAB0AEEAAIKAeQPHgABCgHQARkAAdABAagNBAAB0AEB5A8B0AEUAAXQAQYAAtABEgAF0AEBCgLQAQMABdABDwAK0AECAAPQAQHkDwPQAQ4AA9ABAeQPBtABAagNBdABAeQPEQAH0AEB5A8C0AEbAATQAR0AAtABHgAD0AEbAATQAQHkDwGoDQHQARUAAagNAeQPAdABAQoC0AEB5A8E0AEB5A8TAALQAQHkDwLQAQHkDwfQARQAC9ABGQAH0AE6AAGoDR0AB9ABGQAH0AEaAAPQATsACQoYAAcKGQAHChkABwoXAAO+BwYKAdsBFwAB3QEHCgHbARAAB9ABAd0BBgoG0AEBqA0KAAfQAQHkDwHdAQYKCtABAeQPCQAF0AEB3QEGCgLQAQHkDwTQAQHkDwTQAQoAA9ABAgAFCgPQAQMAAdABAgAD0AEMAAHQAQIABAoB5A8cAAMKAdABGAAE0AECCgPQAQHkDxQABdABAQACCgIAAagNA9ABEAAH0AECCgHQAQIAAtABAQAD0AENAATQAQHkDwbQAQIAAeQPB9ABDAAL0AEBAAPQAQHkDwPQARAABdABAeQPBNABGwABCgPQARwAAgoC0AEcAAIKAtABGAAE0AEDCgPQAQGoDRQAAdABAuQPAdABAwoB0AEB5A8D0AEB5A8RAAPQAQHkDwLQAQEAAQoB0AEB5A8F0AESAAPQAQHkDwLQAQEKBtABFwAC0AEBCgTQAQHkDxkAAdABAgoD0AEaAAHQAQIKAdABGQAD0AEBAAIKA9ABGAAC0AEDCgIAAdABGgAD0AE7AAkKGAAHCgGnDRgABwoZAAcKFwACvgcGCgHQARkABgoB0AESAAXQAQEAAd0BBAoF0AEBqA0E0AEJAAjQAQHdAQQKDdABBgAC0AEBAALQAQHkDwLQAQHdAQYKCdABAeQPAtABCgAB5A8C0AECAAUKAdABBAAC0AECAAPQAQwAAdABAgAFChsAAagNAwoB0AEXAAXQAQQKAagNAdABEwABqA0D0AEDAAIKBtABEAAF0AEB5A8C0AECCgIAAeQPBNABAagNDAAK0AEBCgGoDQIACNABCwAB0AEB5A8H0AEBCgHQAQIAA9ABAeQPAdABAeQPAtABDwAF0AEBCgXQARYABNABAgoC0AEbAAHQAQIKAtABGQAC0AEDCgPQARgAA9ABAgoCAAHQAQHkDxQABtABAgoG0AERAAfQAQEKBdABAeQPAdABEgAG0AEBCgbQARQABdABAQoF0AEZAAHQAQIKBNABGAAC0AEDCgLQARcAAdABAagNAdABAQACCgIAAQoB0AEWAATQAQEKAdABAgAD0AEXAAHQAQHkDwEKAdABOwAJChgABwoZAAcKGQAGChgAAr4HBQoB0AEaAAUKAtABEgABqA0D0AECAAHdAQEKAdABAwoE0AEB5A8E0AEJAAXQAQHkDwLQAQHdAQUKCNABAeQPA9ABBgAE0AEB5A8D0AEB3QEFCgzQAQsAA9ABAgABCgHQAQHkDwPQAQMAA9ABAgAD0AEMAAHQAQIAA9ABAQocAAHQAQIKGQAD0AEECgTQARMAAtABAeQPAtABAgACCgbQAQ8AAagNA9ABAeQPBNABAgoB0AEB5A8G0AEOAAjQAQIKAgAI0AELAAXQAQHkDwPQAQIKAgABqA0B5A8F0AEB5A8PAAXQAQIKAgAC0AEXAAHkDwLQAQIKAdABAQAB0AEaAAHQAQIKAdABGwAC0AEDCgHQARkAAdABAuQPAgoE0AEUAALQAQHkDwPQAQIKB9ABEAAH0AECCgHkDwbQAREAAdABAeQPBNABAgoD0AEB5A8C0AETAATQAQUKAtABGQAECgGoDQHQARkAAeQPAwoCAAHQARcAA9ABAQACCgIAAtABFgAE0AECCgIAA9ABFwAC0AECCjsACAoYAAG+BwcKGQAGChoABgoZAAK+BwMKHQACCgIAAtABAeQPEQAE0AEEAALQAQIKCdABCQAI0AEB5A8D0AEBCgfQAQHkDwHQAQHkDwLQAQcACNABAQAD0AEBCg3QAQcAAdABAwAD0AEBAAEKAdABAgoDAALQAQYAAdABAeQPDwAB0AEBAAIKHgACChoAAeQPAdABAagNAdABAgoB5A8D0AEUAAXQAQHkDwIKAdABAuQPAtABEQAJ0AEBCgfQAQ4ACtABAQoH0AEB5A8B0AEMAATQAQHkDwXQAQEKAgAF0AEB5A8RAAXQAQIKAgAC0AEXAALQAQEAAgoCAAHQARsAAgodAAHQAQIKHAAC0AECCgHQAQGoDQHQARYAAagNA9ABBAoG0AEQAAXQAQHkDwHQAQIKB9ABEgAF0AECCgXQARUAA9ABBQoB0AEaAAMKAgAB0AEbAAIKGgAD0AEBAAIKAgAB0AEBqA0WAAPQAQQKAeQPAtABGgAD0AE5AAkKGAABvgcGCgGoDRkAAagNBAobAAHcAQMKAr4HGQAC3AEDCh4AAdABGAAB5A8D0AECAAXQAQHkDwbQAQsABdABAeQPEdABCQAL0AEBAAvQAQHkDwkAAdABBQAD0AEEAAPQAQYAAtABDgAB0AE+AAnQARYAAdABAeQPBtABAQAD0AESAALQAQHkDwbQAQHkDwLQAQHkDwEAAdABEAAB0AEB5A8O0AEB5A8B0AEOAArQAQGoDQfQAREABNABBQAB0AEbAAHcAR8AAtwBHgAC3AEeAALcAQLQAQEAAdABFAAC0AEBAAGoDQHQAQEAAtwBAdABAQoC0AEB5A8B0AESAAbQAQLcAQbQARMABdABAtwBAeQPA9ABFgAC0AEBAAEKAtwBAgAB5A8aAAHQAQLcAR4AAtwBGwABqA0B0AEBqA0C0AECAAHQARgAB9ABHQAB0AE6AAcKGgAEvgc+AAS+Bx4AAacNOAAB0AEBqA0B5A8D0AEB5A8G0AEBAAGoDQHQAQ0AFNABDAAJ0AEB5A8CAAvQAQkAAdABBQAD0AEMAALQAU8ABNABAagNA9ABFgAI0AEBAALQARMACNABAuQPAdABAQoB5A8C0AERAAHQAQHkDw/QAQ4AAdABAeQPCtABAgAC0AEB5A8UAAHkDwHQAQQAAdABfAAB5A8CAATQARQAAdABAwAB0AEB5A8C0AEBAATQARIACtABAQoC0AEVAArQARkAAeQPXQAC0AEB5A8B0AEBqA0C0AEbAAXQAVkAAdwBHwAB3AEDvgc+AAS+B1gACdABAagNAdABEgAD0AEBCgbQAQHkDwPQAQEKAuQPAtABCwAF0AEB5A8E0AEBAATQAQEKAtABAuQPA9ABCgAC0AEHAAHQAQcABdABUgAD0AEB5A8B0AEYAAHkDwHQAQHkDwfQARYAAQoK0AETAALQAQEKCNABAQoC0AEQAArQAQHkDwHQAQEABNABEQAD0AEKAAHQAXkAAagNAtABGAAB0AECAAjQARQADNABFgAC0AEB5A8G0AF6AAHkDwLQAR0AA9ABlwIAAQoE0AEBqA0E0AEUAALQAQEKAdABAeQPBdABAeQPAtABAuQPAQoC0AEMABHQAQEAA9ABAeQPCwAD0AEFAAXQAQQABNABcgAH0AEBChYAB9ABAeQPAtABFQABCgLQAQHkDwfQAQEKAdABEQAC0AEBCgrQAQEKAtABEgAC0AEDAAHkDwLQAQMAAtABeQAC0AEcAAHQAQHkDwTQAQHkDxYACtAB1wMACNABFAAO0AEBCgHQAQ4AAtABAQoE0AEB5A8J0AEBCgPQAQoABdABAwAG0AEDAAHQAQHkDwPQAQsAAdABCAAB0AEB5A8HAALQAVQAAeQPAtABAagNGgAI0AEVAAIKDNABEQAD0AEB5A8K0AEBCgHQARMAAdABCAAC0AGXAQAC0AECAAHQARwAA9AB2wMAB9ABFgAB0AECAAPQAQHkDwjQAQ8AAdABAQoO0AECCgHQAQsAAtABAQoC0AECAALQAQHkDwTQAQIAAdABAuQPA9ABCwAB0AEB5A8GAAPQAQYAAdABAeQPAdABcwABqA0B5A8E0AEaAAfQARUABdABAeQPBdABAeQPAtABtwEAAdABIAAB0AHdAwAD0AEB5A8B0AEBqA0ZAAHkDwrQAQGoDRAAC9ABAQAD0AEB5A8OAAHQAQEKCtABAwAF0AEB5A8MAAHQAQHkDwUAAtABAeQPBQAD0AF2AATQARsABdABGwAF0AG7BQAE0AEaAAfQAQHkDwLQARMADdABAeQPAdABDwAM0AECAAXQAbQBAAPQAQHkDx0ABNABuwUABdABGAAL0AEUAAzQARQAAdABAeQPBNABvwEAAdAB3gUAAagNAeQPAtABGwAB0AEB5A8F0AEZAAPQAQHkDwPQARkAAeQPAdABoAcAAdABHgAB0AEB5A8C0AEcAAXQAdEtAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, dk.d)("y1AAA9ABvAcAAtABAagNPAABqA0F0AEbAAHkDwLQAZwHAAPQAQHkDx4AAtABGwAG0AEbAAHQAQHkDwHQAQEKAdABHAAD0AH7BgAD0AECCh0AAdABAgoB0AEaAAHkDwLQAQIKAtABGgAB0AEDCgLQARoAAtABAgoB0AEcAAPQAR4AAdABHwAB0AGcBgAB0AEB5A8B0AECCgHQAQGoDRsAAdABAgoB0AEaAAPQAQIKA9ABGQAC0AEDCgHQARoAAdABAwoB0AEcAAHQAQEKAdABHQAB0AEB5A8B0AEdAALQAZwGAAfQARwAAdABHAAC0AEB5A8F0AEZAALQAQEKAdABAeQPAtABGgAB0AEB5A8BCgHQAR0AAtAB2wYAB9ABOgAC0AEB5A8C0AEdAAHQAQHkDwLQAR0AAdAB/QYAA9ABAeQP8ncA")
          }]),
          treeSpectralLarge1: Zk("treeSpectralLarge1", {
            x: 37,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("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AuAMAv8MAwAD/wwTAAH/DAEAA+AMBQAC4AwB/wwTAAH/DAEAA+AMBAAF/wwHAAL/DAkAAv8MAuAMAf8MAQAB/wwCAAH/DAHgDAEAAeAMCAAD/wwDAAHgDAQAAf8MAgAB4AwFAAT/DAgABP8MAQAD4AwDAAH/DAEAAf8MAQAB/wwEAAHdDALgDAH/DAcABv8MA+AMAwAB/wwBAAHgDAH/DAEAAeAMBwAB/wwFAALgDAP/DAMAAuAMCAAB/wwLAAH/DAEAAf8MAuAMBQAB/wwXAAHgDAL/DBsAAf8MAgAB/wwB4AwB/wwGAATgDAQAAf8MDgAB4AwBAAH/DAYABOAMBAAB/wwSAAPgDAMABv8MAQAB/wwNAAH/DAHgDAIAA+AMAf8MAgAH/wwBAAH/DMcDAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAC/wwB4AwB/wwUAALgDAH/DAUAAf8MAuAMAv8MEgAE4AwFAAb/DBEAA+AMAQAB/wwFAAHgDAb/DAMAAv8MCAAB/wwD4AwD/wwDAAHgDAMAAf8MAwAC4AwCAAP/DAMAAuAMAgAD4AwBAAHgDAH/DAHgDAQAAf8MBgAC/wwC4AwD/wwB4AwCAATgDAEAAf8MAwAB/wwLAAP/DAEAAuAMBQAD4AwCAAH/DAMAAf8MDgAB4AwD/wwFAAHgDBcAAf8MAeAMAf8MBgAB4AwUAAH/DAHgDAH/DAcAA+AMDAAB/wwIAAHgDAQAAeAMAf8MAQAB3QwD4AwCAAH/DAgAAf8MAwAB/wwIAAPgDAIAAd0MA/8MAQAB/wwIAAH/DAMAAf8MAwAB/wwB4AwB/wwCAALgDAL/DAEABv8MiQUAAuAMFAAC4AwGAAL/DAPgDAEAAf8MDwAD4AwIAAT/DALgDA4AB+AMBAAB/wwBAAL/DAEAAv8MAuAMAf8MAQAC4AwBAAHgDAMABuAMAv8MAQAB/wwBAAH/DAQAAf8MAeAMAwAC4AwBAAbgDAEABuAMAQAB/wwOAAL/DAEAA+AMAQAH4AwDAAH/DBEAAf8MAuAMAf8MBQAB4AwFAAP/DAEAAf8MDQAB/wwGAAPgDAQAA/8MAQAB/wwMAAL/DAUABOAMBAAD/wwBAAH/DAwAAf8MAwAB/wwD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/wwCAAL/DAHgDAH/DAkAAv8MAgAB/wwDAAL/DAEAAf8MAuAMAQAB/wwBAAHgDAEAAeAMAf8MAeAMAf8MCQAD/wwFAAHgDAEAAv8MAQAC4AwB/wwB4AwB/wwCAAHgDAL/DAwAAv8MBAAB/wwB4AwD/wwBAAL/DAEAAf8MAQAD/wwJAAL/DAHdDAYAAf8MAQAB3QwBAALgDAL/DAEAA/8MVgAH4AwaAAXgDPgDAAHgDB8AAuAMIAAB4AwyAAH/DAEAAf8MHwAB4AwdAAH/DAEAAv8MAQAB/wwbAAP/DAHgDAoAAuAMEAAB4AwBAAH/DAgAAv8MBOAMBQAB/wwUAAH/DAEAAf8MBuAMAf8MAgAB/wwSAAn/DAHgDAEAA+AMEgAB/wwBAAL/DAHgDAEAAf8MAeAMAQAC/wwB3QwUAAH/DAMAAd0MAf8MAd0MAf8MAQAB3QwB/wxYAAXgDJAEAAH/DB8AAf8MEgAB/wwMAAH/DBIAAf8MDAAB/wwKAAH/DAcAAf8MCwAB/wwB4AwKAAH/DAcAAf8MCwAB4AwB/wwBAAH/DAgAAf8MBwAB/wwLAAL/DAoAAf8MBwAB/wwOAAH/DAgAAf8MAeAMBgAB/wwNAAH/DAcAAf8MAQAG4AwB/wwB4AwB/wwYAAH/DAfgDBcAAeAMAv8MA+AMAv8MAQAC/wwVAAHgDAH/DAEAA/8MAQAD/wwYAAL/DAHdDAH/DAHgDJkGAAH/DBMAAf8MAQAB4AwJAAH/DBMAAeAMCwAB/wwfAAL/DAMAA+AMAf8MFAAC4AwBAAP/DAbgDAH/DBMAAv8MAQAC4AwD/wwD4AwC/wwUAAv/DBkAA/8MAd0MAf8MAeAMAf8M2gUAAf8MHwAB/wwCAAH/DBMAAf8MCAAB/wwCAAH/DAIAAf8MEAAB/wwIAAH/DAIAAf8MAgAB/wwQAAH/DAcAAf8MAeAMAgAB/wwCAAH/DBAAAf8MAQAD/wwHAAH/DAEAAv8MDwAB/wwC4AwD/wwB4AwBAAH/DAEAAf8MAQAD4AwBAAH/DA8ABv8MAuAMAgAB/wwB4AwB/wwC4AwC/wwRAAH/DAEAAv8MAeAMAf8MAeAMBP8MAeAMAQAB4AwB/wwRAAHdDAL/DAHdDAIAAd0MAf8MAt0MAQAD/wyvBgAB/wwfAAH/DAMAA/8MAwAB/wwVAAH/DAIABf8MAgAB/wwEAAH/DBAAAf8MAQAB4AwF/wwB4AwBAAH/DAIAAf8MAgAB/wwQAAf/DALgDAH/DAHgDAX/DBEAAf8MAQAD/wwC4AwD/wwCAAHdDAH/DAHdDBIABf8MAgAB3QzZBQAB/wwfAAH/DB8AAf8MCwAB/wwTAAH/DAsAAf8MEgAB4AwD/wwJAAH/DBEABv8MCAAB4AwQAAH/DAHgDAX/DALgDAQAAv8MAeAMEAAH/wwF4AwBAAHgDAH/DBEAAd0MBv8MA+AMAf8MBAAB/wwRAAHdDAH/DALdDAL/DAHdDAL/DEgA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, dk.d)("w18AAf8M3wcAAf8MPAAB/wzBBgAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MHQAB4AwBAAH/DL0HAAH/DAHgDAEAAf8MHQAD4AwB/wwbAAX/DPsFAAH/DB8AAf8MYAAB/ww/AAPgDAH/DBsABeAMHAAD4AycBwAB/wwfAALgDAP/DBsABOAMHAAC4AwD/wybBgAB/wwfAAH/DCIAAf8MHAAB/wwB4AwBAAH/DBwAAf8MAQAC/wwcAAHgDAIAAf8MHAAD4AwB/wwcAAHgDAP/DJwFAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MXwAB/wwfAAHgDAH/DB4AAf8MHwAC/wwBAAHgDBwABP8MnAYAAf8MfwAB/wwfAAH/DB8AAf8MAeAMAf8MHQAB/wygDwAB/wwfAAH/DB8AAf8MHwAB/wzeDgAB/ww/AAH/DL8IAAH/DB8AAf8M3wYAAf8MHwAB/wwfAAHgDP8wAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, dk.d)("EgAB/wwfAAH/DN8HAALgDAH/DB0AAeAMAd0M3QcAAf8MA+AMAf8MHAAB/wwB4AwC3QwcAAH/DAHgDB4AAd0MngcAAf8MA+AMAf8MGwAC/wwB4AwB/wwcAAH/DALgDAL/DBsAAf8MnQcAAeAMAQAE4AwB/wwEAAL/DBQAAv8MAuAMBQAB4AwXAAH/DAHgDAL/DAUAAd0MAf8MFQAD/wwB3QwdAAH/DP0GAAH/DAPgDAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAC/wwB4AwBAAHgDAQAAd0MAuAMEwAB4AwD/wwB4AwB/wwFAAL/DBUAAf8MAQAB3QwB/wwGAAH/DBQAAf8MAd0M/QYAAf8MAeAMA/8MAwAD/wwC4AwB/wwB4AwQAAH/DAEABP8MBAAC/wwB4AwC/wwRAAb/DAQABP8MFAAC/wwJAAHdDBQAAv8M/QYAAeAMBf8MBAAC4AwTAAf/DAMAAuAMA/8MEQAH/wwDAAHdDAIAAf8MEwAE/wwB3QwcAAHdDPwGAAH/DALgDAX/DAEAAeAMBP8MAQAC4AwPAAL/DAHgDAX/DAIAAv8MAt0MAf8MEQAB/wwB4AwG/wwKAAH/DA8AAf8MAd0MA/8MCwAB/wwPAAH/DA8AAf8M5gYAAv8MBgAC4AwF/wwB4AwBAAX/DAsAAf8MBQAB/wwBAAHgDAX/DAMAAv8MAd0MDAAB3QwFAAHgDAEABv8MEAAB/wwIAAH/DAHdDAEAAf8MAd0MAf8MGgAB/wz2BgAB/wwHAAH/DALgDAEAA/8MAQAH/wwDAAH/DAQAAv8MAuAMBAAC/wwB4AwB/wwBAAP/DAEAAv8MAd0MA/8MBAAB/wwEAAH/DAHgDAHdDAL/DAIAA/8MAuAMAQAD/wwLAAH/DAQAAv8MBwAB4AwB/wwB3QwBAAH/DAwAAv8MHwAB/wzmBgAB4AwBAAL/DAMAAf8MAuAMAf8MAeAMAgAI/wwJAAL/DALgDAQABP8MAwAH/wwKAAP/DAQAAv8MAeAMAf8MBQAB3QwC/wwEAAL/DALgDAYAAf8MBQAC4AwD/wwMAAPgDA0AAd0MEAAC3QzpBgAC4AwB/wwBAAH/DAEAAeAMAf8MAwAH/wwBAAH/DAsAAeAMAf8MAQAB/wwBAAL/DAHgDAH/DAMABf8MAwAB/wwB4AwB/wwIAAP/DAMAAf8MAd0MAv8MBAAD/wwB3QwB/wwCAALgDAEAAf8MBwAC/wwDAAH/DAIAAt0MCAAB/wwDAAH/DAEAAf8MHwAB/wziBgAB/wwDAAH/DAEAAf8MAQAD/wwDAAH/DAHdDAH/DAEABv8MAQAB4AwGAAL/DAIAAv8MAQAE/wwB4AwB/wwB4AwB/wwDAAb/DAIAAuAMBAAC/wwCAAf/DAHdDAP/DAQACP8MBgAB/wwBAAL/DAkAAf8MCAAB3QwC/wwIAAP/DBMAAv8MCQAB/wwB3QwUAAH/DAHdDMwGAAX/DAEAAv8MAeAMAwAE/wwE4AwBAAH/DAMAAf8MAeAMAf8MBOAMBf8MAuAMAf8MBAAE/wwCAALgDAQAAf8MAQAB/wwC4AwI/wwBAAHdDAH/DAUAAd0MAv8MAQAC4AwB/wwB4AwEAAb/DAIAA/8MCgAD/wwB4AwC/wwGAAX/DBEAAf8MAd0MAeAMAQAC/wwEAAHdDAEAA/8MEwAB3QwIAAL/DBYAAf8MpgYAAf8MAQAE4AwF/wwBAAH/DAEAAf8MBgAF4AwBAAL/DAIAAeAMAf8MBOAMBv8MAQAC4AwGAAH/DAEABeAMBQAE4AwH/wwJAAH/DAEAAf8MAQAE4AwCAAHgDAH/DAPgDAL/DAHdDAH/DAHdDAL/DAoAAf8MAgAC/wwBAAHgDAH/DAMAAv8MAQAB/wwBAAH/DBAAAv8MAQAC/wwB4AwBAAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAF/wwEAAHdDAH/DBUAAv8MAd0MqAYAA+AMBf8MCQAB/wwE4AwBAAH/DAEAAf8MAwAB/wwBAATgDAX/DAkAAeAMBP8MA+AMAf8MAgAC/wwC4AwBAAf/DAkAAd0MBP8MA+AMAgAB/wwCAAH/DAHgDAL/DAHgDAHdDAL/DAHdDAsAAf8MAeAMA/8MA+AMAQAB3QwBAAT/DAHgDAH/DBAAAd0MAQAB/wwBAAP/DAIAAv8MAwAC/wwRAAH/DAHdDAIAAf8MAeAMBAAB/wwC3QwVAAL/DKgGAAH/DAPgDAf/DAcACP8MBgAH/wwBAAP/DAYABv8MAQAC4AwEAAL/DAMABP8MCwAC/wwB3QwB/wwE4AwDAAb/DBIAAf8MBOAMBAAB4AwB/wwBAAHgDAL/DBEAAeAMAf8MAuAMAf8MBAAB/wwB3QwC/wwB3QwSAAL/DAHgDAH/DAcAAd0MFQAC/wwB3QwB/wypBgAB/wwB3QwB/wwBAAX/DAcABP8MAQAB4AwB/wwGAAL/DAUABf8MBgAB/wwB3QwB/wwB4AwCAAHgDAgAAv8MBQAB/wwB3QwB/wwKAAL/DAPgDAYAA/8MEgAC/wwD4AwGAAHgDAH/DBMAAf8MAeAMA/8MBgAC/wwTAAHdDAP/DB4AAv8MqgYAAd0MAgAG/wwIAAHgDAEAAeAMAf8MAeAMAf8MDQAD/wwB3QwB/wwIAAP/DAEAAuAMDgAC/wwLAAL/DAPgDBwAAf8MA+AMHAAD/wweAAHdDAH/DAHdDMwGAAb/DAcAAv8MAgAB/wwQAAL/DAoAAd0MAv8MAQAB/wwB4AwOAAHdDA0AAv8MAuAMHQAC/wwB4AwcAAH/DAHdDAH/DAHgDB4AAv8MzgYAAv8MAd0MCQAB/wwBAAH/DCIAAeAMHgAC4AwdAAL/DAHgDBwAAf8MAQAC/wweAAHdDP8GAAL/DB8AAeAMHQAC/wwB4AwfAAHgDP4GAAH/DB8AAf8MHwAB4AwgAAH/DB4AAv8M3wcAAf8MgD8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, dk.d)("oDgAAf8MHwAB/wwfAAHgDB8AAv8M3gcAAeAMAf8MHgAB4AwB3QyfBwAB/wwfAAH/DB4AAeAMAf8MHgAB/wwB4Ay+BwAB4AwfAAHgDAH/DJ4PAAH/DP8HAAH/DAIAAv8MHAAB/wwB3QzdBwAC/wwBAAH/DAHgDBwAAd0MAeAMAd0M3AcAA+AMAv8MGwAB3QwB/wwB3QwC/wzbBwAE/wwB4AwbAAHdDAL/DAHgDNwHAAL/DAHgDAH/DBwAAf8MAd0MAf8MAd0MHAAB/wwfAAH/DD8AAf8M3wYAAf8MAeAMAv8MHAAB4AwC/wxdAAH/DP8GAAH/DAIAAf8MHAAD/wwdAAHgDAH/DAHdDB0AAeAMHwAB/wwfAAHdDOAGAAH/DB4AAv8MHgAB4AwB/wwfAAH/DB4AAf8MHwAB/wzgBgAB/wweAAL/DB4AAeAMAv8MHQAC/wwfAAH/DB4AAd0MgAcAAf8MPgAC/wweAAH/DL8HAAH/DB8AAf8MAQAB/wweAAH/DP4GAAH/DB8AAf8MHwAB/wwgAAH/DB4AAf8M/z4A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("zgQAAf8MHwAB/wwfAAH/DB8AAeAMHQAC/wwB4AwFAAH/DBcAAv8MAQAB/wwEAAH/DBcAA/8MAgAE/wwYAALgDAEABf8MGQAH/wwBAALgDAEAAf8MAgAC/wwRAAb/DALgDAEAAf8MAeAMFgAB3QwE/wwBAAHgDB0AAd0MAeAMAf8MAeAM9QUAA/8MHQAC4AwB/wwdAAT/DBsAAf8MAeAMAQAB4AwcAAT/DAEAA/8MGQAB4AwB3QwB/wwBAAP/DBwABP8MAgAB4AwdAAH/DAEAAf8MAeAMHgAB3QwB/wzYBAAB/wwcAAH/DAIAAf8MHAAB/wwCAAH/DBwAAf8MAgAB/wwcAAH/DAIAAf8MHAAC/wwB4AwB/wwcAAH/DALgDAL/DBsABv8MGgAB/wwB4AwG/wwXAAHgDAH/DAHdDAEAAf8MAwAC4AwXAAH/DAYAAv8MAeAMHAAD/wwB3QwB4AwfAAH/DB8AAf8MlwYAAuAMHAAC/wwD4AwBAAH/DBoABP8MAuAMGgAB3QwC/wwBAAL/DALgDAH/DBgAAf8MAeAMAwAC4AwB/wwdAAHdDAH/DAHdDAHgDB8AAf8MvgUAAf8MFgAB/wwIAAH/DBYAAf8MCAAB/wwWAAH/DAgAAf8MFgAB/wwBAAHgDAL/DAQAAf8MFgAB/wwB4AwB/wwBAAL/DAMAAf8MFwAB/wwC4AwB/wwB4AwC/wwBAAH/DBgAAf8MAeAMAf8MAQAB4AwD/wwZAAHdDAIAAd0MAf8MAd0MqtkBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, dk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, dk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, dk.d)("gIACAA==")
          }]),
          treeSpectralLarge2: Zk("treeSpectralLarge2", {
            x: 34,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, dk.d)("4EcAAf8MwR4AAf8MHwAB/wwfAAH/DB8AAf8MHQAB/wwBAAH/DP0GAAL/DB4AAv8MHgAC/wweAALgDAH/DB0AAf8MHwAB4AwBAAH/DB0AAf8MAQAB/wyABgAB/wwcAAL/DAEAAf8MHAAE/wwcAAT/DBwABP8MHAAC/wwB4AwB/wwcAAPgDAH/DBwAA/8MHQAC/wyeBgAC/wweAAP/DB0AA/8MHQAD/wwdAAL/DB4AAeAMAv8MHQAB/wwCAAH/DBwAAf8MwAUAAf8MHwAB/wwfAAH/DB4AAv8MHgAD/wwdAAP/DB0AA/8MHQAC/wweAAP/DB0AAv8MHgAD/wz/BQAB/wwfAAL/DBwABP8MHAAC/wwB3QwdAAL/DB4AAv8MHgAB/wwfAAHgDAH/DB4AAv8MoAYAAuAMHAAD/wwdAAL/DB4AAf8MAd0MHgAB/wwfAAH/DB8AAf8MHwAB/wyBBgAB/wwfAAL/DBwAA+AMHgAB4AweAAH/DL8HAAH/DAEAAf8MHQAC/wy+WQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, dk.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, dk.d)("gEAAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DL8HAAHgDB8AAeAMHwAB4AwfAAH/DP8GAAHgDB8AAuAMHgAB4AwfAAL/DB4AAf8M4AYAAf8MHwAB/wweAAHgDAH/DB4AAv8MHgAB/wwB3QzeBwAB/wwfAAH/DN8WAAL/DP4HAAHdDAH/DP4HAAH/DP93AA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("7wMAAf8MHwAB/wwfAAH/DB8AAf8MHAAB4AwCAAH/DBsAAf8MAuAMAv8MHAAB/wwC4AwcAAT/DAHgDBsABP8MHQAD3QydBgAB/wwfAAH/DB8AAf8MHwAB/wwgAAH/DEAAAf8MHQAD/wzx8QEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, dk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, dk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, dk.d)("gIACAA==")
          }])
        };

        function Mk(kk, mk, Gk) {
          const Qk = new Jk.b;
          for (const ck of Gk) {
            const kk = Qk.get(ck.chunkX, ck.chunkY, ck.chunkZ);
            if (!(0, hk.F)(kk)) throw new Error(`Duplicate chunk at ${ck.chunkX}, ${ck.chunkY}, ${ck.chunkZ}`);
            Qk.set(ck.chunkX, ck.chunkY, ck.chunkZ, ck.rle)
          }
          return new Hk.b(kk, {
            x: 0,
            y: 0,
            z: 0
          }, mk, Qk)
        }
        const nk = {
          rockJungleLarge1: Mk("rockJungleLarge1", {
            x: 30,
            y: 19,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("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")
          }]),
          rockJungleLarge2: Mk("rockJungleLarge2", {
            x: 29,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("zwEAAWcDAAFnGwAFZxwAA2f3BQABow8HAgGjDxgAB6MPdAABZwMAAWcbAAVnBgABZxUAA2cFAAVnFwABZwMABWcXAAhnGQADZ7kFAAGjDwMCBhwCAgGjDxQAAaMPCQIBow8WAAKjDwYCAaMPGQAGow8aAAGWAQEAAZYBAgABDhYAAWcIAAEOFAAFZwUAAWcBDgFnEwAFZwQABWcTAANnAwABZwEABWcXAAhnGAAFZxwAA2eXBQABow8CAgscAgIBow8QAAGjDwMCCBwCAgGjDxIAAaMPBAIEHAMCAaMPEwABDgKjDwgCAaMPFAABDgIAAqMPBAICow8BlgETAAFnAQ4BZwMABKMPFQAFZwIAAQ4DAAFnFAAFZwIAAQ4BAAZnAwABZw4AA2cCAAFnAQ4LZxIACGcCAANnEwAFZxwAA2eWBQABow8BAg4cAwIOAAGjDwICCxwCAgKjDw8AAwIKHAECAaMPEQACow8DAgYcAgIBow8NAAFnAwABZwIAAaMPCgIOAAVnAQABZwEAAqMPBgICow8PAAhnAQADow8BZwKjDwEAAWcSAAVnBAAFZwIAAWcQAANnAwABZwIAA2cBAAVnEgAFZwQABWcSAAVnBQADZxQAA2eVBQACAhEcAgIMAAICEBwBAgGjDwwAAaMPAQIOHAICAaMPDgABow8DAgkcBAINAAFnAgAEAgccAwICow8LAAVnA6MPAWcIAgKjDwEAAQ4LAAlnBwIBow8DAAEODAADZwEAA2cBAAejDwMAAWcBDgFnEwABZwMAAWcEAAVnEgAFZwQABWcMAAFnAwABZwIAA2cGAANnDQAFZxwAA2cGAAFnAwABZxsABWccAANnsQQAAgISHAECAaMPCgABow8BAhEcAgILAAEOAaMPAQIPHAICAaMPCwABDgEAAgINHAICAaMPCwABZwEOAWcBow8CAgscAgIBow8LAAVnAaMPAwIHHAMCAaMPDAAFZwEAAaMPCwIBow8OAANnAwACow8HAgKjDwIAAWcUAAejDwIABWcbAAVnDgABZw0AA2cNAAVnGwAFZwcAAWcUAANnBgAFZxsABWccAANnkAQAAgIUHAECCgACAhIcAQIBow8KAAGjDwECERwCAgwAAaMPAQIPHAICAaMPCwABZwEAAQINHAMCAaMPCgAFZwMCCRwDAgGjDwsABWcEAgccAgICow8NAANnAQADow8JAgGjDwFnAQABZwEAAWcBAAFnDAABDgIAAaMPBwIBow8BAAdnDAABDgMAB6MPAwAFZwwAAWcBDgFnCAABDhMABWcHAAEOEwAFZwYAAWcBDgFnEwADZwYABWcbAAVnHAADZ5AEAAECFRwBAgGjDwgAAaMPAQITHAICCgACAhIcAQIBow8KAAGjDwICDxwCAgGjDwkAAWcCAAGjDwFnDhwDAgoABWcCAgocAwICow8LAANnAQADAgkcAgIBow8RAAKjDwoCAqMPAwABZxAAAaMPCQIDAAVnDwAJow8DAAVnDAABZwQAApYBCQADZwsABWcIAAFnAwABZw4ABWcHAAZnDwADZwYAB2cZAAVnHAADZ48EAAGjDwECFRwCAggAAaMPAQIUHAECAaMPCQABAhMcAQIBow8KAAGjDwECEBwDAgwAAgIPHAICAaMPDAABow8CAgwcAgICow8BDggAAWcDAAFnAaMPAgIKHAMCAgABDggABWcBAAGjDwwCAqMPAQABZwEOAWcIAANnAwABow8KAgGjDwIABWcOAAqjDwMABWcKAAFnAwABZwQAAWcIAANnCwAFZwQAAWcFAAFnEQADZwUAAmcCAAVnGAAIZxkABmesBAACAhYcAQIHAAGjDwECDRwB+gkBvQcGHAECAaMPCAABow8BAgYcASgBLQQcAr0HBRwCAgoAAgIGHAEoBBwCvQcEHAICAaMPCgABow8BAhAcAgIBow8MAAGjDwECDhwCAgGjDwsAAWcCAAICDBwCAgGjDwoABWcBow8OAgGjDwIAAWcIAAVnAQABow8MAgGjDwEABWcHAANnAwAMow8BDgEABWcNAAGWAQQAAe0DAcMNAgABZwHTDQEAAQ4CAANnFAAB0w0DAAHTDQFnAQ4BZxcAAWcB0w0DAAHDDQRnFgABZwHDDQHTDQEAAtMNBGcWAAHtAwXTDQNnGAABZwIAAWcB7QOPBAABAhccAQIHAAGjDwECCBwCvQcDHAH6CQG9BwYcAQIBow8IAAICBxwCvQcCHAHUCwK9BwUcAgIJAAGjDwECDBwCvQcEHAICAaMPCQABDgGjDwECERwBAgGjDwoAAQ4BAAICDxwBAgGjDwoAAWcBDgFnAaMPAgINHAICCgAFZwGjDw8CAWcDAAFnBgAFZwEAAaMPDQIBow8FZwcAA2cCAAGWAQijDwECBKMPAgADZxQAAWcfAAHgDwUAAWcZAAHgDwQABGcXAAHTDQMAAdMNBGcXAAHTDQMAAdMNA2cYAAFnA9MNAWcB7QMbAALtA/EDAAECFxwBAgcAAaMPAQIIHAO9BwIcAvoJBhwBAgGjDwgAAQIHHAHMAQO9BwHUCwHgDwK9BwYcAQIJAAGjDwECCRwBvQcBHAHgDwK9BwUcAQIBow8KAAICChwB4A8GHAICCwABow8CAgkcAeAPBRwCAgGjDwoAAWcBAAGjDwICCBwB4A8EHAICAaMPCQAFZwGjDwkCAeAPBQIBow8KAAVnAQABow8IAgHgDwQCAaMPDAADZwMAB6MPAQIB4A8BAgOjDw8AAWcDAAFnAQABlgEBAAGWAQMAAeAPEwAFZwcAAeAPBQABZw4AA2cGAAHgDwEAAeAPAgAEZxcAAeAPAQAB4A8CAANnGAAB0w0BAAHgDwEAAdMNGwABZwPTDR0AAWcC7QPwAwABAhccAQIHAAGjDwECCBwEvQcD+gkGHAECAaMPCAABAggcB70HBhwBAgkAAaMPAQIJHAW9BwUcAQIBow8GAAFnAwABZwECERwCAgcABWcCAg8cAgIBow8IAANnAQABZwICDRwCAgFnAwABZwUABWcBow8PAgGjDwVnBgADZwIAAaMPDQIBow8CAANnDQAIow8BAgSjDxEAAWcHAAFnAwABZxEABWcFAAHgDxUABWcFAAHgDxYAA2cGAAHTDQMAAcMNGwABww0DAAHTDRwAA9MNAe0DHgABZ/ADAAECFxwBAgcAAaMPAQIKHAK9BwP6CQYcAQIBow8IAAECChwFvQcGHAECCQABow8BAgkcBb0HBRwBAgGjDwgAAWcBAAICERwCAgcABWcCAg8cAgIBow8HAAVnAaMPAgINHAICAaMPAQABZwcAA2cCAAGjDw8CAaMPBWcKAAEOAaMPDQIBow8BAAVnCgABDgEADaMPAwADZwoAAWcBDgFnAZYBBAABZwHDDQMAAdMNEQAFZwUAAdMNAgAB4A8B0w0BZwMAAWcMAAVnAQABZwMAAdMNAgAB4A8B0w0FZw0ABmcDAAHDDQHTDQHgDwLTDQEAA2cQAANnBAAF0w0bAAFnAe0DAQABZwHtA48EAAECFxwBAgcAAaMPAQIVHAECAaMPBwABDgICExwCAggAAQ4Bow8BAgkcAS0JHAECAaMPBwABZwEOAWcBow8BAhEcAQIBow8BDgYABWcCAg8cAgIBAAEOBgAFZwGjDwICDRwCAgGjDwFnAQ4BZwYAA2cCAAGjDw8CAaMPBWcLAAGjDw0CAaMPAQAFZwwADaMPAwADZwsAAWcHAAHtAwIAAe0DAZYBEQAFZwUAAWcGAAFnDgAFZwcAAe0DAgAFZw0ABmcFAALtAwEABWcOAAVnAwABZwIAAu0DAQADZxAAA2eYBAABAhYcAgIHAAGjDwECFRwBAgGjDwgAAgITHAECAaMPCQABow8CAhEcAgIJAAFnAQABow8BAhEcAQIBow8HAAVnAaMPAQIPHAECAaMPCAAFZwEAAgINHAICAgABZwcAA2cCAAGjDw8CAaMPBWcLAAGjDw0CAaMPAQAFZwwADaMPAQ4CAANnCQABZwMAAWcDAAGWAQgAAQ4OAAVnCwABZwEOAWcOAANnAQ4BZwkABWcOAAVnCAAFZw4ABWcJAANnEAADZ5gEAAICFRwCAgcAAaMPAQIUHAICCQABow8BAhMcAQIBow8KAAICERwBAgGjDwcAAWcDAAFnAgIPHAICCAAFZwGjDwICDRwCAgGjDwkAA2cCAAFnAgILHAICAaMPAWcDAAFnBgAFZwGjDw0CAaMPAQAFZwcAA2cCAAGjDwsCAaMPAwADZw4AC6MPGgABlgEDAAGWASIAAWcSAAFnBgABZwMABWcOAAVnBAAJZw4ABWcFAANnAQADZxAAA2eYBAABow8BAhUcAQIJAAICExwBAgGjDwkAAaMPAgIRHAICCwABow8CAg8cAgIBow8MAAGjDwECDxwBAgGjDw4AAaMPAgILHAICAaMPDQABZwIAAwIJHAMCDAAFZwKjDwsCAqMPDAAFZwIAAaMPCQIBow8PAANnBAAJow9AAAFnAwABZw4AAWcDAAFnBgABZwEABWcOAAVnBAAIZxAAA2cFAAVnHAADZ5AEAAECFBwCAgkAAaMPAgIRHAICCwACAhEcAQIBow8LAAKjDwECDxwBAgGjDwwAAQ4BAAECDhwCAg0AAQ4BAAGjDwMCCRwBAgFnAQIBow8BAAFnCgABZwEOAWcBAAQCBxwCAgVnCQAFZwOjDwkCAqMPA2cKAAVnAQABZwEAAaMPBwIBow8QAAZnAgAHow8TAANnCQABDh8AAQ4eAAFnAQ4BZxwABWcbAAVnHAADZ5AEAAGjDwECEhwCAgsAAgIRHAECAaMPCwABow8BAhAcAQIBow8NAAGjDwECDhwCAg8AAgIMHAICAaMPDwABow8EAgccAwIBow8BZw0AAWcCAAGjDwwCBWcJAAVnAQADow8HAgKjDwVnCQAFZwQAB6MPAwADZwsABmcBAAFnAwABZxUABWcBAAVnFgADZwMAA2cjAAFnHQAFZxsABWccAANnkQQAAgIQHAMCCwACow8PHAICAaMPDgAPHAECAaMPDwACAgscAgIBow8BDg8AAwIJHAMCAQABDg4AAWcCow8BAgFnCQICow8BZwEOAWcKAAFnAgAFZwgCAaMPAQAFZwkAB2cGow8BZwKjDwEABmcKAANnAQ4BZwcABWcBAANnDAAFZwMAAWcDAANnEQAFZwEABWcWAANnAgAFZxwAA2cBAAFnAwABZxsABWccAANnsgQAAaMPAQINHAICAaMPAQIOAAECDBwCAgGjDxAAAaMPAQILHAECAaMPEgADAgccAgIBow8TAAGjDwsCFAACZwGjDwICAWcEAgKjDwMAAWcOAAhnBKMPAwAFZwwAB2cBDgQAAWcCAAVnDQADZwMAAQ4CAAVnAQADZwwABWcCAAFnAQ4BZwEABWcQAAVnAQAFZwEAA2cSAANnAgAFZxwAA2f4BAABow8CAgocAgIBow8RAAMCCBwCAgGjDxIAAqMPBAIDHAMCAaMPEwABDgEAAaMPCAIBow8UAAEOAgADow8CAgFnAqMPAQABZxIAAWcBDgFnAQABZwIAAqMPBmcDAAFnDAAIZwMAA2cBAAVnDAAIZwMAAWcBDgFnAgADZwwAAWcBAAZnAwAFZxAABWcDAAFnAgAFZxEAA2cCAAVnAQADZxcABWccAANn+gQAAaMPBAIEHAICAaMPFQABow8IAgGjDxcAA6MPBAIBow8YAAEOAgAEow8ZAAEOBgABZxUAAWcBAAFnAQ4BZwMABWcRAAhnAgAFZxEACGcDAANnEwAGZwMABWcWAAFnAwAGZxYABWcBAANnGAADZ50FAAGjDwYCGgAGow8fAAEOHwABDh4AAWcBDgFnEgABZwMAAmcEAAVnEQAIZwIABWcSAAdnAgAFZxUAA2cDAAVnHAADZ94GAAFnFgABZwMAAWcCAAVnFAAFZwIABWcVAANnBAADZ5wHAAFnAwABZxsABWccAANnrSYA")
          }]),
          rockJungleLarge3: Mk("rockJungleLarge3", {
            x: 29,
            y: 22,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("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")
          }]),
          rockJungleLarge4: Mk("rockJungleLarge4", {
            x: 29,
            y: 24,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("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")
          }]),
          rockJungleLarge5: Mk("rockJungleLarge5", {
            x: 32,
            y: 25,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, dk.d)("gIACAA==")
          }]),
          rockJungleLarge6: Mk("rockJungleLarge6", {
            x: 30,
            y: 28,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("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")
          }]),
          rockSnowLarge1: Mk("rockSnowLarge1", {
            x: 36,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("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AR0LHBQAAR0KHAEdFAAB3QwBHQkcAdUMFQACHQHVDAccAd0MFQAB3QwDHQYcFwAC3QwBHQYcGQAB3QwFHAEdGgABHQQcAdUMGgACHQIcAdUMAd0MGgAB3QwBHQEcAdUMAR0SABMcBh0GHAEAExwE3QwCHQYcAQATHAQAAt0MBhwBAAEdERwBHQYABhwBAAEdERwBHQYABhwBAAHdDBEcAd0MBgAGHAIAERwHAAYcAgARHAcABhwCABEcBwABHQUcAgABHQ8cAdUMBwABHQUcAgABHQ8cAR0HAAHdDAUcAgAB3QwPHAHdDAgABRwDAA8cCQAFHAMADxwJAAUcAwAPHAkAAR0EHAMAAdUMDRwBHQkAAdUMBBwDAAEdDRwBHQkAAd0MBBwDAAHdDA0cAd0MCgADHAHVDAQADRwLAAIcAh0EAA0cCwACHAEdAd0MBAABHQwcCwABHAEdAd0MBQABHQwcCwACHQYAAd0MDBwLAAEdAd0MBwAMHAsAAd0MCAABHQocAR0UAAEdChwBHRQAAd0MAR0JHAHdDBUAAdUMCRwWAAHdDAEdBxwBHRcAAh0GHAEdFwAB3QwBHQYcAd0MGAAB3QwB1QwEHAEdEgATHAMdAdUMAh0GHAEAExwF3QwB1QwGHAEAExwFAAHdDAYcAQATHAYABhwBAAEdERwBHQYABhwBAAHVDBEcAR0GAAYcAQAB3QwRHAHdDAYABhwCABEcBwABHQUcAgARHAcAAR0FHAIAERwHAAHdDAUcAgARHAgABRwCAAEdDxwB1QwIAAUcAgAB1QwPHAEdCAAFHAIAAd0MDxwB3QwIAAUcAwAPHAkAAdUMAxwBHQMADxwJAAEdAxwBHQMAAR0NHAHVDAkAAd0MAxwB3QwDAAEdDRwB1QwKAAMcBAAB3QwNHAHdDAoAAdUMARwB1QwFAA0cCwABHQHVDAEdBQANHAsAAd0MAR0B3QwFAAEdDBwMAAHdDAYAAR0MHBMAAd0MDBwUAAscAR0UAAEdChwBHRQAAR0KHAHdDBQAAd0MAR0JHBYAAR0IHAHVDBYAAd0MAdUMBxwBHRcAAdUMBhwBHQHdDBcAAd0MBhwBHRIAExwB3QwBHQLVDAIdBhwBABMcAQAE3QwBHQYcAQATHAUAAd0MAR0FHAEAExwGAAEdBRwBABMcBgAB3QwFHAEAAR0RHAEdBwAFHAEAAR0RHAEdBwAFHAEAAd0MERwB3QwHAAUcAgARHAgABRwCABEcCAAFHAIAAR0QHAgAAR0DHAEdAgABHQ8cAR0IAAEdAxwBHQIAAd0MDxwBHQgAAd0MAxwB3QwDAA8cAd0MCQADHAQADxwKAAHVDAEcAR0EAA8cCgABHQEcAdUMBAAPHAoAAd0MAdUMAd0MBAABHQ0cAR0LAAEdBQABHQ0cAR0LAAHdDAUAAd0MDRwB3QwSAA0cEwANHBMAAR0LHAEdEwABHQscAR0TAAHdDAEdChwB3QwUAAEdChwVAAHdDAocFgABHQkcFgABHQgcAR0WAAHdDAgcAR0XAAccAR0B3QwXAAHVDAYcAR0SABMcAR0B3QwCHQHVDAEdBhwBABMcAd0MAQAE3QwBHQUcAQATHAYAAh0DHAEdAQATHAYAAd0MAR0DHAEdAQABHREcAR0HAAHdDAMcAd0MAQAB1QwRHAEdCAADHAIAAd0MERwB3QwIAAMcAwARHAkAAR0BHAEdAwARHAkAAx0DAAEdEBwJAAHdDAEdAd0MAwABHRAcCgAB3QwEAAHdDA8cAR0QAA8cAR0QAA8cAd0MEAAPHBEADxwRAAEdDRwB1QwRAAEdDRwB1QwRAAHdDA0cAd0MEgABHQwcEwABHQwcEwAB3QwLHAEdFAALHAEdFAAB1QwKHAHdDBQAAdUMChwVAAHdDAEdCBwBHRYAAR0IHAHVDBYAAd0MCBwB3QwXAAgcGAAHHAEdGAABHQYcAR0YAAEdBRwBHQHdDBIAAR0SHAcdBRwBAAHdDBIcAh0E3QwFHQEcAgASHALdDAQAAd0MAx0B1QwBHQIAERwB1QwHAATdDAEdAgARHAEdCwAB3QwCABEcAd0MDgARHA8AERwPAAEdEBwPAAEdDxwBHQ8AAd0MDxwBHRAADxwB3QwQAAEdDhwRAAEdDhwRAAHdDA4cEgANHAEdEgANHAEdEgAB1QwMHAHdDBIAAR0MHBMAAd0MDBwUAAscAR0UAAscAR0UAAIdCRwB3QwUAAIdCRwVAALdDAgcAR0XAAgcAR0XAAEdBxwB3QwXAAEdBxwYAAHdDAYcAR0ZAAYcAR0ZAAUcAR0B3QwZAAEdBBwBHRMAAd0MFBwFHQHVDAQcAgAUHAXdDAEdBBwCABIcAR0B1QwFAAHdDAEdAxwCABIcAR0B1QwGAAEdAxwCABIcAt0MBgAB3QwDHAIAAR0RHAkAAxwCAAHVDBEcCQADHAIAAd0MERwJAAMcAwAPHAHVDAEcCQABHQIcAwABHQ4cAdUMARwJAAEdAhwDAAEdDhwB3QwBHAkAAd0MAh0DAAHdDA4cAQABHQoAAh0EAA4cAQAB1QwKAALdDAQADRwB1QwBAAHdDBAAAR0MHAEdEgABHQwcAd0MEgAB3QwMHBQADBwUAAscAR0UAAMdCBwBHRQAAx0IHAHdDBQAA90MCBwYAAccAR0YAAccAR0YAAEdBhwB3QwYAAEdBhwZAAHdDAUcAR0aAAUcAR0aAAQcAdUMAd0MGgAEHAHVDBsAAR0CHAEdAd0MGwABHQEcAh0VABQcAdUMBR0EHAIAFBwBHQXdDAQcAgAUHAHdDAUABBwCAAEdEhwBHQYABBwCAAEdEhwB1QwGAAQcAgAB3QwBHQ4cAR0CHAHdDAYABBwDAAEdDhwBHQIcBwABHQMcAwAB3QwOHAHdDAIcBwABHQMcBAAOHAEAAhwHAAHdDAMcBAABHQ0cAQACHAgAAxwEAAIdDBwBAAEcAR0IAAEdARwBHQQAAd0MAdUMCxwBHQEAARwBHQgAAR0BHAHVDAUAAd0MCxwBHQEAARwB3QwIAAHdDAHVDAHdDAYACxwB3QwBAAEcCgABHQcACxwCAAEcCgAB3QwHAAscAgABHBIAChwBHQIAAdUMEgABHQkcAdUMAgABHRIAAh0IHAHdDAIAAd0MEgAB3QwB1QwBHQccFwAB3QwBHQYcAdUMGAAB3QwBHQUcAR0ZAAEdBRwB3QwZAAHdDAQcAR0bAAQcAR0bAAMcAR0B3QwbAAEdAhwB1QwcAAEdARwBHQHdDBwAAd0MARwBHR4AAR0B3QweAAEdHwAB3QwWAAHVDBQcBB0B1QwEHAIAAR0THAIdBN0MBBwCAAHdDBMcAR0B3QwEAAQcAwATHAHdDAUABBwDAAEdEhwGAAQcAwABHRIcBgAEHAMAAd0MEhwGAAQcBAAB1QwMHAEdAxwB1QwGAAEdAxwEAAEdDBwB1QwDHAHVDAYAAR0DHAQAAd0MAR0LHAHdDAMcAd0MBgAB3QwDHAUAAR0LHAEAAxwIAAMcBQAB3QwLHAEAAxwIAAMcBgABHQkcAR0BAAMcCAABHQEcAdUMBgACHQgcAR0BAAMcCAABHQEcAR0GAAHdDAHVDAgcAd0MAQACHAEdCAAB3QwBHQHdDAcAAd0MCBwCAAIcAR0JAAEdCQAHHAEdAgACHAHdDAkAAd0MCQABHQYcAR0CAAIcFAAB1QwBHQUcAd0MAgACHBQAAd0MAh0EHAMAARwBHRUAAd0MAR0DHAEdAwABHAEdFgAB3QwDHAEdAwABHAHdDBcAAx0B3QwDAAEcGAABHQLVDAQAAR0YAAPdDAQAAR0fAAHdDM8BAAHdDBUcAdUMAx0EHAMAAR0SHAEdAdUMAR0C3QwBHQQcAwABHRIcAh0B3QwCAAHdDAQcAwAB3QwNHAEdBBwC3QwEAAQcBAABHQwcAR0EHAYABBwEAAHVDAwcAd0MBBwGAAEdAxwEAAHdDAwcAQAEHAYAAR0DHAUAAR0LHAEABBwGAAHdDAMcBQABHQocAR0BAAMcAR0HAAMcBQAB3QwKHAEdAQADHAEdBwADHAYAAR0JHAHdDAEAAxwB3QwHAAHVDAEcAR0GAAHVDAkcAgADHAgAAR0BHAEdBgAB3QwBHQccAR0CAAMcCAAB3QwBHQHdDAcAAR0HHAEdAgADHAkAAR0IAAHdDAccAd0MAgADHAkAAd0MCQABHQYcAwADHBMAAR0FHAHVDAMAAhwB1QwTAAHdDAHVDAQcAR0DAAIcAdUMFAABHQHVDAIcAR0B3QwDAAIcAd0MFAAB3QwB1QwCHAEdBAACHBYAAd0MAh0B3QwEAAEcAR0XAAIdBQABHAEdFwAC3QwFAAEcAd0MHgABHR8AAR0fAAHdDNABAAHdDBUcBB0DHAQAAR0SHAIdAt0MAh0DHAQAAR0RHAMdAgAC3QwDHAQAAd0MCxwB1QwFHAEdAt0MBAADHAUAAR0KHAEdBRwB3QwGAAMcBQABHQocAd0MBRwHAAEdAhwFAAHdDAocAQAFHAcAAR0BHAEdBgAJHAIdBRwHAAHdDAIdBgABHQgcAh0EHAEdCAABHQHdDAYAAR0IHALdDAQcAR0IAAHdDAcAAd0MAR0HHAIABBwB3QwRAAEdBhwBHQIABBwSAAHdDAEdBRwBHQIABBwTAAEdBBwB1QwB3QwCAAQcEwAB3QwB1QwDHAEdAwADHAEdFAABHQIcAR0B3QwDAAMcAR0UAAHdDAMdBAADHAHdDBUAAh0B3QwEAAMcFgAC3QwFAAMcHQACHAEdHQABHQHVDAEdHQACHQHdDB0AAt0MsgIAFxwCAAIcBQAXHAIAAR0BHAUAAR0WHAIAAh0FAAEdFRwBHQIAAd0MAR0FAAHdDBUcAR0DAAHdDAYAAdUMFBwB3QwKAAEdDxwB1QwDHAEdCwAB3QwBHQYcAh0FHAHVDAEdAhwCHQwAAR0FHAEdAdUMAR0FHAEdAd0MAtUMAR0B3QwMAAHdDAEdAxwC1QwC3QwFHAHdDAEAAh0B3QwOAAEdAxwBHQHdDAIABBwBHQIAAt0MDwAB3QwB1QwCHQHdDAMAAR0DHAEdFAADHQQAAR0DHAHdDBQAA90MBAAB3QwDHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MswMAAR0OHAEABxwB1QwCHAYAAd0MFhwB3QwCHAcAAR0VHAEAAhwHAAHVDAEdExwBHQEAAh0HAAHdDAIdARwEHQ0cAR0BAAIdCAAB3QwDHQLVDAIdDBwB3QwBAALdDAkAAd0MAR0E3QwBHQwcDgAB3QwEAAHdDAEdBBwB1QwGHBQAAR0C1QwEHQUcFAAB3QwBHQLVDAEdAd0MAdUMBRwVAATdDAEAAd0MBRwbAAUcGwAB1QwEHBsAAR0EHBsAAd0MBBwcAAQcHAAEHBwAAR0CHAEdHAABHQIcAR0cAAHdDAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AARwfAAEcHwABHR8AAR0fAAHdDKsBAAEdGRwGAAEdGRwGAAHdDAHVDBgcBwADHRMcAR0CHAcAAd0MAx0B1QwCHQ8cAdUMAhwIAALdDAEdAtUMAR0B1QwOHAHdDAIcCgAE3QwBHQHVDAwcAR0BAAIcDgAB3QwB1QwMHAEdAQABHQEcDwAB3QwEHAIdAdUMBRwB3QwBAAEdARwQAAEdAxwDHQUcAgAB3QwBHRAAAR0DHAPdDAUcAwAB1QwQAAHdDAMcAwAFHAMAAd0MEQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwBHQHdDAMABRwWAAEdBAAFHBYAAd0MBAAFHBsAAR0EHBsAAdUMBBwbAAHdDAQcHAAEHBwABBwcAAEdAhwB1QwcAAEdAhwBHRwAAd0MAR0BHAHdDB0AAR0BHB4AAd0MARwfAAEdHwABHR8AAd0MSAAB3QwcHAQAHBwEAAQcAR0XHAQABBwCHRYcBAADHAEdAd0MAdUMAR0VHAQAAR0BHALVDAEAAd0MAdUMEhwBHQIcBAABHQEcAR0B3QwCAAHdDAMcAdUMAR0NHAEdAhwEAAHdDAEdAd0MBAABHQEcAdUMAh0FHAEdBhwBHQHdDAIcBQAB1QwFAAEdARwB1QwC3QwFHAEdBhwBHQEAAhwFAAHdDAUAAd0MAR0B3QwCAAUcAd0MBhwB3QwBAAHVDAEcDAABHQMABRwBAAEdBRwCAALVDAwAAd0MAwAFHAEAAR0FHAIAAd0MAR0QAAEdAxwBHQEAAd0MBRwDAAHdDBAAAR0DHAEdAgAFHBQAAd0MAxwB3QwCAAUcFQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwB1QwB3QwDAAUcFgABHQQABRwWAAHdDAQAAR0DHAHVDBsAAdUMAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MiQEAHRwDAB0cAwAFHAIdFhwDAAUcAdUMAR0THAHVDAIcAwAFHALdDAEdEhwB1QwCHAMAAR0DHAEdAgABHRIcAd0MAhwDAAEdAxwBHQIAAd0MAxwCHQUcAR0GHAHVDAEAAhwDAAHdDAMcAd0MAwADHALVDAUcAR0GHAHVDAEAAR0BHAQAAxwEAAMcAt0MBRwB3QwBHQUcAd0MAQABHQEcBAADHAQAAR0BHAEdAgAFHAEAAR0FHAIAAd0MAdUMBAAB1QwBHAEdBAADHQIABRwBAAHdDAUcAwABHQQAAR0BHAEdBAAB3QwBHQHdDAIABRwCAAUcAwAB3QwEAAHdDAEdAd0MBQAB3QwDAAUcAgAFHAkAAR0KAAEdAxwB1QwCAAUcCQAB3QwKAAEdAxwBHQIABRwUAAHdDAMcAd0MAgAFHBUAAxwDAAUcFQABHQEcAdUMAwABHQMcAR0VAAMdAwAB1QwDHAHVDBUAAd0MAR0B3QwDAAHdDAMcAd0MFgAB3QwFAAMcHQADHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MqQEAHRwDAB0cAwAFHAEdAdUMFhwDAAUcAdUMAR0THAIdARwDAAUcAt0MAR0DHAEdDRwEHQMABRwCAAEdAxwBHQYcAh0FHAEdAt0MAdUMAwAFHAIAAd0MAxwB3QwBHQUcAh0FHAHdDAIAAd0MAwABHQMcAR0DAAMcAQABHQUcAt0MBRwHAAHVDAMcAdUMAwABHQEcAR0BAAHdDAUcAgAFHAcAAd0MAxwB3QwDAAMdAgAFHAIABRwIAAMcBAAB3QwB1QwB3QwCAAUcAgAFHAgAAxwFAAHdDAMABRwCAAQcAR0IAAEdAhwJAAEdAxwB1QwCAAEdAxwB1QwIAAHVDAIcCQAB1QwDHAHVDAIAAR0DHAHdDAgAAd0MARwBHQkAAd0MAxwB3QwCAAHdDAMcCgABHAHVDAoAAdUMARwBHQQAAxwKAAEdAd0MCgABHQEcAR0EAAMcCgAB1QwLAAHdDAEdAd0MBAABHQEcAR0KAAHdDAwAAR0FAAEdARwBHRcAAd0MBQAB3QwBHQHdDB4AAR0fAAHdDMkCAB0cAwAdHAMABhwBHRQcAR0B1QwDAAUcAx0DHAHVDAEdDBwB1QwDHQMABRwBHQHdDAHVDAEdAdUMAx0FHAEdAdUMBBwB1QwCHQLdDAMAAR0DHAEdAd0MAQAB3QwC1QwBHQLdDAUcAx0DHAEdAt0MBQABHQMcAR0DAAPdDAIABRwC3QwBHQMcAd0MBwAB3QwDHAHdDAgABRwCAAHdDAMcCQADHAkAAR0DHAEdAwAB1QwBHAEdCQADHAkAAR0DHAEdAwABHQEcAdUMCQAC1QwBHAkAAd0MAxwB3QwDAAHdDAEdAd0MCQAC1QwBHAoAAxwFAAEdCgAC3QwBHQoAAdUMARwBHQUAAd0MDAAB1QwKAAHVDAIdEgAB3QwKAAHdDAEdAd0MHgAB3QyQBAAB3QwGHAIAFBwEAAYcAR0BAAEdCxwBHQccBAAFHAIdAdUMAx0B1QwHHAEdAtUMBhwEAAQcAh0D3QwE1QwEHAMdAd0MAdUMBRwBHQQABBwB1QwB3QwDAAPdDAEdBBwCHQHdDAEAAd0MAh0DHAEdBAAB1QwDHAHdDAcAAd0MAR0BHAIdAt0MAwAB1QwBHQIcAdUMAd0MBAAB1QwCHAHVDAkABB0FAALdDAEdARwBHQUAAd0MAdUMARwBHQkAAd0MAdUMAt0MBwACHQHdDAYAAR0BHAHdDAoAAd0MCQAB3QwBHQcAAd0MARwWAAHdDAgAAR0fAAEdHwAB3Qz+BAAFHAEdDRwBHQccBQAFHAHdDAUcAR0B1QwBHQUcAR0HHAUABRwBAAQcAR0B1QwCHQHVDAIcAh0B3QwHHAUABBwBHQEAAxwB1QwBHQPdDAIdAdUMAh0BAAEdBhwFAAEdAxwBHQEAAxwBHQHdDAMAAd0MAdUMAR0C3QwBAAEdBhwFAAEdAxwB3QwBAAMcAd0MBQAC3QwDAAHdDAYcBQAB3QwDHAIAAdUMARwBHQwABhwGAAHVDAEcAR0CAAMdDAAB1QwFHAYAAR0BHAEdAgAB3QwB1QwB3QwMAAHVDAUcBgAB3QwB1QwB3QwDAAHdDA0AAd0MBRwHAAEdEwAFHAcAAd0MEwAFHBsAAR0DHAEdGwABHQMcAdUMGwAB3QwBHQEcAR0B3QwcAAMdHQAB3QwBHQHdDB4AAd0MxwMACxwCHQ4cBQAKHAEdAdUMAx0MHAUAChwB1QwC3QwB1QwBHQwcBQAKHAHdDAIAAt0MAR0LHAUAAR0DHAEdBRwFAAEdCxwFAAEdAxwB1QwFHAUAAd0MAR0KHAUAAd0MAxwB3QwB1QwDHAEdBgABHQocBgADHAEAAR0DHAHVDAYAAd0MAR0CHAEdBhwGAAMcAQAB3QwDHAHdDAcAAh0BHAEdBhwGAAEdARwBHQIAAxwIAAHdDAHVDAEdAd0MBhwGAAMdAgABHQEcAR0JAAHdDAEdAQAGHAYAAd0MAR0B3QwCAAEdARwBHQoAAd0MAQAGHAcAAd0MAwAB3QwBHQHdDAwABhwMAAEdDQABHQUcDAAB3QwNAAHVDAUcGgAB3QwFHBsABRwbAAUcGwABHQMcAR0bAAHVDAMcAdUMGwAB3QwBHQEcAR0B3QwcAAEdAdUMAR0dAAHdDAHVDAHdDB4AAd0MhwIACxwDHQ0cBQAKHAEdAdUMAh0B1QwMHAUAChwBHQPdDAEdDBwFAAEdCRwB3QwDAAHdDAwcBQAB1QwDHAHVDAUcBQAB1QwLHAUAAd0MAxwB1QwFHAUAAR0LHAYAAxwB3QwFHAUAAd0MCxwGAAEdARwBHQEAAdUMAxwBHQYACxwGAAMdAQABHQMcAR0GAAscBgAB3QwB1QwB3QwBAAHdDAMcAd0MBgALHAcAAd0MAwADHAcAAdUMChwLAAEdAhwHAAEdChwLAAEdARwBHQcAAd0MAhwCHQYcCwAB3QwCHQgAAhwB1QwBHQYcDAABHQHdDAgAAR0BHALdDAYcDAAB3QwJAAEdARwCAAYcFgAB3QwBHQIABhwXAAEdAgAGHBcAAd0MAgABHQUcGgABHQUcGgAB3QwEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAR0BHAEdHQACHQHVDB0AAd0MAR0B3QweAAHdDGYAAd0MAdUMChwCHQHVDAEdDBwFAAHdDAMcAR0FHAIdAdUMAd0MAdUMDBwGAAMcAR0FHAEdAt0MAQAB3QwMHAYAAR0BHAEdAd0MBRwB3QwEAAwcBgADHQEABRwFAAwcBgAB3QwBHQHdDAEAAR0DHAEdBQAMHAcAAd0MAgABHQMcAdUMBQAEHAEdBxwKAAHdDAMcAd0MBQABHQMcAR0HHAsAAxwGAAEdAxwB3QwHHAsAAR0CHAYAAd0MAxwBAAccCwABHQEcAR0HAAscCwAB3QwCHQcACxwMAAHVDAHdDAcACxwMAAHdDAgAAxwBHQccFQAB1QwCHAIdBhwVAAEdAhwB3QwBHQYcFQAB3QwCHAEAAd0MBhwWAAIcAgAGHBYAAhwCAAYcFgABHQEcAgAGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwB1QwbAAHVDAMcAd0MGwAB3QwBHQEcAR0dAALVDAEdHQAB3QwBHQHdDB4AAd0MJgAC3QwBAAPdDAEdBxwBHQHVDAwcCgABHQYcAR0C3QwMHAoAAd0MBhwBHQIADBwLAAYcAd0MAgAMHAsABhwDAAwcCwABHQEcAR0CHAEdAwAMHAsAAR0BHAHVDAIcAR0DAAwcCwAB3QwBHQHdDAIdAd0MAwAMHAwAAR0BAAIdBAABHQscDAAB3QwBAALdDAQAAR0LHBQAAd0MCxwVAAMcAR0HHBUAAxwBHQccFQADHAHdDAccFQADHAEABxwVAAMcAQABHQYcFQABHQIcAQABHQYcFQABHQIcAQAB3QwGHBUAAd0MAhwCAAYcFgACHAIABhwWAAEdARwCAAYcFgAB1QwBHAIAAdUMBRwWAAHdDAEcAgABHQUcFwABHQIAAd0MBRwXAAHVDAMABRwXAAHdDAMABBwBHRsAAR0DHAHVDBsAAR0DHAHdDBsAAd0MAR0BHAEdHQADHR0AAd0MAR0B3QweAAHdDAMAAt0MAR0DHAEdAwABHQYcAt0MDBwDAAHdDAMcAd0MAwAB3QwGHAIADBwEAAMcBQABHQUcAgAMHAQAAxwFAAEdBRwCAAwcBAADHAUAAd0MBRwCAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAAB3QwB1QwB3QwGAAHdDAMcAd0MAgABHQscBQABHQgAAxwDAAEdCxwFAAHdDAgAAxwDAAHdDAscDgABHQEcAR0EAAMcAR0HHA4AAR0BHAEdBAADHAEdBxwOAAHdDAEdAd0MBAADHAHdDAccDwABHQUAAxwBAAccDwAB3QwFAAEdAhwBAAccFQAB1QwCHAEABxwVAAHdDAIcAQAHHBYAAhwBAAEdBhwWAAIcAQABHQYcFgABHQEcAQAB3QwGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwBHRsAAR0DHAHdDBsAAd0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MIgAC3QwB1QwFHAMAAR0GHALdDAwcAgAB3QwFHAMAAdUMBhwCAAwcAwAFHAMAAd0MAR0FHAIAAR0LHAMABRwEAAHVDAUcAgABHQscAwAFHAQAAd0MBRwCAAHdDAMcAR0HHAMAAdUMAxwBHQUABRwDAAMcAdUMBxwDAAEdAxwBHQUABRwDAAMcAd0MBxwDAAHdDAMcAd0MBQAEHAEdAwADHAEABxwEAAMcBgAEHAHVDAMAAxwBAAccBAADHAYABBwB3QwDAAMcAQAHHAQAAdUMARwBHQYAAR0DHAQAAR0CHAEABxwEAAEdARwBHQYAAR0DHAQAAR0CHAEABxwEAAHdDAEcAd0MBgAB3QwBHQEcAR0EAAHdDAIcAQAHHAUAAR0IAAEdARwBHQUAAhwBAAccBQABHQgAAd0MAR0B3QwFAAEdARwBAAccBQAB3QwJAAEdBgABHQEcAQAHHA8AAd0MBgAB3QwBHQEAAR0GHBcAAR0BAAEdBhwXAAHdDAEAAd0MAR0FHBoAAR0EHAEdGgAB3QwEHAHVDBsABBwB3QwbAAEdAxwcAAEdAxwcAAHdDAIcAR0dAAMdHQACHQHdDB0AAt0MggEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, dk.d)("gCgAARwfAAEcHwAB1QwfAAEdHwAB3Qz/BgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8FAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB3QzfBQABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAR0dAAEcAdUMAR0dAAEdAdUMAd0MHQABHQHdDB4AAd0M/wYAAhwBHQHdDBwAAhwB1QwdAAHVDAEdAd0MHQACHR4AAt0M/gYAAhwBHQHdDBwAARwBHQHVDB0AAh0B3QwdAAEdAd0MHgAB3Qz/BgABHAEdAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8EAAEcAdUMAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/BAACHAEdAd0MHAABHAIdHQABHAEdAd0MHQABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MvwUAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAEdAd0MHgAB3QzfBgACHAEdAd0MHAABHAIdHQAB1QwBHQHdDB0AAdUMAd0MHgAB3Qz/BgACHAHdDB0AARwBHR4AAR0B1QweAAEdAd0MHgAB3Qz/BgABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M3wUAAhwB3QwdAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MnwUAARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8GAAEdHwAB1QwfAAHdDL8HAAEcAd0MHgAB1QwfAAEdHwAB3QyfBwABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAdUMHwAB3Qz/BQACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwAB1QwfAAHdDJ8EAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3QyfAwADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDP8CAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAHVDB0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwB1QweAAEcAd0MHgABHB8AAR0fAAEdHwAB3QzfAgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAHVDB0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwAB1QwfAAEdHwAB3QyfAgADHB0AAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3Qz/AQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, dk.d)("jigAAd0M/AcAAd0MAR0B1QwB3QwdAAEdAd0MHgAB3Qy8BwAB1QwBHAEdAhwBHRoAAd0MBB0B3QwbAAEdAd0MAh0cAAHdDAEAAt0MmgcAAR0FHAHdDBkAAh0BHAEdAdUMAR0aAAHdDAEdAdUMAx0bAAHdDAHVDAPdDBwAAd0M/AYAAR0B1QwFHAHdDBgAAd0MAh0DHAEdGgAB3QwBHQMcAR0bAAHdDAIcAR0B3QwcAAEcAh0dAAHVDAEdAd0MHQABHQHdDB4AAd0MnAYAAd0MAdUMBBwBHRoAAh0CHAEdAd0MGgAB3QwCHQEcAR0cAAHdDALVDAHdDB0AAd0MAR0fAAHdDNwGAAMdARwBHQHdDBoAAd0MAx0B1QwcAALdDAEdAd0MHgAB3QydBwAB3QwCHQHdDB0AAR0B3QweAAHdDLWfAQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, dk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("AQAB3QwBHQUcAgAB3QwBHQYcAwALHAIAAd0MBRwDAAEdBhwDAAscAwAFHAMAAd0MAR0FHAMAAdUMChwDAAUcBAABHQUcAwABHQocAwAFHAQAAd0MBRwDAAHdDAocAwAFHAUABBwBHQQAChwDAAUcBQAEHAEdBAAKHAMABBwBHQUABBwB3QwEAAEdAhwBHQYcAwAEHAEdBQAEHAUAAh0BHAHVDAYcAwAEHAHdDAUAAR0DHAUAAd0MAR0B1QwB3QwGHAMAAdUMAxwGAAHVDAEdAhwGAAHdDAEdAQAGHAMAAdUMAxwGAAHdDAEdARwBHQcAAd0MAQAGHAMAAd0MAR0BHAEdBwAB3QwCHQkABhwEAAEdARwBHQgAAR0B3QwJAAYcBAAB3QwBHQHdDAgAAd0MCgAGHAUAAdUMFAAGHAUAAd0MFAAGHBoABhwaAAIdBBwaAAEdAdUMBBwaAALdDAEdARwBHQEcHAADHQEcHAAB3QwBHQHdDAHVDB0AAd0MAQAB1QwfAAHdDOIBAAHdDAUcAd0MAQAB3QwB1QwGHAcAAR0GHAMABRwDAAIdBRwHAAHVDAYcAwAFHAMAAd0MAR0EHAEdBwAB3QwGHAMABRwEAAHdDAQcAR0IAAYcAwAFHAUAAdUMAxwB3QwIAAYcAwAEHAEdBQABHQMcCQAGHAMABBwB1QwFAAHdDAMcCQAGHAMABBwB3QwGAAMcCQABHQUcAwAEHAcAAxwJAAEdBRwDAAEdAxwHAAIcAR0JAAHdDAUcAwABHQIcAR0HAAHVDAIdCgAFHAMAAd0MAhwBHQcAAh0B3QwKAAUcBAABHAEdAd0MBwAC3QwLAAUcBAABHAEdFQAFHAQAARwB3QwVAAUcBAABHRYABRwEAAHVDBYAAdUMBBwEAAHdDBYAAR0BHAHVDAIcGwAB3QwCHQIcHAABHQHdDAIcHAAB3QwBAAEdARweAAHVDAEdHgAB3QwBHR8AAd0MggIAAd0MBRwB3QwBAALdDAMdAd0MCgAB3QwFHAMAAR0DHAEdBAADHQwABRwDAAEdAxwBHQQAA90MDAAFHAMAAd0MAxwB3QwTAAUcBAADHBQAAR0EHAQAAxwUAAHVDAQcBAADHBQAAd0MBBwEAAMcFQABHQMcBAACHAEdFQABHQMcBAACHAEdFQAB3QwDHQQAAhwB3QwWAAMdBAABHAEdFwAD3QwEAAIdHgABHQHdDB4AAd0MvgQAAt0MAR0B1QwBHQMAA90MFwAB3QwC1QweAALdDLjnAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, dk.d)("AxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AARwB1QweAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M/wEAAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwAB1QwfAAHVDB8AAd0MnwUAARwfAAEdHwAB1QwfAAHdDJ/vAQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, dk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, dk.d)("gIACAA==")
          }]),
          rockSnowLarge2: Mk("rockSnowLarge2", {
            x: 36,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("BgACHAHVDAHdDBwAAR0BHAEdHQABHQHVDAHdDB0AAd0MAR0fAAH6Cf4GAAUcAR0GAATdDAcAAR0CHAYABRwB3QwRAAHdDAIcBgAFHBMAAhwGAAUcEwACHAYAAR0EHBMAAdUMARwGAAIdAhwBHRMAAdUMARwGAAHdDAHVDAIcAR0TAAHdDAEdBwAB3QwBHQEcAd0MFAAB1QwIAAHVDAEcFQAB3QwIAAHdDAEdHwAB1QwfAAHdDJwFAAEdBRwEAAccAd0MBAAB3QwDHAYAAR0FHAQAAR0GHAYAAxwGAAHdDAUcBAABHQYcBgADHAcABRwEAAHdDAUcAR0GAAMcBwAEHAEdBQADHAEdARwB1QwGAAHVDAIcBwAEHAEdBQABHQEcAh0BHAHdDAYAAdUMAhwHAAQcAd0MBQADHQHdDAEdBwAB3QwCHAcAAR0DHAYAAfoJAR0B3QwBAAEdCAACHAcAAR0DHAcAAd0MAgAB+gkIAAIcBwAB+gkBHQEcAR0TAAEdARwIAAMdEwAB1QwBHQgAAd0MAR0B3QwTAAHdDAEdCQAB3QwVAAHdDOYEAAHdDAUcAwAIHAHdDAQAAd0MAxwHAAUcAwAB1QwHHAYAAxwHAAUcAwABHQccBgADHAcABRwDAAHdDAccBgADHAcABRwEAAccBgADHAcABRwEAAccBgADHAcAAdUMAxwBHQQABhwBHQYAAR0CHAcAAR0DHAHVDAQAAR0DHAMdBgABHQIcBwAB3QwDHAHdDAQAAR0DHAIdAd0MBgAB3QwCHAgAAxwFAAHdDAMcAt0MCAACHAgAAdUMARwBHQYAAxwKAAEdARwIAAEdARwBHQYAAxwKAAEdARwIAAHdDAEdAd0MBgADHAoAAd0MAR0JAAHVDAcAAxwLAAEdCQAB+gkHAAMcCwAB3QwRAAMcCwAB3gwRAAMcCwAB3gwRAAIcAR0LAAHeDBEAARwCHR0AARwBHQH6CR0AAR0B3QweAAEdHwAB+gmvAgAB3QwFAAUcAwAIHAHdDAUAAxwHAAUcAwAIHAYAAxwHAAUcAwAIHAYAAxwHAAUcAwAHHAEdBgADHAcAAR0DHAEdAwAHHAEdBgABHQIcBwABHQMcAR0DAAHVDAUcAR0B3QwGAAEdAhwHAAHdDAMcAd0MAwABHQUcAR0HAAHdDAIcCAADHAQAAd0MBRwB3QwIAAIcCAADHAUABRwJAAIcCAABHQEcAR0FAAUcCQABHQEcCAACHQHVDAUABRwJAAIdCAAB3QwBHQHdDAUAAR0BHAEtAhwJAAHdDAEdCQAB3QwGAAEdARwBLQIcCgAB3QwQAAHdDAEcAS0CHBwAAxwBHRwAAxwBHRwAARwBHQHVDAHdDBwAAx0dAAHVDALdDB0AAd0MjgMAAR0BHAEdAd0MAwABHQMcAR0BAALdDAccAd0MBgABHQIcAdUMARwB1QwEAAHdDAMcAd0MAwAHHAcAAd0MAhwB3QwBHQHdDAUAAxwEAAccCAACHAEAAR0GAAMcBAAHHAgAAhwBAAH6CQYAAdUMARwBHQQABxwIAAEdARwIAAEdARwBHQQABxwIAAEdARwIAAHdDAEdAd0MBAABHQUcAR0IAAHdDAHVDAkAAR0FAAEdBRwBHQkAAR0JAAHdDAUAAd0MBRwB3QwJAAHdDBAABRwbAAUcGwAFHBsAAR0DHAHVDBsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAHVDAEcAdUMHQAC1QwBHR0AAd0MAR0B3QweAAHdDI0DAAUcAR0DAAHdDAEAAd0MAR0BHAEdBxwCAAH6CQEAAd0MBAAB+gkFHAHdDAYAAh0B1QwHHAoAAR0EHAcAAd0MAdUMAd0MBxwKAAEdBBwIAAHdDAEABxwKAAHdDAEcAR0BHAEdCgAHHAsAAh0BHAHVDAoAAR0FHAHVDAsAAR0B3QwBHQH6CQoAAR0FHAHVDAsAAd0MAQAB1QwLAAHdDAUcAd0MDQAB3QwMAAUcGwAFHBsABRwbAAHVDAMcAR0bAAEdAxwB1QwbAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAR0B+gkeAAHdDK0DAAEdBRwDAA0cAgAB3QwB1QwBHAEdBAABHQUcAwAFHAIdBRwBHQMAAdUMARwB1QwEAAH6CQUcAwAFHAIdBRwB1QwDAAHdDAEdAd0MBQAFHAMAAR0DHAEdAt0MBRwB3QwEAAEdBgABHQMcAR0DAAEdAxwBHQIABRwFAAHdDAYAAdUMAxwB1QwDAAHdDAMcAd0MAgAFHAwAAd0MAxwB3QwEAAMcAwAFHA0AAxwFAAMcAwAB1QwDHAEdDQADHAUAAxwDAAEdAxwBHQ0AAR0BHAEdBQADHAMAAd0MAxwB3QwNAAEdARwBHQUAAR0CHAQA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GgABHQUcGgAB3QwB1QwDHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAdUMAd0MHgAB3QxyAAHdDAEdAd0MAwAB+gkMHAHdDAEAAfoJAd0MBAABHAUAAR0FAAEdCxwIAAEcBQAB3QwFAAEdCxwIAAEcCwAB3QwLHAgAARwMAAscCAABHAwAAR0JHAEdCAABHAwAAdUMCRwB1QwIAAEcDAAB3QwJHAHdDAgAARwNAAkcCQABHA0ACRwJAAEdDQAJHAkAAR0NAAkcCQAB3QwNAAkcFwAJHBcAAR0HHAHVDBcAAdUMBxwBHRcAAd0MBxwB3QwYAAccGQAHHBkABxwZAAccGQABHQUcAdUMGQAB1QwFHAHVDBkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAEdBBwbAAIdAxwbAAHdDAEdAdUMAhwbAAHeDAHdDAMdHQAB3QwCHRAABRwCAAHdDAwcAR0GAAEcBAAB1QwDHAEdAwAMHAEdBgABHAQAAdUMAxwBHQMACxwBHQHdDAYAARwEAAHdDAMcAd0MAwALHAEdBwABHAUAAxwEAAscAd0MBwABHAUAAR0BHAEdBAALHAgAARwFAAMdBAALHAgAARwFAAHdDAHVDAHdDAQACxwIAAEcBgAB3QwFAAEdCRwBHQgAARwMAAEdCRwBHQgAARwMAAHdDAkcAd0MCAABHQ0ACRwJAAEdDQAJHAkAAd0MDQAJHBcACRwXAAkcFwAJHBcAAR0HHAEdFwABHQccAR0XAAHdDAccAd0MGAAHHBkABxwZAAccGQAHHBkABxwZAAEdBhwZAAEdBhwZAAHdDAYcGgAGHBoABhwaAAEdAxwBHQEcGgAB1QwDHAEdAdUMDgAHHAEAAd0MDRwB3QwDAAH6CQHdDAEcAwABHQUcAR0CAA0cBgABHAMAAR0FHAEdAgAMHAHVDAYAARwDAAHdDAUcAd0MAgAMHAHVDAYAARwEAAUcAwALHAEdAd0MBgABHAQABRwDAAscAdUMBwABHAQABRwDAAscAd0MBwABHAQAAR0DHAHVDAMACxwIAAEcBAAB1QwDHAEdAwALHAgAARwEAAHdDAMcAd0MAwABHQkcAR0IAAEdBQADHAQAAR0JHAEdCAAB1QwFAAEdARwBHQQAAd0MCRwB3QwIAAHdDAUAAR0B1QwBHQUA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AR0EAAEdBRwQAAUcAR0EAAHdDAEdBBwQAAEdBBwB3QwFAAEdBBwQAAHVDAMcAR0GAAHdDAQcEAAB3QwDHAHVDAcABBwRAAMcAd0MBwAEHBEAAhwBHQgAAR0CHAEdEQADHQgAAR0CHAEdEQAB1QwBHQH6CQgAAd0MARwB1QwB3QwRAAHdDAH6CQoAAdUMAR0eAAEdAd0MHgAB3Qz7AgABHQccBQAB3QwB1QwB3QwGAAccAgABHAHdDAccBgAB3QwHAAHVDAUcAR0CAAEdAQAHHA4AAR0FHAEdAgABHQEABxwOAAHdDAUcAfoJAgAB3QwBAAccDwAFHAUABxwPAAUcBQAHHA8ABRwFAAccDwABHQQcBQAHHA8AAdUMBBwFAAHVDAUcAR0PAAHdDAQcBQABHQUcAR0QAAEdAxwFAAHdDAUcAd0MEAACHQHVDAEcBgAFHBEAAd0MAh0BHAYABRwSAALdDAHVDAYABRwUAAEdBgAB1QwEHBQAAd0MBgABHQQcGwAB3QwEHBwAAxwB1QwcAAMcAR0cAAMcAd0MHAAB1QwCHB0AAdUMAhwdAAHdDAEcAR0eAAIdHgABHQHdDB4AAd0MuwEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, dk.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, dk.d)("kYABAAHeDAHdDAH6CfsHAAHdDAIcAR0B3QwBHRsAAR0BHAEdAQAB3QwbAAEdARwB3QwBAAHeDBsAAfoJAR0CAAHeDBwAAR0CAAHeDBwAAd0MHwAB3gy9BgABHQEcAfoJARwB1QwBHRoAAd0MARwBLQEcAt0MGwAB1QwBLQEdHQABHQEtAR0dAAHdDAEtAd0MHgABLR8AAR0fAAHdDJ0GAAHdDAIcAdUMAd0MHAAB1QwBHAH6CQHeDBwAAR0BHB4AAd0MARwfAAHVDB8AAR0fAAH6Cb0GAAEcAd0MAR0B3QwcAAEdAQAB3QwdAAEdAQAB3gwdAAHdDB8AAd4MHwAB3gwfAAHeDLBeAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, dk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("AR0HHA8ABRwB3QwDAAEdBxwPAAEdAxwBHQQAAd0MBxwPAAHVDAMcAR0FAAccDwAB+gkDHAHdDAUABxwQAAMcBgAHHBAAAR0CHAYABxwQAALVDAEcBgAHHBAAAd0MAR0BHAYABxwRAAHdDAEdBgABHQYcEgABHQYAAR0FHAEdEgAB3QwGAAHdDAUcAdUMGgAFHAHdDBoABRwbAAUcGwAFHBsABRwbAAEdBBwbAAEdAxwBHRsAAd0MAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAEdAhwdAAEdARwBHR0AAd0MARwBHR4AAR0B3QweAAEdAd4MHgAB3QwB3gwfAAHeDDoAAR0HHBgAAd0MBxwZAAccGQAHHBkABxwZAAccGQAHHBkABxwZAAccGQABHQUcAR0ZAAEdBRwB1QwZAAHdDAUcAd0MGgAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAMcHQADHB0AAdUMARwBHR0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDJsBAAHdDAccGQAHHBkABxwZAAEdBRwBHRkAAR0FHAEdGQAB3QwFHAHdDBoABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAEdARwBHR0AAx0dAAHdDAHVDAHdDB4AAd0M/QIABRwB3QwaAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAMcHQADHB0AAdUMAhwdAAEdAhwdAAHdDAIcHgACHB4AAhweAAHVDAEdHgAB1QwBHR4AAt0M2uMBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, dk.d)("AhwBHQHdDBwAAhwB1QwdAAIcAd0MHQACHB4AAhweAAIdHgAC1QweAAHdDAH6CZ8GAALdDP33AQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, dk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, dk.d)("gIACAA==")
          }]),
          rockSnowLarge3: Mk("rockSnowLarge3", {
            x: 38,
            y: 40,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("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AR0ZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAh0DHBsAAh0DHBsAAt0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MjAEAAd0MChwBHQHVDAwcCAABHQHVDAEdBBwCHQHVDAIdDBwIAAMdAdUMARwEHQHVDALdDAwcCAAD3QwBHQHVDAIdA90MAgAMHAsAAd0MAR0C3QwFAAscAdUMDAAB3QwHAAEdChwBHRQAAdUMChwB3QwUAAHdDAocFgAKHBYACRwBHRYACRwBHRYACRwB3QwWAAHVDAgcFwABHQgcFwAB3QwIHBgACBwYAAccAdUMGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAdUMBBwB1QwaAAEdBBwB1QwaAAHdDAEdAxwB3QwbAAEdAxwcAAHdDAIcAdUMHQABHQEcAR0dAAEdAdUMAd0MHQAB3QwBHQ8AAR0HHAIdDBwKAAHVDAEdBhwCHQwcCgAB3QwBHQYcAt0MDBwLAAHdDAUcAR0CAAwcDAAEHAIdAgAMHAwAAhwBHQHVDAEdAd0MAgABHQscDAAEHQHdDAMAAR0KHAEdDAABHQHVDALdDAQAAd0MChwBHQwAAt0MBwAKHAHdDBUACRwBHRYACRwBHRYACRwB3QwWAAkcFwABHQgcFwABHQgcFwAB3QwIHBgACBwYAAgcGAAHHAEdGAAHHAHVDBgAAR0GHAHdDBgAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAR0EHAEdGgABHQQcAR0aAAHdDAQcAd0MGwABHQMcHAABHQMcHAAB3QwCHAEdHQABHQEcAR0OAAEdBxwCHQwcCgAB3QwHHALdDAwcCwAHHAIADBwLAAccAgAMHAsAAR0FHAEdAgAMHAsAAR0EHAIdAgAB1QwLHAsAAd0MAdUMAR0BHAIdAd0MAgAB1QwKHAHVDAwABB0B3QwDAAHdDAocAR0MAALdDAEdAd0MBQAKHAHdDA4AAd0MBgAKHBYAChwWAAkcAR0WAAEdCBwBHRYAAR0IHAHdDBYAAd0MCBwYAAgcGAAIHBgACBwYAAgcGAABHQccGAABHQYcAR0YAAHdDAYcAdUMGQAGHAHdDBkAAR0FHBoAAR0EHAEdGgAB3QwEHAEdGwAEHAHdDBsAAR0DHBwAAR0DHBwAAd0MAR0BHAHVDB0AAR0BHAHVDB0AAd0MAR0B3QwNAAIdBxwCHQwcCQAB3QwBHQccAt0MDBwKAAHdDAccAgAMHAsABxwCAAEdCxwLAAEdBhwCAAHVDAscCwABHQUcAR0CAAHdDAscCwAB3QwB1QwDHALVDAMAChwBHQwAAh0CHAEdAd0MAwAKHAEdDAAB3QwBHQEcAR0B3QwEAAocAd0MDQAB3QwBHAEdBQAKHA8AARwB3QwFAAEdCBwBHQ8AAdUMBgABHQgcAR0PAAEdBgAB3QwIHAHdDA8AAd0MBwAIHBgACBwYAAHVDAccGAABHQccGAAB3QwHHBkABhwBHRkABhwB1QwZAAYcAd0MGQABHQUcGgAB1QwEHAEdGgAB3QwBHQMcAR0bAAEdAxwB3QwbAAHdDAMcHQABHQEcAR0dAAEdARwBHR0AAd0MAR0B3QweAAHVDB8AAd0MLQACHQgcAR0B1QwMHAgAAd0MAh0HHALdDAwcCQAB3QwBHQccAgAB1QwLHAoAAd0MBxwCAAEdCxwLAAccAgAB3QwKHAEdCwABHQUcAdUMAwAKHAEdCwABHQUcAR0DAAHVDAkcAd0MCwAB3QwB1QwDHAEdAd0MAwAB1QwJHA0AAR0DHAEdBAAB3QwJHA0AAd0MAxwB3QwFAAgcAdUMDgADHAYACBwBHQ4AAdUMARwBHQYAAR0HHAHdDA4AAh0B1QwGAAEdBxwPAAHdDAEdAd0MBgAB3QwHHBAAAd0MCAAHHBkABxwZAAEdBhwZAAEdBRwB1QwZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAR0EHBsAAh0CHAEdGwAB3QwB1QwCHAEdHAAB3QwCHQHdDB0AAh0eAALdDKcBAAHVDA4cAh0LHAHVDAMAAd0MDhwC3QwLHAHdDAQABRwC1QwGHAHVDAIAAdUMChwFAAEdBBwBHQHVDAYcAR0CAAHVDAEdCRwFAAHVDAMcAR0C3QwGHAHdDAIAAd0MAdUMCRwFAAHdDAEdAhwB1QwCAAYcBAAB3QwJHAYAAdUMAR0B1QwB3QwCAAEdBBwBHQUACBwBHQYAAd0MAdUMAR0DAAEdBBwBHQUACBwBHQcAAt0MAwAB3QwBHQMcAd0MBQABHQccAd0MDQABHQMcBgAB1QwGHAEdDgAB3QwBHQEcAR0GAAHdDAYcAdUMDwAC1QwBHQcAAdUMBRwB3QwPAAHdDAEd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CxwB3QwMAAEdAxwBHQMACxwNAAHdDAEdARwB1QwB3QwDAAscDgAB1QwCHQQACxwOAAHdDAHVDAHdDAQACxwPAAHdDAUACxwVAAscFQABHQkcAR0VAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwAJHBcAAdUMCBwXAAEdCBwXAAHdDAgcGAAHHAEdGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBRwBHRoABRwBHRoAAR0EHAHdDBYADRwBAAccAx0GHAEdAQANHAEAAR0GHAPdDAYcAR0BAA0cAQAB1QwBHQQcAR0DAAYcAd0MAQANHAEAAd0MAdUMBBwB1QwDAAYcAgANHAIAAd0MBBwB3QwDAAYcAgANHAMABBwEAAEdBRwCAAEdCxwBHQMAAxwBHQQAAR0FHAIAAR0LHAEdAwADHAEdBAAB3QwFHAIAAd0MCxwB3QwDAAEdARwBHQHdDAUABRwDAAscBAADHQYAAR0DHAEdAwALHAQAAd0MAR0B3QwGAAHVDAMcAR0DAAscBQAB3QwHAAHdDAEdARwBHQHdDAMACxwOAAHVDAIdBAALHA4AAd0MAR0B3QwEAAscDwAB3QwFAAEdCRwB1QwVAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwABHQgcFwABHQccAdUMFwAB3QwHHAEdGAABHQYcAd0MGAACHQUcGQAB3QwBHQUcGgAB3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwXAA0cAQAHHAMdBhwBHQEADBwB1QwBAAEdBhwD3QwGHAHdDAEADBwBHQEAAR0GHAMABhwCAAEdCxwB3QwBAAHdDAUcAR0DAAYcAgABHQscAwAFHAEdAwABHQUcAgAB3QwLHAMABRwB3QwDAAEdBRwDAAscAwAFHAQAAd0MBRwDAAscAwAFHAUABRwDAAscAwABHQIcAh0FAAEdAxwB1QwDAAscAwABHQIcAdUMAR0FAAEdAxwB1QwDAAscAwAB3QwBHQHVDALdDAUAAd0MAR0BHAHVDAHdDAMAChwBHQQAAR0B1QwIAAMdBAAKHAEdBAAC3QwIAAHdDAEdAd0MBAAB1QwJHAHdDA8AAd0MBQABHQkcFgAB3QwJHBcACRwXAAkcFwABHQccAR0XAAHVDAccAdUMFwAB3QwHHAHdDBgABhwBHRkAAx0DHAEdGQADHQMcAd0MGQAD3QwDHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAR0BHB4AAh0YAAEdCxwDHQYcAR0B3QwBAAYcAgAB3QwLHALdDAEdBhwB3QwBAAHdDAYcAwALHAIAAd0MBhwDAAEdBRwDAAscAwAGHAMAAdUMBRwDAAscAwAFHAEdAwAB3QwFHAMAAR0KHAMABRwBHQQABBwBHQMAAR0KHAMABRwB3QwEAAEdAxwBHQMAAd0MChwDAAQcAR0FAAEdAxwB3QwEAAocAwAEHAEdBQAB3QwBHQEcAdUMBQAJHAEdAwABHQIcAR0B3QwGAAMdBQAJHAHVDAMAAR0B1QwBHAHVDAcAAd0MAR0B3QwFAAkcAd0MAwAB3QwBHQEcAd0MCAAB3QwGAAgcAR0FAAHdDAHVDBAACBwB1QwGAAEdEAAIHAHdDAYAAd0MEAAIHBgAAdUMBxwYAAEdBxwYAAHdDAYcAR0ZAAEdBRwB1QwZAAMdAxwB3QwZAAHdDAIdAhwBHRsAAt0MAhwBHR0AAdUMAR0B3QwdAAIdHgAC3QzZAQALHAEAAd0MAR0HHAMABBwEAAEdCRwBHQIAAd0MBxwDAAQcBAABHQkcAR0DAAEdBhwDAAEdAxwEAAHdDAkcAd0MAwABHQQcAR0BHAMAAR0DHAUACRwEAAHdDAQcAR0B3QwDAAIdARwBHQUACRwFAAQcAd0MBAAEHQUACRwFAAQcBQABHQHdDAHVDAHdDAUAAR0IHAUAAxwBHQUAAd0MAQAB3QwGAAEdCBwFAAIcAh0OAAHdDAgcBQACHAHVDAHdDA8ABxwBHQUAAhwB3QwQAAccAdUMBQABHAEdEQAB1QwFHAEdAd0MBQABHAEdEQABHQUcAR0GAAEdAd0MEQAB3QwFHAHdDAYAAR0TAAUcBwAB3QwTAAUcGwAFHBsAAh0CHAEdGwACHQIcAR0bAALdDAIcAd0MHQABHQEcHgAB1QwBHR4AAd0MAdUMHwAB3Qz6AQAB1QwIHAMAAd0MAR0JHAEAAx0FAAEdCBwEAAEdCRwBAAPdDAUAAd0MCBwEAAHdDAHVDAIcAR0B3QwEHAoABxwBHQUAAR0CHAHdDAEABBwKAAccAdUMBQAB3QwCHAIABBwKAAccAd0MBgACHAIABBwKAAccBwACHAIABBwKAAccBwAB1QwBHQIABBwKAAccBwAB1QwBHQIABBwKAAEdBRwBHQcAAt0MAgAEHAoAAR0FHAEdCwABHQMcCgAB3QwCHQMcAd0MCwABHQMcCwAB1QwBHQMcDAAB3QwDHAsAAt0MAhwBHQ0AAxwNAAIcAdUMDQADHA0AARwBHQHdDA0AAxwNAAIdDgADHA0AAR0B3QwOAAMcDQAB3QwPAAMcHQACHAEdHQABHQEcAR0dAALVDAHdDB0AAd0MAR0fAAHdDIgCAA==")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, dk.d)("gHAAARwfAAHVDB8AAR0fAAHdDJ8HAAEcHwABHB8AAdUMHwABHR8AAd0M/wYAARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wYAARwfAAEcHwABHR8AAdUMHwAB3Qz/BgABHR8AAR0fAAHdDL9vAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, dk.d)("mngAAd0M/gcAAh0B3QwdAAHdDAEdHwAB3Qy/BwAB1QwfAAHdDMo3AAMcAd0MHAABHQEcAR0dAAHVDAIdHQAB3QwBHQHdDB4AAd0M/QYAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAABHQEcAR0dAAIdAdUMHQAB3QwBHQHdDB4AAd0MvQYAAR0EHBsAAd0MAxwBHRwAAxwBHRwAAxwB3QwcAAHVDAEcAR0dAAMdHQAB3QwBHQHdDB4AAd0MngYAAxwB1QwcAAEdAhwBHRwAAR0CHAHdDBwAAd0MARwBHR4AAh0eAAEdAd0MHgAB3Qy/BgAB3QwB1QwfAAHdDNgfAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, dk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("AwABHQUcAR0EAAHdDAIdAdUMAx0EHAoAAd0MBRwB3QwFAALdDAQdBBwLAAHVDAQcCAAE3QwEHAsAAR0DHAHVDAwABBwLAAHdDAQdDAAEHAwAAdUMAh0B3QwMAAQcDAAD3QwNAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwB1QwdAAHVDAEcAd0MHQACHR4AAd0MAR0fAAHdDLYBAAHdDAUcAR0EHBYABRwB1QwEHBYAAR0DHAEdAd0MBBwWAAEdAxwBHQEABBwWAAHdDAMcAd0MAQAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAhwBHQIAAR0DHBcAAR0BHAHVDAIAAR0DHBcAAdUMARwB3QwCAAHdDAMcFwAB3QwBHQQAAxwYAAEdBAADHBgAAd0MBAADHB0AAhwB1QwdAAIcAR0dAAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AAR0fAAEdHwAB3Qz2AQABHQUcAR0EHBUAAd0MBRwB3QwEHBYABRwBAAQcFgAFHAEAAR0DHBYABRwBAAEdAxwWAAUcAQAB3QwDHBYABRwCAAMcFgAFHAIAAxwWAAUcAgACHAEdFgAEHAHVDAIAAhwBHRYABBwBHQIAARwBHQHdDBYABBwB3QwCAAIdFwAEHAMAAR0B3QwXAAQcAwAB3QwYAAEdAxwcAAHVDAMcHAAB3QwDHB0AAxwdAAMcHQADHB0AAR0CHB0AAR0BHAEdHQAB3QwBHAEdHgABHQHdDB4AAR0fAAHdDNsBAAHdDAEdBRwEHQEcFQAB3QwFHATdDBcABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwcAAQcHAAEHBwABBwcAAEdAxwcAAEdAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAR0BHAHVDB0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDHsAAd0MAR0FHAMdAd0MFgAB3QwFHAPdDBgABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsABBwcAAQcHAAEHBwABBwcAAQcHAAB1QwDHBwAAR0DHBwAAd0MAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHQABHQEcAdUMHQAB3QwBHAEdHgAB1QwB3QweAAEdHwAB3QybAQAC3QwFHAHVDAHdDBkABRwB3QwaAAEdAxwB1QwbAAEdAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAR0BHAHVDB0AAR0B1QwB3QwdAAHdDAEdHwAB3Qyu1AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, dk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, dk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, dk.d)("gIACAA==")
          }])
        };

        function ek(kk, mk, Gk) {
          const Qk = new Jk.b;
          for (const ck of Gk) {
            const kk = Qk.get(ck.chunkX, ck.chunkY, ck.chunkZ);
            if (!(0, hk.F)(kk)) throw new Error(`Duplicate chunk at ${ck.chunkX}, ${ck.chunkY}, ${ck.chunkZ}`);
            Qk.set(ck.chunkX, ck.chunkY, ck.chunkZ, ck.rle)
          }
          return new Hk.b(kk, {
            x: 0,
            y: 0,
            z: 0
          }, mk, Qk)
        }
        const Xk = {
          ruinSnowLarge1: ek("ruinSnowLarge1", {
            x: 37,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, dk.d)("gBAAAd0M/wcAAR0B3QweAAEdHwAB+gm/BwABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAdUMAd0MHAACHAEdHQAB1QwBHQHdDB0AAh0eAALdDP4GAAMcAR0cAAIcAh0cAAIcAR0B3QwcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0M/wQAASIfAAEiHwABIh8AASIfAAEiHwABIh8ABBwBHRsABBwB3QwbAAMcAR0cAAIcAh0cAAIcAR0B+gkcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0MnwQAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIeAAQcAR0bAAQcAdUMGwAEHAHdDBsAAxwBHRwAAhwCHRwAAhwB1QwB3QwcAAEcAR0B3QwdAAIdHgABHQHdDB4AAd0MvwMAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4ABRwB3QwaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAhwCHRwAAhwBHQHVDBwAAtUMAt0MHAACHR4AAt0M/gIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAyIeAAIiHgACIh4AASIB3QweAAEiHgAFHAEdGgAFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAAEHRwAAR0B1QwBHQHdDBwAA90M/QIAASIfAAIiHgACIh4AAiIeAAMiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAGHBoABhwaAAUcAR0aAAUcAR0aAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAABHAMdHAABHAEdAdUMAd0MHAAB1QwC3QwdAAEdHwAB3QyfAQABIh8AASIfAAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIfAAEiHwABIh8AASIeAAIiHQAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAEHAEdAd0MGgAEHAEdGwADHAEdAd0MGwADHAEdHAABHAHVDAEdAd0MHAABHAIdHQABHQLdDB0AAR0fAAHdDH8AASIfAAIiHgACIh4AAiIeAAIiHgADIh4AAiIeAAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAEHAHVDAH6CRoABBwBHRsAAxwBHQHdDBsAAhwC1QwcAAEcAh0B3QwcAAIdAd0MHQABHQHdDB4AAd0MfwABIh8AAiIeAAIiHgACIh4AAyIdAAHdDAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwB1QwaAAUcAfoJGgAEHAEdGwADHAIdGwADHAEdAfoJGwACHAEdAd0MHAABHAIdHQABHAHVDAHdDB0AAR0B3QweAAEdHwAB3QxfAAIiHgADIh0AAyIdAAMiHQAB3QwCIh4AAd0MAiIeAAIiHgACIh4AAiIeAAIiHgACIh8AASIfAAHdDDwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAFHAHdDBoABBwBHRsABBwBHRsAAxwBHQH6CRsAAxwBHRwAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAHVDAHdDB4AAd0MPwACIh4AAyIdAAMiHQADIh0AAd0MAyIdAAHdDAIiHgACIh4AAd0MASIfAAEiHwABIh8AAd0MfAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAACHAHVDAHdDBwAAhwBHR0AASIBHAHdDB0AASIBHB4AAiIeAAIiHgADIh0AAyIdAAEiAd0MAiIcAALdDAIiHgACIh4AAiIeAAHdDAEiHwABIh8AASIfAAHdDJwBAAYcGgAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAFHAHdDBoABRwbAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAASIBHAHVDAHdDBwAAiIBHR0AAiIB3QwdAAIiHgACIh4AAyIdAAQiHAAEIhwAAt0MAiIeAAIiHgAB3QwBIh8AASIfAAEiHwABIh8AAd0MnAEABhwaAAYcGgAGHBoABhwaAAUcAdUMGgAFHAEdGgAFHAHdDBoABBwBHRsABBwBHRsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAABIgEcAR0dAAIiAR0dAAIiAd0MHQABHAEiHgABHAIiHQABHAIiHQABHQMiHAABHQMiHAAB3QwDIh0AAt0MASIfAAEiHwABIh8AASIfAAIiHgAC3QybAQAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAH6CRwAAhwBHR0AASIBHAHVDB0AAiIB3QwdAAIiHgADIh0AAyIdAAMiHQAEIhwAAd0MAyIdAALdDAEiHwABIh8AASIfAAEiHwACIh4AAiIeAAEiAd0MHgAB3QxcAAYcGgAGHBoABRwBHRoABRwBHRoABRwB+gkaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAAxwB3QwcAAIcAR0dAAIcAR0dAAEiARwB3QwdAAIiHgACIh4AAiIeAAMiHQADIh0AAyIdAAQiHAAC3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AASIB3QweAAHdDDwABhwaAAUcAR0aAAUcAR0aAAUcAd0MGgAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAADHAEdHAADHAHVDBwAAxwB3QwcAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAEiARweAAIiHgACIh4AAiIeAAMiHQADIh0ABCIcAAHdDAMiHQAB3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AAiIeAAEiAd0MGwAFHAEdGgAFHAHVDBoABRwB3QwaAAQcAdUMGwAEHAHVDBsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAADHB0AAxwdAAIcAR0dAAIcAR0dAAEcAR0B+gkdAAEcAR0eAAEcAd0MHgABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQAEIhwABCIdAAMiHgACIh4AAiIfAAEiHwABIh8AAiIeAAEiAd0MHgABIhwABRwBHRoABRwB1QwaAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAADHAHdDBwAAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AARwBHR4AARwBHR4AARwB3QweAAEiHwABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQADIh0AASIBAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAR0cAAMcAd0MHAACHAHVDB0AAhwB1QwdAAIcAd0MHQACHB4AAhweAAEcAR0eAAEcAR0eAAHVDAHdDB4AAR0fAAHdDD8AASIfAAEiHwACIh4AAyIdAAMiHQADIh0AAyIeAAIiHwACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAEHAEdGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAHdDBwAAhwB1QwdAAIcAR0dAAIcAfoJHQABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHR8AAdUMHwAB3Qx/AAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAEHAEdGwAEHAH6CRsAAxwB1QwcAAMcAR0cAAIcAR0B3QwcAAIcAR0dAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0M3wEAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIfAAEiHwACIh4AAiIeAAIiHQADIh0ABBwBHRsAAxwBHQHdDBsAAhwCHRwAAhwB1QwB3QwcAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgADHAEdHAACHAIdHAACHAEdAd0MHAABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDL8DAAEiHwABIh8AASIfAAEiHwABIh8AASIfAAEiHwABIh8AAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AARwBHR4AARwB3QweAAEdHwABHR8AAd0MnwYAAhwB3QwdAAEcAR0eAAEcAR0eAAEdAd0MHgAB1QwfAAHdDN8GAAEcAd0MHgAB1QwfAAEdHwAB+gmfBwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, dk.d)("DgAC3QwJIgLdDBUACd0M0wcAAd0MDyIB3QwQAA8iEQAC3QwLIgLdDBMAC90MoAcABCIPABAiAd0MDwAPIgHdDBAAA90MCSID3QwUAAciAt0MFwAH3QzRBgACIhIAAyIJAAHdDAIiEAADIgHdDAoAAd0MAyILAAUiAd0MDAAB3QwRIgHdDA4AAt0MBiID3QwEIgLdDBEADd0MzQYAAd0MAiITAAIiCQADIhEAAyIJAAHdDAMiDwADIgHdDAoAAd0MBiICAAsiAd0MDAAC3QwBIgPdDAIiB90MAiIC3QwPAAXdDAEiCd0MEwAL3QyuBgACIhUAAiIHAAMiEwADIgcAAd0MAyIRAAMiAd0MCAAB3QwHIgcAByIB3QwKAAHdDAIiBN0MByIF3QwBIgHdDAwAB90MASIL3QwPAA/dDKsGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAHdDAYiCwAGIgHdDAgAAd0MAyIC3QwLIgTdDAEiAd0MCgAC3QwBIgXdDAEiDN0MDQAR3QwVAAXdDI8GAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwCIhUAAiIHAAQiEAAFIgcAAd0MByIJAAMiAt0MAiIB3QwIAALdDAIiA90MCSIH3QwLABPdDBEAC90MjAYAAiIeAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwDIhIABCIHAAHdDAYiCwADIgHdDAIiAd0MCAAB3QwCIgPdDAsiBN0MASIB3QwKABXdDA8ADd0MiwYAAiIeAAIiHgAB3QwCIhcAASIGAAUiEgADIgYAAd0MASID3QwBIg8ABSIHAAXdDAMiCQADIgLdDAEiAt0MCQAG3QwJIgbdDA4AD90MiQYAAiIeAAHdDAIiHgADIhcAASIFAAHdDAQiEwADIgYABN0MAiIPAAIiAt0MASIHAAXdDAIiCwACIgXdDAgABt0MCyIG3QwMABHdDIgGAAIiHgADIh0AAd0MAiIeAAQiFQACIgUAAd0MASIC3QwCIhEAAiIC3QwGAAXdDAIiDQACIgTdDAcABt0MBCIFAAQiBt0MCwAG3QwFAAbdDIcGAAMiHQAB3QwCIh4AAyIdAAHdDAQiFQACIgUAAd0MASIC3QwBIhMAASIC3QwGAATdDAIiDwACIgPdDAcABd0MBCIHAAQiBd0MCAAI3QwHAAXdDIcGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGAABIgUAAd0MBCITAAIiAd0MBgAE3QwCIg8AAiID3QwHAAXdDAMiCQADIgXdDAgAB90MCQAF3QyGBgACIh4AAiIeAAHdDAIiHgADIhgAASIEAAHdDAUiEwADIgUAAd0MAyIB3QwCIg8AAiID3QwGAALdDAEiA90MAiILAAIiBd0MCAAG3QwLAAXdDIUGAAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAEiHwACIh4AAyIdAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAHdDAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MBCIVAAIiBQAB3QwCIgHdDAIiEQACIgLdDAYABd0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAIiHgACIh4AAyIdAAHdDAIiGQABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAIiEQACIgLdDAYABd0MAyILAAMiBN0MBwAH3QwLAAXdDIUGAAIiHgACIh4AAd0MAiIeAAMiGAABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAMiDwADIgLdDAYABt0MAiILAAIiBd0MBwAH3QwLAAXdDIUGAAIiHgAB3QwCIh4AAiIeAAMiGAABIgQAAd0MBSITAAIiAd0MBQAB3QwBIgPdDAIiDwACIgPdDAYABt0MAyIJAAMiBd0MCgAF3QwJAAXdDIcGAAIiHgACIh4AAyIdAAHdDAMiFgACIgUAAd0MBSIRAAIiAt0MBgAB3QwBIgPdDAIiDQACIgTdDAcABt0MDSIG3QwKABPdDIcGAAHdDAIiHgACIh4AAyIXAAEiBQAB3QwCIhUAAyIGAAHdDAUiDwACIgLdDAEiBwAB3QwBIgPdDAMiCQADIgXdDAgAB90MCSIH3QwMABHdDIkGAAMiFwABIgUAAyIXAAEiBQAB3QwDIhUAAiIGAAHdDAIiEwAEIgcAByIMAAIiA90MASIHAAHdDAEiBd0MDCIG3QwIABfdDKcGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAQiDwAGIgcAAd0MCyICAAUiBt0MCAAB3QwBIgndDAIiA90MAiIF3QwKABXdDKkGAAMiEwADIgcABCIRAAQiBwAB3QwEIg8ABCIB3QwIAAoiAwAKIgkAAt0MAiIF3QwKIgTdDAsAAd0MASIF3QwJIgPdDA4AEd0MrAYABiILAAYiCQAB3QwIIgUACCIB3QwKABUiCwAB3QwTIgHdDAwAAt0MASID3QwLIgLdDA8AD90M0AYAESIB3QwOABEiDwAC3QwNIgLdDBEAAd0MCyIB3QwUAAvdDOcGAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, dk.d)("gDAAASIfAAHdDN8HAAEiAd0MHgABIh8AAd0MvwcAAiIeAAEiAd0MHgABIh8AAd0MnwcAAiIeAAIiHgABIgHdDB4AASIfAAHdDIAHAAIiHQACIgHdDB0AAiIeAAEiAd0MHgAB3QyABwACIh0AAyIdAAIiAd0MHQACIh4AASIB3QweAAHdDOAGAAIiAd0MHQACIh0AAyIdAAIiAd0MHQABIgHdDB4AAd0M4QYAASIB3QwdAAIiHgACIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh8AASIeAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh4AAiIdAAMiHQACIgHdDB0AAt0MHgAB3QyABwACIh0AAyIdAAHdDAEiAd0MHQAC3QweAAHdDIAHAAIiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAASIfAAEiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAAiIeAAEiAd0MHAADIh0AA90MHQAC3QweAAHdDOEGAAIiHgACIhwAAyIB3QwcAAPdDB0AAt0MHgAB3QzCBgABIh4AAiIeAAIiHAADIgHdDBwAA90MHQAC3QweAAHdDMEGAAIiHgACIh0AAyIcAAMiAd0MHAAB3QwBIgHdDB0AAt0MHgAB3QzBBgACIh4AAiIdAAIiAd0MHAADIh0AAiIB3QwdAAEiAd0MHgAB3QzBBgACIh0AAiIB3QwdAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzABgACIh4AAiIdAAMiHQACIgHdDB0AASIB3QweAAHdDN8GAAIiAd0MHQACIh4AAiIeAAEiAd0MHgAB3Qz/BgACIh4AAiIeAAEiAd0MHgAB3QyfBwABIh8AAd0M3x8A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("BwACHRYcAR0HAAHdDAEdFRwCHQgAAd0MFRwB1QwB3QwJAAEdExwBHQHdDAoAAdUMAR0B1QwRHAHVDAsAAd0MAx0PHAEdAd0MDAAC3QwBHQHVDA0cAh0PAAHdDAIdCxwBHQHVDAHdDBAAAd0MAdUMChwBHQHVDAHdDBIAAd0MAh0GHAMdAfoJFAADHQHVDAMcAh0B1QwB+gkVAALdDAMdAhwBHQLdDBgAAt0MAx0B3QwcAAHdDAIdHgAC3QyaAQAHIhYADSITAA4iEgAPIhEAAyIB3QwBAAPdDAciEQABIgLdDAUAAd0MByIQAAHdDAkAAd0MBSIZAAciFwAIIgHdDBYACSIWAAoiFAAMIhEADiIB3QwLAAH6CQEdFRwB1QwB3QwIAAHdDAEdExwCHQoAAR0B1QwBHRAcAdUMAR0B3QwKAAHdDAHVDAIdDxwBHQHdDAwAAt0MAh0NHAEdAfoJDwAB+gkCHQkcBB0RAAHdDAIdAdUMBxwCHQHVDAHdDBIAAd0MAx0FHAEdA90MFAAC3QwFHQHVDAEdGQAB3QwEHQHVDAHdDBoABd0MugIABSIaAAciGQAJIhcACiIWAAPdDAciGQAB3QwGIhoAAd0MBSIaAAUiAd0MGQAEIgLdDBoABCIcAAMiAd0MHAAB3QwBIgHdDBMAAh0RHAIdAfoJCgAC3QwCHQ4cAdUMAR0B3QwNAAEdAdUMAh0KHAMdAd0MDgAC3QwC1QwBHQgcAx0B3QwRAALdDAIdBhwBHQHVDALdDBQAAd0MAdUMBRwCHQHdDBcAAd0MAx0BHAHVDAEdAd0MGQABHQHVDAIdAdUMAd0MGgAB+gkC3QwB1QwB3QweAAHdDNYFAALVDAIdCxwCHQ8AA90MAh0IHAMdAd0MEgAB3QwCHQUcBB0B3QwUAAHdDAIdAdUMAhwDHQLdDBYAAd0MBR0C3QwZAALdDAIdAd0MHQAC3Qy4BgAB3QwDHQHVDAMcBB0B3QwUAAH6CQHdDAgdAd0MFwAC3QwDHQPdDBoAAvoJAd0Mi98BAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, dk.d)("Ad0M/wcAAfoJ//cBAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, dk.d)("DQANIgHdDBIAAd0MCyIB3QwUAAsiFQAL3QybBwAB3Qzr9wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, dk.d)("gIACAA==")
          }]),
          ruinSnowLarge2: ek("ruinSnowLarge2", {
            x: 37,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, dk.d)("gEgAARwfAAHVDB8AAR0fAAHdDJ8HAAIcHgACHB4AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BAACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wMAAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAH6CR4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8DAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDN8DAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8EAAIcHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQABHB8AAR0fAAEdHwAB+gmfBwAB+gn/BwABHAEdAfoJHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDJ8GAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDP8DAAQcHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8CAAQcHAAEHBwABBwcAAQcHAAEHBwAAxwBHRwAAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAEcAdUMHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDL8CAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAMcAR0cAAMcAR0cAAMcAfoJHAADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgABHAHVDB4AARwB1QweAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MPwAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAEcAR0eAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAHVDB8AAR0fAAHdDD8ABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAH6CR0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AAR0fAAEdHwAB3QxfAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgAB1QwB3QweAAEdHwAB3Qz/AQADHAEdHAADHAEdHAACHAEdAd0MHAACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAAhwBHQH6CRwAAhwBHR0AARwB1QwB3QwdAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/AwABHAEdAfoJHQABHAHdDB4AAR0fAAEdHwAB3Qz/FgA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, dk.d)("hBAAAR0fAAHVDB8AAd0MvgcAAR0BHAEdHQAB+gkBHAEdHgABHQHdDB4AAR0fAAH6Cf8GAAHdDIQwAAYiAd0MGQAC3QwEIhwABN0MtwcABiIDAAEiAt0MFAAC3QwHIgHdDBgAAt0MBSIbAAXdDJYHAAMiCQAC3QwSAAUiGwAB3QwKIhYAAt0MCCIYAAjdDPMGAAQiCwACIg8AAd0MBCIKAALdDBAACCIYAALdDAoiFgAC3QwIIhgACN0M0gYAAd0MAyINAAEiAd0MDgAEIgEtCwAB3QwPAAkiFwAC3QwMIhQAAt0MCSIB3QwWAAndDNIGAAMiDgACIg0ABCICAAEtCgABIgHdDA0AAd0MBiIBLQkAAd0MDwAB3QwJIgQAASISAALdDAwiFAAC3QwHIgPdDBYAB90MswYAAiIPAAIiDQADIg4AASIB3QwNAAHdDAUiAS0KAAHdDA8AAd0MBiIaAALdDAwiFAAC3QwJIgHdDBYACd0MsQYAASIRAAEiAd0MDAACIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAEiAd0MEAAC3QwNIhMAAd0MCiIC3QwUAArdDLAGAAHdDAEiEQABIgHdDAwAAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCQACIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QyvBgAB3QwBIhEAASIB3QwMAAIiDwACIg0AAd0MBCIMAAEiAd0MDgAB3QwFIgkAAiIQAALdDA0iAd0MEgAB3QwLIgHdDBQAC90MrwYAAiIRAAEiAd0MCwAB3QwCIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAIiEAAC3QwNIgHdDBIAAd0MCyIB3QwUAAvdDK8GAAIiEQABIgHdDAsAAd0MAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCAADIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QywBgACIg8AAiIJAAHdDAMAAiIPAAIiDQAB3QwEIgsAAiIB3QwOAAHdDAUiBQAGIhAAAt0MDSIB3QwSAAHdDAoiAt0MFAAK3QyxBgACIg8AAiIHAAHdDAMdAgAB3QwCIg4AASIB3QwIAAMdAwAEIgsAAiIJAAH6CQLdDAMAAd0MByIBAAciAd0MEAAC3QwNIhMABN0MByIC3QwXAAfdDLEGAAHdDAIiDgABIgHdDAcAAd0MAhwB3QwDAAIiDQACIgkAAR0BHAQAAd0MAyIJAAQiCQACHQUAAt0MDSIB3QwJAAHdDAHVDAcAAd0MCyIB3QwLAAHdDAgAC90M0QYAAd0MASIB3QwMAAIiCQAB1QwBHQUAAd0MDQACIgkAAR0B3QwRAAMiAd0MCQAB3QwLAAkiAd0MFgAC3QwGIgHdDBkABt0M1AYAAt0MCgACIh0AAyIXAAgiAd0MFwAHIgHdDBgAB90M9gYAAt0MAyIDAAQiFgAC3QwHIgHdDBgABiIB3QwZAAbdDJgHAAgiGAAC3QwFIgHdDBoABd0MsB8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, dk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("BQABHQccAd0MAfoJAQALHAHdDAkAAd0MBxwDAAHVDAkcAR0LAAccAwABHQkcAdUMCwAHHAMAAd0MCRwB3QwLAAccBAAJHAwABxwEAAgcAR0MAAccBAAIHAHVDAwABxwEAAgcAd0MDAAHHAQAAR0HHA0ABxwEAAHVDAccDQAB1QwGHAQAAd0MBxwNAAEdBRwBHQUABxwNAAHdDAUcAR0FAAccDgAFHAHdDAUABhwBHQ4ABRwGAAHVDAUcAdUMDgAFHAYAAR0EHAEdAd0MDgAFHAYAAd0MAxwCHQ8ABRwHAAIdARwBHQHdDA8ABRwHAAHVDAIdAfoJEAAFHAcAAt0MAR0RAAEdBBwJAAHdDBEAAR0EHBsAAd0MBBwcAAMcAR0cAAMcAR0cAAMcAd0MHAABHQIcHQABHQIcHQAB3QwCHB4AAh0eAAEdAdUMHgAB+gkB3QwaAAHdDAccAfoJAgAJHALVDAH6CQoABxwDAAHVDAgcAR0B3QwLAAccAwACHQccAd0MDAAHHAMAAd0MAR0HHA0ABxwEAAHdDAYcAR0NAAccBQAGHAEdDQAHHAUABhwB3QwNAAccBQAGHA4ABxwFAAEdBRwOAAccBQABHQUcDgAHHAUAAfoJBRwOAAccBgAEHAEdDgAHHAYABBwBHQ4AAR0FHAEdBgAEHAHdDA4AAR0FHAHVDAYAAh0BHAEdDwAB3QwFHAHdDAYAAx0B1QwQAAUcBwAC3QwBHQHdDBAABRwJAAHdDBEABRwbAAUcGwAFHBsABRwbAAUcGwABHQQcGwABHQMcAR0bAAHdDAMcAR0cAAMcAd0MHAADHB0AAdUMAhwdAAEdAhwdAAHdDAEdARweAAHVDAEcGgAB+gkHHAQAAdUMBhwCHQwABxwEAAH6CQYcAR0B3QwMAAccBQABHQUcAfoJDQAHHAUAAdUMBRwOAAccBQAB3QwEHAHVDA4ABxwGAAMcAh0OAAccBgADHAEdAd0MDgAHHAYAAxwB3QwPAAccBgABHQIcEAAHHAYAAx0QAAccBgAB3QwB1QwBHRAAAR0FHAEdBwAB+gkB3QwQAAEdBRwBHRkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAh0CHAEdGwAB+gkBHQIcAd0MHAAB3QwCHB4AAhweAAIcHgACHR4AAh0eAAHdDAH6CRsABxwFAAHdDAHVDAMcAR0B3QwB+gkMAAccBgABHQIcAR0B3QwOAAccBgAB3QwCHAEdDwAHHAcAAhwB3QwPAAEdBRwBHQcAAh0QAAEdBRwB1QwHAAIdEAAB3QwFHAHdDAcAAt0MEQAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAxwdAAMcHQABHQEcAdUMHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MnAEABhwaAAEdBRwaAAEdBRwaAAHdDAUcGwAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAEdARwBHR0AAdUMARwBHR0AAd0MAR0B3QweAAEdHwAB3QyW3AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, dk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, dk.d)("iQgAAd0MAR0fAAEdHwAB3Qy19wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, dk.d)("gIACAA==")
          }]),
          ruinSnowMedium1: ek("ruinSnowMedium1", {
            x: 13,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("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")
          }]),
          ruinSnowMedium2: ek("ruinSnowMedium2", {
            x: 34,
            y: 21,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("CwABHB8AASMfAAEdHwABGh8AARoZAAEaBQABGhkAAYEBBQABgQG8AQABgQEfAAGBAdkEAAHdDAMAARwBIgUcAd0MHAABHQEaAR0eAAEaAYEBGwADgQEBGgGBARoAAdUMAd4MAh0BGgGBARYAAoEBBxoCgQEVAAKBAQHgDAWBAQHgDAKBARYAAoEBAgABgQECAAKBARgAAoEBAQABgQEBAAKBAQHdDBkABYEBHAADgQEeAAGBAR8AAYEB+QQAAd0MAxwDIgUcAd0MFwABHQMAAR0BgQEBGgHVDB0AAYEBARoBHR0AAYEBAhoVAAEaBwABgQECGhUAAxoCgQEBGgKBAQMaFQAEgQEDAASBARYAAeAMA4EBAQADgQEB4AwYAAHgDAWBAQHgDBoAAeAMA4EBAeAMGwAB3QwB4AwBgQEB4AweAAHgDJkFAALdDAEcBSIDHAHdDBYAAh0FAAHVDAEdFwABHQcAAR0XAAH8BwcAAf4HFwABgQEHAAGBARcAARoDgQEBGgOBAQEaFgABgQEJAAGBARYAAeAMBwAB4AwYAAHgDAUAAeAMGgAB4AwDAAHgDBsAAd0MAeAMAQAB4AweAAHgDJkFAALdDAEcBCIEHALdDBQAAd0MAh0FAAEdAdUMFwABHQcAAR0XAAH8BwcAAf4HFwABgQEHAAGBARcAARoDgQEBGgOBAQEaFgABgQEIAAHOAQGBARUAAd0MAeAMBwAB4AwB3QwXAAHgDAUAAeAMGgAB4AwDAAHgDBwAAeAMAQAB4AweAAHgDJkFAALdDAIcASIGHALdDBQAAd0MAR0B1QwFAAIdAd0MFQAB3QwBHQcAAdUMFwAB/AcHAAH+BxcAAYEBBwABgQEXAAEaA4EBARoDgQEBGhYAAYEBCQABgQEVAAHdDAHgDAcAAeAMAd0MFgAB3QwB4AwFAAHgDBoAAeAMAwAB4AwB3QwbAAHgDAEAAeAMHgAB4AwfAAGBAR8AAYEBHwABgQG5BAAB3QwEHAEiAxwBIgIcAt0MEwAB1QwBGgEdBQAB1QwBGgEdAd0MFAABgQEBGgHVDAUAAR0BGgGBARUAAYEBARoBgQEFAAGBAQEaAYEBFQABgQEBGgGBAQUAAYEBARoBgQEUAAGBAQsaAYEBEwAEgQEFAASBARQABIEBAwAEgQEWAASBAQEABIEBGAAHgQEaAAWBARwAA4EBHgABgQEfAAGBAdgEAAHdDAQcASIDHAMiAhwB3QwSAAEdAhoHAAIaAR0TAAEdAhoHAAIaAR0TAAMaBwADGhMAAxoHAAMaEwADGgcAAxoTAAGBAQHgDAEaBwAC4AwBgQEUAAHgDAEaBwAC4AwVAAHdDALgDAUAAuAMGAAC4AwDAALgDBoAAuAMAQAC4AwbAAHdDAPgDB4AAeAM+AQAAt0MAxwBvQcCHAIiARwCIgPdDBIAAh0HAAEdAdUMFQABHQkAAR0VAAH8BwkAAf4HFQABgQEJAAGBARUAARoJAAEaFAABgQEKAAKBARMAAd0MAeAMCQAB4AwWAAHgDAcAAeAMGAAB4AwFAAHgDBoAAeAMAwAB4AwB3QwaAAHdDAHgDAEAAeAMHgAB4Az4BAAC3QwCHAEiARwBAAIcAyIBHAPdDBEAAd0MAh0HAAHVDAEdFQABHQkAAR0VAAH8BwkAAf4HFQABgQEJAAGBARUAARoJAAEaFAABgQEKAAKBARMAAd0MAeAMCQAB4AwVAAHdDAHgDAcAAeAMGAAB4AwFAAHgDBoAAeAMAwAB4AwB3QwbAAHgDAEAAeAMHgAB4AwfAAGBAT8AAYEBlwQAA90MARwDIgIcASIBowEBIgIcAt0MEAAD3QwC1QwHAAEdAdUMAd0MEwAB3QwBHQkAAdUMFQAB/AcJAAH+BxUAAYEBCQABgQETAAGBAQEAARoJAAEaAQABgQERAAKBAQoAA4EBEgABgQEB4AwJAAHgDAGBARQAAYEBAeAMBwAB4AwBgQEWAAGBAQHgDAUAAeAMAYEBGAABgQEB4AwDAAHgDAGBARoAAYEBAeAMAQAB4AwBgQEcAAGBAQHgDAGBAR4AAYEBHwABgQEfAAGBAZcEAAHdDAIcAiIBHAUiBRwB3QwPAAHdDAEdAtUMARoBIwUAASMBGgIdAdUMEQADHQEaAYEBBQABgQEBGgMdEQABGgGBAQEdARoBhgEFAAGGAQEaAR0BgQEBGhEAARoBgQEBHQEaAYUCBQABhwIBGgEdAYEBARoRAAIaAYEBARoBgQEFAAGBAQEaAoEBARoRAAGBAQHgDAGBAQEaAoEBAwACgQEBGgGBAQHgDAGBARIAAeAMAYEBARoDgQEBAAOBAQEaAYEBAeAMAd0MEwAB4AwBGgeBAQEaAeAMFgAB4AwDgQEB3gwDgQEB4AwYAAHgDAWBAQHgDBoAAeAMA4EBAeAMHAAD4AweAAGBAR8AAYEBtwQAAt0MAhwCIgEAASIBHAMiAxwC3QwQAAHdDAIdCQACHQHdDBIAAR0LAAHVDAHdDBIAAfwHCwAB/gcTAAGBAQsAAYEBEwABGgEUCQABFAEaEgACgQEBAAH8BwcAAf4HAQACgQESAAHgDAEUCQABFAHgDAHdDBMAAeAMCQAB4AwWAAHgDAcAAeAMGAAB4AwFAAHgDAHdDBkAAeAMAwAB4AwcAAPgDB4AAYEB2AQAAd0MAxwBIgIcAyIBAAMcAt0MEQACHQkAAh0B3QwSAAEdCwABHRMAAfwHCwAB/gcTAAGBAQsAAYEBEwABGgEUCQABFAEaEgACgQEBzAEB/AcHAAH+BwEAAoEBEgAB4AwBFAkAARQB4AwUAAHgDAkAAeAMFgAB4AwHAAHgDBgAAeAMBQAB4AwB3QwZAAHgDAMAAeAMHAAD4AwB3Qw9AAGBAbgEAAHdDAIcASICHAMiAQACIgIcAt0MEQACHQkAAh0TAAEdBQAB/wcFAAEdEwAB/AcLAAH+BxMAAYEBCwABgQETAAEaARQJAAEUARoSAAKBAQEAAfwHBwAB/gcBAAKBARIAAeAMARQJAAEUAeAMFAAB4AwJAAHgDBYAAeAMBwAB4AwXAAHdDAHgDAUAAeAMAd0MGQAB4AwDAAHgDBwAAeAMAQAB4AweAAGBAdgEAAHdDAEcAyICHAHWAwUiARwB3QwSAAIdBAABIwQAAh0TAAEdBAAB/gcB0QwB/AcEAAEdEwAB/AcLAAH+BxMAAYEBCwABgQETAAEaARQJAAEUARoSAAKBAQEAAfwHBwAB/gcBAAKBARIAAeAMARQJAAEUAeAMFAAB4AwJAAHgDBYAAeAMBwAB4AwXAAHdDAHgDAUAAeAMGgAB4AwDAAHgDBwAAeAMAQAB4AwB3Qw9AAGBAbgEAAHdDAUiAhwCIgEcASICHALdDBEAAh0JAAIdEwAB1QwFAAH9BwUAAR0TAAH8BwsAAf4HEwABgQELAAGBARMAARoBFAkAARQBGhIAAoEBAQAB/AcHAAH+BwEAAoEBEQAB3QwB4AwBFAkAARQB4AwB3QwTAAHgDAkAAeAMFgAB4AwHAAHgDBgAAeAMBQAB4AwaAAHgDAMAAeAMHAAB4AwBAAHgDB4AAYEB2AQAAd0MARwBIgEcASICHAQiAxwC3QwRAAIdCQACHQHdDBIAAR0LAAEdEwAB/AcLAAH+BxMAAYEBCwABgQETAAEaARQJAAEUARoSAAKBAQEAAfwHBwAB/gcBzgECgQERAAHdDAHgDAEUCQABFAHgDAHdDBIAAd0MAeAMCQAB4AwWAAHgDAcAAeAMFwAB3QwB4AwFAAHgDBoAAeAMAwAB4AwcAAPgDD4AAYEBtwQAAt0MAhwBIgIcBCIEHAHdDBEAAd0MAdUMAR0B3QwIAAIdAd0MEgABHQHdDAoAAR0B3QwSAAH8BwsAAf4HEwABgQELAAGBARMAARoBFAkAARQBGhIAAoEBAQAB/AcHAAH+BwEAAoEBEQAB3QwB4AwBFAkAARQB4AwB3QwTAAHgDAkAAeAMFgAB4AwHAAHgDBgAAeAMBQAB4AwB3QwdAAHgDB4AAeAM9gQAAd0MBhwEIgUcAd0MEAABHQHVDAEdARoBIwUAASMBGgMdEQACHQHVDAEaAYEBBQABgQEBGgIdAdUMEQABGgGBAQEdARoBhgEFAAGGAQEaAR0BgQEBGhEAARoBgQEBHQEaAYUCBQABhwIBGgHVDAGBAQEaEQACGgGBAQEaAYEBBQABgQEBGgGBAQIaEQABgQEB4AwBgQEBGgKBAQMAAoEBARoBgQEB4AwBgQESAALgDAEaA4EBAQADgQEBGgGBAQHgDAHdDBIAAd0MAeAMARoHgQEBGgHgDAHdDBUAAeAMAQACgQEB3gwDgQEB4AwaAAOBAQIAAd0MGwABgQGYBQAC3QwDHAEiARwBIgG9BwQcAt0MEwACHQHdDAUAAd0MAh0B3QwUAAHVDALdDAYAAd0MAR0VAAH8BwHdDAgAAf4HFQABgQEJAAGBARMAAYEBAQABGgkAARoBAAGBAREAA4EBCQADgQESAAGBAQHgDAkAAeAMAYEBFAABgQEB4AwHAAHgDAGBAR4AAYEB1AUAAt0MAhwBIgGjAQIiAhwBIgIcAd0MFAACHQHdDAYAAh0VAAHVDAHdDAcAAd0MAdUMFQAB/AcB3QwIAAH+BxUAAYEBCQABgQEVAAEaCQABGhQAAoEBCQACgQETAAHdDAHgDAkAAeAMFgAB4AwHAAHgDAHdDPMFAALdDAMcAiICHAMiARwB3QwUAAIdBwAB1QwBHQHdDBQAAR0B3QwIAAEdFQAB/AcJAAH+BxUAAYEBCQABgQEVAAEaCQABGhQAAoEBCQACgQETAAHdDAHgDAkAAeAMFgAB4AwHAAHgDAHdDPMFAAHdDAMcASIBHAEiAxwBIgMcAd0MEgABHQIaAd0MBgACGgEdEwAB1QwCGgcAAhoBHRMAAxoHAAMaEwADGgcAAxoTAAMaBwADGhMAAYEBAeAMARoHAAEaAeAMAYEBFAAB4AwBGgcAARoB4AwB3QwVAAHgDAcAAeAMHgAB4AzWBQAB3QwBHAUiBRwC3QwTAAEdARoBHQUAAdUMARoBHQHdDBQAAYEBARoBHQUAAR0BGgGBAQHdDBQAAYEBARoBgQEFAAGBAQEaAYEBFQABgQEBGgGBAQUAAYEBARoBgQEUAAGBAQMaBRQDGgGBARMABIEBBQAEgQEUAASBAQMABIEBAd0MFQAEgQEBAASBARgAB4EBGgAFgQEcAAOBAR4AAYEBHwABgQHZBAAC3QwBHAMiARwBAAEiAhwC3QwUAAHdDAIdBQACHQHdDBYAAR0HAAEdAd0MFgAB/AcHAAH+BxcAAYEBBwABgQEXAAEaA4EBARQaAAKBAR4AAd0MAeAMHwAB3QwB4AwFAAHgDBoAAeAMAwAB4AwcAAHgDAEAAeAMHgAB4AwfAAGBAR8AAYEBHwABgQG5BAAC3QwCHAEiAhwBIgEcASIBHALdDBQAAd0MAh0FAAHVDAEdFwABHQcAAdUMFwAB/AcHAAH+BxcAAYEBHwABGgOBAQEUGgACgQEeAAHdDAHgDB8AAd0MAeAMIAAB4AwgAAHgDCAAAeAMmQUAAt0MBBwDIgEcASIB3QwVAAHdDAIdBQABHQHVDBYAAd0MAR0fAAH8Bx8AAYEBHwABGgOBAQEUGgACgQEeAAHdDAHgDCAAAeAMIAAB4AwgAAHgDCAAAeAMmQUAAd0MCBwBIgIcAd0MFAAB1QwBGgGBAQHVDAMAAR0BgQEBGhYAAR0BGgGBAQUAAYEBFwACGgGBAQUAAYEBFwACGgGBAR0AAxoCgQEbAAGBAQHgDAKBARwAAd0MAuAMAoEBHQAB4AwDgQEdAAHgDAGBAR8AAeAMIAAB4AyZBQAC3QwGHAEiAhwC3QwUAAHdDAEdARoBHQMAAR0BGgEdFgAB3QwBgQEBGgUAARoXAAHdDAGBAQEaBYEBARoYAAGBAQEaAdUMAR0B3gwaAAKBAQMaGwACgQEB4AwCgQEbAAHdDAKBAR8AAoEBAQABgQEdAAKBAR8AAYEBIAABgQEfAAGBAfoEAALdDAEcAwAC3QwBHALdDBYAAd0MASMFAAEjAd0MGAABHQUAAR0ZAAEaBQABGhkAARofAAEaHwABgQHCAQABgQEfAAGBAdsEAALdDAQAA90M8wcA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("gIACAA==")
          }]),
          ruinSnowSmall1: ek("ruinSnowSmall1", {
            x: 12,
            y: 7,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("gQgAASIBhgEGAAEiGAAB3gzeBwABjAUBIgEABd0MAQABIgGMBRUAASMJAAEjFQABgQEJAAGBAR8AAYYBHwAB3gz2BgABIgXdDAECAd0MGgAF3QwdAAHfDLsHAAPdDAECAd0MAwIB3QwYAALdDAGMBQHdDAGMBQLdDBwAAdAFugcAAd0MAgIBzgEC3QwEAgHdDBYAAt0MAYwFAt0MAowFAt0MGgABzwUBjAUBzQUBAAHfDBwAAdEFmgcAAd0MAwIC3QwEAgHdDBYAAt0MAQIB3QwBzwEBAgPdDBcAAd8MAgABzwUB0QwBzQUeAAHRBZoHAAHdDAUCAd0MAwIB3QwWAAPdDAKMBQLdDAECAd0MGQAB3wwBzwUBjAUBzQUeAAHRBZsHAAHdDAICAd0MAQIB3QwCAgHdDBgAA90MAYwFAd0MAQIB3QwcAAHOBQIAAd8MtwcAAiIH3QwaAAXdDBwAAd8MuwcAAYwFAQABIgXdDAIAAYwFFQABIwkAASMVAAGBAQkAAYEBFQABhgEfAAHeDIAHAAEiBgACIvWnAQA=")
          }]),
          ruinSnowSmall2: ek("ruinSnowSmall2", {
            x: 14,
            y: 19,
            z: 14
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("gQgABd0MAx0F3QwYAAHdDAHVDAH6CR4AAd0MuQcAAt0MAx0FHAPdDBUACB0CAAHfDBUAAfoJAt0MAdUMAx0B1QwbAAEdA90MAR0bAAGIAQEAAdEMAd8MAYEBGwABgQEDAAGIARsAAYEBAwABiAEbAAGIAQMAAYEBGwABiAEDAAGBARsAAoEBAQACgQEcAAKIAQGBAbcFAAHdDAEdCRwC3QwUAAHdDAMdBBwCHRcAAx0C1QwEHRcAA90MAR0C1QwBHQLdDJUHAAHdDAEdCRwBHQHdDBQAAR0B1QwHHAEdAfoJFQAB3QwFHQHVDAMdFwAB3QwBHQHVDAQdAdUMAd0MGAAB+gkC3QwDHAHdDAHfDPUGAAHdDAEdCRwBHQHdDBQAAh0HHAIdFQAB3QwCHQHVDAIdAdUMAx0B3QwVAAHfDAHdDAcdAd0MGAAD3QwDHAHdDBsAAd8MAxwB3wwdAAHPAbgGAAEdAdUMCRwB1QwB3QwTAAHdDAHVDAkcAR0VAAHdDAHVDAgdAd0MFgAEHQLVDAMdFwAD3QwEHAHVDAH6CRgAAd8MAQAEHAHdDBsAARwB3gwBHAHeDBwAAhwB3gwBHRwAAR0B3gwBHAHeDBwAAR0BHAHeDAHVDBwAAd0MAd4MAdUMAR0dAAIdAd0MHQABHQHdDB4AAd0M2QQAAh0JHAEdAd0MEwAB3QwBHQkcAR0VAAHdDAQdAdUMBB0B3QwWAALVDAUdAtUMAd8MFgAD3QwFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwACHAHMAQEcHAACHAIdHAACHAIdHAABHAEdAt0MHAACHR4AAR0B+gkeAAHdDJoEAAEdAdUMCRwBHQHdDBMAAd0MAR0JHAEdFQAB3QwFHQHVDAMdAd0MFgAC1QwCHQHVDAQdFwAB+gkC3QwFHAHdDBkAAd8MBRwbAAUcGwAEHAEdGwAEHAHVDBsABBwB3QwbAAEcAR0BHAEdHAABHAMdHAABHQHdDAEdAd0MHAABHQEAAd0MHQAB3Qy6BAABHQHVDAkcAR0B3QwTAAHdDAEdAdUMBxwCHQHfDBQAAd0MAR0B1QwBHQHVDAUdAd0MFQAB3wwB3QwDHQPVDAEdAd0MGAAC3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAABHQEcAh0cAAEdARwBHQHdDBwAAfoJAR0B3QweAAEdHwAB3Qy5BAAB1QwBHQkcAdUMAd0MEwAB+gkBHQHVDAccAtUMFQAB3QwJHQH6CRYAAd0MBx0B3QwYAALdDAHVDAMcAR0B3wwYAAHfDAEAAdUMAxwB3QwbAAHdDAEdARwBHR0AAh0B1QwdAAHdDAHVDAHdDB4AAfoJ2AUAAd0MAdUMCRwBHQHdDBQAAd0MAh0EHAQdFgADHQLVDAQdAd0MFgAB+gkB3QwEHQPdDBkAAt0MAvoJAQAB3wz2BgAC3QwBHQccAh0B3QwVAAcdAdUMAR0B3QwWAAHdDAMdAtUMAh0B+gkYAAHdDAH6CQXdDBwAAd8M+QYAA90MCB0C3QwWAAHdDAIdBd0MGQAC3Qy5lwEA")
          }]),
          ruinSnowSmall3: ek("ruinSnowSmall3", {
            x: 13,
            y: 14,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("BAAC3Qz7BwAD3QwB1QwDHQLVDBoAAfoJBd0M1gcAAt0MAdUMBR0C1QwBHQHdDBYAAh0B1QwBHQXdDBcAAfoJA90MugcAAt0MAdUMAR0DAgHVDAEdAdUMAh0WAAEdAdUMAwIDHQLdDBYAAt0MAR0BLgHVDAHdDAH6CQHdDBsAAYEBHwABiAEfAAGBAR8AAYYBHgABgQECiAEeAAGIAfoFAAHdDAHVDAMCAdUMAwIB1QwBHQHVDBUAAd0MAwIBHQMCAh0B3QwWAAEdAdUMAR0B3QwBgQEBHQECAt0MFwABiAEBzQEEAAGIARkAAYEBBQABiAEZAAGBAQUAAYgBGQABhgEFAAGGARkAAYgBAYEBAwABgQEBiAEZAAGBAQUAAYgB9wUAAd0MAdUMAQIB1QwDAgEdAQIBHQHVDAEdFQAB1QwBAgEdAwIBHQECAh0B3QwVAAHdDAEdAd0MA+MHAd0MAR0B3QwB+gmXAQABiAEFAAGBAZcGAAHdDAcCAdUMAQICHRUAAR0GAgEdAQIBHQHdDBUAAR0B1QwF4wcB3QwBHQHdDBYAAYEBfwABiAEHAAGBAZYGAAHdDAcCAR0BAgEdAd0MFQABHQYCAdUMAQIBHRYAAR0B1QwC4wcB0QwC4wcB3QwBAgHdDBYAAYgBBwABgQEXAAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGIAQcAAYEBFwABiAEHAAGBAfYFAAHdDAECAR0HAgEdAd0MFQACHQcCAd0MFgAB1QwB3QwF4wcCHZcBAAGIAQcAAYEBlgYAAd0MAdUMBwICHRYAAd0MBwIB3QwB+gkXAAIdA+MHAdUMAR2ZAQABgQEFAAGBAZcGAAHdDAIdAQIBHQECAdUMAgIB3QwXAAH6CQHdDAECAR0BAgEdAQIBHRkAAh0B3QwBHQHdDAHVDAEdGQABiAEFAAGBARkAAYgBBQABgQEZAAGIAQUAAYEBGQABhgECAAGBAQIAAYYBGQACgQEBAAHPAQEAAYEBAYgBGQABgQEFAAGIAfgFAAMdAdUMAR0B1QwBHQHdDBgAAt0MBB0B3QwbAAHdDAMdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGIAQKBAR4AAYgB/QUAAd0MAx0B3QwcAAHVDAH6CQHdDB0AAfoJu58BAA==")
          }]),
          ruinSnowSmall4: ek("ruinSnowSmall4", {
            x: 11,
            y: 9,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("AwAH3Qz5BwABHAPdDAEdARwC3QwYAAEcAwAB3QwBHRoAARwEAAEdGgABHAQAAd0MGgABHP4GAAUdAxwBHQHdDBYAASID3QwCHQHVDAIdFwABIgMAAd0MAx0B3QwXAAEiBAAD3QwYAAEiBgABHfcGAAEiAdUMBB0CHAEdARwB3QwVAAEiAtUMBx0WAAEiBd0MAR0B1QwB3QwBHRYAASICAAHQBQIAAt0MAQIB3QwdAAEdAYwFAdUMHwAB0wXVBgAB3QwBHQHVDAMdAdUMAhwBHQEcAR0VAAHVDAIdAd0MAtUMAR0B1QwCHQHVDBUAA90MAYwFAt0MAdUMAR0BjAUBHQHdDBcAAc8FAYwFAc0FAd8MAt0MAYwFAd0MGQAB0QUDAAHVDAGMBQHVDB8AAdMF1QYAAd0MBB0B1QwBHQIcAdUMARwBHRUAAd0MAh0B3QwFHQHVDAEdFgAC3QwBzQEC3QwCHQHdDAEdAd0MFwABzwUB0QwBzQUBAALdDAECAd0MGQAB0QUDAAEdAYwFAR0fAAHTBdUGAAHdDAYdBBwB1QwVAAHdDAHVDAEdAd0MBx0VAAHfDALdDAGMBQLdDAHVDAEdAdUMAR0B3QwXAAHPBQGMBQHNBQEABN0MAd8MGAAB0QUEAAEd9wYABB0B1QwBHQQcAdUMFQAB3QwBHQHVDAYdAdUMAR0WAAXdDAQdAd0MGAABzgUBAAHfDATdDB0AAd8M+QYAAR0B1QwIHRYAAt0MBB0B1QwCHQHdDBgAB90MuAcAAdUMAR0C1QwEHQEiFwAI3QwBIhgAAd8MAgAB3wwDAAEcHwABHJkHAAXdDAEiHwABIh8AASK1rwEA")
          }]),
          ruinStoneLarge1: ek("ruinStoneLarge1", {
            x: 26,
            y: 33,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, dk.d)("gIACAA==")
          }]),
          ruinStoneLarge2: ek("ruinStoneLarge2", {
            x: 38,
            y: 31,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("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AAEjBgABHQGBAQEAAdwBAQABgQEGAgGBAQESAhgCEgGBAQYAAdwBBwABHQGBAQHcAQEAAYEBBgIBgQEFAAGBAQ8AAR0B3AEBAAGBAQYCAYEBBQABgQEQAAEdAoEBBgIBgQEFAAGBAREAAR0BiAEFEgECAYEBAQABGAISAQABgQETAAHdAQMAAaAIAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQGBAQEAAYgBA4EBAhICGAESAYEBGQABgQEFAAGBARkAAYEBBQABgQEZAAGIAQUAAYEBGQABgQEBAAESAQABEgEAAYcBGQABhwEFAAGHARkAAYEBBQABhwEZAAGIAQUAAYEBGQABhwECEgEAAhIBgQEZAAGBAQEwAgABiAEBAAGBARkAAYEBAogBAwABiAHGAQABAgEAAQIBAAYCAQAKAgIAAQIIAAGzBwuBAQEjAwIBgQECAgEjBIEBAbMHASMGAAEcBQIBgQEFAgEjARwDgQECHAEjAYEBAwABgQEBIwYAAR0FAgGBAQUdASMCgQEBHAOBAQEjAYEBAwABgQEBIwYAAYcBBQIBHAQAAdwBAbMHAYEBAYgBAoEBAYgBAYEBASMCgQEBAAGBAQGHAQEjBgABgQEFAgEdBAAB3AEBHQKIAQGBAQGIAQKBAQEjAYcBAYEBASMCgQEBIwYAA4EBAQABiAECgQEEAAHcAQGIAQaBAQEjA4cBAoEBASMGAAEjBgABHQMAAdwBAYEBBgIBgQEChwEDgQEBIwYAAYEBBwABHQIAAdwBARwGAgWBAQGIAQEjDwABHQEAAdwBAYEBBgICgQECiAECgQEBIxEAAdwBAYEBBgIGgQEBIxEAAR0BgQEDEgEYARIBAgaBAQEjEQAB3gEB3QEFAAOBAQGIAQGABAGIAQGBAQEjEgAB3QEFAAGBAQGIAQKBAQGIBAGIAQGBAQEjEgAB3QEFAAGIAQOBAQEjAoEBASMSAAHdAQOBAQEAAoEBASMFgQEBIxIAAd4BBgABIwGzBwMAAYcBASMZAAEjAYcBAwABhwEBIxkAASMBhwEBgQEBAAKBAQEjGQABIwGBAQGIAQEjAoEBASMZAAEjAoEBAYgBAYcBAYEBASMZAAEjA4EBAYcBAYEBASMZAAEjAYEBAYgBAYcBAogBASMZAAEjAYcBBIEBASMZAAEjAYEBAYgBAQACgQEBIxoAAYEBzAEAEwICAAECCQAUgQEBHAKBAQGIAQGzBwcAAbMHBQIBgQEFAgGBAQGeCAKSCAMAAYEBBAABswcB2wEGAAEcBQIBgQEFHQGBAQYAAYEBBAABhwEB2wEGAAGHAQUCAbMHBAAB3QEBHQYAAYEBBAABHQHbAQYAAYcBBQIBHAQAAd0BAYgBBgABgQEEAAGHAQHbAQYAA4EBAogBAoEBBAAB3QEBgQECiAEEgQEBhwEEAAGBAQHbAQYAASMFAAEjAYEBAwAB3QEBgQEGAgGHAQQAAYEBAdsBDQABIwGBAQIAAd0BAYEBBgIBIwQAAYEBAdsBDgABIwIAAd0BAYEBBgIBgQEEAgGBAQHbAREAAd0BAYEBBgIBgQEEAgGBAQHbAREAAoEBBBIBGAESARgBEgSBAQHbAREAASMBiAEIAAGGAQIAAYgBAdsBEQAB3QEJAAGBAQIAAYEBAdsBEQAB3QEJAAGBAQIAAoEBEQAB3QECgQEBiAEBhwEHgQEBhwEBgQEBHREAAd0BASMB2wELAAEj5gMAAQIBAAECAQAIAgEAAwIDAAUCCAABswcSgQEBHASBAQGzBwHbAQYAAbMHCwIBgQEGAAHkBwQAAbMHAdsBBgABswcLAgGBAQYAAeQHBAABhwEB2wEGAAGHAQUCAYEBBR0BgQEGAAHkBwQAAYcBAdsBBgABgQEFAgGIAQUAAYgBBgABgQEEAAGBAQHbAQYABoEBAR0FAAGIAQEAA4gBAoEBAYcBBAABHAHbAQYAASMLAAEcBgIBhwEEAAGBAQHbAQYAAYEBCwABgQEGAgGHAQQAAYEBAdsBEgABgQEGAgGHAQG9BwMAAYEBAdsBEgABgQEGAgEjBAIBiAEB2wESAAGBAQIYARIBGAQSAYEBAYgBAoEBAdsBEgABhwEIAAH+AwIAAYEBAdsBEgABhwEIAAGGBAIAAeQHAdsBEgABgQEIAAEjAgABgQEB2wESAAKBAQGIAQGBAQGHAQOBAQGIAQGBAQOHAQGBARIAASMHAAHRDAQAASMSAAGBAQwAAYEBxgMAAQICAAkCAQAFAgMAAQIBAAICBwABswcUgQEBiAECgQEBswcB2wEGAAGzBwsCAoEBCgABhwEB2wEGAAEdCwIBHQYAAeQHBAAB5AcB2wEGAAEcBQIBgQEGHQYAAeQHBAAB5AcB2wEGAAGHAQUCAbMHBQABHQYAAYEBBAABgQEB2wEIAAKBAQEAAYEBAYgBBQABiAEBswcBHQEAAogBAoEBBAABgQEB2wEGAAEjCwABHQGzBwECAR0DAgEdBAABgQEB2wESAAGBAQECAbMHAwIBAAGHAQQAAYEBAdsBEQABVAGBAQQCAgABhwEEAAGIAQHbAREAAVQBgQEGAgGHAQQCAYEBAdsBEQABVAGBAQMYAxICGASBAQHbAREAARMBgQEIAAGGAQIAAYEBAdsBEgABgQEIAAGIAQIAAYEBAdsBEgABhwEIAAGBAQIAAYgBAYEBEgAJgQEBiAEBgQEBhwEBiAEBHRIAASMMAAEj5gMAAQICAAUCAQACAgQABAIBAAICAQACAgcAArMHF4EBAdsBBQAB3QEBswcLAgEcAQABgQEEAAG9BwQAAR0B2wEFAAHdAQGHAQsCAYEBCwABhwEB2wEFAAHdAQGHAQsCAYEBCwABHAHbAQgABAIBgQEGHQYAAYEBBAABgQEB2wEIAAGBAQEcAYEBAQABiAEFAAGzBwIAAR0CiAECgQEEAAGBAQHbARIAAh0BAAQCAYEBBAABgQEB2wERAAEzAYEBAbMHAdYDAbMHAgIBAAGBAQQAAYEBAdsBEQABMwGBAQECAbMHAwIBAAGHAQQAAYEBAdsBEQABMwGBAQYCAYcBBAIBgQEB2wERAAEzAYEBA4gBAYEBAgIBIwICAYEBAogBAdsBEQABEwEjAYgBAwABhwECgQEBiAECgQEBAAGBAQHbARIAASMBgQEDAAKBAQGIAQOBAQEAAeQHAdsBEgABIwKBAQEAAYcBBoEBAQABiAEB2wESAAEjAYEBAYcBAoEBAogBAx0CgQEBiAEBgQESAAcjAwABIwIAASMSAAGBAQEAAYEBAQABgQEBAAGBAQMAAYEBAgABgQHHAwAEAgMAAgICAAICAQACAgEAAQIBAAICAQABAggAAbMHE4EBARwDgQEBhwEHAAGHAQsCARwBvQcFAAHkBwIAAdEMAQABhwEHAAEcCwIBgQEGAAHkBwQAAYcBCQAKAgEdBgAB5AcEAAGHAQkABAIBgQEFHQGBAQYAAYEBBAABhwEKAAOBAQGIAQUAAoEBAQACiAEDgQEEAAGBARMAARwBAgGzBwQCAYEBBAABgQETAAGBAQECAbMHAgIBAAECAYEBBAABgQESAAFUAYEBBgIBgQEEAAGBARIAAVQBgQEBAgEAAb0HAwIBHQQCAYgBEgABVAKBAQEdAQACgQEBAAMCA4EBEgABEwEjBQABhwEBgQEBAgKBAQEAAYEBGQAFgQEBAAGBARkAAYEBAYgBAh0BgQEBAAKBARgAAYEBAwADgQEBHRgAASMDAAEjAgABI+YDAAQCAwADAgEAAgICAAYCAgABAggAArMHFYEBAocBBgAB3QEBswcLAgGBAQIcAQABgQEBAAKBAQQAARwGAAHdAQGHAQEACgIBgQEBHAGBAQEdAQADgQEEAAHkBwcAAd4BAQAKAgGBAQIdBYEBBAAB5AcHAAHeAQIACQIBgQEBHQaBAQQAAYEBBwAB3gECAASBAQUdCIEBBAABgQEHAAHeAQsACIEBBAABgQETAAGIAQeBAQQAAYEBEwABiAEHgQEEAAGBARMAAYgBBoEBAR0EAgGIARMAAYEBAogBARwDgQEEAgGIAQGBARMAASMFAAGBAQIAAoEBAQABgQETAAGBAQgAAh0BAAHkBx0AAYEBAQABgQEdAAGHAQGIAQKBARwAASMCAAEjHAABgQECAAGBAcYDAAECAQABAgMAAQIBAAECAQADAgEAAQIBAAUCAQABAgEAAQIHAAGzBxSBAQGIAQKBAQGHAQYAAd0BAbMHCwIBHAYAAeQHBAABHQYAAd0BAYcBCwIBgQEGAAHkBwQAAYcBBgAB3QEBgQEB2wEKAgGBAQYAAeQHBAABgQEGAAHdAQEAAdsBAQAJAgGIAQYAAYEBBAABgQEGAAHdAQEAAdsBAQAHgQEBHAGIAQGBAQUdAoEBBAABgQEGAAHdAQEjAdsBCgAIgQEEAAGBARMAAYgBBoEBAR0EAAGIARQAAYgBBoEBBAABgQEUAAGIAQWBAQEdBAIBiAEUAAKBAQEcAYcBAR0EgQEBAgKBAR0AAR0BAAGBAR0AAR0BAAGIAR0AAYcBAQACgQEcAAGIAQGHAQGIAQEdHAABIwIAASPmAwABAgIAAQIBAAICAQACAgIAAQIBAAMCAQACAgIAAgIIAAGzBxOBAQEAAoEBAocBBwABswcLAgGIAQYAAeQHBAABHQcAAbMHCwIBgQEGAAHkBwQAARwGAAHdAQGHAQEACgIBgQEGAAHkBwQAAYEBBgAB3QEBgQEDAAgCAYEBBgABgQEEAAGBAQsAAoEBAYgBAQADiAECgQEBiAEGgQEEAAEdBwABIwsAB4EBAR0EAAGBAQcAAYEBDAABiAEGgQEEAAGIARUABoEBBAABgQEVAAGIAQWBAQQCAYEBFQABgQEBiAEBgQEBiAEEgQEBAgKBAR0AAR0BAAGBAR0AAYgBAQAB5AcdAAGBAQEAAYEBHQADhwEBgQEcAAEjAgABIxwAAYEBAgABgQHGAwABAgQAAQIBAAECAQADAgMABgIBAAICCAABswcTgQEBiAEDgQEBswcHAAGzBwsCAYEBBgAB5AcEAAGHAQcAAYcBCwIBgQEGAAHkBwQAAeQHBwABHQsCAYEBBgAB5AcEAAHkBwcAAYcBAQAKAgGBAQYAAYEBBAABHQHbAQYAAYEBAgACgQEBiAEBHAGIAQGBAQEcBYEBAR0CAAGBAQGIAQQAAYcBAdsBBgABIwcAASMDAASBAQICAoEBBAABgQEB2wESAAiBAQQAAYEBAdsBEwABiAEGgQEEAAGBAQHbARQABYEBBQIBgQEB2wEUAAKBAQGHAQGBAQEcBoEBAdsBEgABIwkAAR0BAAGHAQHbARwAAYEBAQABgQEB2wEcAAGIAQEAAoEBHAAChwEBgQEBHRwAASMCAAEj5gMAAgIBAAICAQABAgEAAgIDAAICAQACAgIAAQIBAAECAQABAgcAArMHE4EBAYgBARwBgQEBswcHAAGzBwsCAbMHBAABswcBAAHkBwQAAbMHAdsBBgABHAsCAYEBBgAB5AcEAAGHAQHbAQYAAYcBCwIBgQEGAAHkBwQAAR0B2wEGAAEcCwIBgQEGAAGIAQQAAYcBAdsBBgABgQEBAAKBAQOIAQiBAQEdAgABhwEBiAEEAAGHAQHbAQYAASMDAAHRDAMAAYEBAx0BswcDgQECAgKBAQQAAR0B2wEGAAGBAQcAASMDAAeBAQGHAQQAAYgBAdsBEwABiAEFgQEFAgGBAQHbARMABoEBBQIBgQEB2wETAAOBAQEdAYgBAYEBAYcBA4EBAogBAdsBEgABIwkAAYEBAQABhwEB2wESAAGBAQkAAYgBAQAB5AcdAAGIAQEAAYEBHQACgQEBhwEBgQEcAAEjAgABIxwAAYEBAgABgQHGAwABAgEAAwIBAAMCAwACAgEAAQIEAAQCBgABZAEAASMWgQECswcHAAEjAYEBCgIBiAEBnggCkggBzwEBswcBAAGIAQK9BwIAAbMHAQAC3gEEAAEdCwIBgQEEAAEdAQABgQEEAAGBAQLeAQMAAd4BAQABIwsCAYEBBgABgQEEAAGBAQLeAQMAAd4BAWQBIwGHAQoCAYEBBgABiAEEAAEdAt4BAwAB3gEBZAEjCoEBAbMHAoEBAR0CAAKHAQGBAQQAAYcBAd4BBAAC3gEBIwcAArMHAoEBAbMHBgIBhwEEAAGBAQHbAQQAAt4BCAABgQEDHQGzBwsCAYEBAdsBBAAC3gEIAAEjAwAIgQEEAgGIAQHbAQQAAt4BDAAFgQEBAgKBAQQCAYEBBQAC3gEMAAGIAQOBAQGIAQEAB4EBBQAC3gEMAAEjCQABgQEBAAGBAQUAAd4BFwABgQEBAAGHAR0AAYEBAQABhwEBgQEBZBsAAYgBAoEBAR0BZBsAASMCAAEjfgABgQEBAAGBAR0AAR0BgQEBHQGBARwABCMcAAGBAQEAAYgBhgIAAQIBAAQCAQADAgIAAQIBAAECAQACAgIAAwIBAAMCBAABswcLgQEBIwsCBLMHAgAB3QEBAAGHAQuBAQEjAogBA4EBAbMHAYEBAYgBAoEBAYgBA7MHAR0CAAHdAQEcDIEBASMIgQEBiAECgQEBhwEBswcBhwEBswcCAAHdAQEcDIEBASMEgQEBiAEBhwEDgQEBHAKBAQGHAQGBAQGHAQIAAd0BAocBC4EBASMBiAEBgQEEhwEBgQEBHAWBAQIdAgAB3QEBhwECgQEChwEBgQEBhwEDgQEBhwECgQEBIw2BAQKHAQEAAt0BAYcBAYEBAocBAwACgQEEswcBgQELAgOBAQGHAQEAAt0BAYcBAh0BgQEDAAGBAQEcAR0BhwEDgQELAgKBAQGIAQGBAQEAAd0BASMBgQEBHQGIAQKBAQEAAR0BHAKBAQMdBIEBAQIDgQEEAgSBAQEAAd0BASMHgQEBiAECgQEDAAOBAQICA4EBBAIEgQEBAAHdAQEjBYEBAYgBAYEBAYcBAoEBAwABgQEBHQGBAQIAAocBAR0BHAKBAQGIAQOBAQGIAQEAAd0BCyMDAAEjCQABHAEAAoEBAYgBAYEBAQAB3QEBgQEBAAGBAQEAAYEBAQABgQEBAAGBAQEAAYEBAwABgQEJAAGBAQEAAYcBAoEBAYcBGgABgQEBAAOBAQGHARoAAYcBA4EBAYgBAYEBGgABIwEAASMBgQECIxoAAYEBAQABgQEBhwECgQEcAAGBAQOHARwAAYcBAYEBAYcBAYEBGgAGgQEaAAEdBYEBGgACIx4AAYEBiQIAAgIBAAICAQABAgEACwIBAAECAQAFAgQAAbMHFgIDgQEBswcBgQEBswcCAAHdAQHcARQCBYEBAbMHAYEBAbMHAgAB3QEB3AEBABMCBYEBAYcBAYEBAYcBAgAB3QEBABQCCIEBAgAB3QEBABQCCIEBAgAB3QECGAESAxgDEgwCB4EBAYcBAgAB3QEBEwEvARMEAAG9BwHOAQGIAQsCCIEBAgAB3QEBnggCkggGAAGBAQsCCIEBAgAB3QEDEwYABIEBBAIBAAuBAQIAAd0BAZ4IApIIBgABiAEDHQGBAQMCAQAGgQEBLwSBAQIAAd0BAYEBAYgBAYEBAocBAYgBBIEBAwABgQEBHQGBAQIAAYEBAR0EgQEBvQcEgQEaAAEcAQAEgQEaAAGBAQEAA4EBAYgBGgABHAEAA4EBAYcBGgABHASBAQGHARoAAiMEgQEaAAGBAQGHAQKBARwAAYEBAYcBAYEBHQABhwEBgQEeAAGBAR4AAYEBBQABhwEZAAEjqAIABQIBAAECAQAEAgIAAgICAAECBAABAgEAAgIBAAECAwABswcWAgeBAQIAAd0BAbMHFAIIgQECAAHdAQEAFAIIgQECAAHdARUCCIEBAgAB3QEVAgiBAQIAAd0BBBIBGAISAhgMAgiBAQIAAYgBCQABiAELAgiBAQIAAeQHCQABiAELAgiBAQIAAeQHCQABgQEHAgyBAQIAAYcBCQAEgQEEAgyBAQIAAYgBAoEBAR0BAAGIAQGHAQKIAQKBAQMdAoEBAgAMgQECAAEjFQAB3gEBHAGBAQEABIEBAgABgQEVAAHeAQEcAYEBAQAEgQEYAAHeAQGHAQGBAQEAAoEBAYcBAYEBGAAB3gEBHQSBAQGHAQGIARgAAd4BASMFgQEBiAEYAAHeAQEdAQACgQEBiAEaAAHeAQGHAQEAAYEBAYcBGwAB3gEBgQEBiAEBgQEcAAOBAR0AAR0BgQEFAAGIARgAASMfAAGBAYkCAAICAgACAgMAAgIBAAECAQADAgEAAwICAAQCAgABAgIAAbMHFQIIgQECAAGzBxUCCIEBAgABHBUCCIEBAgABiAEVAgiBAQIAAYcBFQIIgQECAAGHAQkSDAIIgQECAAGHAQMTAwADEwGBAQsCCIEBAgABiAEBnggCkggDAAGeCAKSCAGBAQsCCIEBAgABgQEDEwMAAxMBgQEHAgGBAQICCYEBAgABgQEGAAGeCAKSCAGBAQMdBAIMgQECAAGBAQEdAYEBAwABiAEIgQEBAAOBAQEdCoEBAgABIxQAAd0BAYgBAoEBAYAEBIEBFwAB3QEBHQKBAQGIBASBARcAAd0BAR0DgQEBiAECgQEBhwEXAAHdAQGHAQKBAQKIAQKBAQEcFwAB3QEBIwGBAQQjAYEBAYcBFwAB3QEBHQKIAQOBARkAAd0BAYEBAYgBAoEBAYgBGgAB3QECgQEBhwEBgQEcAAKBAQGHARwAA4EBBQABgQEXAAEjqgIABAIBAAMCAwACAgEADQIBAAICAgABswcHgQENAgmBAQMAAbMHAYEBAYcBBIEBDQIJgQEDAAEcAocBBIEBDAIKgQEDAAEcAbMHARwBhwEDgQEMAgqBAQMAAYcBAYgBAbMHAYcBARwCgQEMAgqBAQMAAogBAYcBAYgBAbMHAoEBDAIKgQECAAEjAYcBAYgBA4cBBIEBCgIKgQECAAEjAYEBAYcBA4EBAYcBA4EBCAIMgQECAAEjA4EBAocBBIEBCAIMgQECAAEjAYgBCYEBBwIMgQECAAEjCIEBAQABgQEBhwEBHAKBAQEAARwBiAEBHAuBAQIACCMMAAHdAQGIAQKBAQMAAYgBAoEBAgABgQEBAAGBAQEAAYEBAQABgQENAAHdAQEdAYgBAYEBAwADgQEWAAHdAQOBAQQAAoEBFgAB3QEBHQKBAQQAAoEBFgAB3QEBIwGBAQEjHAAB3QEBHQGBAQGIARwAAd0BAYcBAYEBAogBAYEBGgAB3QEBgQECAAGIAQGBARoAAoEBAYcBBIEBGQABHQOBAQIAA4EBAYcBFgABIx8AAYEBkgIAAwIBAAUCAQABAgIABAICAAMCBAABgQECZAEAAmQCgQEKAguBAQMAAbMHAmQBHwJkAYEBCwILgQEGAANkAYEBDAIKgQEIAAFkAYEBDQIJgQEJAAGBAQ0CCYEBCAABZAGHAQwCCoEBCAABZAGHAQoCDIEBBwACZBeBAQcAAmQXgQEIAAFkAYgBFoEBCQABZAEdAYEBAhwBgQEBhwEBHQ+BAQkAAiMLAAHdAQGIAQKBAQMAAYgBAhIJAAGBAQwAAd0BA4EBBAACgQEWAAHdAQEcAoEBBAABgQEBHBYAAd0BARwCgQEcAAHdAQMjHAAB3QEBHAKBARwAAd0BAoEBAYcBHAAB3QEEgQEbAAeBARkAAoEBAYcBBIEBAYgBAoEBFgABI6wCAAICBAADAgIABQIDAAECAgABAgEAAwIBAAECAwABhwEBswcDAAFkAoEBCgILgQEHAAJkBIEBCAILgQEIAAFkA4EBCQILgQEJABeBAQgAAWQBhwEBAhWBAQgAAWQCiAEVgQEIAAFkF4EBCQAXgQEJAAGHARaBAQkAF4EBCQACgQEBHQGIAQSBAQEcDoEBCQABIwF+ASMJAAKBAQESAxgFEhUAAd0BAYEBBwABHAGBARUAAd0BAYEBHgAB3QEBgQEeAAHdAQEjHgAB3QEBgQEeAAHdAQGBAR4AAd0BAYcBA4EBGwAIgQEYAAEdA4EBAocBBYEBFQABIx8AAYEBjQIAAQIFAAICAQABAgEABQICAAICAgAFAgUAARwBAAGBAQMAF4EBCAABZAGzBxaBAQkAF4EBCAABZBeBAQgAAWQBhwEWgQEJAAEcA4EBAYcBEoEBCQADgQEBiAEQgQEBswcCgQEJAAGIAQOBAQGIAQ+BAQEdAoEBCQACgQEBhwEBgQEBhwEQgQEBMAGBAQkAAYEBAYcBAYgBAYcBAQIBiAECgQEBAg6BAQkAAYEBATABgQEBiAEBAAGIAQKBAQEAAoEBAYgBC4EBCQABIwF+ASMJAAGBAQESARgEEgEYAxIJAAGBAQwAAeQHAgAHnQgWAAHkBx4AAd0BAeQHHgAB3QEB5AceAAHdAQEjHQABVAHdAQGHAR0AAVQB3QEBiAECgQEbAAFUAd0BB4EBFwABVAKBAQGHAQMCAYcBAYEBAYcBAYEBAYgBFAABEwEjAgABuwKxAgACAgEABAIDAAECAQAKAgkAAbMHAoEBAYcBAYgBAYcBBIEBAocBC4EBCQABswcBiAEBgQEBiAEEgQEBhwEBswcBhwEMgQEJAAGzBwKIAQKHAQKBAQKHAQGBAQGHAQGBAQGHAQqBAQkAA4EBAYcBBIEBAYgBAYEBAYcBDIEBCQAChwEBiAEEgQECiAEChwEMgQEJAAGzBwGBAQGHAQWBAQKHAQEdDIEBCQABhwEIgQEChwEBHQeBAQGzBwGBAQGzBwGBAQkABoEBAYcBA4EBAR0BhwEBiAEGgQEBHAOBAQkABoEBAgIBhwEBgQECiAEIgQEBvQcBAAGBAQkAAoEBAYgBAYcBAoEBAh0BhwEBgQEBiAEJgQEBvQcCgQEJAAKBAQIdAYEBAx0MgQEBvQcCgQEJAAIjAwABVgYAAYEBAxIBAAISARgBAAESARgYAAGdCAEAA50IAQACnQg1AAHdAR8AAd0BAeQHHQABMwHdAQHkBx0AATMB3QEBIx0AATMB3QEBhwECgQEbAAEzCIEBFwABMwEdAoEBAwIDgQEBiAEVAAETASMBzAEDAAG7AhoAAYEBmAIAAgIBAAECAQACAgEABQICAAECAQABAgkACIEBArMHAocBAbMHCoEBCQABswcGgQEBhwECswcBHQIACoEBCAABZAKHAQaBAQGHAQGzBwGHAQIACoEBCAAB3QEChwEEgQEBhwEBgQEBAAGBAQFkAgABhwEIgQEBAggAAd0BARwChwEFgQEFAAmBAQECCAAB3QEDhwEFgQEDAAFkAQAKgQEIAAHdAQKHAQaBAQQAAWQHgQEBswcCgQEIAAHdAQGIAQeBAQQAAWQJgQEBiAEIAAHdAQGHAQWBAQGHARCBAQoAAYEBAYgBAoEBAQIRgQEJAAKBAQQdAYEBAx0NgQEJAAEjBgABpAEEAAGBAQEYARIBGAcSCQABgQELAAHdAQHkBwEAA50IAQACnQgXAAHdAQHkBx4AAd0BAeQHHgAB3QEB5AceAAHdAQEjHQABVAHdAQGIAR0AAVQB3QEBgQEBAAGBARsAAVQB3QEBgQEBAAWBARcAAVQCgQEBAAMCA4EBFgABEwEjAQABkggBAAK7Aq8CAAQCAQADAgMAAQICAAUCAQACAgkAAocBBYEBA7MHAgABhwEJgQEBAggAAWQBswcFgQEBhwEBgQEEAAFkAYcBCIEBAQIIAAFkBoEBAYcBAYEBBAABZAmBAQECCAAB3QEBswcGgQEBHQUAAYcBCIEBCQAB3QEDhwEDgQEBiAEBgQEFAAGHAQiBAQkAAd0BAYEBAocBA4EBAYgBAYEBBQABhwEJgQEIAAHdAQEcBYEBAocBBQAKgQEIAAHdAQiBAQUAAR0JgQEKAAeBAQQAAR0JgQEBiAEKAAGBAQGIAQGzBwGBAQGHAQKBAQQAAYEBAYcBCIEBAYgBCgABgQEDswcChwEQgQEJAAEjBbMHByMBgQECEgEYARICGAISCgABIwUAASMBgQEBAAGBAQEAAYEBAd0BAYEBEgABIwUAASMFAAHdAQGBARIABx8FAAHdAQGHAR4AAd0BASMeAAHdAQGBAR4AAd0BAYcBHgAB3QEDgQEcAAGBAQGHAQaBARgAAR0BgQEBhwEDAgGBAQGHAQGIARcAASMBqAEBkggdAAGBAZMCAAICAQABAgEAAwIGAAMCDgABZAGzBweBAQIAAdwBAgABZAWBAQGzBwGBAQICCQACswcGgQED3AECAAFkAYcBBoEBAbMHAR0JAAGzBwaBAQGHAQPcAQIAAWQBhwEFgQEBswcBAgoAAYcBB4EBA9wBAgABhwEIgQEKAAEcAYcBBIEBAYgBAR0D3AECAAGHAQiBAQoAAYcBBoEBAYcBA9wBAgABHQeBAQGIAQoAAYgBBYEBAYgBAYcBA9wBAgABHQGHAQeBAQoABoEBAYcBBNwBAgABgQEBhwEHgQELAAaBAQEAA9wBAgAJgQELAAGBAQKHAQOBAQEAA9wBAgAJgQELAAOBAQGzBwGHAQGBAQEAA9wBAwABhwEHgQELAAGzBwPXAwGzBwEjAQAD3AEDAAGBAQESARgFEgEYCgAB5AcDAAHkBwGBAQcAAYEBHwABhwESAAYfBwABgQEfAAEjHwABgQEfAAGBAR8AAoEBHQAGgQEBiAEZAAGBAQGHAQMCAYEBAYgBGQABIwGeCAG7AgEAAbsCrgIABAICAAECCQADAgIAAgIGAAFkAQABgQEBswcBgQEBswcEgQEBiAEGAASBAQWzBwgAAYEBAbMHBoEBAbMHAdsBBAABZAGHAQSBAQGzBwGBAQoAARwGgQEChwEB2wEFAAaBAQsAAR0CgQEBhwEEgQEBhwEB2wEEAAGHAQeBAQoAAd0BAYcBAoEBAYcBBIEBBQABswcHgQEKAAHdAQiBAQUACIEBAYgBCQAB3QEEgQEBhwECgQEGAAEcAYcBB4EBCQAB3QEBhwEGgQEBZAUAAYEBAYgBBYEBAogBCQAB3QEBhwEGgQEGAAGBAQGHAQeBAQkAAd0BAYEBAYcBBYEBBwAIgQELAAKBAQGHAQOBAQcACIEBCwAFswcBIwcAAYEBBBgBEgIYARIKAAXkBwgAAYEBEgAF5AcIAAGHARQABB8HAAGHAR8AASMfAAGBAR4AAWQCgQEeAAKBAR0ABYEBAYgBGgABHQGBAQGHAQGBAQKIARoAASMfAAGBAYkCAA==")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, dk.d)("gJUBAAGBAR8AAR0fAAEjHwABiAGfAgACAh4AA7MHAYEBHAABHQGzBwGHAR0AAh0BswcdAAGBAQEdAYcBHQABhwEBHR4AAocBHgABhwEBgQEeAAKBAR4AAoEBHgACgQEeAAKIAR4AAYgBHwABgQEfAAGHAR8AAYEBHwABIx8AAYgBHwABhwEBAAJkHAABgQEBAAJkHAADgQEBZBwAA4EBHgACIx8AAYEBnQIAAQIBAAICHAABgQEBswcBgQEBhwEcAAKBAQKHARwAAYEBAocBAR0cAAKBAQGzBx0AA4EBHQABhwECgQEdAAOBAR0AA4EBHQABgQEBiAEBgQEdAAOBAR0AAYEBAocBHQABgQEBhwEBgQEdAAKIAQGBAR0AAYcBAYEBAYgBHQABhwEBgQEBiAEdAAGHAQIjHgAChwEeAAGBAQGIAR4AAYgBAYEBHgACgQEBZBwAAYcBAYgBAoEBHwABI74CAAECHQAEgQEcAAOBAQGHARwAA4EBAYcBHAAEgQEcAAOBAQGzBxwABIEBHAADgQEBiAEcAAOBAQGIARwABIEBHAADgQEBiAEcAASBARwABIEBHAADgQEBhwEcAAGBAQKIAQGHARwAAYcBAYgBAYEBAYcBHAABiAEBgQEBAAEjHwABgQEfAAGHAR8AAYgBHwABgQEcAAGIAQGHAQGIAQGBAd4CAAICHAAEgQEcAASBARwAA4EBAYcBHAAEgQEcAASBARwABIEBHAAEgQEcAAOBAQGIARwABIEBHAADgQEdAASBARwAA4EBAYgBHAAEgQEcAAGBAQKIAQGBARwAARwBiAEeAAGHAQGIAZ4BAAGBAQGIAd4CAAECAQACAhwABIEBHAAEgQEcAAOBAR0AA4EBHQADgQEdAAKBAQGIAR0AA4EBHQAEgQEcAASBARwABIEBHAAEgQEcAAKBAQISHAABgQEBiAEeAAGHAQGIAR4AAYgBAYEBvgEAAYgB4QIAAQIdAAOBAQECHAACgQEBAgEdHAADgQEdAAKBAR4AAoEBHgACgQEeAAOBAR0ABIEBHAADgQEdAASBARwAA4EBAYgBHAACEgEYARIcAAGBAQGIAR4AARwBgQHeAQABiAHfAgABAgEAAgIcAAKBAQECAbMHHAABgQECAh0AAoEBAQIdAAKBAR4AAoEBHgACgQEeAAOBAR0AA4EBHQADgQEBiAEcAASBARwABIEBHAACEgEYARIcAAKBAf4BAAGBAd8CAAECAQACAhwAAYEBAgIBswccAAGBAQECAR0dAAGBAQGzBx4AAQIfAAGBAR8AAoEBHgABgQEBiAEBgQEdAAOBAQGIARwABIEBHAAEgQEcAASBARwAARIBGAISHAADnQjeBAACAh0AAYEBAQIBswcdAAGBAQGzBx4AAQIfAAEdPwABgQEfAAGBAR8AAYEBAYgBHgABiAEDgQEcAAOBAQGIARwAA4EBAYgBHAACEgEYARIcAAGdCN8EAAICHgACAgGzBx0AAQIBswceAAEdXwABgQG/AQABGAIS/QQAAwIdAAICAbMHHQACswe+AgABEv8EAAICHgACswfeDwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("CAACAgIABQIIAAMCCwABZAGzBwEjA7MHAoEBASMBHQYAAWQDgQEBswcMAAEdASMDswcCgQEBIwGzBwYAAWQDgQEBswcMAAEcASMBHQGzBwKIAQGBAQEjCAABiAEEgQELAAHdAQEjAYcBAYgBARwCgQEBIwcAAogBA4EBAYgBCwAB3QEBIwGBAQMcAYEBASMHAAGHAQWBAQsAAd0BASMCgQEBHAGIAQGHAQEjBgABHAaBAQsAAd0BASMCgQEBhwEBHAGHAQEjAWQFAAKHAQSBAQGIAQsAAd0BASMBgQEBhwEBiAEChwEBIwYAAYcBBoEBCwAB3QEBIwSBAQGIAQEjBgABHQaBAQsAAd0BASMFgQEBIwcAAYEBAYgBAYcBAoEBAYgBCwAB3QEBIwEABIEBASMIAAKHAQOBAQwAASMCAAQjCAABhwECEgEYAQACEgoAASMDAAGBAQEAASMIAAGIARAAASMFAAEjCAABiAEVAAIfCAABgQEeAAFkASMeAAFkAYEBHgABZAGHAR4AAWQBgQEfAAKBAR4AAoEBAogB0wIAAQIJAAMCDgAB3AEBAAHcAQEAAYcBAR0IAAFkAYEBArMHDgAB3AEBAALcAQGBAQGHAQcAAWQDgQEBswcNAALcAQEAAdwBCgABswcDgQEOAALcAQEAAdwBAWQJAAKzBwKBAQ4AAtwBAQAB3AEKAAGzBwGBAQGIAQGBAQ4AAtwBAQAB3AEKAAKHAQOBAQGIAQwAAtwBAQAB3AEKAAGHAQGBAQGHAQOBAQwAAtwBAQAC3AEBAAFkBwABhwEFgQEMAALcAQEAAtwBCgAEgQEBiAEMAALcAQEAAtwBCgAEhwEBgQEMAAHcAQIAAtwBCwABhwEDgQEPAALcAQsAAYcBAhIBGAESGgABZAGBAR4AAWQBhwEfAAGHAR8AASMeAAFkAYEBHwABgQEfAAGIAR4AAoEBgAMAAwIaAAJkAQABgQEBswcBgQERAAFkCQACZAKBAR4AAYEBAYcBHAABZAEAAocBHgABgQEBiAEdAAFkAoEBHgABHQGBAQGIAR0AAogBAYEBGwABhwEDgQEdAAFkAocBHgACgQEeAAKBAQESHQABhwEBgQEeAAGBAQGHAR4AAoEBHgACIx4AAocBHgABiAEBhwEeAAKIAbIDAAFkCAABZAQAAYcBGwABZAEAAWQBAAGzBx8AAbMHHwABgQEfAAEcHgABgQEfAAGBAT4AAWQfAAFkQQABhwEfAAGBAR8AAYcBHwABgQEfAAEjHwABhwEfAAGBAaPjAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, dk.d)("gIACAA==")
          }]),
          ruinStoneLarge3: ek("ruinStoneLarge3", {
            x: 38,
            y: 39,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, dk.d)("gFEAARwfAAEcHwABhwEfAAGHAR8AAYcBHwABhwEfAAGHAb8NAAECHwABhwF/AAHbAR8AAdsBHwAB2wGhBgABAh0AAYcBArMHXQAB2wEfAAHbAR8AAdsBHwAB2wGgBgACAh0AAoEBAhwfAAEcngEAAYgBHwABHB8AARwfAAEcHwABiAEfAAGIAR8AAYgBHwABiAEfAAGIAR8AASP9AwABAgIAAQIcAAOHAQEcHQABHAKHAR0AA4cBHgABhwEfAAGHAR4AAocBHQACgQEBhwEdAAKBAQGIAQGBARwABIEBHAACgQEBiAEBgQEcAAKBAQEfAYEBHAAEgQEcAAKBAQGIAQGBARwAAoEBAYgBARwcAAOBAQEcHAABiAECgQEBIxwAAogBARwdAAGIAQGBAQEcHQADgQEdAAKBAQGIAR0AAYEBAogBHQACiAEBHB0AAYEBAYgBARwdAAIKARwfAAGIAR8AAYEBHwABiAEfAAGIAR4AAYYBAYgBHQABHwKIAR0AAYEBAYgBAeQHHgACAh0AARkBHAGHAR4AARwfAAEcHwABhwEfAAGHAR8AAYcBHwABgQEgAAGIAR8AARwfAAGBAR8AAYEBHwABiAEfAAGIAR8AAYgBHwABgQEfAAEcHwABgQEfAAFtHwABgQEfAAGBAR8AAYgBHwABgQEdAAITARwfAAEKnwEAAYYBHwABgQEfAAGBAR0AAQIfAAEZAocBXgABhwEfAAGHAR8AAYEBQAABiAEfAAGIAR8AARwfAAGBAR8AAYEBAWQeAAGIAR0AAhIBgQEfAAGBAR8AAYEBHwABbR8AAeIHHwABbR8AAYEBHwABgQEfAAEcHQACEwGBAR8AAQq/AQABHx8AAYEBHQABAgGsAR4AARkChwEeAAGHAQHbAR4AAYcBAdsBHgABhwEB2wEeAAGIAQHbAX8AAYgBHwABiAEfAAHiBx8AAeIHIAABZBwAARgBEgGBAQFkHAABgQEBLwEcHQABgQEBAAFtHQABgQEBAAHiBx0AAYEBAQAB4gcdAAGBAQEAAeIHHQABgQEBAAFtHQABgQEBAAGIAR0AAYEBAQABgQEdAAEZARMBgQEfAAEKXQABYx8AAWMfAAFjHwABYyEAAYYBHwABAh0AARkChwFeAAEcAdsBnwEAAYgBHwABgQEfAAGBAR8AAYEBHwABgQEdAAISAYEBHwABgQEfAAGBAR8AAW0fAAHiBx8AAW0fAAGIAR8AAYgBHwABiAEdAAIZAYEBHwABCr8BAAEfHwABgQEfAAECHQABEwGBAQGHAR4AAYcBAdsBHgABgQEB2wEeAAGIAQHbAR4AAYEBAdsBXwABHB8AAYgBHwABiAEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAW0fAAGIAR8AAYgBHwABiAEfAAGBAR0AAhkBgQEfAAEKnwEAAYYBHwABgQEfAAGBAR8AAgIcAAKBAQIcHQAChwEBHB0AA4cBHgABhwEfAAGBAR0AAdsBAQABgQEdAAHbAQEAAYEBAYgBHAACgQECiAEcAAKBAQKIARwAA4EBAYgBHAACgQEBHwGBARwABIEBHAAEgQEcAASBARwABIEBHAABiAECgQEBIxwAA4gBHQADiAEdAAKBAQGIAR0AAoEBAYgBHQABgQEBHAGBAR0AARwBgQEBHB0AAoEBARwdAAIKAYEBHwABgQEfAAGBAR8AAYEBHwABHB4AAYYBARwdAAEfAoEBHQACgQEB5Ac9AAOHAQEcfAAB2wEfAAHbAR8AAdsBIQABiAEfAAEcHwABgQEfAAGBAR8AARwfAAEcHwABHB8AARwfAAEjnQQAAYcBARwBswfdBwABAh8AAYcB/wcAAYcBHwAB3gEfAAHeAZ8HAAECHwABhwEB2wEeAAEcAdsBHgABswcfAAEcHwABhwEfAAGHAR8AAYcBHwABiAEfAAGIAR8AAYEB3wUAAbMHAdsB3icA")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, dk.d)("nXgAAuQHART8BwAB5AcDFB0AARQBAAEUHQAB5Ae+BwAB5AcBFAGzBx8AARoBswceAAEUARoeAAHkB50HAAEUARofAAEaAbMHHwABGgHWAx8AARQfAAHkBx8AAeQH3AYAAeQHARoBswcfAAEaAbMHHgACGh4AAeQHnQcAAeQHAxodAAEaAQABFB0AAeQHvwcAAuQHARTgVwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, dk.d)("gHgAAuQH/gcAAhQB5AceAAEUHwAB5Ae+BwABswcBFAHkBx0AARQfAAEUHwAB5AegBwACFB0AAbMHARQeAAEavwcAAbMHARQB5AcdAAEaHwABFB8AAeQHnwcAAhQB5AceAAEUHwAB5Ae+BwAC5Af+VwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("EgAFAgEAAQIWAAGzBwEcARMBGQUTAYcBAbMHAWQUAAGzBwEcAS8BAAQQAc4BARwXAAGzBwGSCAEABZIIAbMHFwABgQEHAAGHARcAAYEBBwABhwEXAAGHAQcAAYcBFwABgQEHAAGHARcAAYEBBwABgQEXAAGBAQcAAYEBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQcAAYEBHwABgQEeAAEUAYEBHQACGgGzBxwAAhodAAGBAQEaHgABswcfAAHkB5wDAAMCAQACAgEAAgIVAAeHAQEcAYEBAYcBARwVAAGHAQEcAoEBAocBARwBgQEDHBUAC7MHFQADgQECcAHuBwJwAYcBAhwVAAOHAQFvAeUHAe4HAeUHAW8BgQEBhwEBHBUAA4cBAW8B5QcB7gcB5QcBbwOHARUAA4cBAW8B5QcB7gcB5QcBbwGBAQKHARUAA4EBAW8B5QcB7gcB5QcBbwKBAQGHARUAARwCgQEBbwHlBwHuBwHlBwFvA4EBFQABHAKBAQFvAeUHAe4HAeUHAW8DhwEVAAGBAQIfAXAB5QcB7gcB5QcBcAIfAYcBFQADgQEBhgEBcAHuBwFwAYYBA4cBFwACgQEBHwHuBwEfBIEBGAACgQEBhgEFgQEZAASBAQEaAbMHASMaAAKBAQEaAQAB5AcbAAGBAQEaHgABswcfAAHkB5sDAAICAQABAgEAAQIBAAECFwABswcBhwECswcBHAKzBwEcAbMHARwWAAHdAQGHAQcAARwB2wEWAAGzBwcAAbMHAdsBFQAB3QEBhwEHAAGHAQHbARUAAd0BAYcBBwABhwEXAAGHAQHcAQYAAYcBFwABhwEB3AEEAALcAQGHARcAAYcBAdwBBAAC3AEBgQEXAAGBAQLcAQMAAtwBAYcBFwABgQEC3AECAAPcAQGHARcAAYEBAtwBAgAD3AEBhwEXAAGBAQPcAQEAA9wBAYcBGAABFAXcAQEUAYcBGQABFAPcAQEUAVgBgQEaAAEUAdwBARQBUAEUASMaAAFYARQBWAEaHQABUAEUHgAB5AfbAwAC3AEFAALcARcAAdwBBwAB3AEXAAHcAQcAAdwBFwAB3AEHAAHcARcAAdwBHwAB3AEfAAHcAQIAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AFfAAHcAR8AAdwBjOQBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, dk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, dk.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, dk.d)("gIACAA==")
          }]),
          ruinStoneMedium1: ek("ruinStoneMedium1", {
            x: 11,
            y: 16,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("BAABAgEAAgIBAAECAgABAhcAA7MHAYgBAQACswcBiAECswcBAAGHARUAArMHAYgBAwABiAEBHQGzBwEAAYcBFwABiAEDAAGBAQEAAR0BAAGIARcAAYEBAwABiAEDAAGHARcAAYcBAwABgQEDAAGBARcAAYEBBwABiAEXAAGHAQcAAYgBFwABhwH7BQAFAgEAAQICAAMCFAABiAEEIgGzBwUiArMHEwABhwEBHAMiAbMHAR0BswcDIgGzBxQAAYgBArMHARwCIgKzBwEiARwBIgEcFAABgQECHAGzBwEiARwBswcBHAEiAbMHARwBswcUAAGBAQEiARwCIgGzBwIcASIBswcCHBQAAYEBBSIBHAIiAhwVAAGIAQMAARwCIgGzBwMiHgACIvcFAAciAQICAAICEQABHQwiArMHEQABswcLIgEcAR0TAAEdCiIBHBQACyIBHBQADCIUAAEiARwBIgEECCIYAAEcASICBAQiHAABHAEEASL1BQAJIhYAAbMHBSIDswcEIgGzBxIAAR0FIgOzBwQiAR0SAAGzBwUiArMHARwEIgEdEgABHAUiARwBswcBHAMiAR0TAAIiAQQDIgIcAbMHAyIBHBYAAiIBswcBIgEcBSIZAAciHAABHAEEAiLyBQALIgEAAwIRAAGHAQQiAbMHAYgBA7MHAYEBAyIBiAERAAGHAQQiAbMHAYgBArMHAQABiAEDIgGIAREAAR0EIgGzBwGIAQMAAYgBAyIBiAERAAGBAQUiAYEBAwABgQEDIgGIAREAAYgBAiICBAGzBwGBAQMAAYgBAyIBiAERAAGIAQUAAYEBAwABgQEDIgGBAREAAYEBBQABiAEDAAGBAQMiAYEBFwABiAEDAAGHAQMiAYgBGwABhwECHAEiAYcBGwABiAEDAAGHARsAAYEBAwABhwEbAAGIAQMAAYcBHwABhwHSBAABAgIAAgICAAMiFQABswcDIgGBAQGzBwQAArMHAiIBHREAAR0DIgYAA7MHASIBswcRAAEdAyIBiAEGAAEcAiIBHREAASIBBAGzBwEiAYcBBgABswcBIgEcFgABhwEGAAEcASIBswcWAAGIAQYAAiIBHB0AAiIBHB0AAyIcAAGHAQEiAbMHASIBhwEbAAGHAQMAAYcBOwABgQEjAAGHAdAEAAICAgABAgEAAQICAAMiAQITAAGzBwUiAYgBBAACswcCIgGzBxEAAR0DIgHPAQGIAQQAArMHAiIBHREAAbMHBCIBgQEFAAGzBwIiAbMHEQAEIgEAAYcBBQABHAEiAR0dAAEcASIBHB0AARwCIh0AAyIdAAMiHQABIgHRDAEiHAABhwEDAAGBAbAFAAICAQACAgEAAgIBAAMiBAIQAAEdBiIBswcDAAWzBxAAArMHBiIEAAOzBwEdEQABHQEiAQQBswcBHAYAAbMHARwBswcSAAEiARwKAAEcAR0eAAGzBwEcHgACHB0AASIBHAEiHQADIhwAAYEBAyIBgQEbAAGBAQEAAc8BAQABgQGxBQABAgIAAQICAAICAyIBAgIAAS8RAAKzBwQiAYEBAiIBAAGIAQOzBwGIARIAAbMHAiIBswcBIgEcAwABhwEBAAKzBwGIARIAASIBBAEiBgABhwEDAAGIAR8AAYcBHwABhwEfAAGBAR8AAYEBGwABgQEDAAGBARsAAoEBAQABhwEBgQEbAAKBAQOHAR8AAYcBHgABgQEBiAEeAAGBAdQEAAQCAQABAgIAAbMHFwABiAEEswcCIhkAAYgBAbMHAiIcAAGHAR8AAYcBgwcAAQIfAAEiARzXrwEA")
          }]),
          ruinStoneMedium10: ek("ruinStoneMedium10", {
            x: 13,
            y: 30,
            z: 28
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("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")
          }]),
          ruinStoneMedium11: ek("ruinStoneMedium11", {
            x: 11,
            y: 20,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("KQAB3gECAAHeAQMAAd4BATAXAALeAQEAAd4BAwAC3gEBAAHeARQAA94BAQAC3gECAALeAQEAAd4BFAAD3gEBAALeAQIAAt4BAQAB3gEUAAPeAQIAAd4BBQAB3gEVAALeAQIAAd4BBQAB3gGzBgABAgIAAQIBAAECAQABAgEAAwIBAAICAgABAgEAAgIFAAKBAQIcAQABHAEdAhwDHQIcAR0CHAEdARwCHQIcAR0BAAIdBgABgQECAAEdARwBgQEBHAGBAQEdAhwBHQGBAQEcAR0BHAKBAQEdARwBHQGIAQEdARwBHQcAAYEBAxwCgQEBHQEcAQABHAKBAQIdAgABgQEBHQEcAh0BgQEBHAIdCAACgQEBHQIcAYEBAR0DgQEBHAGBAQEcAYEBAxwBgQEBHAGIAQEcAR0BAAHbAQoAAYEBAR0DgQECHQEAAYEBARwBgQEBHAGBAQEAAR0BHAEAARwBgQECAAHbAQkAAYEBARwBiAEBHAHeAQGBAQEcAYEBAR0BgQECHAGBAQIdAYEBAR0BHAEdARwCAAHbAQsAAYEBARwBgQECAAEdAYEBAQABiAEBgQEBiAEBHQGBAQEAAYgBAYEBAYgBAoEBARwB2wEMAAEcBIEBAYgBAoEBARwFgQEBHAGIAQEcAYEBAYgBCwAEiAEBHAiBAQEcA4gBAoEBAYgBCwABiAEBgQEBHAKBAQGIAQiBAQKIAQEcAYEBAogBAYEBCwADgQEBiAEDgQEBiAEDgQEBiAEHgQEBiAECgQEKAAGBAQGIAQaBAQEAAYEBAYgBAoEBAYgBAoEBAYgBA4EBAQABgQEKAAiBAQGIAQEABIEBAYgBBIEBAcwBDAABiAEBgQEBiAECgQEBiAECgQEBAAmBARAAB4EBAQACgQECAAaBAQ8AAYEBAogBAoEBBgADgQEBiAEEgQENAAGIAQEAAYEBAQABgQEGAAGBAQEAAYgBAQABgQEBAAGBAcwDAAECAgABAgwAAgINAAJCAQACQgwAAkIBAAJCCgABQgE/AUIBOwFCAQAC3AECAAEzBgABQgE7AUIBPwFCCwABQgE7AkIBAALcAQEAAVQCMwUAAkIBOwFCCwABQgE7AUIBOwEzAUIC3AECVAIzAVQDAAFCATMBOwFCATsBQgsAAkIDMwFCAdwBAlQCMwJUAQABQgMzAUIB3AEBQg0AAUIDMwFCAlQCMwJUAUIDMwFCAQAC3AEKAAQMAUICMwFCAlQCMwJUAUIBMwEvAUICDALcAQoAAoMBAQACgwEDQgJUAjMBvQcB3AEDQgWDAQoABwwBGgJUATMBvQcBAAHcAQEaBwwKAAaBAQEaAQwCVAIzAQAB3AEBDAEaA4EBA4gBCgAGVAEMARQCVAHNAQEzAVQB3AEBFAEMBFQBAAFUDAAGFAJUAjMCVAYUDwAFVAYfBVQXAAKBARwAAYEBAVQCFAFUAYEBGQABgQEGAAGIAfIDAAEUBAACFAEAARQBAAQUAQACFBoAAtwBBgAB3AENAAHcAQkAAtwBBgAC3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBFAAB3AEJAALcARQAAdwBCQAC3AEyAAGBAUEAAYgBIAABiAEgAAGIASAAAYEBBAACgQEaAAOBAQFUAhQBVAKBAQGIARcAAYgBAwAB0QwBAAHdAQGBAfEDAAEcAQABHAcAARwBAAIcAQACHAEAAhwWAAHRDJYCAAGIASAAAYgBIAABgQEgAAGBASAAAYgBBAACgQEEAAGIARUAAoEBAYgBAVQCFAEAAYgBAYEBAYgBFwABgQEFAAHdAQGBAfUDAAECAgABAgYAAQIVAAFUAgABgwEBvQcDAAGDAQEAAYMBAb0HAYMBAVQB2wERAAGBAQgAARwBAAGBAQEAARwB2wEQAAHdAQGBAQgAAdwBAwABgQEB2wEQAAHdAQEcCAAB3AEDAAGIAQHbARAAAd0BARwIAAHcAQMAARwB2wEQAAHdAQEcCAAB3AEVAAHdAQGIAQgAAdwBAwABiAERAAHdAQGIAQgAAdwBAwABiAEOAAGBAQIAAd0BAYgBCAAB3AEDAAGBAQ4AASMBgQEBAAHdAQGBAQgAAdwBAwABgQEPAAEjAYEBAd0BAYEBCAAB3AEDAAGBARAAASMCgQEIAAHcAQMAAoEBEAABIwGBAQgAAdwBAwABgQEBIxEAASMBgQEEAAKBAQEAAdwBAgABgQEBIxMAASMCgQEBiAEBVAEvARQBVAHcAQKBAQEjFQABIwGIAQUAAd0BAYEBASOfBAAB3AEfAALcAR8AAdwBEAAB3AEOAAHcARAAAdwBDgAB3AEQAALcAQ0AAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEQAB3AEBAAHcAQsAAdwBHwAB3AEfAAHcARkAAoEBBAAB3AEWAAGBAQGIAQFUAc8BARQBVAGIAQGBAR4AAd0BAYEBmwUAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBAYEBHAABgQEBAAIUAVQBiAEBgQEfAAGBAbsHAAKBAR0AAVQCFAFUAoEBHwABgQG7BwACgQEgAAFUj7QBAA==")
          }]),
          ruinStoneMedium2: ek("ruinStoneMedium2", {
            x: 19,
            y: 15,
            z: 19
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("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")
          }]),
          ruinStoneMedium3: ek("ruinStoneMedium3", {
            x: 16,
            y: 18,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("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")
          }]),
          ruinStoneMedium4: ek("ruinStoneMedium4", {
            x: 20,
            y: 15,
            z: 23
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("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")
          }]),
          ruinStoneMedium5: ek("ruinStoneMedium5", {
            x: 16,
            y: 24,
            z: 18
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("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")
          }]),
          ruinStoneMedium6: ek("ruinStoneMedium6", {
            x: 21,
            y: 15,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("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")
          }]),
          ruinStoneMedium7: ek("ruinStoneMedium7", {
            x: 16,
            y: 23,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("JAABZEAAAmSeBwADHAECAhwZAASzBxwAA7MHHQADswcdAAIcASIdAAGBAQEcHgACgQEeAAEcAYEBHgACHP0FAAYcAQIBAAIcFgAFswcGAAGzBxQAAR0EswcbAAEdARwDswccAAEdARwCIgFkAQABZAMAAWQYAAEiARwBHR8AARwBHVkAAoEB3AUAChwBAgEcAgITAAazBwUAArMHEgABHQazBwUAArMHAWQRAAEdARwBswcBAAOzBwUAArMHFAABHQEAAiIBAAFkBAACHBcAARwBAAEcBAABHBoAARwCHQEcAQABgQEBZBwAAh0BgQEfAAGBARYAAR0BHAcAAYEBFQACgQEIAAEc2AEAAYEBHgADFB0AAYEBAQABgQGYAwAIHAEAAgIDAAECEgAHswcFAAKzBxEAAWQHswcGAAGzBwHcAREAAR0CswcCHAKzBwYAAbMHAdsBEwABHAGBAQIdAbMHBgABswcBZBUAArMHAhwFAAGzBxYAAR0DswcBAAIdAgABgQEWAAGzBwIdAgABHQMcAYEBFgABHAEdAbMHBgABgQEWAAGBAQEcAR0GAAGBARUAAoEBAR0BIgYAARwWAAGBAQEcAR0FAAEdFwABHAEUARweAAHkBwEiHwABgQEfAAGBARwAAYEBAiIBgQEbAAGBAQGHAQGBAQIiAYEBGgACFAMAAhQZAAGBAQUAAYEBlgMABhwBAgEcAgABAgEcAQABHAECEQAGswcBLwGzBwUAAd0BAbMHEQAGswcBAAGzBwHbAQQAAd0BAbMHEwABHQGIAQGzBwEdAQABswcB2wEEAAHdAQGzBwHbARMAAYgBAR0CAAKzBwQAAd0BAWQB2wETAAGHAQEdAwABHAEdGQABiAEBHQEAAhwBHQEcAR0YAAGHAQEcAgABzQEBswcBhwECHAEAAR0VAAGHAQEcAwABHAGHARkAAYgBAYEBAwABHQGBARkAAYEBARwDAAEcAYEBGQABgQEBHAMAAR0BiAEDAAEcFQABiAEBIgMAASIBiAEBAAKBARYAAYgBASIDAAKBARkAAYcBBAACgQEZAAGIAQGBAQMAAoEBGQABhwEBIgGBAQEiAQABgQEBiAEYAAGBAQEvAYEBAgABIgGBAQGIARgAARQFAAHPAQFkARS0AwAHHAEAAQIDHAECARwSAAWzBwHNAQGzBxkAAR0BHAOzBwEAAbMHHAABHQGzBwoAAdwBEwAB3QEBswcDAAEdARwFAAHcARMAAd0BAR0EAAIdGQABHQUAAR0ZAAGzBwUAAhwBIgEdFgABHAUAAR0BswcYAAEcBQABHRkAAYEBBQABHBkAAYEBBQABHBkAAYEBBQABIgIAAYEBFgABIgUAARwBAAGBARcAAYEBBQABIgGBARgAAYEBBQABIhgAAYEBAiIDAAGBAQEiGAACgQEDAAMiAYcBFwABFAcAARQXAAGBAQcAAYEBlAMABhwBAgQAAxwSAAazBxsAAR0BHAGzBx4AAd0BAbMHHgAB3QEBswcEAAEdGQAB3QEBswcHAAGzBwEdFgABswcBHAUAARwDHRUAAR0B2wEGAAEcASIBHAGBARQAAR0B2wEGAAIcFgABHQHbAQYAARwXAAEcAdsBBgABswcXAAGBAQHbAQQAAWQBHAEdFwABgQEB2wEEAAFkAQABHRcAAYEBAdsBBgABIgGBARYAAR0HAAEiFwABHQYAAWQBIhcAAiIBgQEEAAIiFwABIgUAAYEBAQABIhYAARQBZAcAAWS0AwAHHAICBBwTAAWzBwIAAd4BGgAB3QEBswcDAAHeARoAAd0BBAAB3gEaAAHdAQGzBwMAAd4BGgAB3QEBHAMAAd4BAgABHAIdFQAB3QEDHAEAAd4BAgABHAEwAQABHRQAAd0BAbMHARwGAAEdAQACgQETAAHdAQEcAbMHBgABHBYAAd0BASIHAAGzBxcAARwHAAEiFgABZAIcBQACHBcAARQBHAEdAwABHAEiARQXAAHeAQUAAmQ4AAHkBx8AAiIFAAFkFwABgQEBIgHbAR0AARQfAAGBAZ0DAAQcAQIBAAIcAQIDHAECFAADswcDAAHRDAHdARoAAdwBBAAB3QEZAAHdAQUAAd0BGQAB3QEFAAHdARkAAd0BBQAB3QEBAAEdAbMHFgAB3QEBHAEAAhwBHQHdAQEdAhwBHRUAAd0BAR0BMAGzBwUAAh0VAAHdAQEdAbMHBgABHQGBAQEdAYEBEwAB3QEBHQEcBgABswcWAAHdAQEcBwABswcWAAHdAQIcBQACHBYAAWQBIgQcAR0DHBYAAWQBgQEB3AEB0QwEAAFkARwXAAEiAdwBAd4BHQABIgHcAQHeAR0AASIB3AEB3gEdAAEiAd4BHQABFL0DAAEcAQICHAECAgABHAIAAhwCAnwAAbMHHwABswcZAAEdBRwBswcZAAGzBwEcBAABHRkAAR0FAAEdARwYAAEcBQABHAGzBwEcAYEBFgABIgUAAbMHGAABZAIcAwABHAGzBxkAAxwCHQIcGQABgQEB2wEEAAEcGQABIgHbAQQAASIZAAEiAdsBHAABZAEAASICgQEBHBoAAWQBhwEBgQEB2wEdAAEUHwABgQGdAwABHAEAAhwBAAECARwBAAIcAQABHAECWwACswceAAEdAbMHHgABHAEdGgABswcDHAEdARwZAAGIAQEdARwCAAEcAR0ZAAGHAQEcAwABHQEcGAABZAGIAQEcAwABHQMcAYEBARwVAAGHAQEcAwABHAGHAQEcGAABhwEDHQIcAYcBGQACgQEBHQGBAQEcAbMHAYgBGQABiAEBHAHkBwEAAeQHAbMHAYcBGQABiAEBIgHkBwEAAeQHASIBgQEZAAGBAQEiA+QHAQABiAEZAAGHAQIiHQABhwEDgQEbAAEUvQMAAhwBAAECBRwBAAIcGAAB3AEBAAKzBwEdGwAB3AEBAAKzBxwAAdwBA7MHHAAB3AEDswccAAHcAQKzBwEdHAAB3AEBHAGzBwEdHAAB3AEBswcBHAEdHAAB3AEBHAEdARwFAAEdFQABZAEABBwCAAMcFgABZAIdARwBAAEcAQABHAEAARwXAAMiAQABHBsAAoEBAR1DAAEcHQABiAEBHBoAAoEBHQABhwECgQEcAAIUHgABgQGeAwADHAICAQACHAECAQACAhcAAbMHAdwBBQACswcXAAGzBwHcAQUAAbMHGAAC3AEFAAGzBxgAAtwBAwABZAEAAbMHGAAC3AEDAAJkAR0YAAHcAQUAAWQBHRgAAdwBBQABZAEdGAAB3AECAAEcAgABHAEdGAAB3AEBAAFkAYEBAgABHQEcGAACZAEiAQACHAEdARwYAAMiAQABHAIAARwZAAGBAQEdBAABgQEfAAGBAR4AAYEBHgABgQE7AAGBAR4AAxQdAAGBAQEAAYEBnwMAAhweAAKzBwMAAbMHGgABswcEAAGzBxoAAbMHAWQDAAGzBxoAAbMHA2QcAAGzBx8AAR0fAAGzBx8AAR0DAAEdGgABHQGBAQMAARwaAAGBAQEdAYEBAh0BHBoAARwBgQECHQEAARwbAAGBAQMAARwfAAGBAdwEAAEcHwABswcfAAGzBx8AAWQeAAHcAR8AAtwBHgAC3AEeAALcAR4AAtwBHgAC3AEdAAPcAR0AA9wBloUBAA==")
          }]),
          ruinStoneMedium8: ek("ruinStoneMedium8", {
            x: 14,
            y: 18,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("JAACZN4HAAMCHQABIgGBAQEiHwABgQG7BwABAgEAAwIaAAGBAQUiAYEBHAABIgEEASIeAAGWAZsHAAQCAQABAhkAAWQHIhkAAYgBASIBBAEiAgQBgQEbAAGWAQHRDF0AAbMHHwABswcBAAIcHAABswcBAAIcHAABswcBAAKzBxwAAbMHAQACHRwAAbMHAQACHR4AAh38BAACAgEAAwIZAAGHAQUiAYcBGgABBAIiAQQBIhsAAZYBAQAB3gEB1QgeAAHeAQHWCBwAAbMHAQAB3gEdAAGzBwEAAd4BHQABHQEAAhwcAAEdAQACHBwAAR0BAAKzBxwAAR0BAAIdHAABswcBAAIdHgACHfsEAAcCGAABZAciGQABgQEFIgGBARsAAd0BAhwcAAGzBwEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABswcBAAIdHAABHQEAAh0cAAGzBwEAAh0eAAIdHQAEHBwAAxwdAAIcnAQAAQICAAMCGgABhwEFIgGHARoABSIbAAGzBwEAAhwcAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwBzAEBAAEcugQAAQICAAMCGgAGIhoAAYgBAc4BAyIBBBsAAbMHAcwBAgABlgEbAAEdAdsBHgABHQHbAR4AAR0B2wEeAAGzBwEvArMHHAABHQHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwCAAEcugQAAQIBAAECAQABAhsAAYgBBSIbAAECAyIBBBsAAbMHAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHNoEAAICAQABAgEAAQIaAAYiGgABgQEFIhwAAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAEdAd0BArMHHAABHQHdAQKzBxwAAR0B3QECswccAAGzBwHdAQIdHAABHQHdAQIdHAABswcB3QECHR4AAh0dAAQcHgACHL0EAAICGgABZAGBAQUiAYcBGgABBAEiAQQBIgEEGwAB3AEfAAHcAR8AAbMHHwABswcfAAEdAQACHBwAAR0BAAIcHAABHQEAArMHHAABHQEAAh0cAAGzBwEAAh0eAAId/QQABQIZAAciGQABgQEBIgIEASIBBAGIARoAAdwBAQAB0QwBAAGWARsAAdwBHwAB3AEfAAGzBx8AAbMHAQACHBwAAbMHAQACHBwAAbMHAQACswccAAGzBwEAAh0cAAGzBwEAAh0eAAId+wQAAgIBAAMCGgABiAEFIgGIARoAASIBBAMiHAABlgGgBwACAhwAASIBgQEBIgGBAQEiGwABiAEBAAGBAQEAAYEBuZcBAA==")
          }]),
          ruinStoneMedium9: ek("ruinStoneMedium9", {
            x: 14,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("AgACAh4AA7MHHQABswcBHQGBAR0AARwB4gceAAEdHwACgQEeAAGIAQGBAQGIAR0AAoEBAYgBHQABgQEB4gf+BQACAh0AAbMHARkBEwEAAYEBGwABgQEDAAEcGwABHAMAAYgBGwABiAEDAAGBARsAAR0DAAGBARsAAYEBAhMBAAGBARsAAYEBAcwBHgABiAH/BQACAh0AAbMHARkCEwEAARMBswcZAAGzBwG9BwQAARwZAAGIAQUAAR0ZAAGBAQUAAYgBHwABgQHcBgABAgIAAQIZAAGzBwETARkDEwGBARkAAYEBAgAB0QwCAAGIARkAAeIHBQABgQEfAAGBAfoGAAICAQACAgEAAgIBAAICFAABgQEBGQQTAQACgQEDHAGBARMAARwGAAOBARYAAYEBBgABiAGZBwABzQEKAAECFAABgQECAAETARkGAAGzBxQAAYEBHwABiAEfAAGIAR8AAYEBHwABgQHABgADAh0AAbMHAYEBARMHAAGBARUAAYEBARwIAAEcFQABHAGHAR4AAoEBHgABiAEBgQEfAAGBAcAGAAECBQABAgEAAQIXAAGHAQUAARMBGQGzBxYAAWQBgQEHAAGHARYAAZYBARwfAAGBAf8GAAMCAwADAhcAAYEBARkBEwEAAxMBGQGzBxcAAR0HAAGIARcAAYEBnwcABAICAAMCFwABswcFEwEZARMBswcXAAEdBAAB0QwCAAEcHwABgQGaBwAFAhgAAYcBAgAFEwGHAR4AAaAIARwfAAGBAR8AAYgB9wYAAQICAAICAgACAhcAAYcBAgACEwEZAhMBswccAAGkAQEAAc4BAYEBHwABgQEfAAGBAfcGAAQCAQACAgEAAQIXAAGzBwGHAQOzBwEdAbMHAh0ZAAGBAQMdAocBAR0ZAAGBAQGIAQGBAQLiBwEdARwbAAGBAQGIAQOBAR0AAoEBAYgB+wYAAmQfAAGWAbaXAQA=")
          }]),
          ruinStoneSmall1: ek("ruinStoneSmall1", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("ghAAAQICAAGzBwEuAR0aAAGHAQMAAYgBHwABiAEfAAGBAR8AAYYBHgAChwEBgQEeAAGHAbsGAAICAbMHAYEBARwCHRkAAocBBQABiAEZAAGHAQUAAYcBHwABhwEfAAGGAR4AAYEBAYgBHwABgQG5BgABswcBzAED6AcBHAGzBxoAAYcB3QcAAR0BHAXoBwEdAQIXAAFkBwABgQF3AAGBAQcAAYcB2AYAARwF6AcBswcBAhYAAWQBiAEDAAHRDAMAAYgBFgABZAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQYAAWQBhwEXAAGBAQcAAYcBtwYAAbMHAR0F6AcBHAGzBxUAAmRIAAFkHwABZBcAAYEBBgABZAGHAR8AAWS4BgACHQPoBwEdAbMHmQEAAYcBBQABgQEBZB4AAWS5BgABAgGzBwEAAR0BHAEdGgABiAECAAHPAQIAAYgBGQABgQEFAAGIARkAAYEBBQABiAEZAAGGAQUAAYYBGQAChwEDAAKBARkAAYcBBQABgQG7BgABswcBAgEdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGHAQGBAdmuAQA=")
          }]),
          ruinStoneSmall2: ek("ruinStoneSmall2", {
            x: 11,
            y: 8,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("AgACAgGzBwEdAgACAhcAAYgBAbMHAR0DAAGzBwEdAYgBAbMHFgABiAECIgMAARwBIgGIAQGzBxYAAocBBQABIgGBARcAAYYBBwABhgEfAAGBAdYGAAECBgABHQIAAbMHAS4UAAGzBwEcCQABhwEUAAEiAcwBCQABhwEUAAEiCgABgQGUBwABAgEAAR0IAAECFAABHQGzBwkAAYcBFAABswe/BwABswcEAAEd/gcAAbMHAQACHfsHAAMCAc8BAgIBswcZAAGzBwMdAbMHAYgBAmQZAAGzBwEcAiIBiAEdAAEingcAArMHAQACAhkAAbMHAYgBAdEMAgABHQGIAQFkGAABswcBiAEDAAGzBwGBAQFkGQABgQEDAAEiAYcBGgABhgEEAAGHARoAAYcB3wYAArMHAgABswcBAhgAAWQBswcBzQEEAAEiAmQXAAEcBQABswe5BwABAgIAAbMHGgACZAEdBQABswcYAAFkAbMHBQABHBkAASKfBwABswcBAh4AAWQCswceAAGzBwEcurcBAA==")
          }]),
          ruinStoneSmall3: ek("ruinStoneSmall3", {
            x: 12,
            y: 9,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("BgADAh0AArMHAYgBHQABIgEAAYEBuAcAAQIBAAECAQABAgEdAQABswcYAAGHAQEAArMHAYcBAc0BGgABgQEBAAIiAYgBHQABIgEAAYEBnAcAAQICAAEdAbMHAR0aAAGHAQEcHgABiAEfAAGBAR8AAYYB/wYAAQIBswcCAAGzBxoAAWQBswcfAAEiwAcAAgIEAAECFgACZAKzBwEcBAABhwEBiAEXAAGzBwEiBQABhwG6BwABAgEdAwACAhcAAWQCswcEAAGHAQGzBxcAAWQBIgGzBwUAAbMHGQABIgUAASKYBwABAgHNAQGzBwEdAgABswcXAAJkAYEBARwFAAGzBxgAAYEBBgABIhgAAYgBBgABIhgAAYYBBgABIhgAAocBHwABhwHABgABswcCAAGzBwEdAQIXAAFkAbMHAdEMBQACHRcAASIHAAEiFwABIgcAASKZBwACAgIAAbMHAQIYAAFkArMHARwDAAEcAbMHGAABHAEiBQABswcfAAEimAcAAwIDAAGzBwECGAAChwEBgQEEAAGHARkAAocBBAABiAEfAAGBAR8AAYYB/wYAAS4eAAGIAQGHAV8AAYcB9K4BAA==")
          }]),
          ruinStoneSmall4: ek("ruinStoneSmall4", {
            x: 9,
            y: 10,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("AgACAh4AASIBHR4AArMHHgABIp4HAAECHwABHQEcHgABIgHRDB4AASKeBwABAgHMAR4AARwBHR8AAbMHRAABZB4AAWQeAAJkuwYAAQIfAAGIAQMAAYgBGwABiAEDAAGIARsAAYEBAwABiAEBZBoAAYEBAwABgQEBZBoAAYYBAYcBAQABgQEBhgEbAAOHAQGBAQGIAR0AAmSgBgABAh8AAR0CZB0AAR0BZB4AASI8AAFkHwACZOAGAAEcAbMHAWQdAAHOAQEiHwABIpwHAAEuAQACAhwAAbMHAh0BHBwAARwBAAGzBx8AASKbzwEA")
          }]),
          ruinStoneSmall5: ek("ruinStoneSmall5", {
            x: 13,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("JwABZBsAAd4BAwABlgEbAAHeAQYAAWQfAAFkIAABZNcGAAUCAQADAhUAAbMHAYEBAbMHAYEBA7MHAR0DswcVAAGBAQEdAoEBBB0BgQECHBUAAR0BgQEBHQGBAQEdAoEBA4gBARwBZBMAAd0BAYEBAYgBAQADgQEBiAECgQEBiAEBHRQAAd0BAYgBAwABiAEGgQEaAASBAQKIARoAAogBA4EBAYgBGwABgQEBAAGBAQEAAYEB9QUAAgIBAAMCAQAEAhUAAbMHAhUDDwMVAQ8BswcUAAHdAQEdAwABDwMAAc0BAQABHRQAAd0BAYEBBAABFQQAAR0UAAHdAQGBAQUAARUDAAGIARQAAd0BAYgBBgABDwIAAYEBHQACDwGIAR8AAYEBlQYAAQIBAAQCAQACAgEAAQIUAAFkARwCFQMPAhUBDwEVARwVAAGBAQMAARUFAAGBARUAAeIHBAABDwQAAeIHFQABiAEFAAEPAwABiAEcAAEPAgABgQEcAAG9BwEVAQ8BgQEfAAGBAR8AAYEB9QUAAgIBAAICAwABAhcAAR0BDwEVBA8CFQEPAR0VAAEdCQABHRUAAeIHCQAB4gcVAAGBAQkAAR0fAAGBARsABBUBgQEfAAGIAZUGAAcCAQABAhcAAbMHAw8BFQHMAQEPARUBDwEVAbMHFQABgQEBpAEBAAHeAQEAAQkEAAEdFQAB4gcCAAHeAQEAAQkEAAHiBxUAAYEBAgAB3gEBAAEJBAABgQEYAAHeAQEAAQkEAAGBARgAAd4BAQ8CFQEPARUBDwGIAR8AAYEBHwABgQH2BQACAgEAAwIBAAECAQABAhUAAbMHAQ8BFQMPARUBAAEVAQ8BswcVAAEdAQAB3QECAAGgCAQAAYEBFQABgQEBAAHdAQIAAaAIBAABgQEVAAGBAQEAAd0BBwABiAEXAAHdAQcAAYgBFwAB3QEBDwEVBA8BAAGBARkAAdEMAQABzwEDAAGBAZUGAAMCAgAFAhYAAbMHAQ8DFQEPBBUBHBUAAYEBBAABoAgEAAGzBxUAAYEBCQABHRcAAd0BBwABiAEXAAHdAQcAAYEBFwAB3QEBDwIVAg8CAAGIAR8AAYEBHwABgQH1BQABAgIABAICAAECFgABiAEDFQIPARUBAAEVAQ8BHRUAAR0JAAGIARUAAR0JAAGzBx8AAR0YAAHcAQYAAYEBGAAB3AEGAAGIAR8AAYgBlgYAAwIBAAECAwACAhYAAw8BAAEJAwABFQGzBxoAAQkEAAGzBxoAAQkEAAEdHwABHR8AAYEBHwABgQEfAAGBAR8AAYEB9gUAAQIfAAEVBwABFQGzBx8AAR0fAAGIAR8AAYEBHwABgQEfAAGBAb8GAAECHwABgQEfAAGIAR8AAYEBnwcAAQIfAAEdHwABgQG0nwEA")
          }]),
          ruinStoneSmall6: ek("ruinStoneSmall6", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, dk.d)("JQAB3gEfAAHeAb4HAAECAQABAhwAAWQBswcBhwEBHRwAAZYBAYEBAYgBAYEBHQABgQEB4gcBiAEdAAGBAQHiBwGBAR4AAYgBAYEBHgABgQG9BgABAgMAAQIZAAHdAQGHAQGBAQEAAhQCswceAAGBAQEdHgABgQEBhgEeAAKBARwAARIBGAGBAQGIAR4AAYEBvQYAAgIBAAECGQABgQEBAAEUAhoBFAGBARgAAd4BBgABhwEYAAHeAQYAAYEBHwABgQEcAAEYAhIBgQEeAAHOAQGHAbcGAAICAgABAgEAAQIBAAICFgABswcBhwECAAEaAxQBGgEdFwABhwEB2wEEAAGgCAEAAYcBFwABgQEB2wEGAAGIAR0AAb0HAQABgQEXAAGBAQIAARIBGAESARgBEgGHAdcGAAECAgADAgEAAgIWAAGzBwGIAQEAARoDFAHOAQEUAbMHHAAB2QEBCwHPAQGIARwAAdkBAQsBAAGGARcAAYEBBQABCwEAAYEBFwABiAECAAISAd4EAhIBhwEfAAGHAbYGAAoCFgABswcBhwEDFAEaAxQBswcBZBYAAYcBBQABoAgBAAGBARcAAYcBBwABgQEXAAGBAQcAAYEBFwABgQECAAEYAxIBGAGHAdgGAAcCGQABhwEBGgIUARoBFAGBAR8AAYEBHwABgQEfAAGBARkAAYcBAQABGAESAhgBgQEZAAGHAQIAAdEMAgABgQG6BgACAgEAAQIbAAGHAQGzBwEaARQBGgKzBx4AAYEBAYgBHgABgQEBhgEeAAKBARoAAYcBAhIBGAGBAQGIARoAAYcBAwABgQG9BgACAhwAAWQBswcBhwEBswcBAAFkHQABgQEeAAHiBwGIAR0AAYEBAeIHAYEBHQABgQEBiAEBgQH+BgAC3AEeAALcAR0AA9wBHQAD3AEdAAPcAdmuAQA=")
          }])
        };
        var Uk = Gk(3938);

        function gk(kk, mk, Gk) {
          const Qk = new Jk.b;
          for (const ck of Gk) {
            const kk = Qk.get(ck.chunkX, ck.chunkY, ck.chunkZ);
            if (!(0, hk.F)(kk)) throw new Error(`Duplicate chunk at ${ck.chunkX}, ${ck.chunkY}, ${ck.chunkZ}`);
            Qk.set(ck.chunkX, ck.chunkY, ck.chunkZ, ck.rle)
          }
          return new Hk.b(kk, {
            x: 0,
            y: 0,
            z: 0
          }, mk, Qk)
        }
        const lk = {
            dungeonDraugrLarge1: gk("dungeonDraugrLarge1", {
              x: 21,
              y: 14,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, dk.d)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, dk.d)("IAAEHBwABxwZAAEdBxwbAAEdHgACHRwAAR0BAAIdHAAEHZwGAAIcHgAGHBoACBwYAAgcGAACfwEfAR0cAAJ/AYEBAR0cAAJ/AYEBAR0cAAJ/AR8dAAMf/QUABRwbAAccGQAIHBgAAxwBHQQcGAADfwEdHAADfwEdHAADfx0AA38dAAIcAR/9BQAGHBoABxwZAAgcGAADHAEdBBwYAAN/AR0cAAN/AR0cAAN/AR0cAAN/HQACHAEf/QUABhwaAAgcGAAIHBgABBwCHQIcGAADfwIAAx0YAAN/AQAEHRgAA38CwgIDHRgAA38FHRkAARwBHx0ABB0cAAHCAgMdHgACHR8AAR0fAAEd3AQABhwaAAgcGAAIHBgACBwYAAJ/AR8DfwEfAR0YAAJ/AYEBA38BgQEBHRgAAn8BgQEDfwGBAQEdGAACfwEfA38BHwEdGAAHHxkAAn8BHwEdHAACfwGBAQEdHAACfwGBAQEdHAABfwG9BwEfAR0cAAMfAR3cBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/GQAHfwEdGAAHfwEdGAACfwEfAxwBHxkAA38BHRwAA38BHRwAAn8BvQcBHRwAAX8CvQcBHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/GQAHfxkAB38BHRgAAX8BvRMFfwEdGAABfwHJEwEfAQACHAEfAR0YAAN/AR0cAAN/AR0cAAN/AR0cAAJ/Ab0HAR0cAAIcAR8BHdwEAAccGQAIHBgACBwYAAccAR0YAAd/GQAHfwEdGAAHfwHCAhgAB38BHRgAAn8BHAMAAR8BHRgAA38dAAN/AR0cAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAHHAEdGAAHfwEdGAAHfwHCAhgAB38BwgIYAAd/GQACfwEcAwABHwEdGAADfx0AA38dAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAIHBgABn8BzgEBHRgAB38BwgIYAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfx0AA38BHRwAA38BHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfwEdHAADfwEdHAADfwEdHgABHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/AR0YAAd/GQACfwEfAQACHAEfGQADfwEdHAADfwEdHAADfwEdHAADfx8AAR/dBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/AR0YAAd/AR0YAAF/Ab0TBX8BwgIYAAF/AckTAR8DHAEfGQADfwHCAhwAA38BHRwAA38dAAN/HwABH90EAAccGQAIHBgACBwYAAgcGAAHfxkAB38ZAAd/AR0YAAd/AcICGAACfwEfAxwBHxkAA38BwgIcAAN/AcICHAADfx0AA38eAAEcAR/dBAAGHBoACBwYAAgcGAAIHBgAAn8BHwN/AR8ZAAJ/AYEBA38BgQEZAAJ/AYEBA38BgQEBHRgAAn8BHwN/AR8BHRgABx8ZAAJ/AR8BHRwAAn8BgQEBHRwAAn8BgQEBHRwAAn8BHx0AAx/dBAAGHBoACBwYAAgcGAAIHBgAA38BAALCAgEdGQADfwEAAR0BwgICHRgAA38FHRgAA38CHRwAARwBHz0AAR0CAAEdHAAEHRwAAR0BwgICHRwABB3cBAAGHBoABxwZAAgcGAAIHBgAA38dAAN/AR0cAAN/AR0cAAN/AR0cAAIcAR/9BQAFHBsABxwZAAgcGAAIHBgAA38BHRwAA38BHRwAA38BwgIcAAN/AcICHAACHAEf/QUAAhweAAYcGgAIHBgACBwYAAJ/AR8BHRwAAn8BgQEBHRwAAX8BvQcBgQEBHRwAAr0HAR8BHRwAAx+dBgAEHBwABxwZAAEcAx0EHBgAAsICAh0cAAEdAcICAh0cAAEdAgABHbxeAA==")
            }]),
            dungeonDraugrMedium1: gk("dungeonDraugrMedium1", {
              x: 27,
              y: 14,
              z: 27
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, dk.d)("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")
            }]),
            dungeonDraugrSmall1: gk("dungeonDraugrSmall1", {
              x: 11,
              y: 7,
              z: 11
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, dk.d)("AgAGHBoAAsICBgABHRYAAh0CwgICAAIdAQABHRUABR0BAAMdFwADHQMAAh0BwgIBHRYAAR0FAAEdAsICAR0dAAMdtwYACRwXAAEfB38BHwEdFQABHQGBAQd/AYEBAR0VAAEdAYEBB38BgQEBHRUAAR0BgQEHfwGBAQEdFQABHQGBAQd/AYEBFgABHQUfAhwCHwEdtgYACRwBHRYACX8BHRUAAR0JfwEdFQABHQG9Bwh/AcICFQABHQG9Bwh/AR0VAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYAChwBHRYACX8BHRUAAcICCX8BHRUAAcICCX8BwgIVAAEdAb0HCH8BwgIVAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYABBwDHwMcAR0WAAl/AR0WAAl/FgABwgIJfxYAAR0JfwHCAhYACX8BHRYAAR8BHAYAAR8BHbUGAAQcAx8EHBYABH8B0QwEfxcACX8XAAl/FwAJfxcACX8XAAEfBwABHLYGAAQcAx8EHBUAAR0JfwEdFQABHQl/AR0WAAl/FwAJfxcACX8XAAEfBgACHLYGAAEdCRwBHRUAAR0BzAEIfwHCAhUAAR0JfwEdFQABHQl/FwAJfwEdFgAJfwEdFgABHAQAAxwBHwEdtgYACRwBHRUAAcICCX8BwgIVAAEdCX8WAAEdCX8XAAh/Ab0HAR0WAAl/AR0WAAEfAwAEHAEfAR22BgAJHBYAAR0BHwd/AR8WAAEdAYEBB38BgQEXAAGBAQd/AYEBFwABgQEHfwGBARYAAR0BgQEHfwGBAQEdFQABHQYfARwCHwEdtwYAAx0DHBgABR0FAAEdFQADHQLCAgIAAh0ZAALCAgIABB0cAAIdAcICAR0WAAEdBQABHQLCAhcAAh0FAAMdtq4BAA==")
            }]),
            dungeonMagmaLarge1: gk("dungeonMagmaLarge1", {
              x: 40,
              y: 23,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, dk.d)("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AdMLAtcDAdMLBdcDAhwFABl/BAAdfwMAHX8CAB9/AQAffwIAHn8CAB5/AgAefwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwYAGn8KABR/xQIAChwG1wMDHATXAwYcAQAJHAHXAwEAAdEDBtMLA9cDBNMLAdcDAQAC1wMLHAHXAxTTCwHXAwocAdcDFNMLAdcDChwB1wMU0wsB1wMLHAbXAwPTCwLXAwHTCwjXAwIcAwAJfwHRDA5/AdEMAn8EABx/BAAcfwQAHn8CAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BgAafwoAB38FAAh/xQIADBwC1wMPHAEAChwB1wMCAAHXAwLTCwzXAw0cAdcDEtMLAdcDCxwB1wMT0wsB1wMLHAHXAxTTCwHXAwscFNcDAhwDABt/BAAcfwQAHH8EAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BQAbfwYAGn8KAAV/CQAGf8UCAB0cAQALHAbXAwUcBdcDDxwB1wMG0wsF1wMF0wsB1wMNHALXAwfTCwPXAwfTCwHXAwwcAdcDEtMLAdcDDRwS1wMDHAMAGn8GABp/BgAafwUAHn8CAB5/AwAdfwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwQAHH8FABt/BgALfwMADH8LAAN/CwAFf8UCAB0cAQANHALXAxwcAtcDAtMLAtcDBRwF1wMQHAHXAwTTCwLXAwMcAtcDA9MLAtcDDhwC1wME0wsG1wME0wsC1wMQHATXAwYcBNcDBRwEAA9/BAAEfwkAEH8CAAV/CAAZfwcAHX8DAB1/AwAdfwMAHX8EABx/BAAcfwQAHH8EABx/BAAcfwUADn8CAAt/BQANfwQACn8GAAp/CAAIfxoAA3/GAgAdHAEALRwC1wMdHATXAwccA9cDEhwF1wMFHATXAyUcBQANfxIADn8SAA9/EQAcfwQAHH8EABx/BAAcfwQAHH8EAA9/AgALfwQAD38DAAp/BQANfwQACn8FAA1/BAAKfwUADH8GAAl/BQAMfwYACX8HAAl/CQAHf+ACAA==")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, dk.d)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, dk.d)("AwAdHAEAnwEcBQAJfwQABBwPAA1/BBwPAA1/BBwPAA1/BBwKfwQAD38DHAp/BAAPfwMcCn8EAA9/AhwBAAp/BQANfwQACn8FAA1/BAAKfwUADX8EAAp/BQANfwQACn8GAAt/BgAJfwYAC38GAAl/BgAKfwcACX8JAAZ/CgAHf+QCABwcAQCfARwGAAF/Ac8BBX8FAAQcDwANfwQcDwANfwQcDwANfwQcCn8FAA1/BBwKfwUADX8EHAp/BQANfwEAAhwBAAp/BQANfwQACn8FAA1/BAAKfwYADH8EAAp/BgALfwUACn8GAAt/BgAJfwcACn8GAAl/CAAIfwcACX8LAAN/DAAEf+YCABwcAgCeARwIAAN/BwAEHBEAC38EHBAADH8EHBAADH8EHAp/BgAMfwQcCn8GAAx/AxwLfwYADH8BAAIcC38HAAt/AwALfwcAC38EAAp/BwALfwQACn8IAAl/BQAKfwgACX8FAAp/CQAHfwcACX8KAAZ/CAAIf4UDABscAgAeHAEAfxwSAAQcEwAHfwIABBwTAAl/BBwSAAp/AxwLfwgACn8DHAt/CAALfwIcC38IAAt/AgALfwgAC38CAAt/CQAKfwIAC38JAAl/AwALfwkACX8DAAt/CgAHfwUACn8LAAN/CQAIfxsAA3+KAwAZHAIAHhwCAH4cLAADfxwACX8XABN/DAAUfwwAFH8MABV/CwAVfwwAFH8MABN/DgAHfwIACX8PAAN/BgAHfxsABH/HAwAdHAIAfhwuAAF/HwAFfxoADn8SAA9/EQAPfxEAD38SAA1/EwANfxQAC38XAAJ/AgADf40EABscAgAeHAIAHhwBAD8cTwAEfxwACX8XAAl/FwAIfxkAB38bAAR/kAUAGhwDAB0cAQAfHAEAHxzAxgEA")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, dk.d)("BRwbAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AA38dAAN/HQADfx0AA38dAAN/HQACfx4AAn8eAAJ/ngMABBwcAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/ngMABBwcAAccGQAHHBkACBwYAAgcGAAIHHgAAX8fAAF/HwACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgABfx8AAX+/AwADHB0ABhwaAAccGQAIHBgACBwYAAgceAABfx8AAX8fAAF/HwABfx8AAX8fAAF/HwABf58EAAEcHwAGHBoABxwZAAgcGAAIHBgACBz4BgAFHBsABxwZAAccGQAIHBgACBz4BgACHB4ABBwcAAYcGgAIHBgACByYBwADHB0ABhwaAAYcGgAHHNnGAQA=")
            }])
          },
          pk = {
            treeMapleLarge1: {
              schematic: jk.treeMapleLarge1,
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
              schematic: jk.treeMapleLarge2,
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
              schematic: jk.treeSpectralLarge1,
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
              schematic: jk.treeSpectralLarge2,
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
              schematic: jk.treePineLarge1,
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
              schematic: jk.treePineLarge2,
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
              schematic: jk.treeJungleLarge1,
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
              schematic: jk.treeJungleLarge2,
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
              schematic: jk.treePalmLarge1,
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
              schematic: jk.treePalmLarge2,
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
              schematic: nk.rockSnowLarge1,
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
              schematic: nk.rockSnowLarge2,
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
              schematic: nk.rockSnowLarge3,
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
              schematic: nk.rockJungleLarge1,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 2
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 4,
                localZ: 13,
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 2
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 16,
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 2
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }, {
                localX: 22,
                localY: 4,
                localZ: 9,
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 2
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge2: {
              schematic: nk.rockJungleLarge2,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge3: {
              schematic: nk.rockJungleLarge3,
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
              schematic: nk.rockJungleLarge4,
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
              schematic: nk.rockJungleLarge5,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge6: {
              schematic: nk.rockJungleLarge6,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            ruinSnowSmall1: {
              schematic: Xk.ruinSnowSmall1,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 6,
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 2
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 2,
                localZ: 6,
                mobTypeDistribution: new Uk.e([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall2: {
              schematic: Xk.ruinSnowSmall2,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 2
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 9,
                localZ: 8,
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 2
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 2,
                localY: 4,
                localZ: 8,
                mobTypeDistribution: new Uk.e([{
                  value: "Frost Golem",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall3: {
              schematic: Xk.ruinSnowSmall3,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 10,
                localY: 7,
                localZ: 5,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 2
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 2,
                localZ: 5,
                mobTypeDistribution: new Uk.e([{
                  value: "Frost Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall4: {
              schematic: Xk.ruinSnowSmall4,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 2
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new Uk.e([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium1: {
              schematic: Xk.ruinSnowMedium1,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 2
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 4,
                localZ: 21,
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 2
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 6,
                localZ: 8,
                mobTypeDistribution: new Uk.e([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium2: {
              schematic: Xk.ruinSnowMedium2,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 6,
                localZ: 3,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 6,
                localZ: 13,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 15,
                localY: 2,
                localZ: 8,
                mobTypeDistribution: new Uk.e([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge1: {
              schematic: Xk.ruinSnowLarge1,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }, {
                localX: 21,
                localY: 20,
                localZ: 27,
                qualityDistribution: new Uk.e([{
                  value: hk.h.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 21,
                localY: 20,
                localZ: 14,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge2: {
              schematic: Xk.ruinSnowLarge2,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 27,
                localZ: 2,
                qualityDistribution: new Uk.e([{
                  value: hk.h.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 16,
                localY: 25,
                localZ: 9,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall1: {
              schematic: Xk.ruinStoneSmall1,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 0,
                localZ: 4,
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 2
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 6,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall2: {
              schematic: Xk.ruinStoneSmall2,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 1,
                localZ: 4,
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 6,
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 2
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall3: {
              schematic: Xk.ruinStoneSmall3,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 0,
                localZ: 4,
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 2
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 1,
                localZ: 4,
                mobTypeDistribution: new Uk.e([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall4: {
              schematic: Xk.ruinStoneSmall4,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 0,
                localZ: 1,
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 2
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 1,
                localY: 2,
                localZ: 2,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall5: {
              schematic: Xk.ruinStoneSmall5,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 7,
                localZ: 7,
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 2
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 6,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 7,
                localZ: 5,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall6: {
              schematic: Xk.ruinStoneSmall6,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 2
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 8,
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 2
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 7,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium1: {
              schematic: Xk.ruinStoneMedium1,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 2,
                localZ: 5,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 9,
                localZ: 13,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium2: {
              schematic: Xk.ruinStoneMedium2,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 16,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 0,
                localZ: 9,
                mobTypeDistribution: new Uk.e([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 7,
                localZ: 10,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium3: {
              schematic: Xk.ruinStoneMedium3,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 5,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 6,
                localZ: 25,
                mobTypeDistribution: new Uk.e([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium4: {
              schematic: Xk.ruinStoneMedium4,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }])
              }, {
                localX: 3,
                localY: 1,
                localZ: 10,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 6,
                localZ: 19,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium5: {
              schematic: Xk.ruinStoneMedium5,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 4,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium6: {
              schematic: Xk.ruinStoneMedium6,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 3,
                localZ: 20,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 12,
                qualityDistribution: new Uk.e([{
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 9,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 16,
                mobTypeDistribution: new Uk.e([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium7: {
              schematic: Xk.ruinStoneMedium7,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 18,
                localZ: 9,
                qualityDistribution: new Uk.e([{
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 5,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium8: {
              schematic: Xk.ruinStoneMedium8,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 6,
                localY: 14,
                localZ: 4,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 2,
                localZ: 2,
                qualityDistribution: new Uk.e([{
                  value: hk.h.RARE,
                  weight: 1
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new Uk.e([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium9: {
              schematic: Xk.ruinStoneMedium9,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 2,
                localZ: 11,
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 1,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 2,
                localZ: 3,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 2,
                localZ: 9,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium10: {
              schematic: Xk.ruinStoneMedium10,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 11,
                localZ: 13,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 23,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 19,
                localZ: 23,
                qualityDistribution: new Uk.e([{
                  value: hk.h.RARE,
                  weight: 1
                }, {
                  value: hk.h.EPIC,
                  weight: 2
                }, {
                  value: hk.h.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 15,
                localZ: 23,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 20,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 3,
                localZ: 2,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium11: {
              schematic: Xk.ruinStoneMedium11,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 11,
                localZ: 14,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 14,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 16,
                localZ: 15,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 1,
                localZ: 14,
                mobTypeDistribution: new Uk.e([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge1: {
              schematic: Xk.ruinStoneLarge1,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 2
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 13,
                localZ: 11,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 22,
                localZ: 19,
                qualityDistribution: new Uk.e([{
                  value: hk.h.RARE,
                  weight: 1
                }, {
                  value: hk.h.EPIC,
                  weight: 2
                }, {
                  value: hk.h.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 18,
                qualityDistribution: new Uk.e([{
                  value: hk.h.RARE,
                  weight: 1
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 22,
                localZ: 17,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 14,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 16,
                localZ: 14,
                mobTypeDistribution: new Uk.e([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge2: {
              schematic: Xk.ruinStoneLarge2,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 2
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 13,
                localZ: 21,
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 2
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 22,
                localZ: 22,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 23,
                localZ: 30,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 20,
                qualityDistribution: new Uk.e([{
                  value: hk.h.EPIC,
                  weight: 1
                }, {
                  value: hk.h.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 11,
                localZ: 26,
                qualityDistribution: new Uk.e([{
                  value: hk.h.RARE,
                  weight: 1
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 25,
                localZ: 26,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 16,
                localZ: 24,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 2,
                localZ: 26,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 7,
                localZ: 8,
                mobTypeDistribution: new Uk.e([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge3: {
              schematic: Xk.ruinStoneLarge3,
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
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 24,
                localZ: 31,
                qualityDistribution: new Uk.e([{
                  value: hk.h.EPIC,
                  weight: 1
                }, {
                  value: hk.h.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 13,
                localZ: 5,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 15,
                localZ: 20,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 1,
                localZ: 22,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }, {
                localX: 32,
                localY: 2,
                localZ: 23,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 17,
                localY: 2,
                localZ: 13,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 30,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 15,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 25,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 24,
                localZ: 31,
                mobTypeDistribution: new Uk.e([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            dungeonDraugrSmall1: {
              schematic: lk.dungeonDraugrSmall1,
              groundingPoints: "centre",
              groundingRadius: 4,
              clearingRadiusSquared: 0,
              undergroundYInterval: {
                LG: -15,
                PG: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 7,
                localY: 1,
                localZ: 1,
                qualityDistribution: new Uk.e([{
                  value: hk.h.COMMON,
                  weight: 1
                }, {
                  value: hk.h.UNCOMMON,
                  weight: 2
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new Uk.e([{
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
              schematic: lk.dungeonDraugrMedium1,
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
                LG: -40,
                PG: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 1,
                localZ: 8,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 1,
                localZ: 18,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 13,
                localY: 1,
                localZ: 13,
                mobTypeDistribution: new Uk.e([{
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
              schematic: lk.dungeonDraugrLarge1,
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
                LG: -60,
                PG: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 1,
                localY: 4,
                localZ: 30,
                qualityDistribution: new Uk.e([{
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }, {
                  value: hk.h.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 1,
                qualityDistribution: new Uk.e([{
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }, {
                  value: hk.h.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 4,
                localZ: 9,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 38,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 2
                }, {
                  value: hk.h.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 10,
                localY: 4,
                localZ: 9,
                mobTypeDistribution: new Uk.e([{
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
                mobTypeDistribution: new Uk.e([{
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
              schematic: lk.dungeonMagmaLarge1,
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
                LG: -70,
                PG: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 6,
                localZ: 32,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }, {
                localX: 33,
                localY: 6,
                localZ: 7,
                qualityDistribution: new Uk.e([{
                  value: hk.h.UNCOMMON,
                  weight: 1
                }, {
                  value: hk.h.RARE,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 6,
                localZ: 20,
                qualityDistribution: new Uk.e([{
                  value: hk.h.EPIC,
                  weight: 2
                }, {
                  value: hk.h.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 6,
                localZ: 18,
                qualityDistribution: new Uk.e([{
                  value: hk.h.EPIC,
                  weight: 2
                }, {
                  value: hk.h.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 12,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new Uk.e([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new Uk.e([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new Uk.e([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new Uk.e([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }]
            }
          },
          qk = [{
            pG: "ruinStoneSmall1",
            frequency: .15
          }, {
            pG: "ruinStoneSmall2",
            frequency: .15
          }, {
            pG: "ruinStoneSmall3",
            frequency: .15
          }, {
            pG: "ruinStoneSmall4",
            frequency: .15
          }, {
            pG: "ruinStoneMedium1",
            frequency: .15
          }, {
            pG: "ruinStoneSmall5",
            frequency: .15
          }, {
            pG: "ruinStoneSmall6",
            frequency: .15
          }, {
            pG: "ruinStoneMedium2",
            frequency: .15
          }, {
            pG: "ruinStoneMedium3",
            frequency: .15
          }, {
            pG: "ruinStoneMedium4",
            frequency: .15
          }, {
            pG: "ruinStoneMedium5",
            frequency: .15
          }, {
            pG: "ruinStoneMedium6",
            frequency: .15
          }, {
            pG: "ruinStoneMedium7",
            frequency: .15
          }, {
            pG: "ruinStoneMedium8",
            frequency: .15
          }, {
            pG: "ruinStoneMedium9",
            frequency: .15
          }, {
            pG: "ruinStoneMedium10",
            frequency: .15
          }, {
            pG: "ruinStoneMedium11",
            frequency: .15
          }, {
            pG: "ruinStoneLarge1",
            frequency: .15
          }, {
            pG: "ruinStoneLarge2",
            frequency: .15
          }, {
            pG: "ruinStoneLarge3",
            frequency: .15
          }],
          Ck = [{
            pG: "treeMapleLarge1",
            frequency: 1
          }, {
            pG: "treeMapleLarge2",
            frequency: 1.5
          }],
          Rk = {
            ruins: [{
              pG: "ruinStoneSmall1",
              frequency: .3
            }, {
              pG: "ruinStoneSmall2",
              frequency: .3
            }, {
              pG: "ruinStoneSmall3",
              frequency: .3
            }, {
              pG: "ruinStoneSmall4",
              frequency: .3
            }, {
              pG: "ruinStoneMedium1",
              frequency: .3
            }, {
              pG: "ruinStoneSmall5",
              frequency: .3
            }, {
              pG: "ruinStoneSmall6",
              frequency: .3
            }, {
              pG: "ruinStoneMedium2",
              frequency: .3
            }, {
              pG: "ruinStoneMedium3",
              frequency: .3
            }, {
              pG: "ruinStoneMedium4",
              frequency: .3
            }, {
              pG: "ruinStoneMedium5",
              frequency: .3
            }, {
              pG: "ruinStoneMedium6",
              frequency: .3
            }, {
              pG: "ruinStoneMedium7",
              frequency: .3
            }, {
              pG: "ruinStoneMedium8",
              frequency: .3
            }, {
              pG: "ruinStoneMedium9",
              frequency: .3
            }, {
              pG: "ruinStoneMedium10",
              frequency: .3
            }, {
              pG: "ruinStoneMedium11",
              frequency: .3
            }, {
              pG: "ruinStoneLarge1",
              frequency: .3
            }, {
              pG: "ruinStoneLarge2",
              frequency: .3
            }, {
              pG: "ruinStoneLarge3",
              frequency: .3
            }],
            trees: [{
              pG: "treeMapleLarge1",
              frequency: 2
            }, {
              pG: "treeMapleLarge2",
              frequency: 3
            }]
          },
          Pk = {
            ruins: Rk.ruins,
            trees: [{
              pG: "treePineLarge1",
              frequency: 5
            }, {
              pG: "treePineLarge2",
              frequency: 5
            }]
          },
          Lk = [{
            pG: "dungeonDraugrSmall1",
            frequency: 45
          }, {
            pG: "dungeonDraugrMedium1",
            frequency: 10
          }, {
            pG: "dungeonDraugrLarge1",
            frequency: 10
          }, {
            pG: "dungeonMagmaLarge1",
            frequency: 25
          }],
          ik = qk.map((kk => {
            let {
              pG: mk
            } = kk;
            return mk
          }));

        function Ik(kk) {
          for (var mk = arguments.length, Gk = new Array(mk > 1 ? mk - 1 : 0), Qk = 1; Qk < mk; Qk++) Gk[Qk - 1] = arguments[Qk];
          return Tk(kk, Gk.flat().map((kk => {
            let {
              pG: mk,
              frequency: Gk
            } = kk;
            return {
              prefab: mk,
              frequency: Gk
            }
          })))
        }

        function Tk(kk, mk) {
          let Gk = 0;
          for (const Qk of mk) Gk += Qk.frequency;
          if (Gk > 100) throw new Error(`Total frequency of prefabs exceeds 100: ${Gk}`);
          return {
            density: kk,
            frequencyParams: {
              noPrefabFrequency: 100 - Gk,
              prefabFrequencies: mk
            }
          }
        }
        class vk {
          constructor(kk, mk, Gk, Qk, hk) {
            let {
              oreGenerator: ck
            } = hk, Hk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
            this.minDistanceFromOrigin = 0, this.offsettedHeight = -5, this.topsoilBlockType = void 0, this.lowsoilBlockType = void 0, this.topwaterBlockType = void 0, this.blockMetadata = void 0, this.Nj = void 0, this.treeMinDist = 5, this.hasScatteredLakes = !1, this._heightmapSimplex = void 0, this.worldGenerator = void 0, this.oreGenerator = void 0, this.floraGenerator = void 0, this.maxCactusHeight = 4, this.grassChance = .0225, this.tallGrassChance = .0025, this.cornChance = 0, this.spectralGrassChance = 0, this.pineGrassChance = 0, this.pineFernChance = 0, this.jungleTallGrassChance = 0, this.catnipChance = 0, this.autumnFernChance = 0, this.maxFloraHeight = this.maxCactusHeight, this.flowerPatchDistApart = 35, this.defaultFlowerInsidePatchSpawnChance = .5, this.defaultFlowerPatchRadius = 3, this.poppyChance = 100, this.daisyChance = 100, this.pinkTulipChance = 100, this.cactusChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.bluebellChance = 0, this.alliumChance = 0, this.fallenMapleLeavesChance = 0, this.fallenCherryLeavesChance = 0, this.melonChance = 0, this.watermelonChance = 0, this.pumpkinChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cottonChance = 0, this.chiliPepperChance = 0, this.lavaChiliPepperChance = 0, this.shadowRoseChance = 0, this.fallenPineConeChance = 0, this.mapleTreeChance = 1, this.pineTreeChance = 0, this.plumTreeChance = 0, this.cedarTreeChance = 0, this.aspenTreeChance = 0, this.jungleTreeChance = 0, this.palmTreeChance = 0, this.autumnMapleTreeChance = 0, this.pearTreeChance = 0, this.cherryTreeChance = 0, this.spectralTreeChance = 0, this.mangoTreeChance = 0, this.autumnAspenTreeChance = 0, this.deadTreeChance = 0, this.fallenLogChance = 0, this.waterKept = 1, this.strataDepth = 0, this.maxSurfacePrefabRelief = null, this.key = "base", this.seed = void 0, this.tags = [], this.totalTreeChance = void 0, this.treeChances = void 0, this.prefabDataPerType = void 0, this.Nj = kk, this.blockMetadata = mk, this.seed = Qk, this.topsoilBlockType = mk["Grass Block"].id, this.lowsoilBlockType = mk.Dirt.id, this.topwaterBlockType = mk.Water.id, this.worldGenerator = Gk, this.oreGenerator = ck;
            const Jk = Math.ceil(Gk.prefabSize / 2),
              dk = {
                [xk.n.SURFACE]: Hk,
                [xk.n.UNDERGROUND]: Ik(xk.m.MEDIUM, Lk)
              };
            this.prefabDataPerType = Object.fromEntries(Object.values(xk.n).filter((kk => Number.isInteger(kk))).map((kk => Number(kk))).map((kk => {
              const mk = dk[kk];
              if (!mk || 0 === mk.frequencyParams.prefabFrequencies.length) return [kk, null];
              const {
                density: Qk,
                frequencyParams: hk
              } = mk;
              return [kk, {
                density: Qk,
                distribution: new Uk.e([...hk.noPrefabFrequency > 0 ? [{
                  weight: hk.noPrefabFrequency,
                  value: null
                }] : [], ...hk.prefabFrequencies.map((kk => {
                  let {
                    prefab: mk,
                    frequency: Qk
                  } = kk;
                  const hk = "string" === typeof mk ? {
                      ...pk[mk],
                      name: mk
                    } : mk,
                    ck = hk.name;
                  if ("string" !== typeof mk && Object.hasOwn(pk, ck)) throw new Error(`Prefab definition "${ck}" has a built-in prefab's name`);
                  const xk = Math.floor(Math.sqrt(hk.clearingRadiusSquared));
                  if (xk > Jk) throw new Error(`Prefab ${ck} has clearing radius ${xk} which is greater than the world generator's prefab radius ${Jk}`);
                  if (hk.groundingRadius > Gk.maxPrefabGroundingRadius) throw new Error(`Prefab ${ck} has grounding radius ${hk.groundingRadius} which is greater than the world generator's max prefab grounding radius of ${Gk.maxPrefabGroundingRadius}`);
                  if ("centre" !== hk.groundingPoints && 0 === hk.groundingPoints.length) throw new Error(`Prefab ${ck} has no grounding points`);
                  const Hk = hk.schematic.dimensions;
                  if (Hk.x > Gk.prefabSize || Hk.y > Gk.prefabSize || Hk.z > Gk.prefabSize) throw new Error(`Prefab ${ck} has dimensions ${JSON.stringify(Hk)} which are too large for the world generator's prefab size of ${Gk.prefabSize}`);
                  return {
                    weight: Qk,
                    value: {
                      ...hk,
                      dimensionX: Hk.x,
                      dimensionY: Hk.y,
                      dimensionZ: Hk.z
                    }
                  }
                }))])
              }]
            })))
          }
          init() {
            this.floraGenerator = new ck.e(this.blockMetadata, this.Nj, `${this.seed}flora`, this.grassChance, this.tallGrassChance, this.cornChance, this.spectralGrassChance, this.pineGrassChance, this.pineFernChance, this.jungleTallGrassChance, this.catnipChance, this.autumnFernChance, {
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
              treeType: hk.s.Maple,
              chance: this.mapleTreeChance
            }, {
              treeType: hk.s.Pine,
              chance: this.pineTreeChance
            }, {
              treeType: hk.s.Plum,
              chance: this.plumTreeChance
            }, {
              treeType: hk.s.Cedar,
              chance: this.cedarTreeChance
            }, {
              treeType: hk.s.Aspen,
              chance: this.aspenTreeChance
            }, {
              treeType: hk.s.Jungle,
              chance: this.jungleTreeChance
            }, {
              treeType: hk.s.Palm,
              chance: this.palmTreeChance
            }, {
              treeType: hk.s.AutumnMaple,
              chance: this.autumnMapleTreeChance
            }, {
              treeType: hk.s.Pear,
              chance: this.pearTreeChance
            }, {
              treeType: hk.s.Cherry,
              chance: this.cherryTreeChance
            }, {
              treeType: hk.s.Spectral,
              chance: this.spectralTreeChance
            }, {
              treeType: hk.s.Mango,
              chance: this.mangoTreeChance
            }, {
              treeType: hk.s.AutumnAspen,
              chance: this.autumnAspenTreeChance
            }, {
              treeType: hk.s.Dead,
              chance: this.deadTreeChance
            }, {
              treeType: hk.s.FallenLog,
              chance: this.fallenLogChance
            }], this.totalTreeChance = 0;
            for (const {
                chance: kk
              }
              of this.treeChances) this.totalTreeChance += kk
          }
          xzId(kk, mk) {
            return `${kk}|${mk}`
          }
          getHeightmapVal(kk, mk) {
            return this.offsettedHeight + this._heightmapSimplex.getOctaves(kk, mk)
          }
          carveGround(kk, mk, Gk) {
            return null
          }
          getTopsoilBlock(kk, mk, Gk) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(kk, mk, Gk, Qk) {
            return this.lowsoilBlockType
          }
          getStrataBlock(kk, mk, Gk, Qk) {
            return 0
          }
          getDryBedBlock(kk, mk, Gk) {
            return this.getTopsoilBlock(kk, mk, Gk)
          }
          getTotalTreeChance() {
            return this.totalTreeChance
          }
          hasPrefabs(kk, mk) {
            const Gk = this.prefabDataPerType[kk];
            return null !== Gk && Gk.density === mk
          }
          canPlaceSurfacePrefab(kk, mk) {
            return !0
          }
          allowsPrefab(kk, mk, Gk, Qk, hk) {
            return !0
          }
          getRandomPrefab(kk, mk, Gk) {
            const Qk = this.prefabDataPerType[mk];
            return null === Qk || Qk.density !== Gk ? null : Qk.distribution.sample(kk)
          }
        }
        class Sk extends vk {
          constructor(kk, mk, Gk, hk, ck) {
            super(kk, mk, Gk, `${hk}Desert`, ck, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null), this.key = "desert", this.grassChance = 0, this.tallGrassChance = 0, this.cactusChance = 6e-4, this.flowerPatchDistApart = 200, this.chiliPepperChance = 30, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.treeMinDist = null, this.topsoilBlockType = mk.Sand.id, this.lowsoilBlockType = mk.Sand.id, this._heightmapSimplex = new Qk.k([{
              amplitude: 2,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${hk}DesertBiomeHeightMap`)
          }
        }
        class uk extends Sk {
          constructor() {
            super(...arguments), this.key = "manyCactusDesert", this.cactusChance = .05
          }
        }
        class Dk extends Sk {
          constructor(kk, mk, Gk, ck, Hk) {
            super(kk, mk, Gk, ck, Hk, Ik(xk.m.VERY_HIGH, [{
              pG: "treePalmLarge1",
              frequency: 45
            }, {
              pG: "treePalmLarge2",
              frequency: 45
            }])), this.key = "oasis", this.hasScatteredLakes = !0, this.maxPrefabDistFromLakeEdge = 18, this.tags.push(hk.d.OASIS), this._heightmapSimplex = new Qk.k([{
              amplitude: 1,
              frequency: 1 / 90
            }, {
              amplitude: .5,
              frequency: 1 / 35
            }], `${ck}OasisBiomeHeightMap`)
          }
          canPlaceSurfacePrefab(kk, mk) {
            return !(this.worldGenerator.getDistToLakeEdge(kk, mk, this.maxPrefabDistFromLakeEdge) > this.maxPrefabDistFromLakeEdge)
          }
        }
        class ak extends Sk {
          constructor(kk, mk, Gk, Qk, hk) {
            super(kk, mk, Gk, `${Qk}RedDesert`, hk), this.key = "redDesert", this.chiliPepperChance = 30, this.lavaChiliPepperChance = 30, this.topsoilBlockType = mk["Red Sand"].id, this.lowsoilBlockType = mk["Red Sand"].id
          }
        }
        class wk extends vk {
          constructor(kk, mk, Gk, ck, Hk) {
            super(kk, mk, Gk, `${ck}Plains`, Hk, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Ik(xk.m.MEDIUM, qk, Ck)), this.key = "plains", this.grassChance = .162, this.tallGrassChance = .016, this.flowerPatchDistApart = 20, this.forgetMeNotChance = 100, this.whiteTulipChance = 100, this.orangeTulipChance = 100, this.redTulipChance = 100, this.dandelionChance = 100, this.alliumChance = 100, this.watermelonChance = 20, this.cottonChance = 30, this.tags.push(hk.d.PLAINS), this.topsoilBlockType = mk["Grass Block"].id, this.lowsoilBlockType = mk.Dirt.id, this.treeMinDist = 75, this._heightmapSimplex = new Qk.k([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${ck}PlainsBiomeHeightMap`)
          }
        }
        class Ek extends wk {
          constructor() {
            super(...arguments), this.key = "tallGrassPlains", this.grassChance = .06, this.tallGrassChance = .12
          }
        }
        class Yk extends wk {
          constructor(kk, mk, Gk, Qk, hk) {
            super(kk, mk, Gk, Qk, hk, Ik(xk.m.MEDIUM, [{
              pG: "treeMapleLarge1",
              frequency: 6
            }, {
              pG: "treeMapleLarge2",
              frequency: 9
            }])), this.key = "meadowPlains", this.grassChance = .12, this.tallGrassChance = .24, this.cornChance = 25e-5, this.flowerPatchDistApart = 5
          }
        }
        class Ok extends wk {
          constructor(kk, mk, Gk, Qk, hk) {
            super(kk, mk, Gk, Qk, hk, Ik(xk.m.MEDIUM, Ck)), this.key = "snowyPlains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 9e-4, this.tallGrassChance = 1e-4, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 10, this.cottonChance = 0, this.topsoilBlockType = mk.Snow.id, this.topwaterBlockType = mk.Ice.id
          }
        }
        class Kk extends vk {
          constructor(kk, mk, Gk, hk, ck) {
            super(kk, mk, Gk, `${hk}Forest`, ck, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Ik(xk.m.MEDIUM, Rk.ruins, Rk.trees)), this.key = "forest", this.mapleTreeChance = 15, this.aspenTreeChance = 1, this.flowerPatchDistApart = 28, this.redMushroomChance = 8, this.brownMushroomChance = 8, this.fatRedMushroomChance = 8, this.fatBrownMushroomChance = 8, this.melonChance = 30, this.topsoilBlockType = mk["Grass Block"].id, this.lowsoilBlockType = mk.Dirt.id, this.treeMinDist = 6, this._heightmapSimplex = new Qk.k([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${hk}ForestBiomeHeightMap`)
          }
        }
        class bk extends Kk {
          constructor() {
            super(...arguments), this.key = "plumForest", this.pumpkinChance = 30, this.melonChance = 0, this.aspenTreeChance = 0, this.plumTreeChance = 1
          }
        }
        class tk extends Kk {
          constructor() {
            super(...arguments), this.key = "pearForest", this.melonChance = 30, this.aspenTreeChance = 0, this.pearTreeChance = 1
          }
        }
        class Bk extends Kk {
          constructor(kk, mk, Gk, Qk, ck) {
            super(kk, mk, Gk, Qk, ck, Ik(xk.m.MEDIUM, Rk.ruins)), this.key = "autumnForest", this.flowerPatchDistApart = 13, this.fallenMapleLeavesChance = 800, this.pumpkinChance = 30, this.melonChance = 0, this.autumnFernChance = .01, this.autumnMapleTreeChance = 15, this.autumnAspenTreeChance = 1, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.tags.push(hk.d.AUTUMN)
          }
        }
        class Nk extends Kk {
          constructor(kk, mk, Gk, Qk, hk) {
            super(kk, mk, Gk, Qk, hk, Ik(xk.m.HIGH, [{
              pG: "treeJungleLarge1",
              frequency: 20
            }, {
              pG: "treeJungleLarge2",
              frequency: 20
            }, {
              pG: "rockJungleLarge1",
              frequency: 8
            }, {
              pG: "rockJungleLarge2",
              frequency: 8
            }, {
              pG: "rockJungleLarge3",
              frequency: 8
            }, {
              pG: "rockJungleLarge4",
              frequency: 8
            }, {
              pG: "rockJungleLarge5",
              frequency: 8
            }, {
              pG: "rockJungleLarge6",
              frequency: 8
            }])), this.key = "jungleForest", this.minDistanceFromOrigin = 200, this.grassChance = .01, this.tallGrassChance = .02, this.jungleTallGrassChance = .04, this.catnipChance = .02, this.flowerPatchDistApart = 12, this.melonChance = 0, this.fatRedMushroomChance = 12, this.fatBrownMushroomChance = 12, this.aspenTreeChance = 0, this.mapleTreeChance = 0, this.jungleTreeChance = 10, this.palmTreeChance = 2, this.mangoTreeChance = 2, this.topsoilBlockType = mk["Jungle Grass Block"].id
          }
        }
        class Wk extends Kk {
          constructor(kk, mk, Gk, Qk, hk) {
            super(kk, mk, Gk, Qk, hk, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Ik(xk.m.MEDIUM, Pk.ruins, Pk.trees)), this.key = "pineForest", this.minDistanceFromOrigin = 200, this.grassChance = 0, this.tallGrassChance = 0, this.pineGrassChance = .02, this.pineFernChance = .01, this.flowerPatchDistApart = 15, this.melonChance = 0, this.fallenPineConeChance = 250, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.pineTreeChance = 15, this.cedarTreeChance = 1, this.cranberryChance = 1, this.topsoilBlockType = mk["Pine Grass Block"].id
          }
        }
        class Vk extends Wk {
          constructor(kk, mk, Gk, Qk, hk) {
            super(kk, mk, Gk, Qk, hk), this.key = "snowyPineForest", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cranberryChance = 10, this.fallenPineConeChance = 5, this.pineGrassChance = .004, this.pineFernChance = .001, this.topsoilBlockType = mk.Snow.id, this.topwaterBlockType = mk.Ice.id
          }
        }
        class zk extends Kk {
          constructor(kk, mk, Gk, Qk, hk) {
            super(kk, mk, Gk, `${Qk}Blue`, hk), this.key = "bluebellForest", this.bluebellChance = 10, this.melonChance = 0, this.flowerPatchDistApart = 12, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class Ak extends Kk {
          constructor(kk, mk, Gk, Qk, hk) {
            super(kk, mk, Gk, Qk, hk, Ik(xk.m.MEDIUM, Rk.trees)), this.key = "cherryForest", this.mapleTreeChance = 1, this.aspenTreeChance = 1, this.cherryTreeChance = 15, this.flowerPatchDistApart = 12, this.defaultFlowerInsidePatchSpawnChance = .4, this.defaultFlowerPatchRadius = 10, this.fallenCherryLeavesChance = 500, this.melonChance = 0, this.poppyChance = 0, this.daisyChance = 50, this.pinkTulipChance = 150, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class yk extends vk {
          constructor(kk, mk, Gk, hk, ck) {
            super(kk, mk, Gk, `${hk}RollingHills`, ck), this.key = "rollingHills", this.riceChance = 30, this.topsoilBlockType = mk["Grass Block"].id, this.treeMinDist = 25, this.offsettedHeight = 20, this._heightmapSimplex = new Qk.k([{
              amplitude: 20,
              frequency: .005
            }, {
              amplitude: 4,
              frequency: 1 / 70
            }], `${hk}RollingHillsBiomeHeightMap`)
          }
        }
        class Fk extends vk {
          constructor(kk, mk, Gk, hk, ck) {
            super(kk, mk, Gk, `${hk}SnowyMountains`, ck), this.key = "snowyMountains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.ridgedNoiseAmplitude = void 0, this.ridgedNoiseOctave1 = void 0, this.ridgedNoiseOctave2 = void 0, this.nonRidgedNoise = void 0, this.treeMinDist = 50, this.offsettedHeight = 0, this.ridgedNoiseOctave1 = new Qk.k([{
              amplitude: 80,
              frequency: .005
            }], `${hk}SnowyMountainsBiomeRidgedNoise`), this.ridgedNoiseOctave2 = new Qk.k([{
              amplitude: 20,
              frequency: 1 / 120
            }], `${hk}SnowyMountainsBiomeRidgedNoiseOctave2`), this.nonRidgedNoise = new Qk.k([{
              amplitude: 8,
              frequency: 1 / 120
            }], `${hk}SnowyMountainsBiomeNonRidgedNoise`), this.ridgedNoiseAmplitude = (0, Qk.F)(this.ridgedNoiseOctave1) + (0, Qk.F)(this.ridgedNoiseOctave2)
          }
          getHeightmapVal(kk, mk) {
            const Gk = this.ridgedNoiseAmplitude - Math.abs(this.ridgedNoiseOctave1.getOctaves(kk, mk)) - Math.abs(this.ridgedNoiseOctave2.getOctaves(kk, mk));
            return this.offsettedHeight + Gk + this.nonRidgedNoise.getOctaves(kk, mk)
          }
          getTopsoilBlock(kk, mk, Gk) {
            return mk > 80 ? this.blockMetadata.Snow.id : mk > 60 ? this.blockMetadata.Stone.id : this.blockMetadata["Grass Block"].id
          }
          getLowsoilBlockType(kk, mk, Gk, Qk) {
            return mk > 85 && mk >= Qk - 2 ? this.blockMetadata.Snow.id : mk > 57 ? this.blockMetadata.Stone.id : mk > 53 ? this.blockMetadata["Rocky Dirt"].id : this.blockMetadata.Dirt.id
          }
        }
        class fk extends wk {
          constructor(kk, mk, Gk, hk, ck) {
            super(kk, mk, Gk, hk, ck, Ik(xk.m.HIGH, [{
              pG: "treeSpectralLarge1",
              frequency: 4
            }, {
              pG: "treeSpectralLarge2",
              frequency: 4
            }, {
              pG: "rockSnowLarge1",
              frequency: 18
            }, {
              pG: "rockSnowLarge2",
              frequency: 18
            }, {
              pG: "rockSnowLarge3",
              frequency: 18
            }, {
              pG: "ruinSnowSmall1",
              frequency: 4
            }, {
              pG: "ruinSnowSmall2",
              frequency: 4
            }, {
              pG: "ruinSnowSmall3",
              frequency: 4
            }, {
              pG: "ruinSnowSmall4",
              frequency: 4
            }, {
              pG: "ruinSnowMedium1",
              frequency: 4
            }, {
              pG: "ruinSnowMedium2",
              frequency: 4
            }, {
              pG: "ruinSnowLarge1",
              frequency: 3
            }, {
              pG: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsPlains", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .02, this.spectralTreeChance = 1, this.shadowRoseChance = 8, this.topsoilBlockType = mk["Packed Snow"].id, this.lowsoilBlockType = mk.Snow.id, this.topwaterBlockType = mk.Ice.id, this._heightmapSimplex = new Qk.k([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${hk}FrozenBadlandsPlainsHeightMap`)
          }
        }
        class rk extends Kk {
          constructor(kk, mk, Gk, hk, ck) {
            super(kk, mk, Gk, hk, ck, Ik(xk.m.HIGH, [{
              pG: "treeSpectralLarge1",
              frequency: 8
            }, {
              pG: "treeSpectralLarge2",
              frequency: 8
            }, {
              pG: "rockSnowLarge1",
              frequency: 4
            }, {
              pG: "rockSnowLarge2",
              frequency: 4
            }, {
              pG: "rockSnowLarge3",
              frequency: 4
            }, {
              pG: "ruinSnowSmall1",
              frequency: 6
            }, {
              pG: "ruinSnowSmall2",
              frequency: 6
            }, {
              pG: "ruinSnowSmall3",
              frequency: 6
            }, {
              pG: "ruinSnowSmall4",
              frequency: 6
            }, {
              pG: "ruinSnowMedium1",
              frequency: 4
            }, {
              pG: "ruinSnowMedium2",
              frequency: 4
            }, {
              pG: "ruinSnowLarge1",
              frequency: 3
            }, {
              pG: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsForest", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.melonChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.brownMushroomChance = 0, this.fatBrownMushroomChance = 0, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .08, this.spectralTreeChance = 8, this.shadowRoseChance = 8, this.topsoilBlockType = mk["Packed Snow"].id, this.lowsoilBlockType = mk.Snow.id, this.topwaterBlockType = mk.Ice.id, this.treeMinDist = 7, this._heightmapSimplex = new Qk.k([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${hk}FrozenBadlandsForestHeightMap`)
          }
        }
        class sk extends vk {
          constructor(kk, mk, Gk, ck, xk, Hk) {
            super(kk, mk, Gk, `${ck}Custom_${Hk.FG}_${Hk.fG}`, xk), this.key = "custom", this.grassChance = 0, this.tallGrassChance = 0, this.mapleTreeChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.flowerPatchDistApart = null, this.treeMinDist = null, this.topsoilBlockType = (0, hk.C)(Hk.FG, mk), this.lowsoilBlockType = (0, hk.C)(Hk.fG, mk), this._heightmapSimplex = new Qk.k([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${ck}CustomBiomeHeightMap`)
          }
        }
      },
      66264: (kk, mk, Gk) => {
        Gk.d(mk, {
          c: () => Zk,
          e: () => Xk,
          g: () => ek,
          j: () => Mk
        });
        var Qk = Gk(66189),
          hk = Gk(66156),
          ck = Gk(66134),
          xk = Gk(745),
          Hk = Gk(66200),
          Jk = Gk(3938),
          dk = Gk(66256);
        class Zk {
          constructor(kk, mk, Gk, hk, xk, Jk) {
            this.biomePointGen = void 0, this.biomeOffsetSimplex = void 0, this.biomeOffsetBound = void 0, this.veryHighSurfacePrefabCells = new WeakMap, this.baseBiome = void 0, this.biomesTotalFrequency = void 0, this.AG = void 0, this.anyStrata = void 0, this.biomeFrequencies = void 0, this.seed = void 0, this.blockMetadata = void 0, this.Nj = void 0, this.mostRecentlyAccessedPtForBiome = [0, 0], this.mostRecentlyAccessedBiome = void 0, this.biomesByPoint = new Map, this.mostRecentlyAccessedModifierPt = [0, 0], this.mostRecentlyAccessedModifier = void 0, this.lastBiomeOffsetAtX = NaN, this.lastBiomeOffsetAtZ = NaN, this.lastBiomeOffsets = [0, 0], this.lastScatteredLakeCellX = NaN, this.lastScatteredLakeCellZ = NaN, this.lastScatteredLakeCellResult = !1, this.seed = Gk, this.blockMetadata = xk, this.Nj = hk, this.biomePointGen = new Hk.c("biome", 150, !1, !0, Gk, 3, hk), this.biomeOffsetSimplex = new ck.k([{
              amplitude: 1,
              frequency: .2
            }, {
              amplitude: 5,
              frequency: 1 / 70
            }], `${Gk}BiomeOffsetSimplex`), this.biomeOffsetBound = Math.ceil((0, ck.F)(this.biomeOffsetSimplex)), this.baseBiome = new Qk.g(hk, xk, kk, Gk, {
              oreGenerator: mk
            }), this.baseBiome.init(), this.AG = Jk, this.anyStrata = Jk.some((kk => {
              let {
                biome: mk
              } = kk;
              return mk.strataDepth > 0
            })), this.biomesTotalFrequency = 0, this.biomeFrequencies = new Array(this.AG.length);
            for (let Qk = 0; Qk < this.AG.length; Qk++) {
              const kk = this.AG[Qk],
                {
                  biome: mk,
                  frequency: Gk,
                  altBiome: hk
                } = kk;
              if (this.biomeFrequencies[Qk] = Gk, null !== hk) {
                if (hk.init(), hk.minDistanceFromOrigin > 0) throw new Error(`Alt Biomes cannot have non-zero minDistanceFromOrigin: biomeId = ${Qk}`);
                let kk = !1;
                for (let mk = 0; mk < this.AG.length; mk++)
                  if (this.AG[mk].biome === hk) {
                    kk = !0;
                    break
                  } if (!kk) throw new Error(`Alt Biome not found in list of biomes: biomeId = ${Qk}`)
              } else if (mk.minDistanceFromOrigin > 0) throw new Error(`Biome has non-zero minDistanceFromOrigin, but no altBiome: biomeId = ${Qk}`);
              this.biomesTotalFrequency += Gk, mk.init()
            }
          }
          generate(kk, mk) {
            const [Gk, Qk] = this.getBiomeOffsets(kk, mk), hk = this.biomePointGen.getKClosestPointsWithWeights(kk + Gk, mk + Qk, 60), ck = [];
            for (let xk = 0; xk < hk.length; xk++) {
              const kk = hk[xk],
                {
                  biome: mk,
                  biomeId: Gk
                } = this.getBiomeForBiomePoint(kk.pt),
                Qk = {
                  weight: kk.weight,
                  biome: mk,
                  biomeId: Gk,
                  biomeModifiers: null
                };
              0 === xk && (Qk.biomeModifiers = this.getBiomeModifiersForBiomePoint(kk.pt)), ck.push(Qk)
            }
            return ck
          }
          getBiome(kk, mk) {
            const [Gk, Qk] = this.getBiomeOffsets(kk, mk), hk = this.biomePointGen.getClosestPoint(kk + Gk, mk + Qk);
            return this.getBiomeForBiomePoint(hk)
          }
          regionMayHaveScatteredLakes(kk, mk) {
            const Gk = this.biomePointGen.gridSize;
            if (kk >= this.lastScatteredLakeCellX * Gk + this.biomeOffsetBound && kk < (this.lastScatteredLakeCellX + 1) * Gk - this.biomeOffsetBound && mk >= this.lastScatteredLakeCellZ * Gk + this.biomeOffsetBound && mk < (this.lastScatteredLakeCellZ + 1) * Gk - this.biomeOffsetBound) return this.lastScatteredLakeCellResult;
            const [Qk, hk] = this.getBiomeOffsets(kk, mk), ck = kk + Qk, xk = mk + hk, Hk = this.biomePointGen.getCellCoordFromGlobalCoord(ck, xk), Jk = Hk[0], dk = Hk[1];
            if (Jk === this.lastScatteredLakeCellX && dk === this.lastScatteredLakeCellZ) return this.lastScatteredLakeCellResult;
            let Zk = !1;
            for (const jk of this.biomePointGen.getPointsAroundPoint(ck, xk))
              if (this.getBiomeForBiomePoint(jk).biome.hasScatteredLakes) {
                Zk = !0;
                break
              } return this.lastScatteredLakeCellX = Jk, this.lastScatteredLakeCellZ = dk, this.lastScatteredLakeCellResult = Zk, Zk
          }
          regionMayHaveVeryHighSurfacePrefabs(kk, mk, Gk, Qk) {
            const ck = this.biomePointGen.gridSize,
              xk = Math.floor((kk - this.biomeOffsetBound) / ck),
              Hk = Math.floor((mk - this.biomeOffsetBound) / ck),
              Jk = Math.floor((Gk + this.biomeOffsetBound) / ck),
              dk = Math.floor((Qk + this.biomeOffsetBound) / ck);
            for (let Zk = xk; Zk <= Jk; Zk++)
              for (let kk = Hk; kk <= dk; kk++) {
                const mk = this.biomePointGen.getPointsAroundPoint(Zk * ck, kk * ck);
                let Gk = this.veryHighSurfacePrefabCells.get(mk);
                if (void 0 === Gk) {
                  Gk = !1;
                  for (const kk of mk)
                    if (this.getBiomeForBiomePoint(kk).biome.hasPrefabs(hk.n.SURFACE, hk.m.VERY_HIGH)) {
                      Gk = !0;
                      break
                    } this.veryHighSurfacePrefabCells.set(mk, Gk)
                }
                if (Gk) return !0
              }
            return !1
          }
          getBiomeOffsets(kk, mk) {
            if (kk === this.lastBiomeOffsetAtX && mk === this.lastBiomeOffsetAtZ) return this.lastBiomeOffsets;
            const Gk = Math.floor(this.biomeOffsetSimplex.getOctaves(kk, mk)),
              Qk = Math.floor(this.biomeOffsetSimplex.getOctaves(kk + 500, mk + 860));
            return this.lastBiomeOffsetAtX = kk, this.lastBiomeOffsetAtZ = mk, this.lastBiomeOffsets[0] = Gk, this.lastBiomeOffsets[1] = Qk, this.lastBiomeOffsets
          }
          getBiomeForBiomePoint(kk) {
            if (this.mostRecentlyAccessedBiome && kk[0] === this.mostRecentlyAccessedPtForBiome[0] && kk[1] === this.mostRecentlyAccessedPtForBiome[1]) return this.mostRecentlyAccessedBiome;
            const mk = (0, dk.g)(kk[0], kk[1]);
            let Gk = this.biomesByPoint.get(mk);
            return void 0 === Gk && (Gk = this.pickBiomeForBiomePoint(kk), this.biomesByPoint.size >= 1024 && this.biomesByPoint.clear(), this.biomesByPoint.set(mk, Gk)), this.mostRecentlyAccessedBiome = Gk, this.mostRecentlyAccessedPtForBiome[0] = kk[0], this.mostRecentlyAccessedPtForBiome[1] = kk[1], Gk
          }
          pickBiomeForBiomePoint(kk) {
            const mk = Math.max(Math.abs(kk[0]), Math.abs(kk[1])),
              Gk = new Jk.f(`${kk[0]}|${kk[1]}|${this.seed}`);
            let Qk = nk(this.biomeFrequencies, this.biomesTotalFrequency, Gk),
              hk = this.AG[Qk].biome;
            if (mk < hk.minDistanceFromOrigin) {
              hk = this.AG[Qk].altBiome;
              for (let kk = 0; kk < this.AG.length; kk++)
                if (this.AG[kk].biome === hk) {
                  Qk = kk;
                  break
                }
            }
            return {
              biome: hk,
              biomeId: Qk
            }
          }
          getBiomeModifiersForBiomePoint(kk) {
            if (this.mostRecentlyAccessedModifier && kk[0] === this.mostRecentlyAccessedModifierPt[0] && kk[1] === this.mostRecentlyAccessedModifierPt[1]) return this.mostRecentlyAccessedModifier;
            const {
              biomeId: mk
            } = this.getBiomeForBiomePoint(kk), {
              rG: Gk,
              stoneFrequencies: Qk,
              stonesTotalFrequency: hk
            } = this.AG[mk], ck = {
              stoneTypeId: Gk[nk(Qk, hk, new Jk.f(`${kk[0]}|${kk[1]}|${this.seed}Modifiers`))].stoneId
            };
            return this.mostRecentlyAccessedModifier = ck, this.mostRecentlyAccessedModifierPt[0] = kk[0], this.mostRecentlyAccessedModifierPt[1] = kk[1], ck
          }
          getBiomeInfoForChunkFill(kk, mk, Gk) {
            const Qk = {
              biomeIds: new ck.i(this.Nj, [kk, mk]),
              stoneTypeIds: new ck.i(this.Nj, [kk, mk])
            };
            for (let hk = kk; hk < kk + this.Nj; hk++)
              for (let kk = mk; kk < mk + this.Nj; kk++) Qk.biomeIds.set(hk, kk, Gk.biomeId(hk, kk)), Qk.stoneTypeIds.set(hk, kk, Gk.stoneTypeId(hk, kk));
            return Qk
          }
          getBiomeFromId(kk) {
            return this.AG[kk].biome
          }
        }

        function jk(kk) {
          let mk = 0;
          const Gk = [];
          for (const Qk of kk) mk += Qk.frequency, Gk.push(Qk.frequency);
          return {
            rG: kk,
            stoneFrequencies: Gk,
            stonesTotalFrequency: mk
          }
        }

        function Mk(kk) {
          return jk(function(kk) {
            return [{
              stoneId: kk.Stone.id,
              frequency: 100
            }, {
              stoneId: kk.Andesite.id,
              frequency: 4
            }, {
              stoneId: kk.Diorite.id,
              frequency: 2
            }, {
              stoneId: kk.Granite.id,
              frequency: 1
            }]
          }(kk))
        }

        function nk(kk, mk, Gk) {
          const Qk = Gk.next() * mk;
          let hk = 0,
            ck = 0;
          for (; hk <= Qk;) hk += kk[ck], ck++;
          return ck - 1
        }

        function ek(kk) {
          let {
            Nj: mk,
            blockMetadata: Gk,
            worldGenerator: hk,
            seed: ck,
            biomeOpts: xk
          } = kk;
          const Hk = new Qk.q(mk, Gk, hk, ck, xk),
            Jk = new Qk.A(mk, Gk, hk, ck, xk),
            dk = new Qk.I(mk, Gk, hk, ck, xk),
            Zk = new Qk.S(mk, Gk, hk, ck, xk),
            jk = new Qk.O(mk, Gk, hk, ck, xk),
            nk = new Qk.r(mk, Gk, hk, ck, xk),
            ek = new Qk.Q(mk, Gk, hk, ck, xk),
            Xk = new Qk.J(mk, Gk, hk, ck, xk),
            Uk = new Qk.K(mk, Gk, hk, ck, xk),
            gk = new Qk.$(mk, Gk, hk, ck, xk),
            lk = new Qk.y(mk, Gk, hk, ck, xk),
            pk = new Qk.d(mk, Gk, hk, ck, xk),
            qk = new Qk.W(mk, Gk, hk, ck, xk),
            Ck = new Qk.X(mk, Gk, hk, ck, xk),
            Rk = new Qk.i(mk, Gk, hk, ck, xk),
            Pk = new Qk.j(mk, Gk, hk, ck, xk),
            Lk = new Qk.bb(mk, Gk, hk, ck, xk),
            ik = new Qk.cb(mk, Gk, hk, ck, xk),
            Ik = new Qk.E(mk, Gk, hk, ck, xk),
            Tk = new Qk.w(mk, Gk, hk, ck, xk),
            vk = new Qk.v(mk, Gk, hk, ck, xk),
            Sk = Mk(Gk);
          return [{
            biome: lk,
            frequency: 2,
            altBiome: nk
          }, {
            biome: Hk,
            frequency: 23,
            altBiome: null
          }, {
            biome: dk,
            frequency: 8,
            altBiome: null
          }, {
            biome: Tk,
            frequency: 2,
            altBiome: jk
          }, {
            biome: Jk,
            frequency: 1,
            altBiome: null
          }, {
            biome: Zk,
            frequency: 4,
            altBiome: null
          }, {
            biome: lk,
            frequency: 6,
            altBiome: nk
          }, {
            biome: jk,
            frequency: 62,
            altBiome: null
          }, {
            biome: Tk,
            frequency: 2,
            altBiome: jk
          }, {
            biome: Ik,
            frequency: 4,
            altBiome: null
          }, {
            biome: ik,
            frequency: 2,
            altBiome: null
          }, {
            biome: Lk,
            frequency: 4,
            altBiome: null
          }, {
            biome: nk,
            frequency: 16,
            altBiome: null
          }, {
            biome: Pk,
            frequency: 4,
            altBiome: null
          }, {
            biome: Xk,
            frequency: 6,
            altBiome: null
          }, {
            biome: pk,
            frequency: 6,
            altBiome: null
          }, {
            biome: ek,
            frequency: 24,
            altBiome: null
          }, {
            biome: vk,
            frequency: 2,
            altBiome: nk
          }, {
            biome: Pk,
            frequency: 2,
            altBiome: null
          }, {
            biome: lk,
            frequency: 4,
            altBiome: nk
          }, {
            biome: Uk,
            frequency: 12,
            altBiome: nk
          }, {
            biome: vk,
            frequency: 2,
            altBiome: nk
          }, {
            biome: gk,
            frequency: 2,
            altBiome: nk
          }, {
            biome: qk,
            frequency: 32,
            altBiome: null
          }, {
            biome: Ck,
            frequency: 16,
            altBiome: null
          }, {
            biome: Rk,
            frequency: 4,
            altBiome: null
          }].map((kk => ({
            ...kk,
            ...Sk
          })))
        }

        function Xk(kk, mk) {
          let {
            Nj: Gk,
            blockMetadata: hk,
            worldGenerator: ck,
            seed: Hk,
            biomeOpts: Jk
          } = mk;
          if (0 === kk.length) throw new Error("buildCustomBiomes requires at least one custom biome");
          return kk.map((kk => {
            const mk = new Qk.n(Gk, hk, ck, Hk, Jk, kk),
              dk = kk.rG.map((kk => ({
                stoneId: (0, xk.C)(kk.blockName, hk),
                frequency: kk.frequency
              })));
            return {
              biome: mk,
              frequency: kk.frequency,
              altBiome: null,
              ...jk(dk)
            }
          }))
        }
      },
      66165: (kk, mk, Gk) => {
        Gk.d(mk, {
          e: () => gk
        });
        var Qk = Gk(66156),
          hk = Gk(66134),
          ck = Gk(2161),
          xk = Gk.n(ck),
          Hk = Gk(745),
          Jk = Gk(66110),
          dk = Gk.n(Jk),
          Zk = Gk(43300),
          jk = Gk(66172),
          Mk = Gk(66181),
          nk = Gk(66185);

        function ek(kk, mk, Gk) {
          const Qk = new Mk.b;
          for (const hk of Gk) {
            const kk = Qk.get(hk.chunkX, hk.chunkY, hk.chunkZ);
            if (!(0, Hk.F)(kk)) throw new Error(`Duplicate chunk at ${hk.chunkX}, ${hk.chunkY}, ${hk.chunkZ}`);
            Qk.set(hk.chunkX, hk.chunkY, hk.chunkZ, hk.rle)
          }
          return new jk.b(kk, {
            x: 0,
            y: 0,
            z: 0
          }, mk, Qk)
        }
        const Xk = {
            platformStone: ek("platformStone", {
              x: 41,
              y: 14,
              z: 41
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, nk.d)("EAABgQEHHAGBARcAAR8HAAEf1wcAAYEBBxwBgQEXAAGBAQIcASIDHAEiAYEBFwABHwcAAR+1BwADgQEHHAOBARMAA4EBBxwDgQETAAGIAQKBAQEcAiICHAIiA4EBEwABiAECgQEHAAOBARMAA4EBBwADgQETAAMfBwADHxMAAxwHAAMcEwADHAcAAxwTAAMdBwABHAIdFQABHQcAAh3KBQANgQEHHAiBAQQAAYgBAR0BiAEKgQEHHAiBAQQAAR0IgQEBiAEDgQEHHAiBAQQACIEBAYgBAR0DgQEGHAEiB4EBAR0EAAgfAR0BAAOBAQcAA4EBAx8BHQ8AAx8HAAMfEwADHAcAAxwTAAMcBwACHAEdEwABHQIcBwABHQEcAR0TAAEdARwBHQcAAh0VAAIdsgUAAoEBCwIJHAcCAwACgQELAgkcBwIDAAGIAQGBAQsCCRwHAgMAAoEBCgQBAgkcAQIGBAMAAh8B1QgBlgEBAAGWAQQAAZYBA4EBBwADgQEB1QgBAAGWAQcAAdYICAADHwcAAx8B1ggSAAMcBwADHBMAAxwHAAMdEwADHAcAAR0VAAIdARweAAIdsgUAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBCwQBHwkcAR8GBAMAAR8B1QgBlgEIAAHVCAsAAdUIAZYBCAAB1ggJAAHWCAsAAdYIyAYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBCwQBHwkcAR8GBAMAAR8B1QgBlgEIAAGWAQsAAZYBCQAB1gjeBgABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfCRwBHwYEAwABHwGWAQcAAZYB9gYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBCwQBHwkcAR8GBAMAAR8CAAGWAQQAApYBEAAClgHkBgABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfCBwBIgEfBgQDAAEdAQABlgEYAAKWAeMGAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQcEBR8HHAIiBR8CBAMAAR3/BgABgQEHAhMcAgIDAAGBAQcCExwCAgMAAYEBBwITHAICAwABgQEGBAIfCxwCIgQcAh8BBAMAAR8EAAGWAfoGAAGBAQcCExwCAgMAAYEBBwITHAICAwABgQEHAhMcAgIDAAGBAQYEAR8THAEfAQQDAAEfBAAClgH5BgABgQEHAhMcAgIDAAGIAQcCExwCAgMAAYEBBwITHAICAwABgQEGBAEfARwBIhEcAR8BBAMAAR8BlgEDAAGWAQHVCB8AAdYI2AYAAYgBAYEBBwITHAICAgABHQGBAQcCExwCAgIAAYgBAYEBBwITHAICAgACgQEGBAEfARwCIhAcAR8BBAIAA4EBAZYBAwABlgEYAAMfHQADHB0AARwCHR0AAh3+BQACgQEHAhMcAgICAAKBAQcCExwCAgIAAoEBBwITHAICAgACgQEBAgYfARwCIg8cASICHwIAA4EBHQADHx0AAxwdAAIcAR0dAAEdARweAAId3AUABIEBHBwBHwOBARwcAQABHwKBARwcAgACgQEJHAEiDhwEIgIAA4EBHQADHx0AAxwdAAIcAR0dAAEcAh0dAAId3AUAIBwBAB8cAgABIh0cAwABIhgcAyIBHBIABR/pBgAgHAEAHxwCAAEiHRwDAB0cEQACHwMcAh/oBgAgHAEAHxwCAB4cAwAdHBEAAR8FHAEf6AYAIBwBAAEiHhwCAB4cAwAdHBEAAR8CHAEfAhwBH+gGACAcAQABIh4cAgABIh0cAwAdHBEAAR8FHAEf6AYAIBwBAAEiHhwCAAEiHRwDABUcASIHHBEAAh8DHAIf6AYAIBwBAB8cAgAeHAMABhwCIgwcAiIHHBIABR/pBgAEgQEcHAEfA4EBHBwBAAEfAoEBHBwCAAKBAQQcAiIMHAIiBxwBIgIAA4EBHQADHx0AAxwdAAMcHQABHQIcHQACHQEcHgACHb0FAAKBAQcCExwCAgIAAoEBBwITHAICAgACgQEHAhMcAgICAAKBAQECBh8THAIfAgADgQEdAAMfHQADHB0AAxwdAAEdAhweAAEcAR0eAAIdvQUAAoEBBwITHAICAgACgQEHAhMcAgICAAKBAQcCExwCAgIAAoEBBgQBHwEiEhwBHwEEAgADgQEB1QgBlgEbAAMfAdYIHAADHB0AAxwdAAIdARweAAId3gUAAYEBBwITHAICAwABgQEHAhMcAgIDAAGBAQcCExwCAgMAAYEBBgQBHwIiERwBHwEEAwABHwKWARkAAZYB4wYAAYEBBwITHAICAwABiAEHAhMcAgIDAAGBAQcCExwCAgMAAYEBBgQBHwIiERwBHwEEAwABHwQAAZYB+gYAAYEBBwITHAICAwABHQcCExwCAgMAAYEBBwITHAICAwABgQEGBAIfASIQHAIfAQQDAAEfBAAB1QgBlgEeAAHWCNoGAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABiAEMAgkcBwIDAAGBAQcEBR8EHAEiBBwFHwIEAwABHwQAApYB+QYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBCwQBHwQcASIBHAEiAhwBHwYEAwABHwGWAQUAAZYBFAABlgHgBgA=")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, nk.d)("gBgABIEBAYgBGwAEgQEBHRsABIEBAYgBGwABiAEEgQEcAAEdAx/7BgAEAgKBARoABAIBgQEBiAEaAAQCAoEBGgAEBAKBARwAApYBAh/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR0AAZYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHwABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHAAB1QgCAAEfHAAB1gjdBgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAApYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBHRoABQQBgQEfAAEf+gYABQIBgQEaAAUCAYEBGgAFAgGIARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAHVCAEfHgAB1gjbBgAFAgGBARoABQIBiAEaAAUCAYEBGgAFBAGBAR4AAZYBAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgKBARkABQICgQEZAAUCAYEBAR0ZAAUEAYEBAYgBHQADgQEdAAMfHQADHB0AAxwdAAEcAh0dAAId2gUABQICgQEZAAUCAoEBGQAFAgKBARkABB8BAgKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHQEcHgACHboFAAUcBIEBFwAFHAOBAQEfFwAFHAKBAQEfGAAFHAKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHAIdHQACHboFAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAGHAEiGQAGHJoHAAkcFwAHHAEiGAAGHAEiGQAGHJoHAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAHHBkABhyaBwAJHBcACBwYAAYcASIZAAYcmgcACRwXAAgcGAAGHAEiGQADHAIiARyaBwAFHASBARcABRwDgQEBHxcABRwCgQEBHxgAASIBHAIiARwCgQEdAAKBAQGIAR0AAx8dAAMcHQABHQIcHQACHQEcHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAQfAQICgQEdAAOBAR0AAx8dAAMcHQABHQIcHgABHAEdHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAUEAoEBHQADgQEdAAMfHQADHB0AAh0BHB4AAh35BQAFAgEdGgAFAgGIARoABQIBgQEaAAUEAYEBHgAB1QgBHx4AAdYI2wYABQIBiAEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBARoAApYBAwABHfoGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBGgAB1QgBlgEDAAEfGgAB1gjfBgA=")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, nk.d)("AwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwCIgEcAR8GBAMAAR8BlgEHAAGWAQ4AAZYB5wYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBCwQBHwYcAiIBHAEfBgQDAAEfAdUIAZYBBQABlgECAAGWAQ0AAZYBBwAB1gjeBgABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwBIgIcAR8GBAMAAR0BlgECAAGWAQYAAZYB9AYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYgBCwQBHwkcAR8GBA0AAZYBAdUICwABlgETAAHWCNQGAAKBAQsCCRwHAgMAAoEBCwIJHAcCAwACgQELAgkcBwIDAAEdAYgBCgQBAgEcASIHHAECBgQGAAKWAQMAAZYBAQAB1QgDgQEHAAOBAQHVCAGWARAAAdYIAx8HAAMfAdYIEgADHAcAAxwTAAMdBwADHBUAAR0HAAMcHQABHAIdHQACHaoFAA2BAQccCIEBBAAHgQEBiAEFgQEHHAiBAQQABoEBAYgBAR0FgQEHHAiBAQQAAR0BiAELgQECIgUcCIEBBwABHQYfA4EBBwADgQEFHw4AAx8HAAMfEwADHAcAAxwTAAEdAhwHAAMcEwABHQEcAR0HAAIcAR0UAAIdBwABHQEcAR0dAAIdtAUAA4EBBxwDgQETAAOBAQccAoEBAYgBEwADgQECIgIcAiIBHAKBAQEdEwADgQEHAAKBAQGIARMAAYgBAoEBBwADgQETAAMfBwADHxMAAxwHAAMcEwADHAcAAxwTAAIdARwHAAMdFAACHQcAAR3XBQABgQEHHAGBARcAAYEBBBwBIgIcAYEBFwABHwcAAR+3BwABgQEHHAGBARcAAR8HAAEfx78BAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, nk.d)("BQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAA5YBAR/6BgAEAgKBARoABAIBgQEBiAEaAAQCAYEBAR0aAAQEAoEBGwABlgEB1QgBlgECHxwAAdYI3QYABYEBGwAFgQEbAAOBAQGIAQEdGwAEgQEBiAEbAAUf+9YBAA==")
            }]),
            smp2SpawnHub: ek("smp2SpawnHub", {
              x: 64,
              y: 24,
              z: 64
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, nk.d)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, nk.d)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, nk.d)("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AgEAGwQBHwMCDgABlwGxBwABBB8CAQAXBAgCCQABlgEOAASBAQGIAQMcGAABiAECgQEBiAEBHRsABR+bAwAFHxsAAYEBAQABgQEBAAGBARsAAYgBAQABgQEBAAGBAQGIAQEdAYgBGAABHQQAAYEBGgABHQGIAQKBAQEAA4EBGwABgQEfAAWBAYACAAEEHwIBABcECAICAAGWAQUAAZYBAwABlwEKAAGWAQWBAQMcGAAFgQEDHBgAAR8DgQEBHxwAAxwdAAMcHQACHAEdHQACHB4AAhwBHR0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARsAAYEBARwBgQEBHASBARgAAYEBBBwBgQECHBgAAYgBA4EBARwDgQEbAAGBAQQcGwAFgQGAAgACBB4CAgAWBAgCGAAFgQEDHBgABYEBAxwYAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGwAIgQEYAAiBARgACIEBGwAFgQEbAAWBAYACAAIEHgICABYECAIWAAGWAQEABYEBAxwYAAGIAQSBAQMcGAABHwOBAQEfHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHgACHB0AAR0CHB0AAxwdAAMcHQADHBwAAR8DHAEfGwABiAEBHAGBAQEcAYEBGwABgQEBHAGBAQEcBIEBGAABgQEEHAGBAQIcGAAEgQEBHAOBARsAAYEBBBwbAAGIAQSBAYACAAMEDAIGBAsCAwAMBAYAAwQIAhgAAYgBA4EBAYgBAxwYAAEdAYgBA4EBGwAFH5sDAAUfGwABHQEAAYEBAQABgQEbAAGIAQEAAYEBAQAEgQEYAAGBAQQAAYEBGgAEgQEBAAKBAQGIARsAAYgBHwABHQGIAQOBAYACAAcEBQIKBAoCBwAFBAoACgTABwAgBOAHAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, nk.d)("HwIBBB4CAQQBAAQcFQAFHAIAAxwXAAEdAhz8AwAFgQEcAAEcAYEBARwcAAEdA4EBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAUcAgADHBcAAxz8AwAFgQEcAAEcAYEBARwcAAGIAQOBAQEdHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAQcAR0CAAEdAhwXAAIcAR38AwAFgQEbAAWBARsABIEBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEBgIMHwEdAwIBHQIfBQIBBAEAAh0CHBUAAYgBA4EBAR0bAASBAQGIARsABR+bAwAFHxsABYEBGwAFgQEcAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAASBAQGIAYICAB8CAQQGAgEfDAQCAgQEBQIBBBoABIEBAYgBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxwAARwBgQEBHB0AARwBgQEBHB0AARwBgQEBHBwABYEBGwAEgQEBiAEbAAOBAQGIAQEdggIAHwIBBAYCAR8MBAICBAQFAgEEGgAFgQEbAAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHBwAAR8DHAEfGwAFgQEbAAWBARwAARwBgQEBHBwABYEBwgIAHgICBAMCBB8MBAICBAQEAgGBARsAAYgBBIEBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAEdAhweAAIcHQABHQIcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8cAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAAGIAQSBAcICAB4CAgQDAgEfDwQCAgQEBAIBgQENAAGWAQ0AAR0BiAEDgQEbAAGIAQOBAQGIARsABR+bAwAFHxsABIEBAR0bAAWBARsAAYgBBIEBGwABHQGIAQOBAcICAB4CAgQDAgEfDwQCAgkEHQABlgGkBwAeAgIEAwIBHw8EAgIJBMIHAB4CAgQDAgEfDwQCAgkECwABmwG2BwAeAgIEAwIBHw8EAgIJBAwAAZsBBAABlgGwBwAeAgIEAwIBHw8EAgIJBAkAAZYBuAcAHwIBBAMCAR8PBAICCgQHAAGWARYAAZYBogcAHwIBBAMCAR8PBAICCgQdAAGWAaMHAB8CAQQDAgEfDwQCAgoEwQcAHwIBBAMCAR0PBAICCgQPAAIwsAcAHwIBBAMCAR8PBAICCgQPAAIwsAcAHwIBBAMCAR0OBAMCCgQbAAGdAaUHAB4CAgQVAgkEGwABnQEBAAGdAaQHAB4CAgQUAgoEwgcAHgICBAQCCAQGAgwEwgcAHQIDBAMCAR0ZBA4AARkGEwEZGAABGQYAARkYAAEZBgABGRcAAdUQARkGAAEZAdMQFgAB4RACNAQAAjQB3xAYAAY0jgYAHQIDBAMCAR8IBAYCCwQOAAETBgABEwGWAVYAAZ0RCAABmxEWAAGpEQI3BAACNwGnERgABjeOBgAcAgQEAwIBHwgEBgIKBA8AARMGAAETVwAB1RAIAAHTEBYAAeEQAjQEAAI0Ad8QGAAGNI4GABsCBQQIAgQEBgIJBAUAAxwBHQGIAQOBAQMAARMGAAETEAABiAEDgQEBiAEbAAUfIgABnREIAAGbERYAAakRAjcEAAI3AacRGAAGN7ECAAUfGwABgQEBAAGBAQEAAR0YAASBAQEAAYEBAQABgQEaAAGBAQQAAYEBGAABiAEBHQGIAQEABIEBHAABiAEbAAOBAQGIAQEdmwIAGwIFBAgCEwQFAAMcBYEBAwABGQYTARkNAAMcBYEBAwABGQYAARkQAAEfA4EBAR8DAAEZBgABGREAAxwDAAHVEAEZBgABGQHTEBAAAxwDAAHhEAI0BAACNAHfEBAAAxwFAAY0EgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8bAAGBAQEcAYEBARwBgQEYAASBAQEcAYEBARwBgQEYAAIcAYEBBBwBgQEYAAOBAQEcBIEBGAAEHAGBARsABIEBAYgBmwIAGwIFBAgCEwQFAAMcBYEBBAABlgELAAGWAQcAAxwFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGAAIgQEYAAiBARgACIEBGAAFgQEbAAWBAZsCABoCBgQIAhIEBgADHASBAQGIAREAAZYBBgADHAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAhwBHR0AAhweAAIcAR0dAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARgABIEBARwBgQEBHAGBARgAAhwBgQEEHAGBARgAA4EBARwDgQEBiAEYAAQcAYEBGwAFgQGbAgAYAggECAIQBAgAAxwBiAECgQEBiAEBHRsABIEBAYgBGwAFH5sDAAUfGwABgQEBAAGBAQEAAYEBGAAEgQEBAAGBAQEAAYEBGgABgQEEAAGIARgAAR0BiAEBgQEBAAKBAQGIAQEdHAABgQEbAAWBAZsCAAoCBAQGAhYEBAAGBAgAAZwBCAABlgG6BwAgBBsAAZwBxAcA")
            }])
          },
          Uk = [];
        class gk {
          constructor(kk, mk) {
            this.Nj = mk, this.chunkToFixedPointPrefabs = void 0;
            const Gk = {},
              Qk = mk + pk;
            for (const {
                pG: hk,
                x: ck,
                y: xk,
                z: Hk
              }
              of kk) {
              const kk = Xk[hk];
              if (void 0 === kk) throw new Error(`Fixed-point prefab "${hk}" has not been inlined into the build using the BloxdSchematicInliner tool.`);
              const {
                dimensions: Jk
              } = kk, dk = Jk.x, Zk = Jk.y, jk = Jk.z, Mk = ck - (dk >> 1), nk = Hk - (jk >> 1), ek = Mk + dk - 1, Uk = nk + jk - 1, gk = {
                schematic: kk,
                bottomLeftX: Mk,
                bottomLeftZ: nk,
                floorY: xk,
                ceilingY: xk + Zk - 1,
                topRightX: ek,
                topRightZ: Uk
              }, lk = Mk - Qk, pk = ek + Qk, qk = nk - Qk, Ck = Uk + Qk, Rk = Math.floor(lk / mk) * mk, Pk = Math.floor(qk / mk) * mk;
              for (let Qk = Rk; Qk <= pk; Qk += mk)
                for (let kk = Pk; kk <= Ck; kk += mk) {
                  const mk = this.getKeyForChunk(Qk, kk);
                  Gk[mk] ??= [], Gk[mk].push(gk)
                }
            }
            this.chunkToFixedPointPrefabs = Gk
          }
          fixedPointPrefabsForChunk(kk, mk) {
            var Gk;
            return null !== (Gk = this.chunkToFixedPointPrefabs[this.getKeyForChunk(kk, mk)]) && void 0 !== Gk ? Gk : Uk
          }
          getFixedPointPrefabInfoForChunk(kk, mk) {
            const Gk = this.getKeyForChunk(kk, mk),
              ck = this.chunkToFixedPointPrefabs[Gk];
            if (void 0 === ck) return {
              decodedFixedPointPrefabsForChunk: [],
              nearestFixedPrefabInfoForChunk: null
            };
            const xk = [];
            for (const Qk of ck) {
              const {
                schematic: kk,
                bottomLeftX: mk,
                bottomLeftZ: Gk,
                floorY: hk,
                ceilingY: ck,
                topRightX: Hk,
                topRightZ: Jk
              } = Qk, dk = this.getDecodedPrefabSchematic(kk);
              xk.push({
                decodedPrefabSchematic: dk,
                bottomLeftX: mk,
                bottomLeftZ: Gk,
                floorY: hk,
                ceilingY: ck,
                topRightX: Hk,
                topRightZ: Jk
              })
            }
            const Hk = new lk(ck);
            return {
              decodedFixedPointPrefabsForChunk: xk,
              nearestFixedPrefabInfoForChunk: hk.r.create(this.Nj, [kk, mk], Qk.j.NumFields, Hk)
            }
          }
          static smoothHeightmapForFixedPointPrefab(kk, mk, Gk, hk) {
            if (null === hk) return null;
            const ck = hk.getOrGenerate(kk, mk, Qk.j.DistanceToNearestFixedPrefab);
            if (ck > pk) return null;
            let xk = ck / pk;
            xk *= xk;
            const Hk = hk.getOrGenerate(kk, mk, Qk.j.HeightOfNearestFixedPrefab);
            return Math.floor(Gk * xk + (1 - xk) * Hk)
          }
          static isNearFixedPointPrefab(kk, mk, Gk) {
            if (null === Gk) return !1;
            return Gk.getOrGenerate(kk, mk, Qk.j.DistanceToNearestFixedPrefab) <= pk
          }
          static isWithinFixedPointPrefab(kk, mk, Gk) {
            if (null === Gk) return !1;
            return 0 === Gk.getOrGenerate(kk, mk, Qk.j.DistanceToNearestFixedPrefab)
          }
          static getBlockFromFixedPointPrefab(kk, mk, Gk, Qk) {
            const {
              bottomLeftX: hk,
              bottomLeftZ: ck,
              floorY: xk,
              ceilingY: Hk,
              topRightX: Jk,
              topRightZ: dk
            } = Qk;
            if (kk < hk || Jk < kk || mk < xk || Hk < mk || Gk < ck || dk < Gk) return 0;
            const Zk = kk - hk,
              jk = mk - xk,
              Mk = Gk - ck;
            return Qk.decodedPrefabSchematic.get(Zk, jk, Mk)
          }
          getKeyForChunk(kk, mk) {
            return `${kk}|${mk}`
          }
          getDecodedPrefabSchematic(kk) {
            const mk = kk.name,
              Gk = gk.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.get(mk);
            if (!(0, Hk.F)(Gk)) return Gk;
            const {
              dimensions: Qk
            } = kk, hk = dk()(new Uint16Array(Qk.x * Qk.y * Qk.z), [Qk.x, Qk.y, Qk.z]);
            for (let ck = 0; ck < Qk.x; ck += Hk.x)
              for (let mk = 0; mk < Qk.y; mk += Hk.x)
                for (let Gk = 0; Gk < Qk.z; Gk += Hk.x) {
                  const xk = dk()(new Uint16Array(Hk.x * Hk.x * Hk.x), [Hk.x, Hk.x, Hk.x]),
                    Jk = kk.getRLEChunk((0, Hk.N)(ck), (0, Hk.N)(mk), (0, Hk.N)(Gk));
                  Zk.decode(Jk, xk.data);
                  const jk = Math.min(Hk.x, Qk.x - ck),
                    Mk = Math.min(Hk.x, Qk.y - mk),
                    nk = Math.min(Hk.x, Qk.z - Gk);
                  for (let kk = 0; kk < jk; kk++)
                    for (let Qk = 0; Qk < Mk; Qk++)
                      for (let Hk = 0; Hk < nk; Hk++) {
                        const Jk = xk.get(kk, Qk, Hk),
                          dk = ck + kk,
                          Zk = mk + Qk,
                          jk = Gk + Hk;
                        hk.set(dk, Zk, jk, Jk)
                      }
                }
            return gk.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.set(mk, hk), hk
          }
        }
        gk.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE = new(xk())({
          max: 100,
          ttl: 6e4,
          updateAgeOnGet: !0
        });
        class lk {
          constructor(kk) {
            this.fixedPointPrefabsForChunk = kk
          }
          generateAndSet(kk, mk, Gk) {
            let hk = pk + 1,
              ck = 0;
            for (const Qk of this.fixedPointPrefabsForChunk) {
              const {
                bottomLeftX: Gk,
                bottomLeftZ: xk,
                topRightX: Hk,
                topRightZ: Jk
              } = Qk, dk = Math.max(Gk - kk, 0, kk - Hk) + Math.max(xk - mk, 0, mk - Jk);
              dk < hk && (hk = dk, ck = Qk.floorY)
            }
            Gk.set(kk, mk, Qk.j.DistanceToNearestFixedPrefab, hk), Gk.set(kk, mk, Qk.j.HeightOfNearestFixedPrefab, ck)
          }
        }
        const pk = 12
      },
      66196: (kk, mk, Gk) => {
        Gk.d(mk, {
          e: () => xk
        });
        var Qk = Gk(66134),
          hk = Gk(66200),
          ck = Gk(3938);
        class xk {
          constructor(kk, mk, Gk, Qk, xk, Hk, Jk, dk, Zk, jk, Mk, nk, ek, Xk) {
            let {
              cactusChance: Uk,
              maxCactusHeight: gk
            } = ek;
            this.columnRandom = new ck.f(""), this.flowerPatchRandom = new ck.f(""), this.cactusRandom = new ck.f(""), this.blockMetadata = void 0, this.seed = void 0, this.grassChance = void 0, this.tallGrassChance = void 0, this.cornChance = void 0, this.spectralGrassChance = void 0, this.pineGrassChance = void 0, this.pineFernChance = void 0, this.jungleTallGrassChance = void 0, this.catnipChance = void 0, this.autumnFernChance = void 0, this.cactusChance = void 0, this.maxCactusHeight = void 0, this.doFlowerGen = void 0, this.flowerInfos = void 0, this.totalFlowerPatchChance = void 0, this.flowerPatchPointGen = void 0, this.Nj = void 0, this.maxPatchRadius = void 0, this.grassId = void 0, this.tallGrassId = void 0, this.tallGrassTopId = void 0, this.cornSeedsId = void 0, this.cornPlantId = void 0, this.spectralGrassId = void 0, this.pineGrassId = void 0, this.pineFernId = void 0, this.jungleTallGrassId = void 0, this.jungleTallGrassTopId = void 0, this.catnipId = void 0, this.autumnFernId = void 0, this.cactusId = void 0, this.fatCactusId = void 0, this.blockMetadata = kk, this.seed = Gk, this.grassChance = Qk, this.tallGrassChance = xk, this.cornChance = Hk, this.spectralGrassChance = Jk, this.pineGrassChance = dk, this.pineFernChance = Zk, this.jungleTallGrassChance = jk, this.catnipChance = Mk, this.autumnFernChance = nk, this.cactusChance = Uk, this.maxCactusHeight = gk, this.Nj = mk, this.flowerInfos = [{
              flower: "Dandelion",
              patchChance: Xk.dandelionChance,
              insidePatchSpawnChance: Xk.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Xk.defaultFlowerPatchRadius
            }, {
              flower: "Poppy",
              patchChance: Xk.poppyChance,
              insidePatchSpawnChance: Xk.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Xk.defaultFlowerPatchRadius
            }, {
              flower: "Forget-me-not",
              patchChance: Xk.forgetMeNotChance,
              insidePatchSpawnChance: Xk.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Xk.defaultFlowerPatchRadius
            }, {
              flower: "Red Tulip",
              patchChance: Xk.redTulipChance,
              insidePatchSpawnChance: Xk.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Xk.defaultFlowerPatchRadius
            }, {
              flower: "Pink Tulip",
              patchChance: Xk.pinkTulipChance,
              insidePatchSpawnChance: Xk.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Xk.defaultFlowerPatchRadius
            }, {
              flower: "White Tulip",
              patchChance: Xk.whiteTulipChance,
              insidePatchSpawnChance: Xk.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Xk.defaultFlowerPatchRadius
            }, {
              flower: "Orange Tulip",
              patchChance: Xk.orangeTulipChance,
              insidePatchSpawnChance: Xk.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Xk.defaultFlowerPatchRadius
            }, {
              flower: "Daisy",
              patchChance: Xk.daisyChance,
              insidePatchSpawnChance: Xk.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Xk.defaultFlowerPatchRadius
            }, {
              flower: "Allium",
              patchChance: Xk.alliumChance,
              insidePatchSpawnChance: Xk.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Xk.defaultFlowerPatchRadius
            }, {
              flower: "Shadow Rose",
              patchChance: Xk.shadowRoseChance,
              insidePatchSpawnChance: Xk.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Xk.defaultFlowerPatchRadius
            }, {
              flower: "Bluebell",
              patchChance: Xk.bluebellChance,
              insidePatchSpawnChance: .85,
              patchRadius: 8
            }, {
              flower: "Fallen Maple Leaves",
              patchChance: Xk.fallenMapleLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fallen Cherry Leaves",
              patchChance: Xk.fallenCherryLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Melon",
              patchChance: Xk.melonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Watermelon",
              patchChance: Xk.watermelonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Pumpkin",
              patchChance: Xk.pumpkinChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Rice|FreshlyGrown",
              patchChance: Xk.riceChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cranberries_stage2",
              patchChance: Xk.cranberryChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Red Mushroom",
              patchChance: Xk.redMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Brown Mushroom",
              patchChance: Xk.brownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Red Mushroom",
              patchChance: Xk.fatRedMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Brown Mushroom",
              patchChance: Xk.fatBrownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cotton_stage3",
              patchChance: Xk.cottonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 3
            }, {
              flower: "Chili Pepper Plant|FreshlyGrown",
              patchChance: Xk.chiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Chili Pepper Plant|Lava|FreshlyGrown",
              patchChance: Xk.lavaChiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Fallen Pine Cone",
              patchChance: Xk.fallenPineConeChance,
              insidePatchSpawnChance: .4,
              patchRadius: 3
            }], this.maxPatchRadius = 0;
            for (const {
                patchRadius: hk
              }
              of this.flowerInfos) this.maxPatchRadius = Math.max(this.maxPatchRadius, hk);
            this.totalFlowerPatchChance = 0;
            for (const {
                patchChance: hk
              }
              of this.flowerInfos) this.totalFlowerPatchChance += hk;
            this.doFlowerGen = null !== Xk.flowerPatchDistApart, this.doFlowerGen && (this.flowerPatchPointGen = new hk.c("flwrPtch", Xk.flowerPatchDistApart, !1, !0, Gk, 4, mk)), this.grassId = kk.Grass.id, this.tallGrassId = kk["Tall Grass"].id, this.tallGrassTopId = kk["Tall Grass|Top"].id, this.cornSeedsId = kk["Corn Seeds|FreshlyGrown"].id, this.cornPlantId = kk["Corn Plant|FreshlyGrown"].id, this.spectralGrassId = kk["Spectral Grass"].id, this.pineGrassId = kk["Pine Grass"].id, this.pineFernId = kk["Pine Fern"].id, this.jungleTallGrassId = kk["Jungle Tall Grass"].id, this.jungleTallGrassTopId = kk["Jungle Tall Grass|Top"].id, this.catnipId = kk.Catnip.id, this.autumnFernId = kk["Autumn Fern"].id, this.cactusId = kk.Cactus.id, this.fatCactusId = kk["Fat Cactus"].id
          }
          addBiomeFloraToColumn(kk, mk, Gk, hk, ck, xk, Hk) {
            if (Hk + 3 >= ck && Hk + 1 < ck + this.Nj) {
              const Jk = this.columnRandom;
              Jk.reseed(`${hk}${xk}${this.seed}flora`);
              const dk = Jk.next();
              if (dk < this.grassChance) {
                const Qk = Hk + 1 - ck;
                0 <= Qk && Qk < this.Nj && kk.set(hk - mk, Qk, xk - Gk, this.grassId)
              } else {
                if (dk < this.grassChance + this.tallGrassChance) {
                  {
                    const Qk = Hk + 1 - ck;
                    0 <= Qk && Qk < this.Nj && kk.set(hk - mk, Qk, xk - Gk, this.tallGrassId)
                  } {
                    const Qk = Hk + 2 - ck;
                    0 <= Qk && Qk < this.Nj && kk.set(hk - mk, Qk, xk - Gk, this.tallGrassTopId)
                  }
                  return
                }
                if (dk < this.grassChance + this.tallGrassChance + this.cornChance) {
                  {
                    const Qk = Hk + 1 - ck;
                    0 <= Qk && Qk < this.Nj && kk.set(hk - mk, Qk, xk - Gk, this.cornSeedsId)
                  } {
                    const Qk = Hk + 2 - ck;
                    0 <= Qk && Qk < this.Nj && kk.set(hk - mk, Qk, xk - Gk, this.cornPlantId)
                  } {
                    const Qk = Hk + 3 - ck;
                    0 <= Qk && Qk < this.Nj && kk.set(hk - mk, Qk, xk - Gk, this.cornPlantId)
                  }
                  return
                }
                if (dk < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance) {
                  const Qk = Hk + 1 - ck;
                  0 <= Qk && Qk < this.Nj && kk.set(hk - mk, Qk, xk - Gk, this.spectralGrassId)
                } else if (dk < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance) {
                  const Qk = Hk + 1 - ck;
                  0 <= Qk && Qk < this.Nj && kk.set(hk - mk, Qk, xk - Gk, this.pineGrassId)
                } else if (dk < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance) {
                  const Qk = Hk + 1 - ck;
                  0 <= Qk && Qk < this.Nj && kk.set(hk - mk, Qk, xk - Gk, this.pineFernId)
                } else {
                  if (dk < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance) {
                    {
                      const Qk = Hk + 1 - ck;
                      0 <= Qk && Qk < this.Nj && kk.set(hk - mk, Qk, xk - Gk, this.jungleTallGrassId)
                    } {
                      const Qk = Hk + 2 - ck;
                      0 <= Qk && Qk < this.Nj && kk.set(hk - mk, Qk, xk - Gk, this.jungleTallGrassTopId)
                    }
                    return
                  }
                  if (dk < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance) {
                    const Qk = Hk + 1 - ck;
                    0 <= Qk && Qk < this.Nj && kk.set(hk - mk, Qk, xk - Gk, this.catnipId)
                  } else if (dk < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance + this.autumnFernChance) {
                    const Qk = Hk + 1 - ck;
                    0 <= Qk && Qk < this.Nj && kk.set(hk - mk, Qk, xk - Gk, this.autumnFernId)
                  }
                }
              }
              if (this.doFlowerGen && this.totalFlowerPatchChance > 0 && Hk + 1 >= ck) {
                const dk = this.flowerPatchPointGen.getClosestPoint(hk, xk),
                  Zk = (0, Qk.G)(dk, hk, xk);
                if (Zk < this.maxPatchRadius) {
                  const Qk = this.flowerPatchRandom;
                  Qk.reseed(`${dk[0]}${dk[1]}${this.seed}flowerpatch`);
                  const jk = Math.floor(Qk.next() * this.totalFlowerPatchChance);
                  let Mk = 0,
                    nk = 0;
                  for (; Mk <= jk;) Mk += this.flowerInfos[nk].patchChance, nk++;
                  const ek = this.flowerInfos[nk - 1];
                  if (Zk < ek.patchRadius && Jk.next() < ek.insidePatchSpawnChance) {
                    const Qk = ek.flower;
                    kk.set(hk - mk, Hk + 1 - ck, xk - Gk, this.blockMetadata[Qk].id)
                  }
                }
              }
            }
            if (0 !== this.cactusChance) {
              const Qk = this.cactusRandom;
              Qk.reseed(`${hk}${xk}${this.seed}cactus`);
              const Jk = Qk.next();
              if (Jk < this.cactusChance) {
                const dk = Math.floor(Qk.next() * (this.maxCactusHeight - 1)) + 1,
                  Zk = Math.min(Hk + dk + 1, ck + this.Nj),
                  jk = Jk < this.cactusChance * (2 / 3);
                for (let Qk = Math.max(Hk + 1, ck); Qk < Zk; Qk++) kk.set(hk - mk, Qk - ck, xk - Gk, jk ? this.fatCactusId : this.cactusId)
              }
            }
          }
        }
      },
      66130: (kk, mk, Gk) => {
        Gk.d(mk, {
          e: () => dk,
          h: () => Jk,
          l: () => Hk
        });
        var Qk = Gk(66134),
          hk = Gk(66156),
          ck = Gk(66142),
          xk = Gk(66165);

        function Hk(kk) {
          return new Qk.k([{
            amplitude: 11,
            frequency: 1 / 4e3
          }, {
            amplitude: 4,
            frequency: .001
          }], `${kk}GlobalHeightmapOffset`)
        }
        class Jk {
          constructor(kk) {
            this.globalHeightmap = kk
          }
          getNoWaterHeightmapVal(kk, mk, Gk) {
            const Qk = kk,
              hk = mk;
            let ck = 0;
            for (const {
                biome: Hk,
                weight: Jk
              }
              of Gk) ck += Hk.getHeightmapVal(Qk, hk) * Jk;
            const xk = this.globalHeightmap.getOctaves(Qk, hk);
            return Math.floor(ck) + Math.floor(xk)
          }
        }
        class dk {
          constructor(kk, mk, Gk, Qk, hk) {
            this.closestBiomesForChunk = kk, this.nearestFixedPrefabInfoForChunk = mk, this.noWaterHeightmapGenerator = Gk, this.heightmapPerturb = Qk, this.waterBodyGenerator = hk
          }
          generateAndSet(kk, mk, Gk) {
            const Qk = this.closestBiomesForChunk.getOrGenerate(kk, mk),
              hk = Math.floor(this.heightmapPerturb.getOctaves(kk, mk)),
              xk = Math.floor(this.heightmapPerturb.getOctaves(kk + 200, mk + 778)),
              Hk = this.waterBodyGenerator.columnMayHaveScatteredLakes(Qk, kk, mk),
              Jk = this.getWithWaterHeightmapVal(kk + hk, mk + xk, Qk, Hk);
            let {
              groundHeight: dk,
              waterHeight: Zk,
              cavesAllowedBelowY: jk,
              isLake: Mk
            } = Jk;
            const nk = Qk[0].biome.carveGround(kk, mk, dk);
            null !== nk && (dk = nk, Zk = ck.q, jk = nk - ck.f, Mk = 0), this.setHeightmapValuesWithFixedPrefabSmoothing(kk, mk, hk, xk, Gk, dk, Zk, jk, Mk)
          }
          getWithWaterHeightmapVal(kk, mk, Gk, Qk) {
            const hk = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(kk, mk, Gk),
              {
                distFromWater: xk,
                waterRadius: Hk,
                waterHeight: Jk,
                waterbedHeight: dk,
                isLake: Zk,
                needOutsideWaterDist: jk
              } = this.waterBodyGenerator.getInfoNeededForWaterGen(kk, mk, Qk);
            let Mk = 0,
              nk = ck.q,
              ek = ck.j,
              Xk = 0;
            const Uk = Hk + jk;
            if (xk <= Uk) {
              const kk = Hk + 4,
                mk = Jk + 2;
              if (xk <= Hk) {
                let kk = xk / Hk;
                Zk ? (kk *= kk * kk, Mk = Math.floor(dk + (Jk - dk) * kk - 2)) : (kk *= kk, Mk = Math.floor(dk + (Jk - dk) * kk)), nk = Jk, Xk = Zk ? 1 : 0;
                const mk = Gk[0].biome.waterKept;
                mk < 1 && (nk = dk + Math.floor((Jk - dk) * mk), Mk >= nk && (nk = ck.q, Xk = ck.g))
              } else if (xk <= kk) {
                const Gk = (xk - Hk) / (kk - Hk);
                Mk = Jk + Math.ceil((mk - Jk) * Gk)
              } else {
                const Gk = (xk - kk) / (Uk - kk);
                Mk = mk + Math.ceil((hk - mk) * Gk)
              }
              ek = Mk - ck.f
            } else Mk = hk;
            return {
              groundHeight: Mk,
              waterHeight: nk,
              cavesAllowedBelowY: ek,
              isLake: Xk
            }
          }
          setHeightmapValuesWithFixedPrefabSmoothing(kk, mk, Gk, Qk, Hk, Jk, dk, Zk, jk) {
            const Mk = xk.e.smoothHeightmapForFixedPointPrefab(Math.round(kk + Gk / 4), Math.round(mk + Qk / 4), Jk, this.nearestFixedPrefabInfoForChunk);
            null !== Mk && dk > (Jk = Mk) && (dk = ck.q, jk = 0), Hk.set(kk, mk, hk.g.GroundHeight, Jk), Hk.set(kk, mk, hk.g.WaterHeight, dk), Hk.set(kk, mk, hk.g.CavesAllowedBelowY, Zk), Hk.set(kk, mk, hk.g.IsLake, jk), this.shouldCurtailCave(kk, mk, null !== Mk) && Hk.set(kk, mk, hk.g.CavesAllowedBelowY, Jk - ck.f)
          }
          shouldCurtailCave(kk, mk, Gk) {
            if (Gk) return !0;
            const Qk = Math.max(Math.abs(kk), Math.abs(mk));
            if (Qk < 50) return !0;
            const hk = Math.min(Math.abs((kk - 300) % 1e3), 1e3 - Math.abs((kk - 300) % 1e3)),
              ck = Math.min(Math.abs((mk - 300) % 1e3), 1e3 - Math.abs((mk - 300) % 1e3));
            return Qk > 1e4 && Math.max(hk, ck) < 50
          }
        }
      },
      66200: (kk, mk, Gk) => {
        Gk.d(mk, {
          c: () => Zk
        });
        var Qk = Gk(66134),
          hk = Gk(66209),
          ck = Gk.n(hk),
          xk = Gk(3938),
          Hk = Gk(66256),
          Jk = Gk(66151);
        const dk = new Hk.c("point cells", 500, 6e4);
        class Zk {
          constructor(kk, mk, Gk, Qk, hk, ck, xk) {
            let Hk = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              Zk = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              jk = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : void 0;
            if (this.name = kk, this.seed = hk, this.minDist = void 0, this.variableDensitySettings = void 0, this.gridSize = void 0, this.cachedCells = dk.partition(), this._tempCellCoord = [0, 0], this.useIsPoint = void 0, this.useKthClosestPoint = void 0, this.useJitteredGrid = void 0, this.customCellGap = void 0, this.mostRecentlyAccessedCell = null, this.backend = (0, Jk._)(), console.assert(Number.isInteger(mk)), this.minDist = mk, this.variableDensitySettings = Hk, this.customCellGap = jk, this.useJitteredGrid = Zk, this.gridSize = Math.floor(Math.sqrt(ck * Math.pow(mk, 2))), Zk) {
              const kk = this.gridSize % mk;
              0 !== kk && (this.gridSize += mk - kk)
            } else {
              const kk = this.gridSize % xk;
              0 !== kk && (this.gridSize += xk - kk)
            }
            this.useIsPoint = Gk, this.useKthClosestPoint = Qk
          }
          assertReachableFromChunkCentre(kk, mk) {
            const Gk = kk / 2 + mk - 1;
            if (this.gridSize < Gk) throw new Error(`PointsGenerator "${this.name}" has gridSize=${this.gridSize} but needs >= ${Gk} (chunkSize=${kk}, halfBox=${mk}). Points near chunk edges would be missed.`)
          }
          isPoint(kk, mk) {
            const Gk = this.getCellCoordFromGlobalCoord(kk, mk),
              {
                pointsSet: Qk
              } = this.getCell(Gk[0], Gk[1]);
            return !!Qk.has((0, Hk.g)(kk, mk))
          }
          getClosestPoint(kk, mk) {
            const Gk = this.getCellCoordFromGlobalCoord(kk, mk),
              hk = this.getCell(Gk[0], Gk[1]),
              ck = this._getPointsSurroundingCell(Gk, hk);
            let xk = [0, 0],
              Hk = 1e4;
            for (const Jk of ck) {
              const Gk = (0, Qk.J)(Jk, kk, mk);
              Gk < Hk && (xk = Jk, Hk = Gk)
            }
            return xk
          }
          getKClosestPointsWithWeights(kk, mk, Gk) {
            const Qk = this.getCellCoordFromGlobalCoord(kk, mk),
              hk = this.getCell(Qk[0], Qk[1]);
            return this._getPointsSurroundingCell(Qk, hk), this._getClosestPointsForGeneratedCell(hk, kk, mk, Gk)
          }
          getPointsAroundPoint(kk, mk) {
            const Gk = this.getCellCoordFromGlobalCoord(kk, mk),
              Qk = this.getCell(Gk[0], Gk[1]);
            return this._getPointsSurroundingCell(Gk, Qk)
          }
          _getPointsSurroundingCell(kk, mk) {
            if (!mk.surroundingPoints) {
              const ck = [...mk.points];
              for (let mk = kk[0] - 1; mk <= kk[0] + 1; mk++)
                for (let xk = kk[1] - 1; xk <= kk[1] + 1; xk++) Qk = mk, hk = xk, ((Gk = kk)[0] !== Qk || Gk[1] !== hk) && ck.push(...this.getCell(mk, xk).points);
              mk.surroundingPoints = ck
            }
            var Gk, Qk, hk;
            return mk.surroundingPoints
          }
          _getClosestPointsForGeneratedCell(kk, mk, Gk, hk) {
            let ck = [0, 0],
              xk = 1e5;
            for (const dk of kk.surroundingPoints) {
              const kk = (0, Qk.J)(dk, mk, Gk);
              kk < xk && (ck = dk, xk = kk)
            }
            const Hk = [{
              pt: ck,
              distDiffFromFirstPt: 0,
              weight: 0
            }];
            let Jk = hk;
            for (let dk = 0; dk < kk.surroundingPoints.length; dk++) {
              const Zk = kk.surroundingPoints[dk];
              if (Zk[0] === ck[0] && Zk[1] === ck[1]) continue;
              const jk = (0, Qk.J)(Zk, mk, Gk) - xk;
              jk < hk && (Hk.push({
                pt: Zk,
                distDiffFromFirstPt: jk,
                weight: 0
              }), Jk += hk - jk)
            }
            for (const Qk of Hk) Qk.weight = (hk - Qk.distDiffFromFirstPt) / Jk;
            return Hk
          }
          getCellCoordFromGlobalCoord(kk, mk) {
            return this._tempCellCoord[0] = Math.floor(kk / this.gridSize), this._tempCellCoord[1] = Math.floor(mk / this.gridSize), this._tempCellCoord
          }
          getCell(kk, mk) {
            if (this.mostRecentlyAccessedCell && this.mostRecentlyAccessedCell.coord[0] === kk && this.mostRecentlyAccessedCell.coord[1] === mk) return this.mostRecentlyAccessedCell;
            const Gk = this.cachedCells.get(kk, mk);
            if (Gk) return this.mostRecentlyAccessedCell = Gk, Gk;
            const {
              points: Qk,
              pointsSet: hk
            } = this.generateRandomPointsForCell(kk, mk), ck = {
              coord: [kk, mk],
              points: Qk,
              pointsSet: hk,
              surroundingPoints: null
            };
            return this.cachedCells.set(kk, mk, ck), this.mostRecentlyAccessedCell = ck, ck
          }
          generateRandomPointsForCell(kk, mk) {
            const Gk = kk * this.gridSize,
              Qk = mk * this.gridSize;
            let hk;
            const Jk = this.useJitteredGrid ? null : this.poissonCell(kk, mk, Gk, Qk),
              dk = null === Jk ? null : this.backendPoints(Jk, Gk, Qk);
            if (null !== dk) {
              hk = [];
              for (let kk = 0; kk + 1 < dk.length; kk += 2) hk.push([dk[kk], dk[kk + 1]])
            } else if (null !== Jk) {
              const kk = new xk.f(Jk.seed),
                mk = () => kk.next();
              let Hk;
              const {
                shapeSize: dk,
                variable: Zk
              } = Jk;
              Hk = null === Zk ? new(ck())({
                shape: [dk, dk],
                minDistance: this.minDist,
                maxDistance: this.minDist,
                tries: 40
              }, mk) : new(ck())({
                shape: [dk, dk],
                minDistance: Zk.min,
                maxDistance: Zk.max,
                tries: 10,
                distanceFunction: kk => Zk.Jj(kk[0], kk[1])
              }, mk);
              hk = Hk.fill().map((kk => [Math.floor(Gk + kk[0]), Math.floor(Qk + kk[1])]))
            } else {
              const ck = new xk.f(`${kk}${mk}${this.seed}jitter`);
              hk = [];
              const Hk = Gk + this.gridSize,
                Jk = Qk + this.gridSize;
              for (let kk = Gk; kk < Hk; kk += this.minDist)
                for (let mk = Qk; mk < Jk; mk += this.minDist) {
                  const Gk = kk + Math.floor(ck.next() * this.minDist),
                    Qk = mk + Math.floor(ck.next() * this.minDist);
                  hk.push([Gk, Qk])
                }
            }
            let Zk;
            if (this.useIsPoint) {
              Zk = new Set;
              for (const kk of hk) Zk.add((0, Hk.g)(kk[0], kk[1]))
            }
            return {
              pointsSet: Zk,
              points: this.useKthClosestPoint ? hk : null
            }
          }
          poissonCell(kk, mk, Gk, Qk) {
            const hk = `${kk}${mk}${this.seed}pts`,
              ck = this.gridSize - (this.customCellGap || this.minDist);
            if (null === this.variableDensitySettings) return {
              seed: hk,
              shapeSize: ck,
              variable: null
            };
            const {
              func: xk,
              min: Hk,
              max: Jk
            } = this.variableDensitySettings, dk = Jk - Hk;
            return {
              seed: hk,
              shapeSize: ck,
              variable: {
                min: Hk,
                max: Jk,
                Jj: (kk, mk) => (xk([kk + Gk, mk + Qk]) - Hk) / dk
              }
            }
          }
          backendPoints(kk, mk, Gk) {
            let {
              seed: Qk,
              shapeSize: hk,
              variable: ck
            } = kk;
            const xk = this.backend;
            return null === xk ? null : null === ck ? xk.poissonCell(Qk, mk, Gk, hk, this.minDist) : xk.poissonCellVariable(Qk, mk, Gk, hk, ck.min, ck.max, ck.Jj)
          }
        }
      },
      66272: (kk, mk, Gk) => {
        Gk.r(mk), Gk.d(mk, {
          WorldGenerator: () => MQ
        });
        var Qk = Gk(66134),
          hk = Gk(66200),
          ck = Gk(66156),
          xk = Gk(66142),
          Hk = Gk(43300),
          Jk = Gk(745),
          dk = Gk(3938);
        class Zk {
          constructor(kk, mk, Gk, Qk) {
            this.Nj = kk, this.pointsGenerator = mk, this.seed = Qk, this.tempChunkCoord = [0, 0], this.chunkSearchRadius = void 0, this.chunkSearchRadius = Math.floor(.5 * Gk / this.Nj) + 1
          }
          getChunkCoordFromGlobalCoord(kk, mk) {
            return this.tempChunkCoord[0] = Math.floor(kk / this.Nj), this.tempChunkCoord[1] = Math.floor(mk / this.Nj), this.tempChunkCoord
          }
          getSurroundingFeatures(kk, mk) {
            const Gk = this.getChunkCoordFromGlobalCoord(kk, mk),
              Qk = [];
            for (let hk = Gk[0] - this.chunkSearchRadius; hk <= Gk[0] + this.chunkSearchRadius; hk++)
              for (let kk = Gk[1] - this.chunkSearchRadius; kk <= Gk[1] + this.chunkSearchRadius; kk++) this.pointsGenerator.isPoint(hk, kk) && Qk.push(this.getRandomPointInChunk(hk, kk));
            return Qk
          }
          getRandomPointInChunk(kk, mk) {
            const Gk = kk * this.Nj,
              Qk = mk * this.Nj,
              hk = new dk.f(`${kk}|${mk}|${this.seed}`);
            return [Gk + Math.floor(hk.next() * this.Nj), Qk + Math.floor(hk.next() * this.Nj)]
          }
        }
        var jk = Gk(66256),
          Mk = Gk(66151);
        class nk {
          constructor(kk, mk, Gk, Qk) {
            this.numCaveTypes = kk, this.caveTypeToBlockIds = mk, this.caveTypePrioritization = Gk, this.Nj = Qk
          }
        }
        class ek extends nk {
          constructor(kk, mk, Gk, Qk, hk) {
            super(kk, mk, Gk, Qk), this.data = hk
          }
          getOrGenerate(kk, mk, Gk, Qk) {
            return this.data.getOrGenerate(kk, mk, Gk, Qk)
          }
          viewJustInnerChunk() {
            return new Xk(this.numCaveTypes, this.caveTypeToBlockIds, this.caveTypePrioritization, this.Nj, this.data.viewJustInnerChunk())
          }
        }
        class Xk extends nk {
          constructor(kk, mk, Gk, Qk, hk) {
            super(kk, mk, Gk, Qk), this.data = hk
          }
          getOrGenerate(kk, mk, Gk, Qk) {
            return this.data.get(kk, mk, Gk, Qk)
          }
          int16DataAt(kk, mk) {
            var Gk, Qk, hk;
            return null !== (Gk = null === (Qk = (hk = this.data).int16DataAt) || void 0 === Qk ? void 0 : Qk.call(hk, kk, mk)) && void 0 !== Gk ? Gk : null
          }
        }

        function Uk(kk) {
          const mk = kk.high - kk.low;
          return {
            low: kk.low,
            high: kk.high,
            midpoint: (kk.low + kk.high) / 2,
            width: mk,
            halfWidth: mk / 2
          }
        }
        const gk = new Float64Array(2 * Jk.x * Jk.x);
        class lk {
          constructor(kk, mk, Gk, Qk) {
            this.Nj = mk, this.caveMetadataForChunkCache = void 0, this.native = void 0, this.caveMetadataForChunkCache = new Pk(kk, mk, Gk, Qk), this.native = mk === Jk.x && 16 === this.caveMetadataForChunkCache.numCaveTypes ? (0, Mk.N)(kk) : null
          }
          get nativeCaves() {
            return this.native
          }
          static isInCave(kk, mk, Gk, Qk) {
            for (let hk = 0; hk < Qk.numCaveTypes; hk++) {
              const xk = Qk.getOrGenerate(kk, Gk, hk, ck.d.FloorY),
                Hk = Qk.getOrGenerate(kk, Gk, hk, ck.d.CeilingY);
              if (xk <= mk && mk <= Hk) return !0
            }
            return !1
          }
          static addCavesToChunk(kk, mk, Gk, Qk, hk, Hk) {
            const Jk = new dk.f(`caveBlocks${mk}|${Gk}|${Qk}`);
            for (let dk = mk; dk < mk + Hk.Nj; dk++)
              for (let Zk = Qk; Zk < Qk + Hk.Nj; Zk++) {
                const jk = hk.get(dk, Zk, ck.g.GroundHeight);
                for (const hk of Hk.caveTypePrioritization) {
                  const Mk = Hk.getOrGenerate(dk, Zk, hk, ck.d.FloorY);
                  if (Mk === xk.m) continue;
                  const nk = Hk.getOrGenerate(dk, Zk, hk, ck.d.CeilingY),
                    ek = Math.min(nk + 1, Gk + Hk.Nj, jk + 1),
                    Xk = Hk.caveTypeToBlockIds[hk];
                  for (let hk = Math.max(Mk, Gk); hk < ek; hk++) {
                    const ck = "number" === typeof Xk ? Xk : Xk.sample(Jk);
                    kk.set(dk - mk, hk - Gk, Zk - Qk, ck)
                  }
                }
              }
          }
          getCaveHeightmapVals(kk, mk, Gk) {
            const hk = null === this.native ? null : lk.nativeChunk(this.native, kk, mk, Gk);
            if (null !== hk) return this.getCaveHeightmapValsFromInner(kk, mk, Gk, hk);
            const xk = new qk(this.caveMetadataForChunkCache, Gk, this.Nj),
              {
                numCaveTypes: Hk,
                caveTypeToBlockId: Jk,
                caveTypePrioritization: dk
              } = this.caveMetadataForChunkCache,
              Zk = Qk.e.create(this.Nj, [kk, mk], Hk, ck.d.NumFields, xk);
            return new ek(Hk, Jk, dk, this.Nj, Zk)
          }
          getCaveHeightmapValsFromInner(kk, mk, Gk, hk) {
            const xk = new qk(this.caveMetadataForChunkCache, Gk, this.Nj),
              {
                numCaveTypes: Hk,
                caveTypeToBlockId: Jk,
                caveTypePrioritization: dk
              } = this.caveMetadataForChunkCache,
              Zk = null === this.native ? xk : new pk(this.native, Gk, xk),
              jk = Qk.e.fromInner(hk, this.Nj, [kk, mk], Hk, ck.d.NumFields, Zk);
            return new ek(Hk, Jk, dk, this.Nj, jk)
          }
          static nativeChunk(kk, mk, Gk, Qk) {
            const hk = gk,
              xk = Jk.x * Jk.x;
            let Hk = 0;
            for (let dk = mk; dk < mk + Jk.x; dk++)
              for (let kk = Gk; kk < Gk + Jk.x; kk++) hk[Hk] = Qk.getOrGenerate(dk, kk, ck.g.GroundHeight), hk[xk + Hk] = Qk.getOrGenerate(dk, kk, ck.g.CavesAllowedBelowY), Hk++;
            return kk.chunk(mk, Gk, hk)
          }
        }
        class pk {
          constructor(kk, mk, Gk) {
            this.native = kk, this.heightmapVals = mk, this.js = Gk
          }
          generateAndSet(kk, mk, Gk) {
            const Qk = this.heightmapVals.getOrGenerate(kk, mk, ck.g.GroundHeight),
              hk = this.heightmapVals.getOrGenerate(kk, mk, ck.g.CavesAllowedBelowY),
              xk = this.native.column(kk, mk, Qk, hk);
            if (null !== xk)
              for (let Hk = 0; Hk < 16; Hk++) Gk.set(kk, mk, Hk, ck.d.FloorY, xk[2 * Hk]), Gk.set(kk, mk, Hk, ck.d.CeilingY, xk[2 * Hk + 1]);
            else this.js.generateAndSet(kk, mk, Gk)
          }
        }
        class qk {
          constructor(kk, mk, Gk) {
            if (this.caveMetadataForChunkCache = kk, this.heightmapVals = mk, this.caveGeneratorsPerChunk = [], Gk !== Jk.x) throw new Error(`Cave generation is not supported for chunk sizes other than ${Jk.x}`)
          }
          generateAndSet(kk, mk, Gk) {
            const Qk = (0, Jk.N)(kk),
              hk = (0, Jk.N)(mk);
            this.getOrCreateCaveGeneratorForChunk(Qk, hk).generateAndSet(kk, mk, Gk)
          }
          getOrCreateCaveGeneratorForChunk(kk, mk) {
            return void 0 === this.caveGeneratorsPerChunk[kk] && (this.caveGeneratorsPerChunk[kk] = []), void 0 === this.caveGeneratorsPerChunk[kk][mk] && (this.caveGeneratorsPerChunk[kk][mk] = this.caveMetadataForChunkCache.getOrCreateCaveGeneratorForChunk(kk, mk, this.heightmapVals)), this.caveGeneratorsPerChunk[kk][mk]
          }
        }
        class Ck {
          constructor(kk, mk, Gk, Qk, hk, ck) {
            this.heightmapVals = kk, this.spaghettiCaveMetadataForChunk = mk, this.pitCaveMetadataForChunk = Gk, this.ravineCaveMetadataForChunk = Qk, this.sphereCaveMetadataForChunk = hk, this.numCaveTypes = ck
          }
          generateAndSet(kk, mk, Gk) {
            this.setDefaultCaves(kk, mk, Gk), this.generateAndSetSpaghettiCaves(kk, mk, Gk), this.generateAndSetPitCaves(kk, mk, Gk), this.generateAndSetRavineCaves(kk, mk, Gk), this.generateAndSetSphereCaves(kk, mk, Gk), this.removeCavesNearWater(kk, mk, Gk)
          }
          setDefaultCaves(kk, mk, Gk) {
            for (let Qk = 0; Qk < this.numCaveTypes; Qk++) Gk.set(kk, mk, Qk, ck.d.FloorY, xk.m), Gk.set(kk, mk, Qk, ck.d.CeilingY, xk.m)
          }
          generateAndSetSpaghettiCaves(kk, mk, Gk) {
            for (const Qk of this.spaghettiCaveMetadataForChunk) {
              const hk = Qk.caveEdgeNoiseGenerator.getOctaves(kk, mk);
              if (hk >= Ck.SPAGHETTI_CAVE_EDGE_CUTOFF) continue;
              const Hk = Qk.caveHeightNoiseGenerator.getOctaves(kk, mk);
              if (Hk === xk.d) continue;
              if (!(Qk.caveHeightThreshold.low < Hk && Hk < Qk.caveHeightThreshold.high)) continue;
              let Jk;
              {
                let kk = 1 - Math.abs(Hk - Qk.caveHeightThreshold.midpoint) / Qk.caveHeightThreshold.halfWidth;
                kk = Math.min(Qk.caveHeightPercentageUpperBound, kk), Jk = Qk.caveHeightMax * kk
              }
              hk > 0 && (Jk *= (Ck.SPAGHETTI_CAVE_EDGE_CUTOFF - hk) / Ck.SPAGHETTI_CAVE_EDGE_CUTOFF);
              const dk = Qk.caveXZPerturbNoiseGenerator.getOctaves(kk, mk),
                Zk = Qk.caveXZPerturbNoiseGenerator.getOctaves(kk + 980, mk - 370),
                jk = Qk.caveYPerturbNoiseGenerator.getOctaves(kk + dk, mk + Zk),
                Mk = Math.floor(Qk.caveCentreY + jk - Jk);
              let nk = Math.floor(Qk.caveCentreY + jk + Jk);
              nk + 1 === this.heightmapVals.getOrGenerate(kk, mk, ck.g.GroundHeight) && nk++, Gk.set(kk, mk, Qk.caveType, ck.d.FloorY, Mk), Gk.set(kk, mk, Qk.caveType, ck.d.CeilingY, nk)
            }
          }
          generateAndSetPitCaves(kk, mk, Gk) {
            for (const Qk of this.pitCaveMetadataForChunk) {
              const hk = Qk.pitMinX,
                xk = Qk.pitMaxX,
                Hk = Qk.pitMinZ,
                Jk = Qk.pitMaxZ;
              if (kk < Qk.reachMinX || kk > Qk.reachMaxX || mk < Qk.reachMinZ || mk > Qk.reachMaxZ) continue;
              const dk = kk + Qk.pitXZPerturbNoiseGenerator.getOctaves(kk, mk),
                Zk = mk + Qk.pitXZPerturbNoiseGenerator.getOctaves(kk + 430, mk - 330);
              if (dk < hk || dk > xk || Zk < Hk || Zk > Jk) continue;
              const jk = null === Qk.pitHeightPerturbNoiseGenerator,
                Mk = Qk.pitFloorYPerturbNoiseGenerator.getOctaves(kk, mk),
                nk = jk ? 0 : Qk.pitHeightPerturbNoiseGenerator.getOctaves(kk, mk);
              let ek = Qk.pitFloorY + Mk,
                Xk = Qk.pitFloorY + Qk.pitHeight + nk;
              const Uk = 4,
                gk = Math.min(dk - hk, xk - dk),
                lk = Math.min(Zk - Hk, Jk - Zk),
                pk = Math.min(gk, lk);
              if (pk < Uk) {
                const Gk = 1 - pk / Uk;
                ek += (5 + Qk.pitMidpointYPerturbNoiseGenerator.getOctaves(kk, mk)) * Gk, jk || (Xk -= (Xk - ek) * Gk)
              }
              ek = Math.floor(ek), Xk = Math.floor(Xk), (jk || Xk + 1 === this.heightmapVals.getOrGenerate(kk, mk, ck.g.GroundHeight)) && Xk++;
              let qk = Qk.caveType;
              null !== Qk.wallType && (gk <= .9 || lk <= .9) ? qk = Qk.wallType : Qk.pitCeilingThickness > 0 && (Xk -= Qk.pitCeilingThickness, Gk.set(kk, mk, Qk.ceilingType, ck.d.FloorY, Xk), Gk.set(kk, mk, Qk.ceilingType, ck.d.CeilingY, Xk + Qk.pitCeilingThickness)), Gk.set(kk, mk, qk, ck.d.FloorY, ek), Gk.set(kk, mk, qk, ck.d.CeilingY, Xk)
            }
          }
          generateAndSetRavineCaves(kk, mk, Gk) {
            for (const hk of this.ravineCaveMetadataForChunk) {
              const xk = hk.ravineCentre,
                Hk = hk.ravineWidth,
                Jk = hk.ravineLength,
                dk = kk - xk[0],
                Zk = mk - xk[1];
              if (dk * dk + Zk * Zk > hk.reachDistanceSquared) continue;
              if (Math.abs(dk * hk.axisNormalX + Zk * hk.axisNormalZ) > hk.reachFromAxis) continue;
              const jk = kk + hk.ravineXZPerturbNoiseGenerator.getOctaves(kk, mk),
                Mk = mk + hk.ravineXZPerturbNoiseGenerator.getOctaves(kk + 430, mk - 330),
                nk = (0, Qk.J)(xk, jk, Mk);
              if (nk > Jk) continue;
              const ek = [jk, Mk],
                Xk = xk,
                Uk = [xk[0] + hk.ravineDirection[0], xk[1] + hk.ravineDirection[1]],
                gk = (0, Qk.z)(ek, Xk, Uk),
                lk = Hk * (1 - nk / Jk);
              if (gk > lk) continue;
              const pk = hk.ravineYPerturbNoiseGenerator.getOctaves(kk, mk);
              let qk = hk.ravineFloorY + pk,
                Ck = hk.ravineFloorY + hk.ravineHeight + pk;
              const Rk = 3,
                Pk = lk - gk;
              if (Pk < Rk) {
                const kk = 1 - Pk / Rk;
                qk += hk.ravineHeight * kk
              }
              qk = Math.floor(qk), Ck = Math.floor(Ck), Ck + 1 === this.heightmapVals.getOrGenerate(kk, mk, ck.g.GroundHeight) && Ck++, Gk.set(kk, mk, hk.caveType, ck.d.FloorY, qk), Gk.set(kk, mk, hk.caveType, ck.d.CeilingY, Ck)
            }
          }
          generateAndSetSphereCaves(kk, mk, Gk) {
            for (const Qk of this.sphereCaveMetadataForChunk) {
              const hk = kk - Qk.sphereCentreX,
                xk = mk - Qk.sphereCentreZ;
              if (hk * hk + xk * xk > Qk.reachDistanceSquared) continue;
              const Hk = kk + Qk.sphereXZPerturbNoiseGenerator.getOctaves(kk, mk),
                Jk = mk + Qk.sphereXZPerturbNoiseGenerator.getOctaves(kk + 430, mk - 330),
                dk = Qk.sphereCentreX - Hk,
                Zk = Qk.sphereCentreZ - Jk,
                jk = dk * dk + Zk * Zk;
              if (jk > Qk.sphereRadiusSquared) continue;
              const Mk = Math.sqrt(Qk.sphereRadiusSquared - jk),
                nk = Math.floor(Qk.sphereCentreY - Mk);
              let ek = Math.floor(Qk.sphereCentreY + Mk);
              ek + 1 === this.heightmapVals.getOrGenerate(kk, mk, ck.g.GroundHeight) && ek++, Gk.set(kk, mk, Qk.caveType, ck.d.FloorY, nk), Gk.set(kk, mk, Qk.caveType, ck.d.CeilingY, ek)
            }
          }
          removeCavesNearWater(kk, mk, Gk) {
            const Qk = this.heightmapVals.getOrGenerate(kk, mk, ck.g.CavesAllowedBelowY);
            if (Qk !== xk.j)
              for (let hk = 0; hk < this.numCaveTypes; hk++) {
                if (Gk.get(kk, mk, hk, ck.d.CeilingY) <= Qk) continue;
                Gk.get(kk, mk, hk, ck.d.FloorY) <= Qk ? Gk.set(kk, mk, hk, ck.d.CeilingY, Qk) : (Gk.set(kk, mk, hk, ck.d.FloorY, xk.m), Gk.set(kk, mk, hk, ck.d.CeilingY, xk.m))
              }
          }
        }
        Ck.SPAGHETTI_CAVE_EDGE_CUTOFF = .08;
        const Rk = new jk.c("cave chunk metadata", 100, 6e4);
        class Pk {
          constructor(kk, mk, Gk, ck) {
            this.seed = kk, this.spaghettiCaveMetadata = void 0, this.pitCaveMetadata = void 0, this.ravineCaveMetadata = void 0, this.sphereCaveMetadata = void 0, this.numCaveTypes = void 0, this.caveTypeToBlockId = void 0, this.caveTypePrioritization = void 0, this.perChunkCache = Rk.partition();
            let xk = 0;
            const Hk = [],
              jk = [];
            {
              const {
                spaghettiCaveMetadata: mk,
                nextCaveType: Gk
              } = function(kk, mk) {
                const Gk = {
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
                  hk = [...[{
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
                  }].map((kk => ({
                    ...Gk,
                    ...kk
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
                  ck = [];
                for (let xk = 0; xk < hk.length; xk++) {
                  const Gk = hk[xk];
                  let Hk = 0;
                  for (const kk of Gk.caveYPerturbNoiseParams) Hk += kk.amplitude;
                  for (let hk = 0; hk < Gk.count; hk++) ck.push({
                    caveType: mk++,
                    caveEdgeNoiseGenerator: new Qk.k(Gk.caveEdgeNoiseParams, `${kk}CaveCutoff${xk}${hk}`),
                    caveHeightNoiseGenerator: new Qk.n(Gk.caveHeightNoiseParams, Gk.caveHeightNoiseThresholdParams, `${kk}Cave${xk}${hk}`),
                    caveHeightThreshold: Uk(Gk.caveHeightNoiseThresholdParams),
                    caveHeightMax: Gk.caveHeightMax,
                    caveHeightPercentageUpperBound: Gk.caveHeightPercentageUpperBound,
                    caveXZPerturbNoiseGenerator: new Qk.k(Gk.caveXZPerturbNoiseParams, `${kk}CaveHeightPerturb${xk}${hk}`),
                    caveYPerturbNoiseGenerator: new Qk.k(Gk.caveYPerturbNoiseParams, `${kk}CaveHeightNoise${xk}${hk}`),
                    caveCentreY: Gk.caveCentreYMin + Hk
                  })
                }
                return {
                  spaghettiCaveMetadata: ck,
                  nextCaveType: mk
                }
              }(kk, xk);
              this.spaghettiCaveMetadata = mk, xk = Gk
            } {
              const {
                pitCaveMetadata: Mk,
                nextCaveType: nk
              } = function(kk, mk, Gk, ck, xk, Hk, jk) {
                const Mk = [{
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
                    fillBlockId: (0, Jk.C)(ck, Gk),
                    wallBlockIds: new dk.e([{
                      value: Gk.Stone.id,
                      weight: 3
                    }, {
                      value: Gk["Compressed Messy Stone"].id,
                      weight: 5
                    }, {
                      value: Gk.Magma.id,
                      weight: 1
                    }]),
                    ceilingParams: {
                      blockIds: 0,
                      minThickness: 2,
                      maxThickness: 5
                    },
                    numChunksBetweenPits: 2
                  }],
                  nk = [];
                for (const Jk of Mk) {
                  let Gk = 0;
                  for (const kk of Jk.pitXZPerturbNoiseParams) Gk += kk.amplitude;
                  for (let ck = 0; ck < Jk.count; ck++) {
                    const ck = nk.length,
                      Mk = new Qk.k(Jk.pitXZPerturbNoiseParams, `${kk}DistPitPerturb${ck}`),
                      ek = `${kk}PitGen${ck}`,
                      Xk = new hk.c("cavePit", Jk.numChunksBetweenPits, !0, !1, ek, 100, mk),
                      Uk = new Zk(mk, Xk, Jk.pitMaxWidth + 2 * Gk, ek);
                    console.assert(Uk.chunkSearchRadius <= Jk.numChunksBetweenPits / 2, `Cannot have overlapping cave features (pits), ${Uk.chunkSearchRadius} ${Jk.numChunksBetweenPits/2}`);
                    const gk = new dk.j(Jk.pitMinWidth, Jk.pitMaxWidth),
                      lk = new dk.j(Jk.pitMinFloorY, Jk.pitMaxFloorY),
                      pk = new dk.j(Jk.pitMinHeight, Jk.pitMaxHeight),
                      qk = new Qk.k(Jk.pitFloorYPerturbNoiseParams, `${kk}yPitPerturb${ck}`);
                    let Ck = null;
                    null !== Jk.pitHeightPerturbNoiseParams && (Ck = new Qk.k(Jk.pitHeightPerturbNoiseParams, `${kk}heightPitPerturb${ck}`));
                    const Rk = new Qk.k(Jk.pitMidpointNoiseParams, `${kk}edgesPitPerturb${ck}`),
                      Pk = xk++;
                    Hk[Pk] = Jk.fillBlockId;
                    let Lk = null;
                    null !== Jk.wallBlockIds && (Lk = xk++, Hk[Lk] = Jk.wallBlockIds);
                    let ik = null,
                      Ik = null;
                    null !== Jk.ceilingParams && (ik = xk++, Ik = new dk.j(Jk.ceilingParams.minThickness, Jk.ceilingParams.maxThickness), Hk[ik] = Jk.ceilingParams.blockIds), void 0 !== Jk.priority && (jk[Pk] = Jk.priority, null !== Lk && (jk[Lk] = Jk.priority), null !== ik && (jk[ik] = Jk.priority)), nk.push({
                      caveType: Pk,
                      wallType: Lk,
                      ceilingType: ik,
                      pitCeilingThicknessDistribution: Ik,
                      pitPointGenerator: Uk,
                      pitXZPerturbNoiseGenerator: Mk,
                      pitWidthDistribution: gk,
                      pitLengthDistribution: gk,
                      pitFloorYDistribution: lk,
                      pitHeightDistribution: pk,
                      pitFloorYPerturbNoiseGenerator: qk,
                      pitHeightPerturbNoiseGenerator: Ck,
                      pitMidpointYPerturbNoiseGenerator: Rk
                    })
                  }
                }
                return {
                  pitCaveMetadata: nk,
                  nextCaveType: xk
                }
              }(kk, mk, Gk, ck, xk, Hk, jk);
              this.pitCaveMetadata = Mk, xk = nk
            } {
              const {
                ravineCaveMetadata: Gk,
                nextCaveType: ck
              } = function(kk, mk, Gk) {
                const ck = {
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
                  xk = [];
                for (let Hk = 0; Hk < ck.count; Hk++) {
                  const Jk = ck,
                    jk = new Qk.k(Jk.ravineXZPerturbNoiseParams, `${kk}DistRavPerturb${Hk}`);
                  let Mk = 0;
                  for (const kk of Jk.ravineXZPerturbNoiseParams) Mk += kk.amplitude;
                  const nk = new Qk.k(Jk.ravineYPerturbNoiseParams, `${kk}yRavinePerturb${Hk}`),
                    ek = `${kk}RavineGen${Hk}`,
                    Xk = new hk.c("caveRav", Jk.numChunksBetweenRavines, !0, !1, ek, 100, mk),
                    Uk = new Zk(mk, Xk, Math.max(Jk.ravineMaxLength, Jk.ravineMaxWidth) + 2 * Mk, ek);
                  console.assert(Uk.chunkSearchRadius <= Jk.numChunksBetweenRavines / 2, `Cannot have overlapping cave features (ravines), ${Uk.chunkSearchRadius} ${Jk.numChunksBetweenRavines/2}`);
                  const gk = new dk.j(Jk.ravineMinWidth, Jk.ravineMaxWidth),
                    lk = new dk.j(Jk.ravineMinLength, Jk.ravineMaxLength),
                    pk = new dk.j(Jk.ravineMinFloorY, Jk.ravineMaxFloorY, !0),
                    qk = new dk.j(Jk.ravineMinHeight, Jk.ravineMaxHeight),
                    Ck = new dk.k(-1, 1);
                  xk.push({
                    caveType: Gk++,
                    ravinePointGenerator: Uk,
                    ravineXZPerturbNoiseGenerator: jk,
                    ravineYPerturbNoiseGenerator: nk,
                    ravineWidthDistribution: gk,
                    ravineLengthDistribution: lk,
                    ravineFloorYDistribution: pk,
                    ravineHeightDistribution: qk,
                    ravineXZDirectionDistribution: Ck
                  })
                }
                return {
                  ravineCaveMetadata: xk,
                  nextCaveType: Gk
                }
              }(kk, mk, xk);
              this.ravineCaveMetadata = Gk, xk = ck
            } {
              const {
                sphereCaveMetadata: Gk,
                nextCaveType: ck
              } = function(kk, mk, Gk) {
                const ck = {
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
                  xk = [];
                for (let Hk = 0; Hk < ck.count; Hk++) {
                  const Jk = ck,
                    jk = new Qk.k(Jk.sphereXZPerturbNoiseParams, `${kk}DistSpherePerturb${Hk}`);
                  let Mk = 0;
                  for (const kk of Jk.sphereXZPerturbNoiseParams) Mk += kk.amplitude;
                  const nk = `${kk}SphereGen${Hk}`,
                    ek = new hk.c("caveSph", Jk.numChunksBetweenSpheres, !0, !1, nk, 100, mk),
                    Xk = new Zk(mk, ek, 2 * (Jk.sphereMaxRadius + Mk), nk);
                  console.assert(Xk.chunkSearchRadius <= Jk.numChunksBetweenSpheres / 2, `Cannot have overlapping cave features (spheres), ${Xk.chunkSearchRadius} ${Jk.numChunksBetweenSpheres/2}`);
                  const Uk = new dk.j(Jk.sphereMinRadius, Jk.sphereMaxRadius, !0),
                    gk = new dk.j(Jk.sphereMinCentreY, Jk.sphereMaxCentreY);
                  xk.push({
                    caveType: Gk,
                    spherePointGenerator: Xk,
                    sphereXZPerturbNoiseGenerator: jk,
                    sphereRadiusDistribution: Uk,
                    sphereCentreYDistribution: gk
                  })
                }
                return {
                  sphereCaveMetadata: xk,
                  nextCaveType: Gk
                }
              }(kk, mk, xk);
              this.sphereCaveMetadata = Gk, xk = ck
            }
            this.numCaveTypes = xk;
            for (let Qk = 0; Qk < this.numCaveTypes; Qk++) void 0 === Hk[Qk] && (Hk[Qk] = 0), void 0 === jk[Qk] && (jk[Qk] = 0);
            this.caveTypeToBlockId = Hk, this.caveTypePrioritization = jk.map(((kk, mk) => ({
              caveType: mk,
              priority: kk
            }))).sort(((kk, mk) => kk.priority - mk.priority)).map((kk => {
              let {
                caveType: mk
              } = kk;
              return mk
            }))
          }
          getOrCreateCaveGeneratorForChunk(kk, mk, Gk) {
            const Qk = this.getOrBuildCaveMetadataForChunk(kk, mk);
            return new Ck(Gk, Qk.spaghettiCaveMetadataForChunk, Qk.pitCaveMetadataForChunk, Qk.ravineCaveMetadataForChunk, Qk.sphereCaveMetadataForChunk, this.numCaveTypes)
          }
          getOrBuildCaveMetadataForChunk(kk, mk) {
            const Gk = this.perChunkCache.get(kk, mk);
            if (!(0, Jk.F)(Gk)) return Gk;
            const Qk = [(0, Jk.t)(kk), (0, Jk.t)(mk)],
              hk = {
                spaghettiCaveMetadataForChunk: this.spaghettiCaveMetadata,
                pitCaveMetadataForChunk: this.buildPitCaveMetadataForChunk(Qk),
                ravineCaveMetadataForChunk: this.buildRavineCaveMetadataForChunk(Qk),
                sphereCaveMetadataForChunk: this.buildSphereCaveMetadataForChunk(Qk)
              };
            return this.perChunkCache.set(kk, mk, hk), hk
          }
          buildPitCaveMetadataForChunk(kk) {
            const mk = [];
            for (let hk = 0; hk < this.pitCaveMetadata.length; hk++) {
              const ck = this.pitCaveMetadata[hk],
                xk = ck.pitPointGenerator.getSurroundingFeatures(kk[0], kk[1]);
              for (const kk of xk) {
                var Gk, Qk;
                const xk = kk[0],
                  Hk = kk[1],
                  Jk = new dk.f(`pit${xk}|${Hk}|${hk}${this.seed}`),
                  Zk = ck.pitWidthDistribution.sample(Jk) >> 1,
                  jk = ck.pitLengthDistribution.sample(Jk) >> 1,
                  Mk = xk - Zk,
                  nk = xk + Zk,
                  ek = Hk - jk,
                  Xk = Hk + jk,
                  Uk = ck.pitXZPerturbNoiseGenerator.maxMagnitude(),
                  gk = ck.pitFloorYDistribution.sample(Jk),
                  lk = ck.pitHeightDistribution.sample(Jk),
                  pk = null !== (Gk = null === (Qk = ck.pitCeilingThicknessDistribution) || void 0 === Qk ? void 0 : Qk.sample(Jk)) && void 0 !== Gk ? Gk : 0;
                mk.push({
                  caveType: ck.caveType,
                  wallType: ck.wallType,
                  ceilingType: ck.ceilingType,
                  pitCeilingThickness: pk,
                  pitMinX: Mk,
                  pitMaxX: nk,
                  pitMinZ: ek,
                  pitMaxZ: Xk,
                  reachMinX: Mk - Uk,
                  reachMaxX: nk + Uk,
                  reachMinZ: ek - Uk,
                  reachMaxZ: Xk + Uk,
                  pitFloorY: gk,
                  pitHeight: lk,
                  pitXZPerturbNoiseGenerator: ck.pitXZPerturbNoiseGenerator,
                  pitFloorYPerturbNoiseGenerator: ck.pitFloorYPerturbNoiseGenerator,
                  pitHeightPerturbNoiseGenerator: ck.pitHeightPerturbNoiseGenerator,
                  pitMidpointYPerturbNoiseGenerator: ck.pitMidpointYPerturbNoiseGenerator
                })
              }
            }
            return mk
          }
          buildRavineCaveMetadataForChunk(kk) {
            const mk = [];
            for (let Gk = 0; Gk < this.ravineCaveMetadata.length; Gk++) {
              const hk = this.ravineCaveMetadata[Gk],
                ck = hk.ravinePointGenerator.getSurroundingFeatures(kk[0], kk[1]);
              for (const kk of ck) {
                const ck = kk[0],
                  xk = kk[1],
                  Hk = new dk.f(`rav${ck}|${xk}|${Gk}${this.seed}`),
                  Jk = hk.ravineWidthDistribution.sample(Hk),
                  Zk = hk.ravineLengthDistribution.sample(Hk),
                  jk = hk.ravineFloorYDistribution.sample(Hk),
                  Mk = hk.ravineHeightDistribution.sample(Hk),
                  nk = [hk.ravineXZDirectionDistribution.sample(Hk), hk.ravineXZDirectionDistribution.sample(Hk)];
                (0, Qk.H)(nk);
                const ek = Math.SQRT2 * hk.ravineXZPerturbNoiseGenerator.maxMagnitude(),
                  Xk = Zk + ek,
                  Uk = Math.hypot(nk[0], nk[1]);
                mk.push({
                  caveType: hk.caveType,
                  ravineCentre: kk,
                  ravineWidth: Jk,
                  ravineLength: Zk,
                  ravineFloorY: jk,
                  ravineHeight: Mk,
                  ravineDirection: nk,
                  reachDistanceSquared: Xk * Xk,
                  axisNormalX: -nk[1] / Uk,
                  axisNormalZ: nk[0] / Uk,
                  reachFromAxis: Math.max(Jk, 0) + ek,
                  ravineXZPerturbNoiseGenerator: hk.ravineXZPerturbNoiseGenerator,
                  ravineYPerturbNoiseGenerator: hk.ravineYPerturbNoiseGenerator
                })
              }
            }
            return mk
          }
          buildSphereCaveMetadataForChunk(kk) {
            const mk = [];
            for (let Gk = 0; Gk < this.sphereCaveMetadata.length; Gk++) {
              const Qk = this.sphereCaveMetadata[Gk],
                hk = Qk.spherePointGenerator.getSurroundingFeatures(kk[0], kk[1]);
              for (const kk of hk) {
                const hk = kk[0],
                  ck = kk[1],
                  xk = new dk.f(`sph${hk}|${ck}|${Gk}${this.seed}`),
                  Hk = Qk.sphereRadiusDistribution.sample(xk),
                  Jk = Hk * Hk,
                  Zk = Qk.sphereCentreYDistribution.sample(xk),
                  jk = Hk + Math.SQRT2 * Qk.sphereXZPerturbNoiseGenerator.maxMagnitude();
                mk.push({
                  caveType: Qk.caveType,
                  sphereRadiusSquared: Jk,
                  sphereCentreX: hk,
                  sphereCentreY: Zk,
                  sphereCentreZ: ck,
                  reachDistanceSquared: jk * jk,
                  sphereXZPerturbNoiseGenerator: Qk.sphereXZPerturbNoiseGenerator
                })
              }
            }
            return mk
          }
        }
        var Lk = Gk(715),
          ik = Gk(66181);
        class Ik {
          constructor(kk) {
            this.suffixMapping = void 0, this.suffixMapping = Object.fromEntries(Object.entries(kk).map((kk => {
              let [mk, Gk] = kk;
              const Qk = Gk.name;
              return void 0 !== Tk[Qk] ? [mk, Qk] : [mk, Qk.split(" ").at(-1)]
            })))
          }
          getPossibleEnchantmentsForItem(kk) {
            var mk;
            return null !== (mk = Tk[this.suffixMapping[kk]]) && void 0 !== mk ? mk : []
          }
          chooseRandomEnchantmentAttributes(kk, mk, Gk, Qk) {
            const hk = [...Gk],
              ck = {
                enchantments: {},
                enchantmentTier: mk,
                id: Qk
              },
              xk = vk[mk];
            for (let Jk = 0; Jk < xk; Jk++) {
              var Hk;
              if (0 === hk.length) {
                console.warn("Ran out of enchantments to choose from");
                break
              }
              const {
                enchantments: mk
              } = ck, Gk = hk[Math.floor(kk.next() * hk.length)];
              mk[Gk] = (null !== (Hk = mk[Gk]) && void 0 !== Hk ? Hk : 0) + 1, mk[Gk] >= Sk && hk.splice(hk.indexOf(Gk), 1)
            }
            return ck
          }
        }
        const Tk = {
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
          vk = {
            "Tier 1": 1,
            "Tier 2": 2,
            "Tier 3": 3,
            "Tier 4": 4,
            "Tier 5": 5
          },
          Sk = 3;
        const uk = [0, 90, 180, 270],
          Dk = /^(meta\|rot\d)\|([lrud]+)$/,
          ak = "nesw",
          wk = /^meta\|([nesw]*)\|?(Stacked)?$/,
          Ek = ["nx", "px", "ny", "py", "nz", "pz"],
          Yk = [
            [-1, 0, 0],
            [1, 0, 0],
            [0, -1, 0],
            [0, 1, 0],
            [0, 0, -1],
            [0, 0, 1]
          ],
          Ok = /^meta\|conn\|([a-z_]+)$/;

        function Kk(kk, mk, Gk) {
          const Qk = new Set(kk.split("_").map((kk => {
            const [Qk, hk, ck] = Yk[Ek.indexOf(kk)];
            let [xk, Hk] = [Qk, ck];
            Gk && ([xk, Hk] = [Hk, xk]);
            for (let Gk = 0; Gk < mk; Gk++)[xk, Hk] = [-Hk, xk];
            return Yk.findIndex((kk => kk[0] === xk && kk[1] === hk && kk[2] === Hk))
          })));
          return Ek.filter(((kk, mk) => Qk.has(mk))).join("_")
        }
        const bk = /(?:^| )Glass Pane$/,
          tk = /^Patterned .+ Glass Pane$/,
          Bk = /^meta\|([xz])(?:\|([a-z_]+))?$/,
          Nk = /^meta\|arms\|([a-z_]+)$/,
          Wk = {
            x: "ny_py_nz_pz",
            z: "nx_px_ny_py"
          };
        const Vk = function(kk) {
          const mk = new WeakMap;
          return (Gk, Qk) => {
            let hk = mk.get(Gk);
            return void 0 === hk && (hk = kk(Gk, Qk), mk.set(Gk, hk)), hk
          }
        }((kk => new zk(kk)));
        class zk {
          constructor(kk) {
            this.blockMetadata = kk, this.blockIdMappings = new Map, this.maxBlockId = void 0;
            const mk = new Set(Object.keys(kk).map((mk => kk[mk].id)));
            mk.add(0), this.maxBlockId = Math.max(...mk)
          }
          static
          for (kk) {
            return Vk(kk)
          }
          getBlockIdMapping(kk, mk) {
            const Gk = this.getBlockIdMappingKey(kk, mk);
            let Qk = this.blockIdMappings.get(Gk);
            return void 0 === Qk && uk.includes(kk) && (Qk = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, kk, mk), this.blockIdMappings.set(Gk, Qk)), Qk
          }
          turnBlockId(kk, mk, Gk) {
            return this.mapBlockId(this.blockMetadata[kk], mk, this.getRotationMapping(mk, Gk), Gk)
          }
          getBlockIdMappingKey(kk, mk) {
            return `r${kk}|m${Number(mk)}`
          }
          createBlockIdMapping(kk, mk, Gk, Qk) {
            const hk = new Uint16Array(mk + 1),
              ck = this.getRotationMapping(Gk, Qk);
            for (const xk in kk) {
              const mk = kk[xk];
              hk[mk.id] = this.mapBlockId(mk, Gk, ck, Qk)
            }
            return hk
          }
          getRotationMapping(kk, mk) {
            const Gk = Math.round(kk / 90),
              Qk = new Uint8Array(4);
            for (let hk = 0; hk < 4; hk++) Qk[hk] = (4 + hk - Gk) % 4;
            if (mk) {
              let kk = Qk[0];
              Qk[0] = Qk[1], Qk[1] = kk, kk = Qk[2], Qk[2] = Qk[3], Qk[3] = kk
            }
            return Qk
          }
          mapBlockId(kk, mk, Gk, Qk) {
            var hk, ck, xk;
            const {
              blockMetadata: Hk
            } = this, Jk = Math.round(mk / 90), {
              id: dk,
              meta: Zk
            } = kk, {
              rot: jk,
              rootName: Mk,
              metaStr: nk
            } = Zk;
            let ek;
            const [, Xk, Uk] = null !== (hk = wk.exec(nk)) && void 0 !== hk ? hk : [], gk = !0 === (null === (ck = Hk[Mk]) || void 0 === ck ? void 0 : ck.connectedTexture) ? null === (xk = Ok.exec(nk)) || void 0 === xk ? void 0 : xk[1] : void 0;
            var lk, pk;
            if (bk.test(Mk)) ek = null !== (lk = null === (pk = Hk[function(kk, mk, Gk, Qk) {
              var hk, ck;
              const xk = null === (hk = Nk.exec(mk)) || void 0 === hk ? void 0 : hk[1];
              if (void 0 !== xk) return `${kk}|meta|arms|${Kk(xk,Gk,Qk)}`;
              const [, Hk = "z", Jk] = null !== (ck = Bk.exec(mk)) && void 0 !== ck ? ck : [], dk = (Number(Qk) + Gk) % 2 === 0 ? Hk : "x" === Hk ? "z" : "x";
              if (tk.test(kk)) return "z" === dk ? kk : `${kk}|meta|x`;
              const Zk = null !== Jk && void 0 !== Jk ? Jk : Wk[Hk],
                jk = "none" === Zk ? "" : Kk(Zk, Gk, Qk);
              return "z" === dk && jk === Wk.z ? kk : `${kk}|meta|${dk}|${""===jk?"none":jk}`
            }(Mk, nk, Jk, Qk)]) || void 0 === pk ? void 0 : pk.id) && void 0 !== lk ? lk : dk;
            else if (void 0 !== gk) {
              var qk, Ck;
              ek = null !== (qk = null === (Ck = Hk[`${Mk}|meta|conn|${Kk(gk,Jk,Qk)}`]) || void 0 === Ck ? void 0 : Ck.id) && void 0 !== qk ? qk : dk
            } else if (void 0 !== Xk) {
              var Rk, Pk;
              ek = null !== (Rk = null === (Pk = Hk[`${Mk}|meta|${[ak.split("").filter(((kk,mk)=>Xk.split("").some((kk=>{const Gk=ak.indexOf(kk);return((Qk?3-Gk:Gk)+Jk)%4===mk})))).join(""),Uk].filter(Boolean).join("|")}`]) || void 0 === Pk ? void 0 : Pk.id) && void 0 !== Rk ? Rk : dk
            } else if (null === jk) ek = dk;
            else {
              var Lk, ik, Ik;
              const kk = Gk[jk - 1] + 1;
              let mk = nk.replace(`rot${jk}`, `rot${kk}`);
              Qk && Zk.stairsCorner && (mk = mk.replace(/(Left|Right)$/, (kk => "Left" === kk ? "Right" : "Left"))), Qk && "Chest" === Mk && (mk = mk.replace(/\|(left|right)$/, ((kk, mk) => "left" === mk ? "|right" : "|left"))), Qk && "door" === (null === (Lk = Hk[Mk]) || void 0 === Lk ? void 0 : Lk.model) && (mk = mk.endsWith("|right") ? mk.slice(0, -6) : `${mk}|right`);
              const hk = Dk.exec(mk);
              if (Qk && null !== hk) {
                const kk = "lrud".split("").filter((kk => hk[2].includes("l" === kk ? "r" : "r" === kk ? "l" : kk)));
                mk = `${hk[1]}|${kk.join("")}`
              }
              const ck = `${Mk}|${mk}`;
              if (ek = null !== (ik = null === (Ik = Hk[ck]) || void 0 === Ik ? void 0 : Ik.id) && void 0 !== ik ? ik : null, null === ek) {
                const kk = Hk[Mk];
                ek = kk.rootMetaDesc === ck ? kk.id : dk
              }
            }
            return ek
          }
        }
        var Ak = Gk(66110),
          yk = Gk.n(Ak);
        let Fk = (kk, mk, Gk) => {
            let Qk = (2 << Math.log(kk.length - 1) / Math.LN2) - 1,
              hk = -~(1.6 * Qk * mk / kk.length);
            return function() {
              let ck = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mk,
                xk = "";
              for (;;) {
                let mk = Gk(hk),
                  Hk = 0 | hk;
                for (; Hk--;)
                  if (xk += kk[mk[Hk] & Qk] || "", xk.length === ck) return xk
              }
            }
          },
          fk = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";
        var rk = Gk(66165),
          sk = Gk(66189),
          km = Gk(66264),
          mm = Gk(66130);
        let Gm = null;
        class Qm {
          constructor(kk, mk, Gk, ck, xk, Hk, Jk, dk) {
            this.biomeSelector = kk, this.noWaterHeightmapGenerator = mk, this.hydrology = Gk, this.lakeRadiusNoiseModifier = ck, this.seed = xk, this.needOutsideWaterDist = Jk, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, this.pointGenerator = void 0, this.lakes = void 0, this.lakeRadiusNoiseAmplitude = void 0, Gm || (Gm = new jk.c("scattered lakes", dk ? 4e3 : 500, 6e4)), this.lakes = Gm.partition(), this.pointGenerator = new hk.c("oasisLake", this.distApart, !1, !0, `${xk}oasisLake`, 6, Hk), this.lakeRadiusNoiseAmplitude = (0, Qk.F)(ck)
          }
          getWaterGenInfo(kk, mk, Gk) {
            const hk = this.maxRadius + Gk,
              ck = hk * hk;
            let xk, Hk = null,
              Jk = 0,
              dk = 0,
              Zk = 1e4;
            for (const jk of this.pointGenerator.getPointsAroundPoint(kk, mk)) {
              if ((0, Qk.L)(jk, kk, mk) > ck) continue;
              const Gk = this.getLakeAtOrigin(jk);
              if (null === Gk) continue;
              void 0 === xk && (xk = this.lakeRadiusNoiseModifier.getOctaves(kk, mk) + this.lakeRadiusNoiseAmplitude);
              const hk = (0, Qk.J)(Gk.origin, kk, mk),
                Mk = xk * (Gk.radius / this.maxRadius),
                nk = Gk.radius - Mk,
                ek = hk - nk;
              ek >= Zk || (Zk = ek, Hk = Gk, Jk = hk, dk = nk)
            }
            return null === Hk ? null : {
              distFromWater: Jk,
              waterRadius: dk,
              waterHeight: Hk.waterHeight,
              waterbedHeight: Hk.bedHeight,
              isLake: !0,
              needOutsideWaterDist: this.needOutsideWaterDist
            }
          }
          getLakeAtOrigin(kk) {
            const mk = this.lakes.get(kk[0], kk[1]);
            if (!(0, Jk.F)(mk)) return mk.lake;
            const Gk = this.buildLake(kk);
            return this.lakes.set(kk[0], kk[1], {
              lake: Gk
            }), Gk
          }
          buildLake(kk) {
            const mk = this.biomeSelector.generate(kk[0], kk[1]);
            if (!mk[0].biome.hasScatteredLakes) return null;
            const {
              minRadius: Gk,
              maxRadius: Qk,
              minGapFromHydrologyWater: hk
            } = this, ck = new dk.f(`${kk[0]}|${kk[1]}${this.seed}oasisLake`), xk = this.hydrology.getHydrologyWaterGenInfo(kk[0], kk[1]), Hk = Math.floor(xk.distFromWater - xk.waterRadius - hk);
            if (Hk < Gk) return null;
            const Jk = Math.min(Gk + Math.floor(ck.next() * (Qk - Gk + 1)), Hk),
              Zk = Math.floor(this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(kk[0], kk[1], mk) - 7);
            return {
              origin: [kk[0], kk[1]],
              radius: Jk,
              waterHeight: Zk,
              bedHeight: Math.floor(Zk - (4 + .35 * Jk))
            }
          }
        }
        class hm {
          constructor() {
            this.hasLake = !1, this.lakeCreationHasBeenAttempted = !1, this.lakeWaterHeight = 0, this.lakeRadius = 0, this.lakeBedHeight = 0
          }
        }
        let cm = null;
        class xm {
          constructor(kk, mk, Gk, hk, ck, xk, Hk, Jk) {
            this.biomeSelector = kk, this.noWaterHeightmapGenerator = mk, this.needOutsideWaterBodyDist = xk, this.IG = Jk, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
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
            }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, cm || (cm = new jk.c("water cells", Hk ? 800 : 60, 6e4)), this.waterBodyInfos = cm.partition();
            const dk = Math.max(this.lakeSettings.maxRadius, this.maxRiverSettings.width / 2 + this.widthOffset) + xk + ck;
            this.cellCenterMaxOffset = this.gridSize / 2 - dk, this.seed = Gk, this.lakeRadiusNoiseModifier = new Qk.k([{
              amplitude: 10,
              frequency: 1 / 55
            }, {
              amplitude: 4,
              frequency: .04
            }], `${Gk}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, Qk.F)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new Qm(kk, mk, this, this.lakeRadiusNoiseModifier, Gk, hk, xk, Hk)
          }
          getInfoNeededForWaterGen(kk, mk) {
            let Gk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (!this.IG) return Jm(this.needOutsideWaterBodyDist);
            const Qk = this.getHydrologyWaterGenInfo(kk, mk);
            if (!Gk) return Qk;
            const hk = this.scatteredLakes.getWaterGenInfo(kk, mk, this.needOutsideWaterBodyDist);
            return null === hk || Hm(Qk) <= Hm(hk) ? Qk : hk
          }
          columnMayHaveScatteredLakes(kk, mk, Gk) {
            for (const {
                biome: Qk
              }
              of kk)
              if (Qk.hasScatteredLakes) return !0;
            return this.biomeSelector.regionMayHaveScatteredLakes(mk, Gk)
          }
          getDistToScatteredLakeEdge(kk, mk, Gk) {
            const Qk = this.scatteredLakes.getWaterGenInfo(kk, mk, Gk);
            return null === Qk ? 1e4 : Hm(Qk)
          }
          getHydrologyWaterGenInfo(kk, mk) {
            const Gk = [kk, mk],
              hk = this.getWaterInfo(kk, mk, !0);
            let ck = 1e4,
              xk = 0,
              Hk = 0,
              Jk = 0,
              dk = 0,
              Zk = 0,
              jk = 0;
            if (hk.downhill) {
              const {
                Jj: kk,
                fracAlong: mk,
                lineSegmentLength: Mk
              } = (0, Qk.C)(Gk, hk.origin, hk.downhill.origin);
              xk = Math.floor(kk);
              let nk = hk.incomingFlux;
              if (nk += mk * hk.selfFlux, Jk = Math.min(1, nk / this.maxRiverSettings.atFlux), Hk = Math.max(1, Math.ceil(Jk * this.maxRiverSettings.width)), ck = xk - Hk / 2, Zk = hk.originNoWaterHeight + -3, hk.downhill.lakeInfo.hasLake) {
                jk = hk.downhill.lakeInfo.lakeWaterHeight;
                const kk = Mk - hk.downhill.lakeInfo.lakeRadius,
                  Gk = Mk * mk;
                dk = Math.min(1, Gk / kk)
              } else jk = hk.downhill.originNoWaterHeight + -3, dk = mk
            }
            for (const Mk of hk.uphills) {
              const {
                Jj: kk,
                fracAlong: mk,
                lineSegmentLength: nk
              } = (0, Qk.C)(Gk, Mk.origin, hk.origin), ek = Math.floor(kk);
              let Xk = Mk.incomingFlux;
              Xk += mk * Mk.selfFlux;
              const Uk = Math.min(1, Xk / this.maxRiverSettings.atFlux),
                gk = Math.max(1, Math.ceil(Uk * this.maxRiverSettings.width)),
                lk = ek - gk / 2;
              if (lk < ck)
                if (ck = lk, xk = ek, Jk = Uk, Hk = gk, Zk = Mk.originNoWaterHeight + -3, hk.lakeInfo.hasLake) {
                  jk = hk.lakeInfo.lakeWaterHeight;
                  const kk = nk - hk.lakeInfo.lakeRadius,
                    Gk = nk * mk;
                  dk = Math.min(1, Gk / kk)
                } else jk = hk.originNoWaterHeight + -3, dk = mk
            }
            if (1e4 !== ck) {
              let Gk = 1e4,
                Mk = 0;
              if (hk.lakeInfo.hasLake) {
                const ck = hk.lakeInfo;
                let xk = this.lakeRadiusNoiseModifier.getOctaves(kk, mk);
                xk += this.lakeRadiusNoiseAmplitude;
                xk *= ck.lakeRadius / this.lakeSettings.maxRadius, Mk = ck.lakeRadius - xk, Gk = (0, Qk.J)(hk.origin, kk, mk) - Mk
              }
              const nk = Math.floor(jk + (Zk - jk) * (1 - dk)),
                ek = nk - (Math.ceil(10 * Jk) + 2);
              if (ck < Gk) {
                return {
                  distFromWater: xk,
                  waterRadius: (Hk + this.widthOffset) / 2,
                  waterHeight: nk,
                  waterbedHeight: ek,
                  isLake: !1,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              } {
                const Gk = (0, Qk.J)(hk.origin, kk, mk),
                  ck = hk.lakeInfo;
                return {
                  distFromWater: Gk,
                  waterRadius: Mk,
                  waterHeight: ck.lakeWaterHeight,
                  waterbedHeight: ck.lakeBedHeight,
                  isLake: !0,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              }
            }
            return Jm(this.needOutsideWaterBodyDist)
          }
          getWaterInfo(kk, mk, Gk) {
            const Qk = Math.floor(kk / this.gridSize),
              hk = Math.floor(mk / this.gridSize),
              ck = this.getCellInfo(Qk, hk);
            if (ck.uphills || this.fillInUphillInfo(Qk, hk, ck), ck.downhill || ck.lakeInfo.lakeCreationHasBeenAttempted || (this.fillInLakeInfo(ck), ck.lakeInfo.lakeCreationHasBeenAttempted = !0), Gk && ck.downhill) {
              const kk = this.getWaterInfo(ck.downhill.origin[0], ck.downhill.origin[1], !1);
              ck.downhill.lakeInfo = kk.lakeInfo
            }
            return ck
          }
          getCellInfo(kk, mk) {
            if (kk === this.lastReadInfo.cellX && mk === this.lastReadInfo.cellZ) return this.lastReadInfo.info;
            const Gk = this.waterBodyInfos.get(kk, mk);
            if (!(0, Jk.F)(Gk)) return this.lastReadInfo.cellX = kk, this.lastReadInfo.cellZ = mk, this.lastReadInfo.info = Gk, Gk;
            const Qk = this.getCellOrigin(kk, mk),
              hk = this.biomeSelector.generate(Qk[0], Qk[1]),
              ck = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(Qk[0], Qk[1], hk),
              xk = {
                origin: Qk,
                originNoWaterHeight: ck,
                downhill: this.getDownhillFromCell(kk, mk, ck),
                uphills: null,
                incomingFlux: null,
                selfFlux: this.getRainfall(Qk[0], Qk[1]),
                lakeInfo: new hm
              };
            return this.lastReadInfo.cellX = kk, this.lastReadInfo.cellZ = mk, this.lastReadInfo.info = xk, this.waterBodyInfos.set(kk, mk, xk), xk
          }
          fillInUphillInfo(kk, mk, Gk) {
            const Qk = this.getUphillsFromCell(kk, mk);
            let hk = 0;
            for (const {
                incomingFlux: ck,
                selfFlux: xk
              }
              of Qk) hk += ck + xk;
            Gk.uphills = Qk, Gk.incomingFlux = hk
          }
          getUphillsFromCell(kk, mk) {
            const Gk = [];
            for (let ck = -1; ck <= 1; ck++)
              for (let xk = -1; xk <= 1; xk++) {
                var Qk, hk;
                const Hk = kk + ck,
                  Jk = mk + xk,
                  dk = Math.abs(ck) + Math.abs(xk);
                if (2 === dk || 0 === dk) continue;
                const Zk = this.getCellInfo(Hk, Jk);
                (null === (Qk = Zk.downhill) || void 0 === Qk ? void 0 : Qk.cell[0]) === kk && (null === (hk = Zk.downhill) || void 0 === hk ? void 0 : hk.cell[1]) === mk && (Zk.uphills || this.fillInUphillInfo(Hk, Jk, Zk), Gk.push({
                  incomingFlux: Zk.incomingFlux,
                  selfFlux: Zk.selfFlux,
                  origin: Zk.origin,
                  originNoWaterHeight: Zk.originNoWaterHeight
                }))
              }
            return Gk
          }
          getDownhillFromCell(kk, mk, Gk) {
            const Qk = {
              cell: [0, 0],
              origin: null,
              originNoWaterHeight: 0,
              lakeInfo: new hm
            };
            let hk = -1;
            for (let ck = -1; ck <= 1; ck++)
              for (let xk = -1; xk <= 1; xk++) {
                const Hk = kk + ck,
                  Jk = mk + xk,
                  dk = Math.abs(ck) + Math.abs(xk);
                if (2 === dk || 0 === dk) continue;
                const Zk = this.getCellOrigin(Hk, Jk),
                  jk = this.biomeSelector.generate(Zk[0], Zk[1]),
                  Mk = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(Zk[0], Zk[1], jk),
                  nk = Gk - Mk;
                nk > 0 && nk > hk && (hk = nk, Qk.cell[0] = Hk, Qk.cell[1] = Jk, Qk.origin = Zk, Qk.originNoWaterHeight = Mk)
              }
            return -1 !== hk ? Qk : null
          }
          getCellOrigin(kk, mk) {
            const Gk = kk * this.gridSize + this.gridSize / 2,
              Qk = mk * this.gridSize + this.gridSize / 2,
              hk = new dk.f(`${kk}${mk}${this.seed}riverCell`);
            return [Gk + Math.floor(hk.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset), Qk + Math.floor(hk.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset)]
          }
          fillInLakeInfo(kk) {
            const mk = kk.lakeInfo,
              Gk = kk.incomingFlux + kk.selfFlux;
            if (Gk < this.lakeSettings.noLakeFluxCutoff) return;
            mk.hasLake = !0;
            const Qk = Gk / this.lakeSettings.maxRadiusAtFlux,
              hk = this.lakeSettings.minRadius + Math.ceil(Qk * (this.lakeSettings.maxRadius - this.lakeSettings.minRadius));
            mk.lakeRadius = hk, mk.lakeWaterHeight = Math.floor(kk.originNoWaterHeight - 7);
            const ck = 4 + .35 * hk;
            mk.lakeBedHeight = Math.floor(mk.lakeWaterHeight - ck)
          }
          getRainfall(kk, mk) {
            return 100
          }
        }

        function Hm(kk) {
          let {
            distFromWater: mk,
            waterRadius: Gk
          } = kk;
          return mk - Gk
        }

        function Jm(kk) {
          return {
            distFromWater: 1e4,
            waterRadius: 0,
            waterHeight: 0,
            waterbedHeight: 0,
            isLake: !1,
            needOutsideWaterDist: kk
          }
        }

        function dm(kk) {
          return "number" === typeof kk ? kk : null
        }

        function Zm(kk) {
          for (const mk in kk)
            if (null === dm(kk[mk])) return null;
          return kk
        }

        function jm(kk) {
          if (!(kk instanceof Qk.k) || kk.getOctaves !== Qk.k.prototype.getOctaves) return null;
          const mk = [],
            Gk = [],
            hk = [],
            ck = kk.customOctaves;
          for (let Qk = 0; Qk < ck.length; Qk++) {
            const xk = dm(ck[Qk].amplitude),
              Hk = dm(ck[Qk].frequency);
            if (null === xk || null === Hk) return null;
            mk.push(`${kk.seed}${Qk}`), Gk.push(xk), hk.push(Hk)
          }
          return {
            seeds: mk,
            amplitudes: Gk,
            frequencies: hk
          }
        }

        function Mm(kk) {
          if (kk.constructor !== hk.c || kk.useJitteredGrid || null !== kk.variableDensitySettings || !kk.useKthClosestPoint || "string" !== typeof kk.seed) return null;
          const mk = dm(kk.gridSize - (kk.customCellGap || kk.minDist)),
            Gk = dm(kk.gridSize),
            Qk = dm(kk.minDist);
          return null === mk || null === Gk || null === Qk ? null : {
            seed: kk.seed,
            gridSize: Gk,
            minDistance: Qk,
            shapeSize: mk
          }
        }

        function nm(kk) {
          if (kk.carveGround !== sk.g.prototype.carveGround) return null;
          let mk = null;
          if (kk.getHeightmapVal === sk.g.prototype.getHeightmapVal) {
            const Gk = jm(kk._heightmapSimplex);
            mk = null === Gk ? null : {
              kind: "octaves",
              octaves: Gk
            }
          } else if (kk instanceof sk.X && kk.getHeightmapVal === sk.X.prototype.getHeightmapVal) {
            const Gk = dm(kk.ridgedNoiseAmplitude),
              Qk = jm(kk.ridgedNoiseOctave1),
              hk = jm(kk.ridgedNoiseOctave2),
              ck = jm(kk.nonRidgedNoise);
            null !== Gk && null !== Qk && null !== hk && null !== ck && (mk = {
              kind: "snowyMountains",
              ridgedAmplitude: Gk,
              ridged1: Qk,
              ridged2: hk,
              nonRidged: ck
            })
          }
          const Gk = dm(kk.offsettedHeight),
            Qk = dm(kk.minDistanceFromOrigin),
            hk = dm(kk.waterKept);
          return null === mk || null === Gk || null === Qk || null === hk ? null : {
            height: mk,
            offsettedHeight: Gk,
            hasScatteredLakes: Boolean(kk.hasScatteredLakes),
            minDistanceFromOrigin: Qk,
            waterKept: hk
          }
        }

        function em(kk) {
          const {
            biomeSelector: mk,
            noWaterHeightmapGenerator: Gk,
            waterBodyGenerator: Qk
          } = kk;
          if (32 !== kk.Nj || mk.constructor !== km.c || 32 !== mk.Nj || Gk.getNoWaterHeightmapVal !== mm.h.prototype.getNoWaterHeightmapVal || "string" !== typeof mk.seed) return null;
          const hk = [],
            ck = [],
            xk = [],
            Hk = mk.AG;
          for (let Uk = 0; Uk < Hk.length; Uk++) {
            const {
              biome: kk,
              altBiome: Gk,
              rG: Qk,
              stoneFrequencies: Jk
            } = Hk[Uk];
            let dk = hk.indexOf(kk);
            if (-1 === dk) {
              const mk = nm(kk);
              if (null === mk) return null;
              dk = hk.length, hk.push(kk), ck.push(mk)
            }
            let Zk = -1;
            if (null !== Gk && (Zk = Hk.findIndex((kk => kk.biome === Gk)), -1 === Zk)) return null;
            const jk = dm(mk.biomeFrequencies[Uk]),
              Mk = dm(Hk[Uk].stonesTotalFrequency),
              nk = Qk.map((kk => {
                let {
                  stoneId: mk
                } = kk;
                return dm(mk)
              })),
              ek = Jk.map(dm);
            if (null === jk || null === Mk || nk.length !== ek.length || [...nk, ...ek].some((kk => null === kk))) return null;
            xk.push({
              biome: dk,
              frequency: jk,
              altEntry: Zk,
              stoneIds: nk,
              stoneFrequencies: ek,
              stonesTotalFrequency: Mk
            })
          }
          const Jk = Mm(mk.biomePointGen),
            dk = jm(mk.biomeOffsetSimplex),
            Zk = jm(Gk.globalHeightmap),
            jk = jm(kk.heightmapPerturb),
            Mk = function(kk) {
              const mk = jm(kk.lakeRadiusNoiseModifier),
                Gk = Zm({
                  gridSize: kk.gridSize,
                  cellCenterMaxOffset: kk.cellCenterMaxOffset,
                  riverMaxWidth: kk.maxRiverSettings.width,
                  riverMaxWidthAtFlux: kk.maxRiverSettings.atFlux,
                  lakeMinRadius: kk.lakeSettings.minRadius,
                  lakeMaxRadius: kk.lakeSettings.maxRadius,
                  lakeMaxRadiusAtFlux: kk.lakeSettings.maxRadiusAtFlux,
                  noLakeFluxCutoff: kk.lakeSettings.noLakeFluxCutoff,
                  widthOffset: kk.widthOffset,
                  needOutsideWaterDist: kk.needOutsideWaterBodyDist,
                  lakeRadiusNoiseAmplitude: kk.lakeRadiusNoiseAmplitude
                });
              if (kk.constructor !== xm || null === mk || "string" !== typeof kk.seed || null === Gk) return null;
              const {
                lakeRadiusNoiseAmplitude: Qk,
                ...hk
              } = Gk;
              return {
                seed: kk.seed,
                ...hk,
                lakeRadiusNoise: mk,
                lakeRadiusNoiseAmplitude: Qk
              }
            }(Qk),
            nk = function(kk) {
              const mk = Mm(kk.pointGenerator),
                Gk = jm(kk.lakeRadiusNoiseModifier),
                Qk = Zm({
                  minRadius: kk.minRadius,
                  maxRadius: kk.maxRadius,
                  minGapFromHydrologyWater: kk.minGapFromHydrologyWater,
                  needOutsideWaterDist: kk.needOutsideWaterDist,
                  lakeRadiusNoiseAmplitude: kk.lakeRadiusNoiseAmplitude
                });
              if (kk.constructor !== Qm || null === mk || null === Gk || "string" !== typeof kk.seed || null === Qk) return null;
              const {
                lakeRadiusNoiseAmplitude: hk,
                ...ck
              } = Qk;
              return {
                seed: kk.seed,
                points: mk,
                ...ck,
                lakeRadiusNoise: Gk,
                lakeRadiusNoiseAmplitude: hk
              }
            }(Qk.scatteredLakes),
            ek = dm(mk.biomesTotalFrequency),
            Xk = dm(mk.biomeOffsetBound);
          return null === Jk || null === dk || null === Zk || null === jk || null === Mk || null === nk || null === ek || null === Xk ? null : {
            seed: mk.seed,
            AG: ck,
            entries: xk,
            biomesTotalFrequency: ek,
            biomePoints: Jk,
            biomeOffset: dk,
            biomeOffsetBound: Xk,
            globalOffset: Zk,
            perturb: jk,
            IG: Boolean(Qk.IG),
            water: Mk,
            scatteredLakes: nk
          }
        }
        const Xm = [0, -1, 0],
          Um = [0, 1, 0],
          gm = [-1, 0, 0],
          lm = [1, 0, 0],
          pm = [0, 0, -1],
          qm = [0, 0, 1];

        function Cm(kk, mk) {
          const {
            OG: Gk,
            WG: Qk,
            shallowClusterY: hk,
            deepClusterY: ck
          } = kk;
          if (void 0 === Qk || void 0 === hk || void 0 === ck) return Gk;
          return Gk + (Qk - Gk) * Math.max(0, Math.min(1, (hk - mk) / (hk - ck)))
        }

        function om(kk, mk, Gk) {
          const Qk = [];
          return Gk.aG && Qk.push({
            offset: Xm,
            vH: kk[mk].id
          }), Gk.wG && Qk.push({
            offset: gm,
            vH: kk[`${mk}|meta|rot2|side`].id
          }, {
            offset: lm,
            vH: kk[`${mk}|meta|rot4|side`].id
          }, {
            offset: pm,
            vH: kk[`${mk}|meta|rot1|side`].id
          }, {
            offset: qm,
            vH: kk[`${mk}|meta|rot3|side`].id
          }), Gk.YG && Qk.push({
            offset: Um,
            vH: kk[`${mk}|meta|rot1|top`].id
          }), Qk
        }

        function Rm(kk, mk) {
          return null === mk ? function(kk) {
            return [{
              seedPrefix: "crystal",
              anchorOptions: om(kk, "Crystal", {
                aG: !0,
                wG: !0,
                YG: !0
              }),
              clusterBoxSize: 4,
              KG: .8,
              bG: 0,
              OG: .12,
              WG: .25,
              shallowClusterY: -20,
              deepClusterY: -85
            }, {
              seedPrefix: "mushroom",
              anchorOptions: om(kk, "Glowing Mushroom", {
                aG: !0,
                wG: !0,
                YG: !1
              }),
              clusterBoxSize: 4,
              KG: .7,
              bG: 2,
              OG: .58
            }]
          }(kk) : mk.map((mk => function(kk, mk) {
            const Gk = mk.tG;
            return {
              seedPrefix: mk.blockName,
              anchorOptions: om(kk, mk.blockName, {
                aG: mk.aG,
                wG: mk.wG,
                YG: mk.YG
              }),
              clusterBoxSize: 4,
              KG: mk.KG,
              bG: mk.bG,
              OG: mk.OG,
              WG: null === Gk || void 0 === Gk ? void 0 : Gk.WG,
              shallowClusterY: null === Gk || void 0 === Gk ? void 0 : Gk.VG,
              deepClusterY: null === Gk || void 0 === Gk ? void 0 : Gk.zG
            }
          }(kk, mk)))
        }

        function Pm(kk, mk, Gk, Qk, hk) {
          for (let Hk = 0; Hk < Gk.numCaveTypes; Hk++) {
            if (Qk && 0 !== Gk.caveTypeToBlockIds[Hk]) continue;
            const Jk = Gk.getOrGenerate(kk, mk, Hk, ck.d.FloorY);
            if (Jk === xk.m) continue;
            im(hk, Jk, Gk.getOrGenerate(kk, mk, Hk, ck.d.CeilingY))
          }
        }

        function Lm(kk, mk, Gk, Qk) {
          const hk = [];
          return Pm(kk, mk, Gk, Qk, hk), hk
        }

        function im(kk, mk, Gk) {
          let Qk = 0;
          for (; Qk < kk.length;) {
            const hk = kk[Qk];
            if (mk > hk.ceilingY) break;
            Gk < hk.floorY ? Qk++ : (mk = Math.min(hk.floorY, mk), Gk = Math.max(hk.ceilingY, Gk), kk.splice(Qk, 1))
          }
          kk.splice(Qk, 0, {
            floorY: mk,
            ceilingY: Gk
          })
        }
        class Im {
          constructor(kk) {
            this.caveHeightmapVals = kk
          }
          generate(kk, mk) {
            return Lm(kk, mk, this.caveHeightmapVals, !1)
          }
        }
        class Tm {
          constructor(kk, mk, Gk, Qk) {
            this.caveHeightmapVals = kk, this.heightmapVals = mk, this.surfaceMargin = Gk, this.minCaveHeight = Qk
          }
          generate(kk, mk) {
            const Gk = Lm(kk, mk, this.caveHeightmapVals, !0);
            if (0 === Gk.length) return Gk;
            const Qk = this.heightmapVals.getOrGenerate(kk, mk, ck.g.GroundHeight) - this.surfaceMargin,
              {
                minCaveHeight: hk
              } = this,
              xk = [];
            for (const ck of Gk) {
              const kk = Math.min(ck.ceilingY, Qk);
              kk - ck.floorY + 1 < hk || xk.push(kk === ck.ceilingY ? ck : {
                floorY: ck.floorY,
                ceilingY: kk
              })
            }
            return xk
          }
        }
        class Sm {
          constructor(kk, mk, Gk, hk) {
            this.heightmapVals = kk, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new Qk.o(new Im(mk)), this.decoratableCavesCache = new Qk.o(new Tm(mk, kk, Gk, hk))
          }
          getAllCaves(kk, mk) {
            return this.allCavesCache.getOrGenerate(kk, mk)
          }
          getGroundHeight(kk, mk) {
            return this.heightmapVals.getOrGenerate(kk, mk, ck.g.GroundHeight)
          }
          getDecoratableCaves(kk, mk) {
            return this.decoratableCavesCache.getOrGenerate(kk, mk)
          }
        }

        function um(kk, mk, Gk, Qk) {
          if (mk > Qk.getGroundHeight(kk, Gk)) return !1;
          const hk = Qk.getAllCaves(kk, Gk);
          for (const ck of hk)
            if (mk >= ck.floorY && mk <= ck.ceilingY) return !1;
          return !0
        }

        function Dm(kk, mk, Gk, Qk, hk, ck) {
          let xk = null;
          const Hk = [];
          for (const Jk of Qk) {
            um(kk + Jk.offset[0], mk + Jk.offset[1], Gk + Jk.offset[2], ck) && (Jk.offset === Xm ? xk = Jk : Hk.push(Jk))
          }
          return null !== xk ? xk : 0 === Hk.length ? null : Hk[Math.floor(hk * Hk.length)]
        }
        class am {
          constructor(kk, mk, Gk) {
            let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            this.Nj = mk, this.seed = Gk, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
            const ck = Rm(kk, Qk);
            let xk = 0,
              Hk = 0;
            for (const hk of ck) {
              var Jk;
              if (!Number.isInteger(hk.clusterBoxSize) || hk.clusterBoxSize < 2 || hk.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${hk.seedPrefix}" has invalid clusterBoxSize (${hk.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs at least one cell per axis).`);
              const kk = hk.clusterBoxSize >> 1;
              kk > xk && (xk = kk), Hk += Math.max(hk.OG, null !== (Jk = hk.WG) && void 0 !== Jk ? Jk : hk.OG)
            }
            if (Hk > 1) throw new Error(`Cave decoration cluster chances sum to ${Hk} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
            this.pointsGen = new hk.c("caveDeco", 10, !1, !0, Gk, 4, mk, null, !0), this.pointsGen.assertReachableFromChunkCentre(mk, xk), this.configs = ck, this.maxHalfBox = xk
          }
          getDecorationsForChunkColumn(kk, mk, Gk, Qk) {
            const hk = [],
              ck = this.Nj,
              xk = kk + ck,
              Hk = mk + ck,
              Jk = new Sm(Gk, Qk, 4, 3),
              dk = kk + (ck >> 1),
              Zk = mk + (ck >> 1),
              jk = this.pointsGen.getPointsAroundPoint(dk, Zk),
              Mk = this.maxHalfBox;
            for (const nk of jk) {
              const Gk = nk[0],
                Qk = nk[1];
              Gk + Mk <= kk || Gk - Mk >= xk || Qk + Mk <= mk || Qk - Mk >= Hk || this.collectClusterPlacements(Gk, Qk, kk, xk, mk, Hk, Jk, hk)
            }
            return hk
          }
          static addCaveDecorationsToChunk(kk, mk, Gk, Qk, hk, ck) {
            const xk = Gk + hk;
            for (const Hk of ck) Hk.y >= Gk && Hk.y < xk && kk.set(Hk.x - mk, Hk.y - Gk, Hk.z - Qk, Hk.vH)
          }
          collectClusterPlacements(kk, mk, Gk, Qk, hk, ck, xk, Hk) {
            const Jk = xk.getDecoratableCaves(kk, mk);
            if (0 === Jk.length) return;
            const Zk = new dk.f(`${this.seed}|${kk}|${mk}|cluster`),
              jk = Zk.next(),
              Mk = Zk.next(),
              nk = Zk.next(),
              ek = Jk[Math.floor(jk * Jk.length)],
              Xk = ek.floorY + Math.floor(Mk * (ek.ceilingY - ek.floorY + 1));
            let Uk = 0,
              gk = null;
            for (const dk of this.configs)
              if (Uk += Cm(dk, Xk), nk < Uk) {
                gk = dk;
                break
              } if (null === gk) return;
            const lk = [];
            if (this.scatterClusterCells(kk, Xk, mk, gk, xk, Zk, lk), !(lk.length < gk.bG))
              for (const dk of lk) dk.x >= Gk && dk.x < Qk && dk.z >= hk && dk.z < ck && Hk.push(dk)
          }
          scatterClusterCells(kk, mk, Gk, Qk, hk, ck, xk) {
            const {
              clusterBoxSize: Hk,
              KG: Jk,
              anchorOptions: dk
            } = Qk, Zk = Hk >> 1, jk = kk - Zk, Mk = mk - Zk, nk = Gk - Zk;
            for (let ek = 0; ek < Zk; ek++)
              for (let kk = 0; kk < Zk; kk++)
                for (let mk = 0; mk < Zk; mk++) {
                  const Gk = ck.next(),
                    Qk = ck.next(),
                    Hk = ck.next();
                  if (Gk >= Jk) continue;
                  const Zk = Math.floor(8 * Qk),
                    Xk = jk + 2 * ek + (1 & Zk),
                    Uk = Mk + 2 * kk + (Zk >> 1 & 1),
                    gk = nk + 2 * mk + (Zk >> 2 & 1);
                  if (!wm(Xk, Uk, gk, hk)) continue;
                  const lk = Dm(Xk, Uk, gk, dk, Hk, hk);
                  null !== lk && xk.push({
                    x: Xk,
                    y: Uk,
                    z: gk,
                    vH: lk.vH
                  })
                }
          }
        }

        function wm(kk, mk, Gk, Qk) {
          const hk = Qk.getDecoratableCaves(kk, Gk);
          for (const ck of hk)
            if (mk >= ck.floorY && mk <= ck.ceilingY) return !0;
          return !1
        }
        var Em = Gk(66196);
        const Ym = [{
          blockName: "Moonstone Ore",
          radius: 2,
          GQ: 40,
          PG: -85,
          LG: -85,
          QQ: .5
        }, {
          blockName: "Diamond Ore",
          radius: 2,
          GQ: 13,
          PG: -100,
          LG: -85,
          QQ: .28
        }, {
          blockName: "Gold Ore",
          radius: 2,
          GQ: 10,
          PG: -100,
          LG: -75,
          QQ: .4
        }, {
          blockName: "Iron Ore",
          radius: 2,
          GQ: 5,
          PG: -80,
          LG: 15,
          QQ: .5
        }, {
          blockName: "Coal Ore",
          radius: 3,
          GQ: 4,
          PG: -60,
          LG: 40,
          QQ: .5
        }];
        class Om {
          constructor(kk, mk, Gk, Qk) {
            this.seed = mk, this.Nj = Gk, this.kQ = void 0, this.kQ = Qk.map((Qk => {
              const ck = new hk.c("ore", Qk.GQ, !1, !0, `${mk}${Qk.blockName}`, 20, Gk, null, !0);
              return ck.assertReachableFromChunkCentre(Gk, Qk.radius), {
                vH: (0, Jk.C)(Qk.blockName, kk),
                radius: Qk.radius,
                GQ: Qk.GQ,
                PG: Qk.PG,
                LG: Qk.LG,
                QQ: Qk.QQ,
                pointGenerator: ck
              }
            }))
          }
          getOreBlocksForChunk(kk, mk) {
            const Gk = [],
              hk = new dk.f(`${kk}${mk}${this.seed}oreExists`);
            for (const ck of this.kQ) {
              const xk = ck.pointGenerator.getPointsAroundPoint(kk + this.Nj / 2, mk + this.Nj / 2),
                Hk = kk + this.Nj + ck.radius,
                Jk = kk - ck.radius - 1,
                Zk = mk + this.Nj + ck.radius,
                jk = mk - ck.radius - 1;
              for (const Mk of xk) {
                if (Mk[0] >= Hk || Mk[0] <= Jk || Mk[1] >= Zk || Mk[1] <= jk) continue;
                const xk = new dk.f(`${Mk[0]}${Mk[1]}${this.seed}ore`),
                  nk = Math.floor(xk.next() * (ck.LG + 1 - ck.PG)) + ck.PG,
                  ek = Math.max(kk, Mk[0] - ck.radius),
                  Xk = Math.min(kk + this.Nj - 1, Mk[0] + ck.radius),
                  Uk = Math.max(mk, Mk[1] - ck.radius),
                  gk = Math.min(mk + this.Nj - 1, Mk[1] + ck.radius);
                for (let kk = ek; kk <= Xk; kk++)
                  for (let mk = Uk; mk <= gk; mk++) {
                    (0, Qk.G)(Mk, kk, mk) > ck.radius || (hk.next() >= ck.QQ || Gk.push(kk, nk, mk, ck.vH))
                  }
              }
            }
            return new Int32Array(Gk)
          }
          addOresToChunk(kk, mk, Gk, Qk, hk, xk, Hk) {
            const Jk = Gk + this.Nj,
              dk = Hk.length;
            for (let Zk = 0; Zk < dk; Zk += 4) {
              const dk = Hk[Zk + 1];
              if (dk < Gk || dk >= Jk) continue;
              const jk = Hk[Zk],
                Mk = Hk[Zk + 2];
              if (dk < xk.get(jk, Mk, ck.g.GroundHeight) - hk) {
                const hk = Hk[Zk + 3];
                kk.set(jk - mk, dk - Gk, Mk - Qk, hk)
              }
            }
          }
        }
        class Km {
          constructor() {
            this.blocks = [], this.startY = 0
          }
          set(kk, mk, Gk, Qk) {
            return this.blocks.push(kk, this.startY + mk, Gk, Qk), Qk
          }
        }
        class bm {
          constructor(kk, mk, Gk, Qk) {
            this.Nj = kk, this.biomeSelector = mk, this.seed = Gk, this.random = new dk.f(""), this.lilyPadId = void 0, this.lilyPadId = Qk["Lily Pad"].id
          }
          getInfoForChunkColumn(kk, mk, Gk, Qk, hk, Hk) {
            const Jk = [],
              dk = [],
              Zk = [],
              jk = new Km;
            let Mk = 1 / 0,
              nk = -1 / 0,
              ek = !1;
            for (let Xk = kk; Xk < kk + this.Nj; Xk++)
              for (let Uk = mk; Uk < mk + this.Nj; Uk++) {
                const gk = this.biomeSelector.getBiomeFromId(hk.biomeIds.get(Xk, Uk)),
                  pk = Gk.getOrGenerate(Xk, Uk, ck.g.GroundHeight),
                  qk = Gk.getOrGenerate(Xk, Uk, ck.g.WaterHeight);
                Mk = Math.min(Mk, pk), nk = Math.max(nk, pk);
                const Ck = Xk - kk,
                  Rk = Uk - mk;
                if (qk !== xk.q) {
                  ek = !0, pk < qk && Jk.push(Ck, Rk, pk + 1, qk, gk.topwaterBlockType), gk.hasScatteredLakes && 1 === Gk.getOrGenerate(Xk, Uk, ck.g.IsLake) && (this.random.reseed(`${Xk}|${Uk}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(Xk, Uk, Gk) && Zk.push(Ck, qk + 1, Rk, this.lilyPadId));
                  continue
                }
                let Pk = gk.floraGenerator;
                if (gk.hasScatteredLakes && this.isBesideLake(Xk, Uk, Gk) && (this.random.reseed(`${Xk}|${Uk}|${this.seed}oasisShore`), this.random.next() < .85 && (dk.push(Ck, pk, Rk), Pk = this.biomeSelector.baseBiome.floraGenerator)), !lk.isInCave(Xk, pk, Uk, Qk) && !rk.e.isWithinFixedPointPrefab(Xk, Uk, Hk))
                  for (let Gk = pk + 1; Gk <= pk + gk.maxFloraHeight; Gk += this.Nj) jk.startY = Gk, Pk.addBiomeFloraToColumn(jk, kk, mk, Xk, Gk, Uk, pk)
              }
            return {
              minTerrainHeight: Mk,
              maxTerrainHeight: nk,
              hasWater: ek,
              water: new Int32Array(Jk),
              banks: new Int32Array(dk),
              flora: new Int32Array(jk.blocks),
              lilyPads: new Int32Array(Zk)
            }
          }
          isInsideWater(kk, mk, Gk) {
            return Gk.getOrGenerate(kk + 1, mk, ck.g.WaterHeight) !== xk.q && Gk.getOrGenerate(kk - 1, mk, ck.g.WaterHeight) !== xk.q && Gk.getOrGenerate(kk, mk + 1, ck.g.WaterHeight) !== xk.q && Gk.getOrGenerate(kk, mk - 1, ck.g.WaterHeight) !== xk.q
          }
          isBesideLake(kk, mk, Gk) {
            return this.isLakeWater(kk + 1, mk, Gk) || this.isLakeWater(kk - 1, mk, Gk) || this.isLakeWater(kk, mk + 1, Gk) || this.isLakeWater(kk, mk - 1, Gk)
          }
          isLakeWater(kk, mk, Gk) {
            return Gk.getOrGenerate(kk, mk, ck.g.WaterHeight) !== xk.q && 1 === Gk.getOrGenerate(kk, mk, ck.g.IsLake)
          }
        }
        const tm = ["getPointsAroundPoint", "_getPointsSurroundingCell", "getCell", "getCellCoordFromGlobalCoord", "generateRandomPointsForCell", "getClosestPoint"];

        function Bm(kk, mk, Gk) {
          return "object" === typeof kk && null !== kk && kk.constructor === mk && Gk.every((Gk => kk[Gk] === mk.prototype[Gk]))
        }

        function Nm(kk) {
          return 0 | kk
        }

        function Wm(kk) {
          const mk = [];
          for (const Gk of kk) {
            const kk = dm(Gk);
            if (null === kk) return null;
            mk.push(kk)
          }
          return mk
        }

        function Vm(kk) {
          if (!Bm(kk, hk.c, tm)) return null;
          const mk = kk,
            Gk = dm(mk.gridSize),
            Qk = dm(mk.minDist);
          return mk.useJitteredGrid && mk.useKthClosestPoint && "string" === typeof mk.seed && null !== Gk && null !== Qk ? {
            seed: mk.seed,
            gridSize: Gk,
            minDistance: Qk
          } : null
        }

        function zm(kk) {
          const mk = [];
          for (const jk of kk.anchorOptions) {
            const kk = Wm([jk.offset[0], jk.offset[1], jk.offset[2], jk.vH]);
            if (null === kk) return null;
            const [Gk, Qk, hk, ck] = kk;
            mk.push({
              offset: [Gk, Qk, hk],
              vH: ck,
              below: jk.offset === Xm
            })
          }
          const Gk = Wm([kk.clusterBoxSize, kk.KG, kk.bG, kk.OG]);
          if (null === Gk) return null;
          const [Qk, hk, ck, xk] = Gk, {
            WG: Hk,
            shallowClusterY: Jk,
            deepClusterY: dk
          } = kk;
          let Zk = null;
          if (void 0 !== Hk && void 0 !== Jk && void 0 !== dk) {
            const kk = Wm([Hk, Jk, dk]);
            if (null === kk) return null;
            Zk = [kk[0], kk[1], kk[2]]
          }
          return {
            anchors: mk,
            clusterBoxSize: Qk,
            KG: hk,
            bG: ck,
            OG: xk,
            ramp: Zk
          }
        }

        function Am(kk) {
          if (!Bm(kk, Em.e, ["addBiomeFloraToColumn"])) return null;
          const mk = kk,
            Gk = Wm([mk.grassChance, mk.tallGrassChance, mk.cornChance, mk.spectralGrassChance, mk.pineGrassChance, mk.pineFernChance, mk.jungleTallGrassChance, mk.catnipChance, mk.autumnFernChance]),
            Qk = Wm([mk.cactusChance, mk.maxCactusHeight]),
            ck = function(kk) {
              const mk = dm(kk.totalFlowerPatchChance);
              if (null === mk) return;
              if (!kk.doFlowerGen || !(mk > 0)) return null;
              const Gk = kk.flowerPatchPointGen,
                Qk = Bm(Gk, hk.c, tm) ? Mm(Gk) : null,
                ck = dm(kk.maxPatchRadius);
              if (null === Qk || null === ck || !Array.isArray(kk.flowerInfos)) return;
              const xk = [];
              for (const hk of kk.flowerInfos) {
                var Hk, Jk;
                const mk = Wm([null === hk || void 0 === hk ? void 0 : hk.patchChance, null === hk || void 0 === hk ? void 0 : hk.insidePatchSpawnChance, null === hk || void 0 === hk ? void 0 : hk.patchRadius]),
                  Gk = dm(null === (Hk = kk.blockMetadata) || void 0 === Hk || null === (Jk = Hk[null === hk || void 0 === hk ? void 0 : hk.flower]) || void 0 === Jk ? void 0 : Jk.id);
                if (null === mk || null === Gk) return;
                const [Qk, ck, dk] = mk;
                xk.push({
                  patchChance: Qk,
                  insidePatchSpawnChance: ck,
                  patchRadius: dk,
                  vH: Nm(Gk)
                })
              }
              return {
                points: Qk,
                flowers: xk,
                maxPatchRadius: ck,
                totalPatchChance: mk
              }
            }(mk);
          if (32 !== mk.Nj || "string" !== typeof mk.seed || null === Gk || null === Qk || void 0 === ck) return null;
          const xk = [mk.grassId, mk.tallGrassId, mk.tallGrassTopId, mk.cornSeedsId, mk.cornPlantId, mk.spectralGrassId, mk.pineGrassId, mk.pineFernId, mk.jungleTallGrassId, mk.jungleTallGrassTopId, mk.catnipId, mk.autumnFernId, mk.cactusId, mk.fatCactusId].map(Nm);
          return {
            seed: mk.seed,
            chances: Gk,
            ids: xk,
            cactusChance: Qk[0],
            maxCactusHeight: Qk[1],
            flowers: ck
          }
        }

        function ym(kk) {
          const {
            biomeSelector: mk,
            surfaceGenerator: Gk,
            caveDecorationGenerator: Qk,
            chunkFiller: hk
          } = kk, ck = hk.oreGenerator;
          if (32 !== kk.Nj || !Bm(mk, km.c, ["getBiomeFromId"]) || !Bm(Gk, bm, ["getInfoForChunkColumn", "isInsideWater", "isBesideLake", "isLakeWater"]) || 32 !== Gk.Nj || Gk.biomeSelector !== mk || "string" !== typeof Gk.seed || ck.seed !== Gk.seed || Qk.seed !== Gk.seed) return null;
          const xk = function(kk) {
              if (!Bm(kk, Om, ["getOreBlocksForChunk"]) || 32 !== kk.Nj) return null;
              const mk = [];
              for (const Gk of kk.kQ) {
                const kk = Vm(Gk.pointGenerator),
                  Qk = Wm([Gk.radius, Gk.PG, Gk.LG, Gk.QQ]);
                if (null === kk || null === Qk) return null;
                const [hk, ck, xk, Hk] = Qk;
                mk.push({
                  vH: Nm(Gk.vH),
                  radius: hk,
                  PG: ck,
                  LG: xk,
                  QQ: Hk,
                  points: kk
                })
              }
              return mk
            }(ck),
            Hk = function(kk, mk) {
              if (!Bm(kk, am, ["getDecorationsForChunkColumn", "collectClusterPlacements", "scatterClusterCells"]) || 32 !== kk.Nj) return null;
              const Gk = Vm(kk.pointsGen),
                Qk = dm(kk.maxHalfBox),
                {
                  numCaveTypes: hk,
                  caveTypeToBlockId: ck
                } = mk.caveMetadataForChunkCache;
              if (null === Gk || null === Qk || 16 !== hk) return null;
              const xk = [];
              for (const Jk of kk.configs) {
                const kk = zm(Jk);
                if (null === kk) return null;
                xk.push(kk)
              }
              const Hk = [];
              for (let Jk = 0; Jk < 16; Jk++) Hk.push(0 === ck[Jk]);
              return {
                points: Gk,
                configs: xk,
                maxHalfBox: Qk,
                air: Hk
              }
            }(Qk, kk.caveGenerator);
          if (null === xk || null === Hk) return null;
          const Jk = [],
            dk = [],
            Zk = kk => {
              let mk = Jk.indexOf(kk);
              if (-1 === mk) {
                const Gk = Am(kk);
                if (null === Gk) return -1;
                mk = Jk.length, Jk.push(kk), dk.push(Gk)
              }
              return mk
            },
            jk = [];
          for (const {
              biome: nk
            }
            of mk.AG) {
            const kk = Zk(nk.floraGenerator),
              mk = dm(nk.maxFloraHeight);
            if (nk.oreGenerator !== ck || -1 === kk || null === mk) return null;
            jk.push({
              topwaterBlock: Nm(nk.topwaterBlockType),
              hasScatteredLakes: Boolean(nk.hasScatteredLakes),
              maxFloraHeight: mk,
              flora: kk
            })
          }
          const Mk = Zk(mk.baseBiome.floraGenerator);
          return -1 === Mk ? null : {
            seed: Gk.seed,
            kQ: xk,
            uG: Hk,
            floras: dk,
            AG: jk,
            baseFlora: Mk,
            lilyPadId: Nm(Gk.lilyPadId)
          }
        }
        const Fm = [0, 90, 180, 270];

        function fm(kk) {
          var mk;
          return null === kk ? null : null !== (mk = dm(kk)) && void 0 !== mk ? mk : void 0
        }

        function rm(kk) {
          if (!Bm(kk, dk.e, ["sample"])) return null;
          const mk = kk.distribution;
          if (!Array.isArray(mk) || 0 === mk.length) return null;
          const Gk = [],
            Qk = [];
          for (const hk of mk) {
            const kk = dm(hk.cumulativeProbability);
            if (null === kk) return null;
            Gk.push(kk), Qk.push(hk.value)
          }
          return {
            spec: {
              cumulative: Gk
            },
            values: Qk
          }
        }

        function sm(kk, mk) {
          if (!Array.isArray(kk)) return null;
          const Gk = [];
          for (const Qk of kk) {
            const kk = dm(Qk.localX),
              hk = dm(Qk.localY),
              ck = dm(Qk.localZ),
              xk = rm(Qk[mk]);
            if (null === kk || null === hk || null === ck || null === xk) return null;
            Gk.push({
              local: [kk, hk, ck],
              Jj: xk.spec
            })
          }
          return Gk
        }

        function kG(kk, mk) {
          if (null === kk) return null;
          if ("object" !== typeof kk || void 0 === kk) return;
          const {
            density: Gk,
            distribution: Qk
          } = kk, hk = dm(Gk), ck = rm(Qk);
          if (null === hk || null === ck) return;
          const xk = [];
          for (const Hk of ck.values) {
            const kk = null === Hk ? -1 : mk(Hk);
            if (-2 === kk) return;
            xk.push(kk)
          }
          return {
            density: hk,
            Jj: ck.spec,
            prefabs: xk
          }
        }

        function mG(kk) {
          var mk, Gk, Qk;
          const {
            biomeSelector: xk,
            treeGenerator: Hk,
            prefabGenerator: dk
          } = kk, Zk = dk, jk = Hk;
          if (32 !== kk.Nj || 32 !== Zk.Nj || !Bm(kk, MQ, ["getDistToLakeEdge"]) || !Bm(kk.waterBodyGenerator, xm, ["getDistToScatteredLakeEdge"]) || !Bm(dk, EG, ["getPrefabsForChunk", "prefabRandomAt", "getPrefabGroundingInfo", "getSurfaceGroundingInfoFromGroundingPoints", "getCaveGroundingInfoFromGroundingPoints", "prefabAtPoint"]) || !Bm(xk, km.c, ["getBiome", "regionMayHaveVeryHighSurfacePrefabs", "getBiomeForBiomePoint", "getBiomeOffsets", "getBiomeFromId"]) || "string" !== typeof Zk.seed) return null;
          const nk = Zk.seed,
            ek = dm(Zk.prefabRadius),
            Xk = rm(JG),
            Uk = rm(dG);
          if (null === ek || null === Xk || null === Uk || !Xk.values.every((kk => Fm.includes(kk))) || !Uk.values.every((kk => "boolean" === typeof kk))) return null;
          const gk = [],
            lk = Zk.prefabCentrePointGeneratorPerDensityPerType;
          for (const hk in lk) {
            const kk = lk[hk];
            for (const mk in kk) {
              const Gk = kk[mk];
              if (null === Gk) continue;
              const Qk = Vm(Gk);
              if (null === Qk) return null;
              gk.push({
                prefabType: Number(hk),
                density: Number(mk),
                points: Qk
              })
            }
          }
          const pk = [],
            qk = [],
            Ck = kk => {
              let mk = pk.indexOf(kk);
              if (-1 === mk) {
                const Gk = "object" === typeof kk && null !== kk ? function(kk) {
                  const mk = [dm(kk.dimensionX), dm(kk.dimensionY), dm(kk.dimensionZ)],
                    Gk = dm(kk.groundingRadius),
                    Qk = dm(kk.yOffset),
                    hk = dm(kk.clearingRadiusSquared);
                  if (mk.includes(null) || null === Gk || null === Qk || null === hk) return null;
                  const ck = "centre" === kk.groundingPoints,
                    xk = [];
                  if (!ck) {
                    if (!Array.isArray(kk.groundingPoints)) return null;
                    for (const mk of kk.groundingPoints) {
                      const kk = dm(mk.localX),
                        Gk = dm(mk.localZ);
                      if (null === kk || null === Gk) return null;
                      xk.push([kk, Gk])
                    }
                  }
                  const Hk = kk.undergroundYInterval;
                  let Jk = null;
                  if (null !== Hk) {
                    if ("object" !== typeof Hk || void 0 === Hk) return null;
                    const {
                      PG: kk,
                      LG: mk
                    } = Hk, Gk = dm(kk), Qk = dm(mk);
                    if (null === Gk || null === Qk) return null;
                    Jk = [Gk, Qk]
                  }
                  const dk = sm(kk.chestLocations, "qualityDistribution"),
                    Zk = sm(kk.spawnerBlockLocations, "mobTypeDistribution");
                  return null === dk || null === Zk ? null : {
                    dims: mk,
                    centreGrounding: ck,
                    groundingPoints: xk,
                    groundingRadius: Gk,
                    underground: Jk,
                    yOffset: Qk,
                    transformations: Boolean(kk.transformationsEnabled),
                    clearingRadiusSq: hk,
                    chests: dk,
                    spawners: Zk
                  }
                }(kk) : null;
                if (null === Gk) return -2;
                mk = pk.length, pk.push(kk), qk.push(Gk)
              }
              return mk
            };
          let Rk = !0;
          const Pk = Bm(Hk, AG, ["getTreesForChunk", "getRandTreeInfo"]) && jk.seed === nk ? function(kk) {
              const mk = kk.variableDensitySettings;
              if (!Bm(kk, hk.c, [...tm, "isPoint", "poissonCell", "backendPoints"]) || kk.useJitteredGrid || !kk.useIsPoint || null === mk || "string" !== typeof kk.seed) return null;
              const Gk = dm(kk.gridSize),
                Qk = dm(kk.minDist),
                ck = dm(kk.gridSize - (kk.customCellGap || kk.minDist)),
                xk = dm(mk.min),
                Hk = dm(mk.max);
              return null === Gk || null === Qk || null === ck || null === xk || null === Hk ? null : {
                cells: {
                  seed: kk.seed,
                  gridSize: Gk,
                  minDistance: Qk,
                  shapeSize: ck
                },
                min: xk,
                max: Hk
              }
            }(jk.treePointGen) : null,
            Lk = dm(jk.maxTreeRadius);
          null !== Pk && null !== Lk && Pk.max > Pk.min || (Rk = !1);
          const ik = null !== (mk = null === Pk || void 0 === Pk ? void 0 : Pk.max) && void 0 !== mk ? mk : 0,
            Ik = function(kk) {
              const mk = dm(kk.minTreeHeight),
                Gk = dm(kk.maxTreeHeight);
              if (null === mk || null === Gk || "object" !== typeof kk.treeInfos || null === kk.treeInfos) return null;
              const Qk = {};
              for (const hk of Object.keys(kk.treeInfos)) {
                const ck = kk.treeInfos[hk],
                  xk = Number(hk);
                if (void 0 === ck || !Number.isInteger(xk) || xk < 0 || xk > 255) return null;
                const Hk = void 0 === ck.minHeight || null === ck.minHeight ? mk : dm(ck.minHeight),
                  Jk = void 0 === ck.maxHeight || null === ck.maxHeight ? Gk : dm(ck.maxHeight),
                  dk = dm(ck.vineProbability);
                if (null === Hk || null === Jk || null === dk) return null;
                Qk[xk] = {
                  minHeight: Hk,
                  maxHeight: Jk,
                  vineProbability: dk
                }
              }
              return Qk
            }(jk);
          null === Ik && (Rk = !1);
          const Tk = [];
          for (const {
              biome: hk
            }
            of xk.AG) {
            if (hk.getRandomPrefab !== sk.g.prototype.getRandomPrefab || hk.hasPrefabs !== sk.g.prototype.hasPrefabs || hk.allowsPrefab !== sk.g.prototype.allowsPrefab) return null;
            let mk = null;
            if (hk.canPlaceSurfacePrefab !== sk.g.prototype.canPlaceSurfacePrefab) {
              const Gk = hk;
              if (mk = dm(Gk.maxPrefabDistFromLakeEdge), !(hk instanceof sk.I) || hk.canPlaceSurfacePrefab !== sk.I.prototype.canPlaceSurfacePrefab || Gk.worldGenerator !== kk || null === mk) return null
            }
            const Gk = hk.prefabDataPerType,
              Qk = kG(Gk[ck.n.SURFACE], Ck),
              xk = kG(Gk[ck.n.UNDERGROUND], Ck),
              Hk = fm(hk.maxSurfacePrefabRelief);
            if (void 0 === Qk || void 0 === xk || void 0 === Hk) return null;
            const Jk = fm(hk.treeMinDist),
              dk = [];
            let Zk = 0;
            if (void 0 !== Jk && hk.getTotalTreeChance === sk.g.prototype.getTotalTreeChance && Array.isArray(hk.treeChances)) {
              const kk = dm(hk.getTotalTreeChance());
              Zk = null !== kk && void 0 !== kk ? kk : 0;
              for (const mk of hk.treeChances) {
                const kk = dm(mk.treeType),
                  Gk = dm(mk.chance);
                if (null === kk || null === Gk || null !== Ik && void 0 === Ik[kk]) {
                  Rk = !1;
                  break
                }
                dk.push([kk, Gk])
              }
              null === Jk || null !== kk && Number.isFinite(kk) && kk > 0 || (Rk = !1)
            } else Rk = !1;
            Tk.push({
              tables: [Qk, xk],
              lakeEdgeMax: mk,
              maxRelief: Hk,
              treeMinDist: null !== Jk && void 0 !== Jk ? Jk : null,
              densityDist: (null !== Jk && void 0 !== Jk ? Jk : 0) || ik,
              treeChances: dk,
              totalTreeChance: Zk
            })
          }
          return {
            spec: {
              seed: nk,
              prefabRadius: ek,
              Gw: gk,
              rotation: Xk.spec,
              mirror: Uk.spec,
              rotationValues: Xk.values,
              mirrorValues: Uk.values,
              prefabs: qk,
              AG: Tk,
              treePoints: null !== (Gk = null === Pk || void 0 === Pk ? void 0 : Pk.cells) && void 0 !== Gk ? Gk : {
                seed: nk,
                gridSize: 128,
                minDistance: 6,
                shapeSize: 126
              },
              treeMin: null !== (Qk = null === Pk || void 0 === Pk ? void 0 : Pk.min) && void 0 !== Qk ? Qk : 0,
              treeMax: ik,
              maxTreeRadius: null !== Lk && void 0 !== Lk ? Lk : 0,
              treeInfos: GG(Ik),
              fallenLogType: Jk.s.FallenLog
            },
            live: {
              prefabs: pk,
              rotationValues: Xk.values,
              mirrorValues: Uk.values
            },
            stages: Mk.A | (Rk ? Mk.D : 0)
          }
        }

        function GG(kk) {
          const mk = [];
          if (null === kk) return mk;
          const Gk = Math.max(-1, ...Object.keys(kk).map(Number));
          for (let hk = 0; hk <= Gk; hk++) {
            var Qk;
            mk.push(null !== (Qk = kk[hk]) && void 0 !== Qk ? Qk : {
              minHeight: 0,
              maxHeight: 0,
              vineProbability: 0
            })
          }
          return mk
        }

        function QG(kk) {
          return JSON.stringify(kk).slice(1, -1)
        }

        function hG(kk) {
          if (!Bm(kk, dk.j, ["sample"])) return null;
          const mk = kk.uniformRealDistribution;
          if (!Bm(mk, dk.k, ["sample"])) return null;
          const {
            multiplier: Gk,
            offset: Qk
          } = mk, hk = dm(Gk), ck = dm(Qk);
          return null !== hk && null !== ck && Number.isFinite(hk) && Number.isFinite(ck) ? {
            multiplier: hk,
            offset: ck
          } : null
        }

        function cG(kk, mk) {
          if ("object" !== typeof kk || null === kk) return null;
          const {
            name: Gk,
            amountDistribution: Qk,
            attributesDistribution: hk
          } = kk;
          if ("string" !== typeof Gk) return null;
          const ck = null === Qk ? null : hG(Qk);
          if (null !== Qk && null === ck) return null;
          let xk = null;
          if (null !== hk) {
            if (!Bm(hk, eG, ["sample"])) return null;
            const kk = hk.mobType;
            if ("string" !== typeof kk) return null;
            xk = QG(kk)
          }
          const Hk = mk.getPossibleEnchantmentsForItem(Gk);
          return Array.isArray(Hk) && new Set(Hk).size === Hk.length && Hk.every((kk => "string" === typeof kk && ! function(kk) {
            return /^(0|[1-9][0-9]*)$/.test(kk) && Number(kk) < 2 ** 32 - 1
          }(kk))) ? {
            name: QG(Gk),
            amount: ck,
            mob: xk,
            perks: Hk.map(QG)
          } : null
        }

        function xG(kk, mk) {
          if (!Bm(kk, XG, ["sample", "getEnchantmentAttributesForItem"])) return null;
          const {
            itemCategoryDistributions: Gk,
            shouldEnchantDistribution: Qk,
            enchantmentTier: hk
          } = kk;
          if (!Array.isArray(Gk) || !Bm(Qk, dk.d, ["sample"]) || "string" !== typeof hk) return null;
          const ck = dm(Qk.probability),
            xk = Object.hasOwn(vk, hk) ? dm(vk[hk]) : null;
          if (null === ck || null === xk) return null;
          const Hk = [];
          for (const Jk of Gk) {
            const kk = hG(Jk.numItemsDistribution),
              Gk = rm(Jk.itemDistribution);
            if (null === kk || null === Gk) return null;
            const Qk = [];
            for (const hk of Gk.values) {
              const kk = cG(hk, mk);
              if (null === kk) return null;
              Qk.push(kk)
            }
            Hk.push({
              numItems: kk,
              Jj: Gk.spec,
              items: Qk
            })
          }
          return {
            categories: Hk,
            enchantProbability: ck,
            tier: QG(hk),
            enchantments: xk
          }
        }

        function HG() {
          const kk = MG();
          if (void 0 === kk || !Bm(kk, Ik, ["getPossibleEnchantmentsForItem", "chooseRandomEnchantmentAttributes"]) || 3 !== Sk || ! function() {
              let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Fk;
              const mk = [],
                Gk = Uint8Array.from({
                  length: 34
                }, ((kk, mk) => 7 * mk + 3)),
                Qk = kk(fk, 21, (kk => (mk.push(kk), Gk.slice(0, kk))))();
              let hk = "";
              for (let ck = 33; ck >= 13; ck--) hk += fk[63 & Gk[ck]];
              return 1 === mk.length && 34 === mk[0] && Qk === hk
            }()) return null;
          const mk = [];
          for (const Qk of [Jk.h.COMMON, Jk.h.UNCOMMON, Jk.h.RARE, Jk.h.EPIC, Jk.h.LEGENDARY]) {
            if (Qk !== mk.length) return null;
            const Gk = xG(DG[Qk], kk);
            if (null === Gk) return null;
            mk.push(Gk)
          }
          const Gk = rm(nG);
          return null !== Gk && Gk.values.every((kk => "string" === typeof kk)) ? {
            slots: Jk.i,
            qualities: mk,
            adjectives: Gk.spec,
            adjectiveNames: Gk.values.map(QG),
            alphabet: fk
          } : null
        }
        const JG = new dk.e([{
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
          dG = new dk.e([{
            value: !1,
            weight: 1
          }, {
            value: !0,
            weight: 1
          }]);
        let ZG, jG = function(kk) {
          return kk[kk.GUARANTEED_AIR = -1] = "GUARANTEED_AIR", kk
        }({});

        function MG() {
          return ZG
        }
        const nG = new dk.e(["Powerful", "Legendary", "Majestic", "Fearless", "Celestial", "Mythic", "Epic", "Ethereal", "Omniscient", "Omnipotent", "Arcane", "Enigmatic", "Formidable", "Indomitable", "Luminous", "Ferocious", "Astral", "Unyielding", "Celestine", "Ascendant", "Otherworldly", "Runic", "Fabled", "Primordial", "Cosmic", "Enkindled"].map((kk => ({
          value: kk,
          weight: 1
        }))));
        class eG {
          constructor(kk) {
            this.mobType = kk
          }
          sample(kk) {
            const mk = `${nG.sample(kk)} ${this.mobType}`;
            return {
              customDisplayName: mk,
              customAttributes: {
                mobSettings: {
                  name: mk
                }
              }
            }
          }
        }
        class XG {
          constructor(kk) {
            this.itemCategoryDistributions = void 0, this.shouldEnchantDistribution = void 0, this.enchantmentTier = void 0;
            const mk = [];
            for (const Qk of kk.itemCategories) {
              const kk = new dk.j(Qk.minItems, Qk.maxItems + 1),
                hk = [];
              for (const mk of Qk.items) {
                var Gk;
                const kk = mk.amount ? new dk.j(mk.amount.min, mk.amount.max + 1) : null,
                  Qk = null !== (Gk = mk.itemAttributesDistribution) && void 0 !== Gk ? Gk : null;
                hk.push({
                  weight: mk.frequency,
                  value: {
                    name: mk.name,
                    amountDistribution: kk,
                    attributesDistribution: Qk
                  }
                })
              }
              const ck = new dk.e(hk);
              mk.push({
                numItemsDistribution: kk,
                itemDistribution: ck
              })
            }
            this.itemCategoryDistributions = mk, this.shouldEnchantDistribution = new dk.d(kk.enchantmentProbability), this.enchantmentTier = kk.enchantmentTier
          }
          sample(kk, mk) {
            const Gk = Array(Jk.i).fill(null);
            let Qk = 0;
            for (const Jk of this.itemCategoryDistributions) {
              const dk = Jk.numItemsDistribution.sample(kk);
              for (let Mk = 0; Mk < dk; Mk++, Qk++) {
                var hk, ck, xk, Hk, Zk, jk;
                const dk = Jk.itemDistribution.sample(kk),
                  Mk = dk.name,
                  nk = null !== (hk = null === (ck = dk.amountDistribution) || void 0 === ck ? void 0 : ck.sample(kk)) && void 0 !== hk ? hk : null,
                  ek = null !== (xk = null === (Hk = dk.attributesDistribution) || void 0 === Hk ? void 0 : Hk.sample(kk)) && void 0 !== xk ? xk : {},
                  Xk = null !== (Zk = this.getEnchantmentAttributesForItem(kk, mk, Mk)) && void 0 !== Zk ? Zk : {};
                Gk[Qk] = {
                  name: Mk,
                  amount: nk,
                  attributes: {
                    ...ek,
                    customAttributes: {
                      ...null !== (jk = ek.customAttributes) && void 0 !== jk ? jk : {},
                      ...Xk
                    }
                  }
                }
              }
            }
            return (0, dk.n)(Gk, kk), Gk
          }
          getEnchantmentAttributesForItem(kk, mk, Gk) {
            if (!this.shouldEnchantDistribution.sample(kk)) return null;
            const Qk = ZG.getPossibleEnchantmentsForItem(Gk);
            return 0 === Qk.length ? null : ZG.chooseRandomEnchantmentAttributes(kk, this.enchantmentTier, Qk, mk())
          }
        }

        function UG(kk, mk) {
          let Gk = 0;
          for (const ck of kk) Gk += ck.frequency;
          const Qk = mk / Gk,
            hk = [];
          for (const ck of kk) hk.push({
            ...ck,
            frequency: ck.frequency * Qk
          });
          return hk
        }
        var gG = function(kk) {
          return kk.WOOD = "Wood", kk.STONE = "Stone", kk.IRON = "Iron", kk.GOLD = "Gold", kk.DIAMOND = "Diamond", kk
        }(gG || {});
        const lG = {
            name: "Coal",
            frequency: 1,
            amount: {
              min: 5,
              max: 15
            }
          },
          pG = {
            name: "Iron Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          qG = {
            name: "Gold Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          CG = {
            name: "Diamond",
            frequency: 1,
            amount: {
              min: 2,
              max: 4
            }
          },
          oG = {
            name: "Spirit Saddle",
            frequency: .5,
            amount: null
          };

        function RG(kk) {
          return UG([{
            name: "Aura XP Potion",
            frequency: 4,
            amount: null
          }, {
            name: "Aura XP Potion II",
            frequency: 1,
            amount: null
          }], kk)
        }

        function PG(kk) {
          return UG([...UG([{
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
          }], 4), ...UG([{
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
          }], 2), ...UG([{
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
          }], 1), ...UG([{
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
          }], 2)], kk)
        }

        function LG(kk) {
          const mk = {
              min: 2,
              max: 4
            },
            Gk = [{
              name: "Carrot",
              frequency: 1,
              amount: mk
            }, {
              name: "Raw Potato",
              frequency: 1,
              amount: mk
            }, {
              name: "Beetroot",
              frequency: 1,
              amount: mk
            }];
          return UG([...UG([{
            name: "Apple",
            frequency: 1,
            amount: mk
          }, {
            name: "Bowl of Rice",
            frequency: 1,
            amount: null
          }, {
            name: "Bread",
            frequency: 1,
            amount: mk
          }, {
            name: "Cherry",
            frequency: 1,
            amount: mk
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
            amount: mk
          }, {
            name: "Plum",
            frequency: 1,
            amount: mk
          }, {
            name: "Pumpkin Pie",
            frequency: 1,
            amount: mk
          }], 2), ...UG(Gk, 1)], kk)
        }

        function iG(kk) {
          return UG([{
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
          }], kk)
        }

        function IG(kk) {
          const mk = [
              ["White Concrete", "Orange Concrete", "Magenta Concrete", "Light Blue Concrete", "Yellow Concrete", "Lime Concrete", "Pink Concrete", "Gray Concrete", "Light Gray Concrete", "Cyan Concrete", "Purple Concrete", "Blue Concrete", "Brown Concrete", "Green Concrete", "Red Concrete", "Black Concrete"],
              ["Green Glass", "White Glass", "Light Gray Glass", "Gray Glass", "Black Glass", "Brown Glass", "Red Glass", "Orange Glass", "Yellow Glass", "Lime Glass", "Cyan Glass", "Light Blue Glass", "Blue Glass", "Purple Glass", "Magenta Glass", "Pink Glass"],
              ["Patterned Green Glass", "Patterned White Glass", "Patterned Light Gray Glass", "Patterned Gray Glass", "Patterned Black Glass", "Patterned Brown Glass", "Patterned Red Glass", "Patterned Orange Glass", "Patterned Yellow Glass", "Patterned Lime Glass", "Patterned Cyan Glass", "Patterned Light Blue Glass", "Patterned Blue Glass", "Patterned Purple Glass", "Patterned Magenta Glass", "Patterned Pink Glass"],
              ["White Baked Clay", "Orange Baked Clay", "Magenta Baked Clay", "Light Blue Baked Clay", "Yellow Baked Clay", "Lime Baked Clay", "Pink Baked Clay", "Gray Baked Clay", "Light Gray Baked Clay", "Cyan Baked Clay", "Purple Baked Clay", "Blue Baked Clay", "Brown Baked Clay", "Green Baked Clay", "Red Baked Clay", "Black Baked Clay"],
              ["White Ceramic", "Orange Ceramic", "Magenta Ceramic", "Light Blue Ceramic", "Yellow Ceramic", "Lime Ceramic", "Pink Ceramic", "Gray Ceramic", "Light Gray Ceramic", "Cyan Ceramic", "Purple Ceramic", "Blue Ceramic", "Brown Ceramic", "Green Ceramic", "Red Ceramic", "Black Ceramic"],
              ["Stone Bricks", "Engraved Stone", "Mossy Stone Bricks", "Cracked Stone Bricks", "Mossy Messy Stone", "Compressed Messy Stone", "Extra Compressed Messy Stone", "Smooth Sandstone", "Engraved Sandstone", "Marked Sandstone", "Sandstone Bricks", "Smooth Red Sandstone", "Engraved Red Sandstone", "Marked Red Sandstone", "Red Sandstone Bricks", "Engraved Diorite", "Diorite Bricks", "Engraved Andesite", "Andesite Bricks", "Engraved Granite", "Granite Bricks", "Ice Bricks", "Dark Red Stone", "Dark Red Brick"],
              ["White Chalk", "Orange Chalk", "Magenta Chalk", "Light Blue Chalk", "Yellow Chalk", "Lime Chalk", "Pink Chalk", "Gray Chalk", "Light Gray Chalk", "Cyan Chalk", "Purple Chalk", "Blue Chalk", "Brown Chalk", "Green Chalk", "Red Chalk", "Black Chalk"]
            ],
            Gk = [];
          for (const ck of mk) {
            const kk = [];
            for (const mk of ck) kk.push({
              name: mk,
              frequency: 1,
              amount: {
                min: 10,
                max: 25
              }
            });
            Gk.push(...UG(kk, 1))
          }
          const Qk = ["Super Compressed Messy Stone", "Hyper Compressed Messy Stone", "Ultra Compressed Messy Stone"],
            hk = [];
          for (const ck of Qk) hk.push({
            name: ck,
            frequency: 1,
            amount: {
              min: 1,
              max: 1
            }
          });
          return [...UG(Gk, .999 * kk), ...UG(hk, .001 * kk)]
        }

        function TG(kk, mk) {
          return UG([{
            name: `${kk} Pickaxe`,
            frequency: 1,
            amount: null
          }, {
            name: `${kk} Axe`,
            frequency: .9,
            amount: null
          }, {
            name: `${kk} Spade`,
            frequency: .7,
            amount: null
          }, {
            name: `${kk} Hoe`,
            frequency: .2,
            amount: null
          }], mk)
        }

        function vG(kk, mk) {
          if (mk < 0 || mk > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${mk}`);
          const Gk = [{
              name: "Arrow",
              frequency: 1 - mk,
              amount: {
                min: 15,
                max: 25
              }
            }],
            Qk = ["Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Instant Damage"],
            hk = [];
          for (const ck of Qk) hk.push({
            name: ck,
            frequency: 1,
            amount: {
              min: 10,
              max: 15
            }
          });
          return Gk.push(...UG(hk, mk)), UG(Gk, kk)
        }

        function SG(kk, mk) {
          return UG([{
            name: `${kk} Sword`,
            frequency: .75,
            amount: null
          }, {
            name: `${kk} Bow`,
            frequency: .6,
            amount: null
          }, {
            name: `${kk} Crossbow`,
            frequency: .15,
            amount: null
          }, ...vG(1, {
            [gG.WOOD]: .05,
            [gG.STONE]: .1,
            [gG.IRON]: .3,
            [gG.GOLD]: .5,
            [gG.DIAMOND]: .7
          } [kk])], mk)
        }

        function uG(kk, mk) {
          if (kk === gG.STONE) throw new Error(`${kk} armour is not supported`);
          const Gk = [{
              name: `${kk} Helmet`,
              frequency: 1,
              amount: null
            }, {
              name: `${kk} Chestplate`,
              frequency: 1,
              amount: null
            }, {
              name: `${kk} Gauntlets`,
              frequency: 1,
              amount: null
            }, {
              name: `${kk} Leggings`,
              frequency: 1,
              amount: null
            }, {
              name: `${kk} Boots`,
              frequency: 1,
              amount: null
            }],
            Qk = [...SG(kk, 1), ...UG(Gk, 1.5)];
          return UG(Qk, mk)
        }
        const DG = {
          [Jk.h.COMMON]: new XG({
            enchantmentTier: "Tier 1",
            enchantmentProbability: 1,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: RG(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: PG(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: LG(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: iG(1)
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...TG(gG.WOOD, 1), ...TG(gG.STONE, 1), ...uG(gG.WOOD, 1), ...SG(gG.STONE, 1)]
            }, {
              minItems: 1,
              maxItems: 2,
              items: [lG]
            }]
          }),
          [Jk.h.UNCOMMON]: new XG({
            enchantmentTier: "Tier 2",
            enchantmentProbability: .9,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: RG(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: PG(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: LG(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...iG(2), ...IG(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...TG(gG.STONE, 1), ...TG(gG.IRON, 1), ...SG(gG.STONE, 1), ...uG(gG.IRON, 1)]
            }, {
              minItems: 2,
              maxItems: 3,
              items: [lG, pG]
            }]
          }),
          [Jk.h.RARE]: new XG({
            enchantmentTier: "Tier 3",
            enchantmentProbability: .75,
            itemCategories: [{
              minItems: 2,
              maxItems: 3,
              items: RG(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: PG(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: LG(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...IG(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...TG(gG.IRON, 1), ...TG(gG.GOLD, 1), ...uG(gG.IRON, 1), ...uG(gG.GOLD, 1)]
            }, {
              minItems: 2,
              maxItems: 4,
              items: [lG, pG, qG, oG]
            }]
          }),
          [Jk.h.EPIC]: new XG({
            enchantmentTier: "Tier 4",
            enchantmentProbability: .6,
            itemCategories: [{
              minItems: 3,
              maxItems: 4,
              items: RG(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: PG(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: LG(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...IG(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...TG(gG.GOLD, 1), ...TG(gG.DIAMOND, 1), ...uG(gG.GOLD, 1), ...uG(gG.DIAMOND, 1), ...UG([{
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
              items: [qG, CG, oG]
            }]
          }),
          [Jk.h.LEGENDARY]: new XG({
            enchantmentTier: "Tier 5",
            enchantmentProbability: .5,
            itemCategories: [{
              minItems: 4,
              maxItems: 5,
              items: RG(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...IG(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...TG(gG.DIAMOND, 1), ...uG(gG.DIAMOND, 2), ...UG([{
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
              items: [qG, CG, {
                name: "Moonstone",
                frequency: 1,
                amount: {
                  min: 2,
                  max: 4
                }
              }, oG]
            }, {
              minItems: 1,
              maxItems: 1,
              items: (aG = 1, UG([{
                name: "Caught Mob Spirit_Golem Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new eG("Spirit Golem")
              }, {
                name: "Caught Mob Spirit_Wolf Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new eG("Spirit Wolf")
              }, {
                name: "Caught Mob Spirit_Bear Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new eG("Spirit Bear")
              }, {
                name: "Caught Mob Spirit_Stag Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new eG("Spirit Stag")
              }, {
                name: "Caught Mob Spirit_Gorilla Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new eG("Spirit Gorilla")
              }], aG))
            }, {
              minItems: 2,
              maxItems: 3,
              items: function(kk) {
                return UG([{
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
                }], kk)
              }(1)
            }]
          })
        };
        var aG;
        class wG {
          constructor(kk, mk, Gk, Qk, hk, ck, xk) {
            this.lootChestBlockId = kk, this.seed = mk, this.x = Gk, this.y = Qk, this.z = hk, this.chestQuality = ck, this.nativeLoot = xk, this.lootChestInventoryDistribution = void 0, this.lootChestInventoryDistribution = DG[ck]
          }
          getBlockId() {
            return this.lootChestBlockId
          }
          generate() {
            var kk, mk;
            return {
              data: {
                persisted: {
                  chestStr: null !== (kk = null === (mk = this.nativeLoot) || void 0 === mk ? void 0 : mk.chest(this.x, this.y, this.z, this.chestQuality)) && void 0 !== kk ? kk : this.jsChestStr(),
                  lootQuality: this.chestQuality
                }
              },
              persisted: !0
            }
          }
          jsChestStr() {
            const kk = `${this.seed}|${this.x}|${this.y}|${this.z}`,
              mk = new dk.f(`${kk}|lootChestIds`),
              Gk = Fk(fk, 21, (kk => Uint8Array.from({
                length: kk
              }, (() => Math.floor(256 * mk.next()))))),
              Qk = this.lootChestInventoryDistribution.sample(new dk.f(`${kk}|lootChest`), Gk);
            return (0, Jk.z)(Qk)
          }
        }
        class EG {
          constructor(kk) {
            this.seed = void 0, this.Nj = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.nativeLoot = void 0, this.prefabCentrePointGeneratorPerDensityPerType = void 0;
            const {
              seed: mk,
              Nj: Gk,
              blockMetadata: Qk,
              itemMetadata: xk,
              prefabSize: Hk,
              typeSettings: Jk
            } = kk;
            EG.BLOCK_ID_MAPPINGS || (EG.BLOCK_ID_MAPPINGS = new zk(Qk)), ZG || (ZG = new Ik(xk)), this.seed = mk, this.Nj = Gk, this.nativeLoot = Mk.v ? (0, Mk.R)((() => function(kk) {
              const mk = HG();
              return null === mk ? null : {
                seed: kk,
                ...mk
              }
            }(mk))) : null, this.invisibleSolidBlockId = Qk["Invisible Solid"].id, this.emptySpawnerBlockId = Qk["Empty Spawner Block"].id, this.chestToLootChestBlockId = new Lk.e({
              [Qk.Chest.id]: Qk["Loot Chest"].id,
              [Qk["Chest|meta|rot2"].id]: Qk["Loot Chest|meta|rot2"].id,
              [Qk["Chest|meta|rot3"].id]: Qk["Loot Chest|meta|rot3"].id,
              [Qk["Chest|meta|rot4"].id]: Qk["Loot Chest|meta|rot4"].id
            }, "number");
            const dk = {};
            for (const hk of ck.o) dk[hk] = Qk[`${hk} Spawner Block`].id;
            this.mobTypeToSpawnerBlockId = dk, this.defaultSpawnerBlockId = this.mobTypeToSpawnerBlockId[EG.DEFAULT_MOB_TYPE], this.prefabRadius = Math.ceil(Hk / 2);
            const Zk = {};
            for (const ck in Jk) {
              const kk = Number(ck);
              Zk[kk] = {};
              const {
                densitySettings: Qk
              } = Jk[kk];
              for (const ck in Qk) {
                const xk = Number(ck),
                  Hk = Qk[xk];
                let Jk = null;
                if (null !== Hk) {
                  const Qk = Math.ceil(400 / Hk.minDistanceBetweenPrefabs);
                  Jk = new hk.c(`prefab|${kk}|${xk}`, Hk.minDistanceBetweenPrefabs, !1, !0, mk, Qk, Gk, null, !0)
                }
                Zk[kk][xk] = Jk
              }
            }
            this.prefabCentrePointGeneratorPerDensityPerType = Zk
          }
          static isWithinPrefabClearing(kk, mk, Gk) {
            for (const Qk of Gk) {
              if ((kk - Qk.centreX) ** 2 + (mk - Qk.centreZ) ** 2 < Qk.prefab.clearingRadiusSquared) return !0
            }
            return !1
          }
          prefabRandomAt(kk, mk) {
            return new dk.f(`${kk}|${mk}|${this.seed}|prefabGenerator`)
          }
          getLootPrefabCentres(kk, mk, Gk, Qk, hk) {
            const ck = [];
            for (const xk in this.prefabCentrePointGeneratorPerDensityPerType) {
              const Hk = Number(xk),
                Jk = this.prefabCentrePointGeneratorPerDensityPerType[Hk];
              for (const xk in Jk) {
                const dk = Number(xk),
                  Zk = Jk[dk];
                if (null === Zk) continue;
                const jk = Zk.gridSize;
                for (let xk = Math.floor(kk / jk); xk <= Math.floor((Gk - 1) / jk); xk++)
                  for (let Jk = Math.floor(mk / jk); Jk <= Math.floor((Qk - 1) / jk); Jk++)
                    for (const [jk, Mk] of Zk.getCell(xk, Jk).points) {
                      if (jk < kk || jk >= Gk || Mk < mk || Mk >= Qk) continue;
                      const xk = hk.generate(jk, Mk)[0].biome.getRandomPrefab(this.prefabRandomAt(jk, Mk), Hk, dk);
                      null !== xk && xk.chestLocations.length > 0 && ck.push({
                        x: jk,
                        z: Mk,
                        prefab: xk
                      })
                    }
              }
            }
            return ck
          }
          getPrefabsForChunk(kk, mk, Gk, Qk, hk, xk, Hk) {
            const Jk = [],
              dk = this.Nj >> 1,
              Zk = kk - this.prefabRadius,
              jk = kk + this.Nj + this.prefabRadius,
              Mk = mk - this.prefabRadius,
              nk = mk + this.Nj + this.prefabRadius;
            for (const ek in this.prefabCentrePointGeneratorPerDensityPerType) {
              const Xk = Number(ek),
                Uk = this.prefabCentrePointGeneratorPerDensityPerType[Xk];
              for (const ek in Uk) {
                const gk = Number(ek),
                  lk = Uk[gk];
                if (null === lk) continue;
                if (Xk === ck.n.SURFACE && gk === ck.m.VERY_HIGH && !Hk.regionMayHaveVeryHighSurfacePrefabs(Zk, Mk, jk, nk)) continue;
                const pk = lk.getPointsAroundPoint(kk + dk, mk + dk);
                for (const kk of pk) {
                  const mk = kk[0],
                    Hk = kk[1];
                  if (mk < Zk || mk >= jk || Hk < Mk || Hk >= nk) continue;
                  const dk = Qk.biome(mk, Hk),
                    ek = this.prefabRandomAt(mk, Hk),
                    Uk = dk.getRandomPrefab(ek, Xk, gk);
                  if (null === Uk) continue;
                  if (Xk === ck.n.SURFACE && !dk.canPlaceSurfacePrefab(mk, Hk)) continue;
                  const lk = Uk.transformationsEnabled ? JG.sample(ek) : 0,
                    pk = !!Uk.transformationsEnabled && dG.sample(ek),
                    qk = KG(Uk, mk, Hk, lk, pk),
                    {
                      anchorY: Ck,
                      isOnSolidGround: Rk
                    } = this.getPrefabGroundingInfo(qk, ek, Gk, hk, xk);
                  if (!Rk) continue;
                  if (Xk === ck.n.SURFACE && null !== dk.maxSurfacePrefabRelief) {
                    const kk = qk.shouldSwapXZ ? Uk.dimensionZ : Uk.dimensionX,
                      Qk = qk.shouldSwapXZ ? Uk.dimensionX : Uk.dimensionZ;
                    if (EG.footprintRelief(mk, Hk, kk, Qk, Gk) > dk.maxSurfacePrefabRelief) continue
                  }
                  const Pk = Math.ceil(Math.sqrt(Uk.dimensionX * Uk.dimensionX + Uk.dimensionZ * Uk.dimensionZ) / 2);
                  if (!dk.allowsPrefab(mk, Hk, Pk, Ck, Ck + Uk.dimensionY - 1)) continue;
                  const Lk = [];
                  for (const kk of Uk.chestLocations) Lk.push(kk.qualityDistribution.sample(ek));
                  const ik = [];
                  for (const kk of Uk.spawnerBlockLocations) ik.push(kk.mobTypeDistribution.sample(ek));
                  Jk.push(this.prefabAtPoint(qk, lk, pk, Ck, Lk, ik))
                }
              }
            }
            return Jk
          }
          prefabAtPoint(kk, mk, Gk, Qk, hk, ck) {
            const xk = kk.prefab,
              Hk = new ik.b;
            for (let Zk = 0; Zk < xk.chestLocations.length; Zk++) {
              const mk = xk.chestLocations[Zk],
                Gk = tG(kk, mk.localX, mk.localZ),
                ck = BG(kk, mk.localX, mk.localZ),
                Jk = Qk + mk.localY;
              Hk.set(Gk, Jk, ck, hk[Zk])
            }
            const Jk = new ik.b;
            for (let Zk = 0; Zk < xk.spawnerBlockLocations.length; Zk++) {
              const mk = xk.spawnerBlockLocations[Zk],
                Gk = tG(kk, mk.localX, mk.localZ),
                hk = BG(kk, mk.localX, mk.localZ),
                Hk = Qk + mk.localY,
                dk = this.mobTypeToSpawnerBlockId[ck[Zk]];
              Jk.set(Gk, Hk, hk, dk)
            }
            let dk = null;
            return (0 !== mk || Gk) && (dk = EG.BLOCK_ID_MAPPINGS.getBlockIdMapping(mk, Gk)), {
              ...kk,
              anchorY: Qk,
              chestLocationToQuality: Hk,
              spawnerBlockLocationToBlockId: Jk,
              blockIdMapping: dk,
              decodedPrefabSchematic: this.getDecodedPrefabSchematic(xk),
              worldBox: bG(kk, Qk)
            }
          }
          static footprintRelief(kk, mk, Gk, Qk, hk) {
            let xk = 1 / 0,
              Hk = -1 / 0;
            const Jk = Gk >> 1,
              dk = Qk >> 1;
            for (let Zk = -Jk; Zk <= Jk; Zk += Math.max(1, Jk))
              for (let Gk = -dk; Gk <= dk; Gk += Math.max(1, dk)) {
                const Qk = hk.getOrGenerate(kk + Zk, mk + Gk, ck.g.GroundHeight);
                xk = Math.min(xk, Qk), Hk = Math.max(Hk, Qk)
              }
            return Hk - xk
          }
          getPrefabGroundingInfo(kk, mk, Gk, Qk, hk) {
            const ck = kk.prefab,
              xk = kk.centreX,
              Hk = kk.centreZ,
              Jk = [];
            if ("centre" === ck.groundingPoints) Jk.push([xk, Hk]);
            else
              for (const jk of ck.groundingPoints) {
                const mk = tG(kk, jk.localX, jk.localZ),
                  Gk = BG(kk, jk.localX, jk.localZ);
                Jk.push([mk, Gk])
              }
            let dk;
            const Zk = ck.undergroundYInterval;
            if (null !== Zk) {
              const {
                PG: kk,
                LG: Gk
              } = Zk;
              dk = this.getCaveGroundingInfoFromGroundingPoints(Jk, ck.groundingRadius, mk, kk, Gk, Qk)
            } else dk = this.getSurfaceGroundingInfoFromGroundingPoints(Jk, ck.groundingRadius, Gk, Qk, hk);
            return dk.anchorY += ck.yOffset, dk
          }
          getSurfaceGroundingInfoFromGroundingPoints(kk, mk, Gk, Qk, hk) {
            let Hk = 1e4;
            for (const Jk of kk) {
              const kk = Jk[0],
                dk = Jk[1];
              for (let Jk = kk - mk; Jk < kk + mk; Jk++)
                for (let kk = dk - mk; kk < dk + mk; kk++) {
                  if (Gk.getOrGenerate(Jk, kk, ck.g.WaterHeight) !== xk.q) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  const mk = Gk.getOrGenerate(Jk, kk, ck.g.GroundHeight);
                  if (lk.isInCave(Jk, mk, kk, Qk)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  if (rk.e.isNearFixedPointPrefab(Jk, kk, hk)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  Hk = Math.min(Hk, mk)
                }
            }
            return {
              anchorY: Hk,
              isOnSolidGround: !0
            }
          }
          getCaveGroundingInfoFromGroundingPoints(kk, mk, Gk, Qk, hk, ck) {
            const xk = [];
            for (const Jk of kk) {
              const kk = Jk[0],
                Gk = Jk[1];
              for (let Qk = kk - mk; Qk < kk + mk; Qk++)
                for (let kk = Gk - mk; kk < Gk + mk; kk++) Pm(Qk, kk, ck, !1, xk)
            }

            function Hk(kk, mk) {
              return Math.floor(Gk.next() * (mk - kk + 1)) + kk
            }
            if (0 === xk.length) return {
              anchorY: Hk(Qk, hk),
              isOnSolidGround: !0
            };
            if (function(kk, mk, Gk) {
                for (let Qk = 0; Qk < kk.length; Qk++) {
                  const hk = kk[Qk];
                  (hk.floorY < mk || hk.floorY > Gk) && (kk.splice(Qk, 1), Qk--)
                }
              }(xk, Qk, hk), 0 === xk.length) return {
              anchorY: -1e4,
              isOnSolidGround: !1
            };
            return {
              anchorY: xk[Hk(0, xk.length - 1)].floorY,
              isOnSolidGround: !0
            }
          }
          getBlockFromPrefabAtPoint(kk, mk, Gk, Qk, hk) {
            var ck, xk;
            let Hk = this.getPrefabBlock(kk, mk, Gk, Qk);
            if (0 === Hk) return Hk;
            var Jk;
            if (Hk === this.emptySpawnerBlockId && (Hk = null !== (Jk = Qk.spawnerBlockLocationToBlockId.get(kk, mk, Gk)) && void 0 !== Jk ? Jk : this.defaultSpawnerBlockId), Hk < 0) return Hk;
            if (Hk = null !== (ck = null === (xk = Qk.blockIdMapping) || void 0 === xk ? void 0 : xk[Hk]) && void 0 !== ck ? ck : Hk, void 0 !== this.chestToLootChestBlockId.reverseGet(Hk)) {
              var dk;
              const ck = null !== (dk = Qk.chestLocationToQuality.get(kk, mk, Gk)) && void 0 !== dk ? dk : EG.DEFAULT_CHEST_QUALITY,
                xk = new wG(Hk, this.seed, kk, mk, Gk, ck, this.nativeLoot);
              hk.set(kk, mk, Gk, xk)
            }
            return Hk
          }
          getPrefabBlock(kk, mk, Gk, Qk) {
            const hk = Qk.prefab,
              ck = mk - Qk.anchorY;
            if (ck < 0 || ck >= hk.dimensionY) return 0;
            const xk = function(kk, mk, Gk) {
                if (kk.shouldSwapXZ) return OG(kk, Gk);
                return YG(kk, mk)
              }(Qk, kk, Gk),
              Hk = function(kk, mk, Gk) {
                if (kk.shouldSwapXZ) return YG(kk, mk);
                return OG(kk, Gk)
              }(Qk, kk, Gk);
            return xk < 0 || xk >= hk.dimensionX || Hk < 0 || Hk >= hk.dimensionZ ? 0 : Qk.decodedPrefabSchematic.get(xk, ck, Hk)
          }
          getDecodedPrefabSchematic(kk) {
            const mk = EG.DECODED_PREFAB_SCHEMATIC_CACHE.get(kk.schematic);
            if (void 0 !== mk) return mk;
            const {
              dimensionX: Gk,
              dimensionY: Qk,
              dimensionZ: hk
            } = kk, ck = yk()(new Int32Array(Gk * Qk * hk), [Gk, Qk, hk]), xk = new ik.b;
            for (const Hk of kk.chestLocations) xk.set(Hk.localX, Hk.localY, Hk.localZ, !0);
            const dk = new ik.b;
            for (const Hk of kk.spawnerBlockLocations) dk.set(Hk.localX, Hk.localY, Hk.localZ, !0);
            for (let Zk = 0; Zk < Gk; Zk += Jk.x)
              for (let mk = 0; mk < Qk; mk += Jk.x)
                for (let jk = 0; jk < hk; jk += Jk.x) {
                  const Mk = yk()(new Uint16Array(Jk.x * Jk.x * Jk.x), [Jk.x, Jk.x, Jk.x]),
                    nk = kk.schematic.getRLEChunk((0, Jk.N)(Zk), (0, Jk.N)(mk), (0, Jk.N)(jk));
                  Hk.decode(nk, Mk.data);
                  const ek = Math.min(Jk.x, Gk - Zk),
                    Xk = Math.min(Jk.x, Qk - mk),
                    Uk = Math.min(Jk.x, hk - jk);
                  for (let Gk = 0; Gk < ek; Gk++)
                    for (let Qk = 0; Qk < Xk; Qk++)
                      for (let hk = 0; hk < Uk; hk++) {
                        let Hk = Mk.get(Gk, Qk, hk);
                        const Jk = Zk + Gk,
                          nk = mk + Qk,
                          ek = jk + hk;
                        if (this.invisibleSolidBlockId === Hk) Hk = jG.GUARANTEED_AIR;
                        else if (this.emptySpawnerBlockId === Hk) dk.get(Jk, nk, ek) || console.error(`Empty spawner block found in prefab ${kk.schematic.name} at (${Jk}, ${nk}, ${ek}) with no mob type specified. Defaulting to "${EG.DEFAULT_MOB_TYPE}" mob type.`);
                        else {
                          const mk = this.chestToLootChestBlockId.get(Hk);
                          void 0 !== mk && (xk.get(Jk, nk, ek) || console.error(`Chest found in prefab ${kk.schematic.name} at (${Jk}, ${nk}, ${ek}) with no quality specified. Defaulting to "${EG.DEFAULT_CHEST_QUALITY}" quality.`), Hk = mk)
                        }
                        ck.set(Jk, nk, ek, Hk)
                      }
                }
            return EG.DECODED_PREFAB_SCHEMATIC_CACHE.set(kk.schematic, ck), ck
          }
        }

        function YG(kk, mk) {
          let Gk = mk - kk.anchorX;
          return null !== kk.xRotationOffset && (Gk = kk.xRotationOffset - Gk), Gk
        }

        function OG(kk, mk) {
          let Gk = mk - kk.anchorZ;
          return null !== kk.zRotationOffset && (Gk = kk.zRotationOffset - Gk), Gk
        }

        function KG(kk, mk, Gk, Qk, hk) {
          let ck = null,
            xk = null,
            Hk = hk;
          switch (Qk) {
            case 0:
              break;
            case 90:
              ck = kk.dimensionX - 1, Hk = !Hk;
              break;
            case 180:
              ck = kk.dimensionX - 1, xk = kk.dimensionZ - 1;
              break;
            case 270:
              xk = kk.dimensionZ - 1, Hk = !Hk;
              break;
            default:
              console.error(`Invalid prefab rotation: ${Qk}`)
          }
          return {
            centreX: mk,
            centreZ: Gk,
            anchorX: mk - (kk.dimensionX >> 1),
            anchorZ: Gk - (kk.dimensionZ >> 1),
            prefab: kk,
            xRotationOffset: ck,
            zRotationOffset: xk,
            shouldSwapXZ: Hk
          }
        }

        function bG(kk, mk) {
          const {
            prefab: Gk
          } = kk, Qk = Gk.dimensionX - 1, hk = Gk.dimensionZ - 1, ck = tG(kk, 0, 0), xk = tG(kk, Qk, hk), Hk = BG(kk, 0, 0), Jk = BG(kk, Qk, hk);
          return {
            minX: Math.min(ck, xk),
            maxX: Math.max(ck, xk),
            PG: mk,
            LG: mk + Gk.dimensionY - 1,
            minZ: Math.min(Hk, Jk),
            maxZ: Math.max(Hk, Jk)
          }
        }

        function tG(kk, mk, Gk) {
          return function(kk, mk) {
            null !== kk.xRotationOffset && (mk = kk.xRotationOffset - mk);
            return mk + kk.anchorX
          }(kk, kk.shouldSwapXZ ? Gk : mk)
        }

        function BG(kk, mk, Gk) {
          return function(kk, mk) {
            null !== kk.zRotationOffset && (mk = kk.zRotationOffset - mk);
            return mk + kk.anchorZ
          }(kk, kk.shouldSwapXZ ? mk : Gk)
        }
        EG.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, EG.BLOCK_ID_MAPPINGS = void 0, EG.DEFAULT_MOB_TYPE = "Draugr Zombie", EG.DEFAULT_CHEST_QUALITY = Jk.h.COMMON;
        var NG = function(kk) {
            return kk[kk.STANDARD = 0] = "STANDARD", kk[kk.FRILLED = 1] = "FRILLED", kk[kk.TALL = 2] = "TALL", kk[kk.FLAT = 3] = "FLAT", kk[kk.DROOPY = 4] = "DROOPY", kk
          }(NG || {}),
          WG = function(kk) {
            return kk[kk.TOP = 0] = "TOP", kk[kk.UPPER_MIDDLE = 1] = "UPPER_MIDDLE", kk[kk.MIDDLE = 2] = "MIDDLE", kk[kk.LOWER_MIDDLE = 3] = "LOWER_MIDDLE", kk[kk.BOTTOM = 4] = "BOTTOM", kk
          }(WG || {}),
          VG = function(kk) {
            return kk[kk.CIRCLE = 0] = "CIRCLE", kk[kk.DIAMOND = 1] = "DIAMOND", kk
          }(VG || {}),
          zG = function(kk) {
            return kk[kk.ALWAYS = 0] = "ALWAYS", kk[kk.SOMETIMES = 1] = "SOMETIMES", kk[kk.NEVER = 2] = "NEVER", kk
          }(zG || {});
        class AG {
          static initCanopyGenerationSchemaByShape(kk, mk, Gk, Qk) {
            return this.initCanopyGenerationSchemaByFunction(Gk, ((Gk, hk) => {
              const ck = Qk === VG.CIRCLE ? Math.sqrt(Gk * Gk + hk * hk) : Math.max(Math.abs(Gk - hk), Math.abs(Gk + hk));
              return ck < kk ? zG.ALWAYS : ck < mk ? zG.SOMETIMES : zG.NEVER
            }))
          }
          static initCanopyGenerationSchemaByFunction(kk, mk) {
            const Gk = new Qk.i(2 * kk + 1, [-kk, -kk]);
            for (let Qk = -kk; Qk <= kk; Qk++)
              for (let hk = -kk; hk <= kk; hk++) {
                const kk = mk(Qk, hk);
                Gk.set(Qk, hk, kk)
              }
            return Gk
          }
          constructor(kk, mk, Gk, Qk, ck) {
            this.Nj = Gk, this.seed = Qk, this.blockMetadata = ck, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
            const xk = 1 / 30;
            if (this.treeInfos = {
                [Jk.s.Maple]: {
                  trunkBlockId: ck["Maple Log"].id,
                  trunkBaseId: ck["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: ck["Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: ck["Fruity Maple Leaves"].id,
                  canopyType: NG.STANDARD,
                  vineProbability: xk
                },
                [Jk.s.Pine]: {
                  trunkBlockId: ck["Pine Log"].id,
                  trunkBaseId: ck["Pine Log|TreeBase|Pine"].id,
                  canopyLeavesId: ck["Pine Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: ck["Pine Cone Leaves"].id,
                  canopyType: NG.FRILLED,
                  vineProbability: 0,
                  minHeight: 5,
                  maxHeight: 7
                },
                [Jk.s.Plum]: {
                  trunkBlockId: ck["Plum Log"].id,
                  trunkBaseId: ck["Plum Log|TreeBase|Plum"].id,
                  canopyLeavesId: ck["Plum Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: ck["Fruity Plum Leaves"].id,
                  canopyType: NG.STANDARD,
                  vineProbability: xk
                },
                [Jk.s.Cedar]: {
                  trunkBlockId: ck["Cedar Log"].id,
                  trunkBaseId: ck["Cedar Log|TreeBase|Cedar"].id,
                  canopyLeavesId: ck["Cedar Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: NG.STANDARD,
                  vineProbability: xk
                },
                [Jk.s.Aspen]: {
                  trunkBlockId: ck["Aspen Log"].id,
                  trunkBaseId: ck["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: ck["Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: NG.FRILLED,
                  vineProbability: xk,
                  minHeight: 5,
                  maxHeight: 6
                },
                [Jk.s.Jungle]: {
                  trunkBlockId: ck["Jungle Log"].id,
                  trunkBaseId: ck["Jungle Log|TreeBase|Jungle"].id,
                  canopyLeavesId: ck["Jungle Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: NG.FLAT,
                  vineProbability: .5,
                  minHeight: 2,
                  maxHeight: 7
                },
                [Jk.s.Palm]: {
                  trunkBlockId: ck["Palm Log"].id,
                  trunkBaseId: ck["Palm Log|TreeBase|Palm"].id,
                  canopyLeavesId: ck["Palm Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: ck["Fruity Palm Leaves"].id,
                  canopyType: NG.DROOPY,
                  vineProbability: 1 / 3,
                  minHeight: 4,
                  maxHeight: 6
                },
                [Jk.s.AutumnMaple]: {
                  trunkBlockId: ck["Maple Log"].id,
                  trunkBaseId: ck["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: ck["Autumn Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: NG.STANDARD,
                  vineProbability: xk
                },
                [Jk.s.Pear]: {
                  trunkBlockId: ck["Pear Log"].id,
                  trunkBaseId: ck["Pear Log|TreeBase|Pear"].id,
                  canopyLeavesId: ck["Pear Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: ck["Fruity Pear Leaves"].id,
                  canopyType: NG.TALL,
                  vineProbability: xk,
                  minHeight: 3,
                  maxHeight: 5
                },
                [Jk.s.Cherry]: {
                  trunkBlockId: ck["Cherry Log"].id,
                  trunkBaseId: ck["Cherry Log|TreeBase|Cherry"].id,
                  canopyLeavesId: ck["Cherry Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: ck["Fruity Cherry Leaves"].id,
                  canopyType: NG.DROOPY,
                  vineProbability: 0,
                  minHeight: 4,
                  maxHeight: 6
                },
                [Jk.s.Spectral]: {
                  trunkBlockId: ck["Spectral Log"].id,
                  trunkBaseId: ck["Spectral Log|TreeBase|Spectral"].id,
                  canopyLeavesId: ck["Spectral Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: NG.STANDARD,
                  vineProbability: 0
                },
                [Jk.s.Mango]: {
                  trunkBlockId: ck["Mango Log"].id,
                  trunkBaseId: ck["Mango Log|TreeBase|Mango"].id,
                  canopyLeavesId: ck["Mango Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: ck["Fruity Mango Leaves"].id,
                  canopyType: NG.TALL,
                  vineProbability: .2,
                  minHeight: 3,
                  maxHeight: 6
                },
                [Jk.s.AutumnAspen]: {
                  trunkBlockId: ck["Aspen Log"].id,
                  trunkBaseId: ck["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: ck["Autumn Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: NG.FRILLED,
                  vineProbability: xk,
                  minHeight: 5,
                  maxHeight: 6
                },
                [Jk.s.Dead]: {
                  trunkBlockId: ck["Barkless Maple Log"].id,
                  trunkBaseId: ck["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: NG.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 7
                },
                [Jk.s.FallenLog]: {
                  trunkBlockId: ck["Barkless Maple Log"].id,
                  trunkBaseId: ck["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: NG.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 6
                }
              }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((kk => ck[kk].id)), this.maxTreeRadius = kk.maxTreeRadius, this.Nj <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk size");
            if (this.Nj <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
            this.canopyInfos = {
              [NG.STANDARD]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [WG.TOP]: AG.initCanopyGenerationSchemaByShape(.2, 1.1, 2, VG.CIRCLE),
                  [WG.UPPER_MIDDLE]: null,
                  [WG.MIDDLE]: AG.initCanopyGenerationSchemaByShape(1.2, 1.7, 2, VG.CIRCLE),
                  [WG.LOWER_MIDDLE]: null,
                  [WG.BOTTOM]: AG.initCanopyGenerationSchemaByShape(2.8, 3, 2, VG.CIRCLE)
                }
              },
              [NG.FRILLED]: {
                canopyBottomOffset: -3,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [WG.TOP]: AG.initCanopyGenerationSchemaByShape(.1, .1, 2, VG.CIRCLE),
                  [WG.UPPER_MIDDLE]: AG.initCanopyGenerationSchemaByShape(2, 2, 2, VG.DIAMOND),
                  [WG.MIDDLE]: null,
                  [WG.LOWER_MIDDLE]: AG.initCanopyGenerationSchemaByShape(3, 3, 2, VG.DIAMOND),
                  [WG.BOTTOM]: AG.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, VG.CIRCLE)
                }
              },
              [NG.TALL]: {
                canopyBottomOffset: -1,
                canopyTopOffset: 2,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [WG.TOP]: AG.initCanopyGenerationSchemaByShape(.8, 2, 2, VG.DIAMOND),
                  [WG.UPPER_MIDDLE]: AG.initCanopyGenerationSchemaByShape(1.7, 1.7, 2, VG.CIRCLE),
                  [WG.MIDDLE]: null,
                  [WG.LOWER_MIDDLE]: AG.initCanopyGenerationSchemaByShape(1.7, 2.2, 2, VG.CIRCLE),
                  [WG.BOTTOM]: AG.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, VG.CIRCLE)
                }
              },
              [NG.FLAT]: {
                canopyBottomOffset: 0,
                canopyTopOffset: 1,
                radius: 3,
                canopyLevelToGenerationSchema: {
                  [WG.TOP]: AG.initCanopyGenerationSchemaByShape(2.2, 2.5, 3, VG.CIRCLE),
                  [WG.UPPER_MIDDLE]: AG.initCanopyGenerationSchemaByFunction(3, ((kk, mk) => {
                    if (Math.sqrt(kk * kk + mk * mk) > 3.2) return zG.NEVER;
                    const Gk = Math.abs(kk),
                      Qk = Math.abs(mk);
                    return 1 === Gk && 3 === Qk || 3 === Gk && 1 === Qk ? zG.SOMETIMES : zG.ALWAYS
                  })),
                  [WG.MIDDLE]: null,
                  [WG.LOWER_MIDDLE]: null,
                  [WG.BOTTOM]: null
                }
              },
              [NG.DROOPY]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [WG.TOP]: AG.initCanopyGenerationSchemaByShape(2, 2, 2, VG.CIRCLE),
                  [WG.UPPER_MIDDLE]: AG.initCanopyGenerationSchemaByShape(2.2, 2.8, 2, VG.CIRCLE),
                  [WG.MIDDLE]: null,
                  [WG.LOWER_MIDDLE]: AG.initCanopyGenerationSchemaByFunction(2, ((kk, mk) => 2 === Math.abs(kk) && 2 === Math.abs(mk) ? zG.SOMETIMES : zG.ALWAYS)),
                  [WG.BOTTOM]: AG.initCanopyGenerationSchemaByFunction(2, ((kk, mk) => {
                    const Gk = Math.abs(kk),
                      Qk = Math.abs(mk);
                    return 2 === Gk && 2 === Qk || 0 === Gk && 1 === Qk || 1 === Gk && 0 === Qk ? zG.ALWAYS : zG.NEVER
                  }))
                }
              }
            };
            for (const hk in this.canopyInfos) {
              const kk = this.canopyInfos[hk];
              if (kk.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${kk.radius} for canopy type "${hk}" is larger than tree radius ${this.maxTreeRadius}`)
            }
            let Hk = 1e5,
              dk = 0;
            for (const hk of kk.biomeSelector.AG) hk.biome.treeMinDist && (Hk = Math.min(Hk, hk.biome.treeMinDist), dk = Math.max(dk, hk.biome.treeMinDist));
            this.treePointGen = new hk.c("tree", 6, !0, !1, Qk, 300, Gk, {
              func: kk => mk.getBiome(kk[0], kk[1]).biome.treeMinDist || dk,
              min: Hk,
              max: dk
            }, !1, 2)
          }
          getTreesForChunk(kk, mk, Gk, Qk, hk, Hk, Zk) {
            const jk = [];
            for (let Mk = kk - this.maxTreeRadius; Mk < kk + this.Nj + this.maxTreeRadius; Mk++)
              for (let kk = mk - this.maxTreeRadius; kk < mk + this.Nj + this.maxTreeRadius; kk++) {
                if (!this.treePointGen.isPoint(Mk, kk)) continue;
                const mk = Qk.biome(Mk, kk);
                if (null !== mk.treeMinDist) {
                  if (mk.getTotalTreeChance() <= 0 && console.error("Biome", mk, "has 0 total tree chance"), Gk.getOrGenerate(Mk, kk, ck.g.WaterHeight) !== xk.q) continue;
                  const Qk = Gk.getOrGenerate(Mk, kk, ck.g.GroundHeight);
                  if (lk.isInCave(Mk, Qk, kk, hk)) continue;
                  if (EG.isWithinPrefabClearing(Mk, kk, Hk)) continue;
                  if (rk.e.isNearFixedPointPrefab(Mk, kk, Zk)) continue;
                  const nk = new dk.f(`${Mk}${kk}${this.seed}treeHeight`),
                    ek = AG.getTreeTypeFromBiome(mk, nk);
                  let {
                    height: Xk,
                    vineDir: Uk
                  } = this.getRandTreeInfo(nk, ek);
                  if (ek === Jk.s.FallenLog) {
                    Uk = nk.next() < .5 ? 0 : 1;
                    for (let mk = -1; mk < Xk - 1; mk++) {
                      if (Gk.getOrGenerate(0 === Uk ? Mk + mk : Mk, 0 === Uk ? kk : kk + mk, ck.g.GroundHeight) !== Qk) {
                        Xk = 1;
                        break
                      }
                    }
                  }
                  jk.push({
                    treeX: Mk,
                    treeZ: kk,
                    trunkBase: Qk + 1,
                    height: Xk,
                    vineDir: Uk,
                    treeType: ek
                  })
                }
              }
            return jk
          }
          getRandTreeInfo(kk, mk) {
            var Gk, Qk;
            const hk = this.treeInfos[mk],
              ck = null !== (Gk = hk.minHeight) && void 0 !== Gk ? Gk : this.minTreeHeight,
              xk = null !== (Qk = hk.maxHeight) && void 0 !== Qk ? Qk : this.maxTreeHeight;
            return {
              height: Math.floor(kk.next() * (xk - ck)) + ck,
              vineDir: kk.next() < hk.vineProbability ? Math.floor(4 * kk.next()) : -1
            }
          }
          static getTreeTypeFromBiome(kk, mk) {
            const Gk = Math.floor(mk.next() * kk.getTotalTreeChance());
            let Qk = 0,
              hk = 0;
            for (; Qk <= Gk;) Qk += kk.treeChances[hk].chance, hk++;
            return kk.treeChances[hk - 1].treeType
          }
          addTreesToChunk(kk, mk, Gk, Qk, hk) {
            for (const ck of hk) {
              const hk = new dk.f(`${ck.treeX}|${ck.treeZ}|${ck.trunkBase}|tree`);
              if (ck.treeType === Jk.s.Dead || ck.treeType === Jk.s.FallenLog) {
                this.addDeadTreeToChunk(kk, mk, Gk, Qk, ck, hk);
                continue
              }
              const xk = this.addTreeCanopyToChunk(kk, mk, Gk, Qk, ck, hk);
              this.addTreeTrunkToChunk(kk, mk, Gk, Qk, ck, xk)
            }
          }
          addDeadTreeToChunk(kk, mk, Gk, Qk, hk, ck) {
            const xk = this.deadWoodIds[Math.floor(ck.next() * this.deadWoodIds.length)],
              {
                treeX: Hk,
                treeZ: dk,
                trunkBase: Zk,
                height: jk
              } = hk,
              Mk = (hk, ck, Hk) => {
                hk >= mk && hk < mk + this.Nj && ck >= Gk && ck < Gk + this.Nj && Hk >= Qk && Hk < Qk + this.Nj && kk.set(hk - mk, ck - Gk, Hk - Qk, xk)
              };
            if (hk.treeType === Jk.s.FallenLog) {
              if (jk <= 1) return void Mk(Hk, Zk, dk);
              for (let kk = -1; kk < jk - 1; kk++) Mk(0 === hk.vineDir ? Hk + kk : Hk, Zk, 0 === hk.vineDir ? dk : dk + kk);
              return
            }
            for (let Jk = Zk; Jk < Zk + jk; Jk++) Mk(Hk, Jk, dk);
            const nk = jk <= 3 ? 1 : 1 + Math.floor(3 * ck.next()),
              ek = Zk + (jk >> 1);
            for (let Jk = 0; Jk < nk; Jk++) {
              const kk = ek + Math.floor(ck.next() * (Zk + jk - ek)),
                mk = Math.floor(4 * ck.next()),
                Gk = 0 === mk ? 1 : 1 === mk ? -1 : 0,
                Qk = 2 === mk ? 1 : 3 === mk ? -1 : 0;
              Mk(Hk + Gk, kk, dk + Qk), ck.next() < .5 && Mk(Hk + 2 * Gk, kk + (ck.next() < .6 ? 1 : 0), dk + 2 * Qk)
            }
            ck.next() < .35 && Mk(Hk, Zk + jk, dk)
          }
          addTreeCanopyToChunk(kk, mk, Gk, Qk, hk, ck) {
            const xk = hk.treeX,
              Hk = hk.treeZ,
              Jk = hk.trunkBase,
              dk = Jk + hk.height - 1,
              Zk = this.treeInfos[hk.treeType],
              jk = this.canopyInfos[Zk.canopyType],
              Mk = Jk + hk.height + jk.canopyBottomOffset,
              nk = Jk + hk.height + jk.canopyTopOffset,
              ek = Math.max(Mk, Gk),
              Xk = Math.min(nk, Gk + this.Nj - 1);
            if (Xk < ek) return Mk;
            const Uk = Math.max(xk - jk.radius, mk),
              gk = Math.min(xk + jk.radius, mk + this.Nj - 1);
            if (Uk > gk) return Mk;
            const lk = Math.max(Hk - jk.radius, Qk),
              pk = Math.min(Hk + jk.radius, Qk + this.Nj - 1);
            if (lk > pk) return Mk;
            const qk = Zk.canopyLeavesId,
              Ck = Zk.canopyLeavesWithDropId;
            return Zk.canopyType === NG.FRILLED ? this.addFrilledCanopyToChunk(kk, mk, Gk, Qk, xk, Hk, Uk, gk, lk, pk, dk, qk, Ck, ek, Xk, nk, jk.canopyLevelToGenerationSchema, ck) : Zk.canopyType === NG.TALL || Zk.canopyType === NG.DROOPY ? this.addTallOrDroopyCanopyToChunk(kk, mk, Gk, Qk, xk, Hk, Uk, gk, lk, pk, dk, qk, Ck, ek, Xk, nk, jk.canopyLevelToGenerationSchema, ck) : Zk.canopyType === NG.FLAT ? this.addFlatCanopyToChunk(kk, mk, Gk, Qk, xk, Hk, Uk, gk, lk, pk, dk, qk, Ck, ek, Xk, nk, jk.canopyLevelToGenerationSchema, ck) : this.addStandardCanopyToChunk(kk, mk, Gk, Qk, xk, Hk, Uk, gk, lk, pk, dk, qk, Ck, ek, Xk, nk, jk.canopyLevelToGenerationSchema, ck), Mk
          }
          addStandardCanopyToChunk(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk, jk, Mk, nk, ek, Xk, Uk, gk) {
            for (let lk = xk; lk <= Hk; lk++) {
              const xk = lk - hk;
              for (let hk = nk; hk <= ek; hk++) {
                let Hk;
                Hk = hk === Xk ? WG.TOP : hk === Xk - 1 ? WG.MIDDLE : WG.BOTTOM;
                const nk = Uk[Hk];
                for (let ek = Jk; ek <= dk; ek++) {
                  const Hk = ek - ck;
                  this.applyCanopyGenerationSchema(kk, mk, Gk, Qk, lk, hk, ek, Zk, jk, Mk, xk, Hk, nk, gk)
                }
              }
            }
          }
          addFrilledCanopyToChunk(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk, jk, Mk, nk, ek, Xk, Uk, gk) {
            const lk = gk.next() < .7;
            for (let pk = xk; pk <= Hk; pk++) {
              const xk = pk - hk;
              for (let hk = nk; hk <= ek; hk++) {
                const Hk = Xk - hk;
                let nk;
                if (0 === Hk) nk = WG.TOP;
                else if (2 === Hk) {
                  if (!lk) continue;
                  nk = WG.LOWER_MIDDLE
                } else nk = 4 === Hk ? WG.BOTTOM : WG.UPPER_MIDDLE;
                const ek = Uk[nk];
                for (let Xk = Jk; Xk <= dk; Xk++) {
                  const Hk = Xk - ck;
                  this.applyCanopyGenerationSchema(kk, mk, Gk, Qk, pk, hk, Xk, Zk, jk, Mk, xk, Hk, ek, gk)
                }
              }
            }
          }
          addTallOrDroopyCanopyToChunk(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk, jk, Mk, nk, ek, Xk, Uk, gk) {
            for (let lk = xk; lk <= Hk; lk++) {
              const xk = lk - hk;
              for (let hk = nk; hk <= ek; hk++) {
                let Hk;
                Hk = hk === Xk ? WG.TOP : hk === Xk - 1 ? WG.UPPER_MIDDLE : hk === Xk - 2 ? WG.LOWER_MIDDLE : WG.BOTTOM;
                const nk = Uk[Hk];
                for (let ek = Jk; ek <= dk; ek++) {
                  const Hk = ek - ck;
                  this.applyCanopyGenerationSchema(kk, mk, Gk, Qk, lk, hk, ek, Zk, jk, Mk, xk, Hk, nk, gk)
                }
              }
            }
          }
          addFlatCanopyToChunk(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk, jk, Mk, nk, ek, Xk, Uk, gk) {
            for (let lk = xk; lk <= Hk; lk++) {
              const xk = lk - hk;
              for (let hk = nk; hk <= ek; hk++) {
                let Hk;
                hk === Xk ? Hk = WG.TOP : hk === Xk - 1 && (Hk = WG.UPPER_MIDDLE);
                const nk = Uk[Hk];
                for (let ek = Jk; ek <= dk; ek++) {
                  const Hk = ek - ck;
                  this.applyCanopyGenerationSchema(kk, mk, Gk, Qk, lk, hk, ek, Zk, jk, Mk, xk, Hk, nk, gk)
                }
              }
            }
          }
          applyCanopyGenerationSchema(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk, jk, Mk, nk) {
            if (ck <= Hk && 0 === Zk && 0 === jk) return;
            let ek;
            const Xk = Mk.get(Zk, jk);
            if (Xk === zG.ALWAYS) ek = Jk;
            else {
              if (Xk === zG.NEVER) return;
              if (Xk !== zG.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${Xk}`);
              if (!(nk.next() < .8)) return;
              ek = Jk
            }
            null !== dk && nk.next() < 1 / 15 && (ek = dk), kk.set(hk - mk, ck - Gk, xk - Qk, ek)
          }
          addTreeTrunkToChunk(kk, mk, Gk, Qk, hk, ck) {
            const xk = mk + this.Nj,
              Hk = Gk + this.Nj,
              Jk = Qk + this.Nj,
              dk = hk.treeX,
              Zk = hk.trunkBase,
              jk = hk.treeZ,
              Mk = this.treeInfos[hk.treeType],
              nk = mk <= dk && dk < xk && Qk <= jk && jk < Jk,
              ek = Gk <= Zk && Zk < Hk,
              Xk = Math.max(Zk + 1, Gk),
              Uk = Math.min(Zk + hk.height, Hk) - 1;
            if (ck = Math.min(ck, Hk), nk) {
              ek && kk.set(dk - mk, Zk - Gk, jk - Qk, Mk.trunkBaseId);
              for (let hk = Xk; hk <= Uk; hk++) kk.set(dk - mk, hk - Gk, jk - Qk, Mk.trunkBlockId)
            }
            const gk = hk.vineDir;
            if (-1 === gk) return;
            let lk, pk = 0,
              qk = 0;
            0 === gk ? (pk = -1, lk = this.blockMetadata["Vines|meta|rot4"].id) : 1 === gk ? (qk = 1, lk = this.blockMetadata.Vines.id) : 2 === gk ? (pk = 1, lk = this.blockMetadata["Vines|meta|rot2"].id) : 3 === gk && (qk = -1, lk = this.blockMetadata["Vines|meta|rot3"].id);
            const Ck = dk + pk,
              Rk = jk + qk;
            if (!(Ck < mk || Ck >= xk || Rk < Qk || Rk >= Jk)) {
              ek && kk.set(Ck - mk, Zk - Gk, Rk - Qk, lk);
              for (let hk = Xk; hk < ck; hk++) kk.set(Ck - mk, hk - Gk, Rk - Qk, lk)
            }
          }
          getAllBlocksForTree(kk) {
            const mk = this.Nj >> 1,
              Gk = kk.treeX - mk,
              Qk = kk.trunkBase,
              hk = kk.treeZ - mk,
              ck = [],
              xk = new yG(ck, Gk, Qk, hk);
            return this.addTreesToChunk(xk, Gk, Qk, hk, [kk]), ck
          }
        }
        class yG {
          constructor(kk, mk, Gk, Qk) {
            this.treeBlocks = kk, this.startX = mk, this.startY = Gk, this.startZ = Qk
          }
          set(kk, mk, Gk, Qk) {
            this.treeBlocks.push({
              x: kk + this.startX,
              y: mk + this.startY,
              z: Gk + this.startZ,
              id: Qk
            })
          }
        }
        class FG {
          constructor(kk, mk, Gk, Qk, ck, xk, Hk, Jk) {
            this.prefabGenerator = Qk, this.seed = void 0, this.Nj = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.nativeFill = null, this.bedrockId = void 0, this.spanWaterId = void 0, this.stillWaterId = void 0, this.sandId = void 0, this.clayId = void 0, this.chalkId = void 0, this.grassBlockId = void 0, this.dirtId = void 0, this.seed = Hk, this.Nj = kk, this.biomeSelector = mk, this.treeGenerator = Gk, this.blockMetadata = ck, this.oreGenerator = xk, this.bedrockId = ck.Bedrock.id, this.stillWaterId = ck.Water.id, this.spanWaterId = Jk ? ck["River Water"].id : this.stillWaterId, this.sandId = ck.Sand.id, this.clayId = ck.Clay.id, this.chalkId = ck.Chalk.id, this.grassBlockId = ck["Grass Block"].id, this.dirtId = ck.Dirt.id, this.riverbedFeatureGenerator = new hk.c("clay", 50, !1, !0, Hk, 4, kk, null, !0)
          }
          fillChunk(kk, mk, Gk, hk, Hk, Jk, Zk, jk, Mk, nk, ek, Xk, Uk) {
            if (Gk + this.Nj <= xk.u.bedrockLevel) return {
              specialBlocks: []
            };
            const gk = new ik.b,
              lk = Uk.minTerrainHeight,
              pk = Uk.maxTerrainHeight,
              qk = Uk.hasWater,
              Ck = this.nativeFill;
            null !== Ck && Ck.base(kk, mk, Gk, hk, Hk, nk, jk, Mk, Xk, Uk) || this.fillBaseJs(kk, mk, Gk, hk, Hk, jk, Mk, nk, Xk, Uk);
            for (const Qk of Zk) {
              const ck = Qk.worldBox,
                xk = Math.min(mk + this.Nj - 1, ck.maxX),
                Hk = Math.min(Gk + this.Nj - 1, ck.LG),
                Jk = Math.min(hk + this.Nj - 1, ck.maxZ);
              for (let dk = Math.max(mk, ck.minX); dk <= xk; dk++)
                for (let xk = Math.max(Gk, ck.PG); xk <= Hk; xk++)
                  for (let Hk = Math.max(hk, ck.minZ); Hk <= Jk; Hk++) {
                    const ck = this.prefabGenerator.getBlockFromPrefabAtPoint(dk, xk, Hk, Qk, gk);
                    0 !== ck && kk.set(dk - mk, xk - Gk, Hk - hk, ck === jG.GUARANTEED_AIR ? 0 : ck)
                  }
            }
            pk + this.treeGenerator.maxTreeHeight >= Gk && this.treeGenerator.addTreesToChunk(kk, mk, Gk, hk, Jk);
            const Rk = Uk.water;
            for (let Qk = 0; Qk < Rk.length; Qk += 5) {
              const mk = Rk[Qk],
                hk = Rk[Qk + 1],
                ck = Rk[Qk + 2] - Gk,
                xk = Rk[Qk + 3] - Gk;
              for (let Gk = Math.max(ck, 0); Gk < Math.min(xk, this.Nj); Gk++) kk.set(mk, Gk, hk, this.spanWaterId);
              if (xk >= 0 && xk < this.Nj) {
                const Gk = Rk[Qk + 4];
                kk.set(mk, xk, hk, Gk === this.stillWaterId ? this.spanWaterId : Gk)
              }
            }
            let Pk, Lk, Ik;
            if (this.addSurfaceBlocks(kk, Gk, Uk.lilyPads), qk && pk >= Gk && lk < Gk + this.Nj)
              for (let ik = mk; ik < mk + this.Nj; ik++)
                for (let Jk = hk; Jk < hk + this.Nj; Jk++) {
                  const Zk = Hk.get(ik, Jk, ck.g.WaterHeight),
                    jk = Hk.get(ik, Jk, ck.g.GroundHeight);
                  if (Zk !== xk.q && jk >= Gk && jk < Gk + this.Nj)
                    if (Zk === jk) kk.set(ik - mk, jk - Gk, Jk - hk, this.sandId);
                    else {
                      const ck = this.riverbedFeatureGenerator.getClosestPoint(ik, Jk);
                      if ((0, Qk.L)(ck, ik, Jk) < 100) Pk === ck[0] && Lk === ck[1] || (Pk = ck[0], Lk = ck[1], Ik = new dk.f(`${this.seed}${Pk}${Lk}`).next() < .3 ? this.chalkId : this.clayId), kk.set(ik - mk, jk - Gk, Jk - hk, Ik), jk - 1 >= Gk && kk.set(ik - mk, jk - 1 - Gk, Jk - hk, Ik), jk - 2 >= Gk && kk.set(ik - mk, jk - 2 - Gk, Jk - hk, Ik);
                      else {
                        const Qk = nk.biomeIds.get(ik, Jk),
                          ck = this.biomeSelector.getBiomeFromId(Qk);
                        kk.set(ik - mk, jk - Gk, Jk - hk, ck.getLowsoilBlockType(ik, jk, Jk, jk))
                      }
                    }
                }
            for (const Qk of ek)
              for (let ck = mk; ck < mk + this.Nj; ck++)
                for (let xk = Gk; xk < Gk + this.Nj; xk++)
                  for (let Hk = hk; Hk < hk + this.Nj; Hk++) {
                    const Jk = rk.e.getBlockFromFixedPointPrefab(ck, xk, Hk, Qk);
                    0 !== Jk && kk.set(ck - mk, xk - Gk, Hk - hk, Jk)
                  }
            const Tk = [];
            for (const Qk of gk) {
              const ck = Qk.val;
              if (kk.get(Qk.x - mk, Qk.y - Gk, Qk.z - hk) !== ck.getBlockId()) continue;
              const xk = ck.generate(),
                Hk = [Qk.x, Qk.y, Qk.z];
              Tk.push({
                pos: Hk,
                ...xk
              })
            }
            return {
              specialBlocks: Tk
            }
          }
          fillBaseJs(kk, mk, Gk, Qk, hk, Hk, Jk, dk, Zk, jk) {
            const Mk = jk.minTerrainHeight,
              nk = jk.maxTerrainHeight;
            if (nk >= Gk && Mk < Gk + this.Nj)
              for (let Xk = mk; Xk < mk + this.Nj; Xk++)
                for (let Hk = Qk; Hk < Qk + this.Nj; Hk++) {
                  const Jk = dk.biomeIds.get(Xk, Hk),
                    Zk = this.biomeSelector.getBiomeFromId(Jk),
                    jk = hk.get(Xk, Hk, ck.g.GroundHeight);
                  if (jk >= Gk && jk < Gk + this.Nj) {
                    const Jk = hk.get(Xk, Hk, ck.g.IsLake) === xk.g ? Zk.getDryBedBlock(Xk, jk, Hk) : Zk.getTopsoilBlock(Xk, jk, Hk);
                    kk.set(Xk - mk, jk - Gk, Hk - Qk, Jk)
                  }
                }
            if (nk + 1 >= Gk && Mk - 4 < Gk + this.Nj)
              for (let xk = mk; xk < mk + this.Nj; xk++)
                for (let Hk = Qk; Hk < Qk + this.Nj; Hk++) {
                  const Jk = dk.biomeIds.get(xk, Hk),
                    Zk = this.biomeSelector.getBiomeFromId(Jk),
                    jk = hk.get(xk, Hk, ck.g.GroundHeight),
                    Mk = Math.min(jk, Gk + this.Nj);
                  for (let hk = Math.max(jk - 4, Gk); hk < Mk; hk++) kk.set(xk - mk, hk - Gk, Hk - Qk, Zk.getLowsoilBlockType(xk, hk, Hk, jk))
                }
            const ek = jk.banks;
            for (let ck = 0; ck < ek.length; ck += 3) {
              const mk = ek[ck],
                Qk = ek[ck + 1] - Gk,
                hk = ek[ck + 2];
              for (let Gk = Math.max(Qk - 4, 0); Gk < Math.min(Qk, this.Nj); Gk++) kk.set(mk, Gk, hk, this.dirtId);
              Qk >= 0 && Qk < this.Nj && kk.set(mk, Qk, hk, this.grassBlockId)
            }
            if (nk - 4 >= Gk) {
              const xk = this.biomeSelector.anyStrata;
              for (let Hk = mk; Hk < mk + this.Nj; Hk++)
                for (let Jk = Qk; Jk < Qk + this.Nj; Jk++) {
                  const Zk = dk.stoneTypeIds.get(Hk, Jk),
                    jk = hk.get(Hk, Jk, ck.g.GroundHeight),
                    Mk = Math.min(jk - 4, Gk + this.Nj),
                    nk = xk ? this.biomeSelector.getBiomeFromId(dk.biomeIds.get(Hk, Jk)) : null,
                    ek = null !== nk && nk.strataDepth > 0 ? jk - 4 - nk.strataDepth : Mk;
                  for (let hk = Gk; hk < Mk; hk++) {
                    const ck = hk >= ek ? nk.getStrataBlock(Hk, hk, Jk, jk) : 0;
                    kk.set(Hk - mk, hk - Gk, Jk - Qk, 0 !== ck ? ck : Zk)
                  }
                }
            }
            if (nk - 4 >= Gk && this.oreGenerator.addOresToChunk(kk, mk, Gk, Qk, 4, hk, Jk), nk >= Gk && (lk.addCavesToChunk(kk, mk, Gk, Qk, hk, Hk), am.addCaveDecorationsToChunk(kk, mk, Gk, Qk, this.Nj, Zk)), xk.u.bedrockLevel >= Gk && xk.u.bedrockLevel < Gk + this.Nj)
              for (let ck = mk; ck < mk + this.Nj; ck++)
                for (let hk = Qk; hk < Qk + this.Nj; hk++) kk.set(ck - mk, xk.u.bedrockLevel - Gk, hk - Qk, this.bedrockId);
            this.addSurfaceBlocks(kk, Gk, jk.flora)
          }
          addSurfaceBlocks(kk, mk, Gk) {
            for (let Qk = 0; Qk < Gk.length; Qk += 4) {
              const hk = Gk[Qk + 1] - mk;
              hk >= 0 && hk < this.Nj && kk.set(Gk[Qk], hk, Gk[Qk + 2], Gk[Qk + 3])
            }
          }
        }
        class fG {
          constructor(kk) {
            this.closest = kk
          }
          biome(kk, mk) {
            return this.closest.getOrGenerate(kk, mk)[0].biome
          }
          biomeId(kk, mk) {
            return this.closest.getOrGenerate(kk, mk)[0].biomeId
          }
          stoneTypeId(kk, mk) {
            return this.closest.getOrGenerate(kk, mk)[0].biomeModifiers.stoneTypeId
          }
        }
        class rG {
          constructor(kk, mk, Gk, Qk) {
            this.native = kk, this.chunkX = mk, this.chunkZ = Gk, this.fixed = Qk, this.columns = []
          }
          get(kk, mk) {
            const Gk = this.columns[kk] ??= [];
            let Qk = Gk[mk];
            if (void 0 === Qk) {
              const hk = this.native.column(this.chunkX, this.chunkZ, kk, mk, this.fixed);
              Qk = null === hk ? null : Float64Array.from(hk), Gk[mk] = Qk
            }
            return Qk
          }
        }
        const sG = ck.g.NumFields,
          kQ = ck.g.NumFields + 1;
        class mQ {
          constructor(kk, mk) {
            this.outer = kk, this.makeJs = mk, this.js = null
          }
          generateAndSet(kk, mk, Gk) {
            const Qk = this.outer.get(kk, mk);
            if (null === Qk) return this.js ??= this.makeJs(), void this.js.generateAndSet(kk, mk, Gk);
            Gk.set(kk, mk, ck.g.GroundHeight, Qk[ck.g.GroundHeight]), Gk.set(kk, mk, ck.g.WaterHeight, Qk[ck.g.WaterHeight]), Gk.set(kk, mk, ck.g.CavesAllowedBelowY, Qk[ck.g.CavesAllowedBelowY]), Gk.set(kk, mk, ck.g.IsLake, Qk[ck.g.IsLake])
          }
        }
        class GQ {
          constructor(kk, mk, Gk, Qk, hk, ck, xk, Hk) {
            this.biomeSelector = kk, this.chunkX = mk, this.chunkZ = Gk, this.Nj = Qk, this.biomeIds = hk, this.stoneIds = ck, this.outer = xk, this.js = Hk
          }
          inner(kk, mk) {
            return kk >= this.chunkX && kk < this.chunkX + this.Nj && mk >= this.chunkZ && mk < this.chunkZ + this.Nj
          }
          biome(kk, mk) {
            if (this.inner(kk, mk)) return this.biomeSelector.getBiomeFromId(this.biomeIds.get(kk, mk));
            const Gk = this.outer.get(kk, mk);
            return null === Gk ? this.js.getOrGenerate(kk, mk)[0].biome : this.biomeSelector.getBiomeFromId(Gk[sG])
          }
          biomeId(kk, mk) {
            if (this.inner(kk, mk)) return this.biomeIds.get(kk, mk);
            const Gk = this.outer.get(kk, mk);
            return null === Gk ? this.js.getOrGenerate(kk, mk)[0].biomeId : Gk[sG]
          }
          stoneTypeId(kk, mk) {
            if (this.inner(kk, mk)) return this.stoneIds.get(kk, mk);
            const Gk = this.outer.get(kk, mk);
            return null === Gk ? this.js.getOrGenerate(kk, mk)[0].biomeModifiers.stoneTypeId : Gk[kQ]
          }
        }
        class QQ {
          constructor(kk, mk) {
            this.native = kk, this.parts = mk
          }
          make(kk, mk) {
            const {
              parts: Gk
            } = this, hk = Gk.fixedPointPrefabTracker.fixedPointPrefabsForChunk(kk, mk);
            if (hk.length > Mk.o) return null;
            const xk = this.native.chunk(kk, mk, hk);
            if (null === xk) return null;
            const Hk = xk.heightmap.slice(),
              Jk = new Qk.i(Gk.Nj, [kk, mk], xk.biomeIds.slice()),
              dk = new Qk.i(Gk.Nj, [kk, mk], xk.stoneIds.slice()),
              Zk = null === xk.TG ? null : xk.TG.slice(),
              jk = (this.native.hasSurface ? Mk.z : 0) | (null === this.native.placement ? 0 : Mk.w & this.native.placement.stages),
              nk = null !== Zk && 0 !== jk ? this.native.surface(kk, mk, jk) : null,
              {
                nearestFixedPrefabInfoForChunk: ek,
                decodedFixedPointPrefabsForChunk: Xk
              } = Gk.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(kk, mk),
              Uk = new rG(this.native, kk, mk, hk),
              gk = new Qk.o(Gk.biomeSelector),
              lk = new mQ(Uk, (() => Gk.heightmapGenerator(gk, ek))),
              pk = Qk.r.fromInner(Hk, Gk.Nj, [kk, mk], ck.g.NumFields, lk),
              qk = null === Zk ? Gk.caveGenerator.getCaveHeightmapVals(kk, mk, pk) : Gk.caveGenerator.getCaveHeightmapValsFromInner(kk, mk, pk, Zk);
            return {
              mainBiomes: new GQ(Gk.biomeSelector, kk, mk, Gk.Nj, Jk, dk, Uk, gk),
              nearestFixedPrefabInfoForChunk: ek,
              decodedFixedPointPrefabsForChunk: Xk,
              heightmapVals: pk,
              caveHeightmapVals: qk,
              biomeInfos: () => ({
                biomeIds: Jk,
                stoneTypeIds: dk
              }),
              native: nk
            }
          }
        }
        const hQ = ["getTopsoilBlock", "getLowsoilBlockType", "getDryBedBlock", "getStrataBlock"];

        function cQ(kk) {
          return 65535 & kk
        }

        function xQ(kk) {
          if (!(kk instanceof sk.g)) return null;
          const mk = sk.g.prototype;
          if (hQ.every((Gk => kk[Gk] === mk[Gk]))) return {
            snowy: !1,
            topsoil: cQ(kk.topsoilBlockType),
            lowsoil: cQ(kk.lowsoilBlockType)
          };
          const Gk = sk.X.prototype;
          if (kk.getTopsoilBlock !== Gk.getTopsoilBlock || kk.getLowsoilBlockType !== Gk.getLowsoilBlockType || kk.getDryBedBlock !== mk.getDryBedBlock || kk.getStrataBlock !== mk.getStrataBlock) return null;
          const Qk = [];
          for (const Zk of ["Snow", "Stone", "Grass Block", "Rocky Dirt", "Dirt"]) {
            var hk;
            const mk = null === (hk = kk.blockMetadata) || void 0 === hk ? void 0 : hk[Zk];
            if (void 0 === mk || null === mk) return null;
            Qk.push(cQ(mk.id))
          }
          const [ck, xk, Hk, Jk, dk] = Qk;
          return {
            snowy: !0,
            snow: ck,
            stone: xk,
            grass: Hk,
            rockyDirt: Jk,
            dirt: dk
          }
        }
        class HQ {
          constructor(kk, mk) {
            this.backend = kk, this.tables = mk, this.registration = void 0, this.registration = new Mk.b(kk, (() => kk.addFill(mk.spec)))
          }
          base(kk, mk, Gk, Qk, hk, ck, Hk, Jk, dk, Zk) {
            const jk = kk.data;
            if (!(jk instanceof Uint16Array) || 32768 !== jk.length || 0 !== kk.offset || 1024 !== kk.stride[0] || 32 !== kk.stride[1] || 1 !== kk.stride[2] || (0 | mk) !== mk || (0 | Gk) !== Gk || (0 | Qk) !== Qk) return !1;
            if (function(kk, mk) {
                return kk > mk.maxTerrainHeight + 1 && !(xk.u.bedrockLevel >= kk && xk.u.bedrockLevel < kk + 32)
              }(Gk, Zk)) return !1;
            const nk = this.backend,
              ek = this.registration.idNow();
            let Xk = nk.fillBase(ek, mk, Gk, Qk);
            if (Xk === Mk.g) {
              const kk = function(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk) {
                var dk, Zk;
                if (16 !== ck.numCaveTypes || 32 !== ck.Nj || ck.caveTypeToBlockIds !== kk.caveTypeToBlockIds || ck.caveTypePrioritization !== kk.caveTypePrioritization || !(xk instanceof Int32Array) || !(Jk.banks instanceof Int32Array) || !(Jk.flora instanceof Int32Array)) return null;
                const jk = null !== (dk = null === (Zk = Qk.int16DataAt) || void 0 === Zk ? void 0 : Zk.call(Qk, mk, Gk)) && void 0 !== dk ? dk : null,
                  Mk = hk.biomeIds.int16DataAt(mk, Gk),
                  nk = hk.stoneTypeIds.int16DataAt(mk, Gk),
                  ek = ck.int16DataAt(mk, Gk);
                if (null === jk || null === Mk || null === nk || null === ek) return null;
                const Xk = new Float64Array(4 * Hk.length);
                return Hk.forEach(((kk, mk) => {
                  Xk[4 * mk] = kk.x, Xk[4 * mk + 1] = kk.y, Xk[4 * mk + 2] = kk.z, Xk[4 * mk + 3] = kk.vH
                })), {
                  heightmap: jk,
                  biomeIds: Mk,
                  stoneIds: nk,
                  TG: ek,
                  kQ: xk,
                  uG: Xk,
                  banks: Jk.banks,
                  flora: Jk.flora,
                  minTerrainHeight: Jk.minTerrainHeight,
                  maxTerrainHeight: Jk.maxTerrainHeight
                }
              }(this.tables, mk, Qk, hk, ck, Hk, Jk, dk, Zk);
              if (null === kk || !nk.fillColumn(ek, mk, Qk, kk)) return !1;
              Xk = nk.fillBase(ek, mk, Gk, Qk)
            }
            return Xk === Mk.c && (jk.set(nk.fillOut()), !0)
          }
        }

        function JQ(kk, mk) {
          var Gk;
          return null === (Gk = kk.distribution[mk]) || void 0 === Gk ? void 0 : Gk.value
        }
        const dQ = 8,
          ZQ = 6;
        let jQ = null;
        class MQ {
          constructor(kk, mk, Gk, hk, xk, Hk, Jk, dk, Zk, nk) {
            var ek, Xk, Uk, gk, pk, qk, Ck, Rk, Pk;
            if (this.Nj = kk, this.hashChunkContents = Zk, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSelector = void 0, this.fixedPointPrefabTracker = void 0, this.noWaterHeightmapGenerator = void 0, this.heightmapPerturb = void 0, this.waterBodyGenerator = void 0, this.needOutsideWaterDist = 15, this.mostRecentlyAccessedChunkColumnPos = [0, 0], this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = void 0, this.chunkFiller = void 0, this.surfaceGenerator = void 0, this.terrainParts = void 0, this.nativeColumnTerrain = void 0, this.nativePlacementLive = void 0, !jQ) {
              const kk = xk ? 1750 : 125;
              jQ = new jk.c("chunk columns", kk, 4e4)
            }
            this.chunkColumnInfos = jQ.partition(), this.caveGenerator = new lk(hk, kk, mk, null !== (ek = null === Jk || void 0 === Jk ? void 0 : Jk.TG.SG) && void 0 !== ek ? ek : "Lava");
            const Lk = new Om(mk, hk, kk, null !== (Xk = null === Jk || void 0 === Jk ? void 0 : Jk.kQ) && void 0 !== Xk ? Xk : [...Ym, ...null !== (Uk = null === dk || void 0 === dk ? void 0 : dk.dQ) && void 0 !== Uk ? Uk : []]),
              ik = {
                Nj: kk,
                blockMetadata: mk,
                worldGenerator: this,
                seed: hk,
                biomeOpts: {
                  oreGenerator: Lk
                }
              },
              Ik = null !== (gk = null === Jk || void 0 === Jk ? void 0 : Jk.AG) && void 0 !== gk ? gk : null,
              Tk = null !== (pk = null === dk || void 0 === dk ? void 0 : dk.buildBiomes) && void 0 !== pk ? pk : null,
              vk = null !== Ik ? (0, km.e)(Ik, ik) : null !== Tk ? this.buildTerrainBiomes(Tk, ik) : (0, km.g)(ik);
            this.biomeSelector = new km.c(this, Lk, hk, kk, mk, vk), this.treeGenerator = new AG(this, this.biomeSelector, kk, hk, mk), this.fixedPointPrefabTracker = new rk.e(Hk, kk), this.prefabGenerator = new EG({
              seed: hk,
              Nj: kk,
              blockMetadata: mk,
              itemMetadata: Gk,
              typeSettings: {
                [ck.n.SURFACE]: {
                  densitySettings: {
                    [ck.m.MEDIUM]: {
                      minDistanceBetweenPrefabs: 100
                    },
                    [ck.m.HIGH]: {
                      minDistanceBetweenPrefabs: 50
                    },
                    [ck.m.VERY_HIGH]: {
                      minDistanceBetweenPrefabs: 25
                    }
                  }
                },
                [ck.n.UNDERGROUND]: {
                  densitySettings: {
                    [ck.m.MEDIUM]: {
                      minDistanceBetweenPrefabs: 80
                    },
                    [ck.m.HIGH]: null,
                    [ck.m.VERY_HIGH]: null
                  }
                }
              },
              prefabSize: this.prefabSize
            }), this.noWaterHeightmapGenerator = new mm.h((0, mm.l)(hk)), this.heightmapPerturb = new Qk.k([{
              amplitude: 1,
              frequency: 1 / 14
            }, {
              amplitude: 5,
              frequency: 1 / 65
            }, {
              amplitude: 20,
              frequency: .004
            }], `${hk}HeightmapPerturb`);
            let Sk = 0;
            for (const {
                amplitude: Qk
              }
              of this.heightmapPerturb.customOctaves) Sk += Qk;
            this.waterBodyGenerator = new xm(this.biomeSelector, this.noWaterHeightmapGenerator, hk, kk, Sk, this.needOutsideWaterDist, xk, null === (qk = null === Jk || void 0 === Jk ? void 0 : Jk.IG) || void 0 === qk || qk), this.caveDecorationGenerator = new am(mk, kk, hk, null !== (Ck = null === Jk || void 0 === Jk ? void 0 : Jk.TG.uG) && void 0 !== Ck ? Ck : null), this.surfaceGenerator = new bm(kk, this.biomeSelector, hk, mk), this.chunkFiller = new FG(kk, this.biomeSelector, this.treeGenerator, this.prefabGenerator, mk, Lk, hk, nk), this.terrainParts = {
              Nj: kk,
              biomeSelector: this.biomeSelector,
              caveGenerator: this.caveGenerator,
              fixedPointPrefabTracker: this.fixedPointPrefabTracker,
              closestBiomesForChunk: (kk, mk) => this.getClosestBiomesForChunk(kk, mk),
              heightmapGenerator: (kk, mk) => new mm.e(kk, mk, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator)
            };
            const uk = (0, Mk.W)((() => em(this)), this.caveGenerator.nativeCaves, (() => ym(this)), (() => mG(this)));
            this.nativeColumnTerrain = null === uk ? null : new QQ(uk, this.terrainParts), this.nativePlacementLive = null !== (Rk = null === uk || void 0 === uk || null === (Pk = uk.placement) || void 0 === Pk ? void 0 : Pk.live) && void 0 !== Rk ? Rk : null, this.chunkFiller.nativeFill = function(kk) {
              const mk = (0, Mk._)();
              if (!Mk.s || null === mk || ! function(kk) {
                  return void 0 !== kk.addFill && void 0 !== kk.fillColumn && void 0 !== kk.fillBase && void 0 !== kk.fillOut
                }(mk)) return null;
              const Gk = kk();
              return null === Gk ? null : new HQ(mk, Gk)
            }((() => function(kk) {
              const {
                biomeSelector: mk,
                chunkFiller: Gk,
                caveGenerator: Qk
              } = kk;
              if (32 !== kk.Nj || !Bm(Gk, FG, ["fillChunk", "fillBaseJs", "addSurfaceBlocks"]) || 32 !== Gk.Nj || Gk.biomeSelector !== mk || !Bm(mk, km.c, ["getBiomeFromId"]) || mk.anyStrata || !Bm(Gk.oreGenerator, Om, ["addOresToChunk"]) || 32 !== Gk.oreGenerator.Nj) return null;
              const hk = [];
              for (const nk of mk.AG) {
                const kk = xQ(null === nk || void 0 === nk ? void 0 : nk.biome);
                if (null === kk) return null;
                hk.push(kk)
              }
              const {
                numCaveTypes: ck,
                caveTypeToBlockId: xk,
                caveTypePrioritization: Hk
              } = Qk.caveMetadataForChunkCache;
              if (16 !== ck || !Array.isArray(xk) || !Array.isArray(Hk)) return null;
              const Jk = [];
              for (const nk of Hk) {
                if (!Number.isInteger(nk) || nk < 0 || nk >= 16) return null;
                Jk.push(nk)
              }
              const dk = [];
              for (let nk = 0; nk < 16; nk++) {
                const kk = xk[nk];
                if ("number" === typeof kk) dk.push({
                  block: cQ(kk)
                });
                else if (Jk.includes(nk)) {
                  const mk = rm(kk);
                  if (null === mk) return null;
                  dk.push({
                    Jj: mk.spec,
                    values: mk.values.map(cQ)
                  })
                } else dk.push({
                  block: 0
                })
              }
              const {
                bedrockId: Zk,
                dirtId: jk,
                grassBlockId: Mk
              } = Gk;
              return {
                spec: {
                  AG: hk,
                  TG: dk,
                  priority: Jk,
                  bedrock: cQ(Zk),
                  dirt: cQ(jk),
                  grass: cQ(Mk)
                },
                caveTypeToBlockIds: xk,
                caveTypePrioritization: Hk
              }
            }(this)))
          }
          getChunk(kk, mk, Gk, Qk) {
            try {
              const {
                specialBlocks: hk
              } = this.getChunkInternal(kk, mk, Gk, Qk);
              return {
                hash: this.hashChunkContents(kk.data, JSON.stringify(hk)),
                specialBlocks: hk
              }
            } catch (hk) {
              return console.log(hk.stack), void console.error(hk.stack)
            }
          }
          getDistToLakeEdge(kk, mk, Gk) {
            return this.waterBodyGenerator.getDistToScatteredLakeEdge(kk, mk, Gk)
          }
          getOresForChunkColumn(kk, mk) {
            const Gk = this.Nj,
              Qk = Math.floor(kk / Gk) * Gk,
              hk = Math.floor(mk / Gk) * Gk,
              ck = Math.floor(Gk / 2);
            return this.getClosestBiomesForChunk(Qk, hk).getOrGenerate(Qk + ck, hk + ck)[0].biome.oreGenerator.getOreBlocksForChunk(Qk, hk)
          }
          buildTerrainBiomes(kk, mk) {
            const Gk = kk({
              ...mk,
              biomeAt: (kk, mk) => this.biomeSelector.getBiome(kk, mk).biome
            });
            if (0 === Gk.length) throw new Error("A world-gen terrain must build at least one biome");
            const Qk = new Map;
            for (const {
                biome: ck
              }
              of Gk) {
              var hk;
              if ((null !== (hk = Qk.get(ck.key)) && void 0 !== hk ? hk : ck) !== ck) throw new Error(`A world-gen terrain built two biomes keyed "${ck.key}"`);
              Qk.set(ck.key, ck)
            }
            return [...Gk]
          }
          getPrefabLootChests(kk, mk, Gk, Qk, hk) {
            const ck = new Map;
            for (const Jk of this.prefabGenerator.getLootPrefabCentres(kk, mk, Gk, Qk, this.biomeSelector)) {
              var xk;
              if (void 0 !== hk && Jk.prefab.name !== hk) continue;
              const kk = `${Math.floor(Jk.x/this.Nj)}|${Math.floor(Jk.z/this.Nj)}`,
                mk = null !== (xk = ck.get(kk)) && void 0 !== xk ? xk : [];
              mk.push(Jk), ck.set(kk, mk)
            }
            const Hk = [];
            for (const Jk of ck.values()) {
              const kk = Math.floor(Jk[0].x / this.Nj) * this.Nj,
                mk = Math.floor(Jk[0].z / this.Nj) * this.Nj,
                {
                  mainBiomes: Gk,
                  nearestFixedPrefabInfoForChunk: Qk,
                  heightmapVals: hk,
                  caveHeightmapVals: ck
                } = this.getColumnTerrain(kk, mk),
                xk = this.prefabGenerator.getPrefabsForChunk(kk, mk, hk, Gk, ck, Qk, this.biomeSelector);
              for (const dk of xk) {
                if (!Jk.some((kk => kk.x === dk.centreX && kk.z === dk.centreZ && kk.prefab === dk.prefab))) continue;
                const kk = null !== dk.prefab.undergroundYInterval;
                for (const {
                    x: mk,
                    y: Gk,
                    z: Qk
                  }
                  of dk.chestLocationToQuality.entries()) Hk.push({
                  x: mk,
                  y: Gk,
                  z: Qk,
                  underground: kk,
                  pG: dk.prefab.name
                })
              }
            }
            return Hk
          }
          getChunkInternal(kk, mk, Gk, Qk) {
            const {
              biomeInfos: hk,
              heightmapVals: ck,
              caveHeightmapVals: xk,
              treesForChunk: Hk,
              chunkPrefabs: Jk,
              chunkOres: dk,
              decodedFixedPointPrefabsForChunk: Zk,
              caveDecorations: jk,
              surface: Mk
            } = this.getInfoForChunkColumn(mk, Qk);
            return this.chunkFiller.fillChunk(kk, mk, Gk, Qk, ck, Hk, Jk, xk, dk, hk, Zk, jk, Mk)
          }
          getInfoForChunkColumn(kk, mk) {
            var Gk, Qk, hk;
            if (this.mostRecentlyAccessedChunkColumn && this.mostRecentlyAccessedChunkColumnPos[0] === kk && this.mostRecentlyAccessedChunkColumnPos[1] === mk) return this.mostRecentlyAccessedChunkColumn;
            const ck = this.chunkColumnInfos.get(kk, mk);
            if (ck) return this.mostRecentlyAccessedChunkColumnPos[0] = kk, this.mostRecentlyAccessedChunkColumnPos[1] = mk, this.mostRecentlyAccessedChunkColumn = ck, ck;
            const xk = this.getColumnTerrain(kk, mk),
              {
                mainBiomes: Hk,
                nearestFixedPrefabInfoForChunk: Jk,
                decodedFixedPointPrefabsForChunk: dk,
                heightmapVals: Zk,
                caveHeightmapVals: jk,
                native: Mk
              } = xk,
              nk = null !== Mk && void 0 !== Mk && Mk.prefabs && null !== this.nativePlacementLive ? function(kk, mk, Gk) {
                const Qk = [];
                let hk = 0;
                for (; hk < kk.length;) {
                  if (hk + dQ > kk.length) return null;
                  const ck = mk.prefabs[kk[hk]],
                    xk = kk[hk + 6],
                    Hk = kk[hk + 7],
                    Jk = hk + dQ + xk + Hk;
                  if (void 0 === ck || xk !== ck.chestLocations.length || Hk !== ck.spawnerBlockLocations.length || Jk > kk.length) return null;
                  const dk = ck.transformationsEnabled ? mk.rotationValues[kk[hk + 3]] : 0,
                    Zk = !!ck.transformationsEnabled && mk.mirrorValues[kk[hk + 4]];
                  if (void 0 === dk || void 0 === Zk) return null;
                  const jk = [];
                  for (let mk = 0; mk < xk; mk++) {
                    const Gk = JQ(ck.chestLocations[mk].qualityDistribution, kk[hk + dQ + mk]);
                    if (void 0 === Gk) return null;
                    jk.push(Gk)
                  }
                  const Mk = [];
                  for (let mk = 0; mk < Hk; mk++) {
                    const Gk = JQ(ck.spawnerBlockLocations[mk].mobTypeDistribution, kk[hk + dQ + xk + mk]);
                    if (void 0 === Gk) return null;
                    Mk.push(Gk)
                  }
                  const nk = KG(ck, kk[hk + 1], kk[hk + 2], dk, Zk);
                  Qk.push(Gk.prefabAtPoint(nk, dk, Zk, kk[hk + 5], jk, Mk)), hk = Jk
                }
                return Qk
              }(Mk.prefabs, this.nativePlacementLive, this.prefabGenerator) : null,
              ek = null !== nk && void 0 !== nk ? nk : this.prefabGenerator.getPrefabsForChunk(kk, mk, Zk, Hk, jk, Jk, this.biomeSelector),
              Xk = null !== Mk && void 0 !== Mk && Mk.trees ? function(kk) {
                const mk = [];
                for (let Gk = 0; Gk + ZQ <= kk.length; Gk += ZQ) mk.push({
                  treeX: kk[Gk],
                  treeZ: kk[Gk + 1],
                  trunkBase: kk[Gk + 2],
                  height: kk[Gk + 3],
                  vineDir: kk[Gk + 4],
                  treeType: kk[Gk + 5]
                });
                return mk
              }(Mk.trees) : this.treeGenerator.getTreesForChunk(kk, mk, Zk, Hk, jk, ek, Jk);
            let Uk = null !== (Gk = null === Mk || void 0 === Mk ? void 0 : Mk.kQ) && void 0 !== Gk ? Gk : null;
            if (null === Uk) {
              Uk = Hk.biome(kk + Math.floor(this.Nj / 2), mk + Math.floor(this.Nj / 2)).oreGenerator.getOreBlocksForChunk(kk, mk)
            }
            const gk = null !== (Qk = null === Mk || void 0 === Mk ? void 0 : Mk.uG) && void 0 !== Qk ? Qk : this.caveDecorationGenerator.getDecorationsForChunkColumn(kk, mk, Zk, jk),
              lk = xk.biomeInfos(),
              pk = null !== (hk = null === Mk || void 0 === Mk ? void 0 : Mk.surface) && void 0 !== hk ? hk : this.surfaceGenerator.getInfoForChunkColumn(kk, mk, Zk, jk, lk, Jk),
              qk = {
                biomeInfos: lk,
                heightmapVals: Zk.viewJustInnerChunk(),
                caveHeightmapVals: jk.viewJustInnerChunk(),
                treesForChunk: Xk,
                chunkPrefabs: ek,
                chunkOres: Uk,
                decodedFixedPointPrefabsForChunk: dk,
                caveDecorations: gk,
                surface: pk
              };
            return this.mostRecentlyAccessedChunkColumnPos[0] = kk, this.mostRecentlyAccessedChunkColumnPos[1] = mk, this.mostRecentlyAccessedChunkColumn = qk, this.chunkColumnInfos.set(kk, mk, qk), qk
          }
          getColumnTerrain(kk, mk) {
            var Gk, hk;
            return null !== (Gk = null === (hk = this.nativeColumnTerrain) || void 0 === hk ? void 0 : hk.make(kk, mk)) && void 0 !== Gk ? Gk : function(kk, mk, Gk) {
              const hk = kk.closestBiomesForChunk(mk, Gk),
                {
                  nearestFixedPrefabInfoForChunk: xk,
                  decodedFixedPointPrefabsForChunk: Hk
                } = kk.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(mk, Gk),
                Jk = kk.heightmapGenerator(hk, xk),
                dk = Qk.r.create(kk.Nj, [mk, Gk], ck.g.NumFields, Jk),
                Zk = kk.caveGenerator.getCaveHeightmapVals(mk, Gk, dk),
                jk = new fG(hk);
              return {
                mainBiomes: jk,
                nearestFixedPrefabInfoForChunk: xk,
                decodedFixedPointPrefabsForChunk: Hk,
                heightmapVals: dk,
                caveHeightmapVals: Zk,
                biomeInfos: () => kk.biomeSelector.getBiomeInfoForChunkFill(mk, Gk, jk),
                native: null
              }
            }(this.terrainParts, kk, mk)
          }
          getClosestBiomesForChunk(kk, mk) {
            return Qk.v.create(this.Nj, [kk, mk], this.biomeSelector)
          }
        }
      },
      66151: (kk, mk, Gk) => {
        Gk.d(mk, {
          A: () => Jk,
          D: () => dk,
          E: () => ck,
          G: () => hk,
          J: () => xk,
          N: () => Pk,
          R: () => Tk,
          U: () => Ck,
          W: () => ik,
          _: () => lk,
          ab: () => gk,
          b: () => pk,
          c: () => ek,
          g: () => Xk,
          k: () => nk,
          o: () => Qk,
          s: () => Mk,
          v: () => jk,
          w: () => Zk,
          z: () => Hk
        });
        const Qk = 16,
          hk = 1,
          ck = 2,
          xk = 4,
          Hk = hk | ck | xk,
          Jk = 8,
          dk = 16,
          Zk = Jk,
          jk = !0,
          Mk = !0,
          nk = 0,
          ek = 1,
          Xk = 2;
        let Uk = null;

        function gk(kk, mk) {
          const Gk = Uk;
          Uk = kk;
          try {
            return mk()
          } finally {
            Uk = Gk
          }
        }

        function lk() {
          return Uk
        }
        class pk {
          constructor(kk, mk) {
            this.backend = kk, this.add = mk, this.id = 0, this.generation = 0, this.register()
          }
          idNow() {
            return this.generation !== this.backend.generation && this.register(), this.id
          }
          register() {
            const kk = this.backend.generation;
            this.id = this.add(), this.generation = kk
          }
        }
        class qk {
          constructor(kk, mk, Gk, Qk, hk) {
            this.backend = kk, this.registration = void 0, this.registration = new pk(kk, (() => void 0 === hk ? kk.addOctaves(mk, Gk, Qk) : kk.addThreshold(mk, Gk, Qk, hk.remaining, hk.low, hk.high)))
          }
          getOctaves(kk, mk) {
            return this.backend.octaves(this.registration.idNow(), kk, mk)
          }
        }

        function Ck(kk, mk, Gk) {
          const Qk = Uk;
          if (null === Qk) return null;
          const hk = mk.map(((mk, Gk) => `${kk}${Gk}`)),
            ck = mk.map((kk => {
              let {
                amplitude: mk
              } = kk;
              return mk
            })),
            xk = mk.map((kk => {
              let {
                frequency: mk
              } = kk;
              return mk
            }));
          return new qk(Qk, hk, ck, xk, Gk)
        }
        class Rk {
          constructor(kk, mk) {
            this.backend = kk, this.registration = void 0, this.registration = new pk(kk, (() => kk.addCaves(mk)))
          }
          idNow() {
            return this.registration.idNow()
          }
          chunk(kk, mk, Gk) {
            return this.backend.cavesChunk(this.registration.idNow(), kk, mk, Gk)
          }
          column(kk, mk, Gk, Qk) {
            return this.backend.cavesColumn(this.registration.idNow(), kk, mk, Gk, Qk)
          }
        }

        function Pk(kk) {
          return null === Uk ? null : new Rk(Uk, kk)
        }
        class Lk {
          constructor(kk, mk, Gk, Qk, hk) {
            this.backend = kk, this.registration = void 0, this.hasSurface = void 0, this.placement = void 0, this.hasSurface = null !== Qk, this.placement = hk, this.registration = new pk(kk, (() => kk.addTerrain(mk, null === Gk ? null : Gk.idNow(), Qk, null === hk ? null : hk.spec)))
          }
          chunk(kk, mk, Gk) {
            return this.backend.terrainChunk(this.registration.idNow(), kk, mk, Gk)
          }
          column(kk, mk, Gk, Qk, hk) {
            return this.backend.terrainColumn(this.registration.idNow(), kk, mk, Gk, Qk, hk)
          }
          surface(kk, mk, Gk) {
            return this.backend.terrainSurface(this.registration.idNow(), kk, mk, Gk)
          }
        }

        function ik(kk, mk, Gk, Qk) {
          const hk = Uk;
          if (null === hk) return null;
          const ck = kk();
          return null === ck ? null : new Lk(hk, ck, mk, null === mk ? null : Gk(), null === mk ? null : Qk())
        }
        class Ik {
          constructor(kk, mk) {
            this.backend = kk, this.registration = void 0, this.registration = new pk(kk, (() => kk.addLoot(mk)))
          }
          chest(kk, mk, Gk, Qk) {
            return this.backend.lootChest(this.registration.idNow(), kk, mk, Gk, Qk)
          }
        }

        function Tk(kk) {
          const mk = Uk;
          if (null === mk) return null;
          const Gk = kk();
          return null === Gk ? null : new Ik(mk, Gk)
        }
      },
      66134: (kk, mk, Gk) => {
        Gk.d(mk, {
          e: () => Bk,
          i: () => Ik,
          k: () => Lk,
          n: () => ik,
          o: () => Dk,
          r: () => Ok,
          v: () => uk,
          z: () => Ck,
          C: () => qk,
          F: () => Pk,
          G: () => Uk,
          H: () => Rk,
          J: () => pk,
          L: () => lk
        });
        var Qk = Gk(66110),
          hk = Gk.n(Qk);
        const ck = .5 * (Math.sqrt(3) - 1),
          xk = (3 - Math.sqrt(3)) / 6,
          Hk = 1 / 3,
          Jk = 1 / 6,
          dk = (Math.sqrt(5) - 1) / 4,
          Zk = (5 - Math.sqrt(5)) / 20,
          jk = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
          Mk = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
        const nk = class {
          constructor() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
            const mk = "function" == typeof kk ? kk : function(kk) {
              let mk = 0,
                Gk = 0,
                Qk = 0,
                hk = 1;
              const ck = function() {
                let kk = 4022871197;
                return function(mk) {
                  mk = mk.toString();
                  for (let Gk = 0; Gk < mk.length; Gk++) {
                    kk += mk.charCodeAt(Gk);
                    let Qk = .02519603282416938 * kk;
                    kk = Qk >>> 0, Qk -= kk, Qk *= kk, kk = Qk >>> 0, Qk -= kk, kk += 4294967296 * Qk
                  }
                  return 2.3283064365386963e-10 * (kk >>> 0)
                }
              }();
              mk = ck(" "), Gk = ck(" "), Qk = ck(" "), mk -= ck(kk), mk < 0 && (mk += 1);
              Gk -= ck(kk), Gk < 0 && (Gk += 1);
              Qk -= ck(kk), Qk < 0 && (Qk += 1);
              return function() {
                const kk = 2091639 * mk + 2.3283064365386963e-10 * hk;
                return mk = Gk, Gk = Qk, Qk = kk - (hk = 0 | kk)
              }
            }(kk);
            this.p = function(kk) {
              const mk = new Uint8Array(256);
              for (let Gk = 0; Gk < 256; Gk++) mk[Gk] = Gk;
              for (let Gk = 0; Gk < 255; Gk++) {
                const Qk = Gk + ~~(kk() * (256 - Gk)),
                  hk = mk[Gk];
                mk[Gk] = mk[Qk], mk[Qk] = hk
              }
              return mk
            }(mk), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
            for (let Gk = 0; Gk < 512; Gk++) this.perm[Gk] = this.p[255 & Gk], this.permMod12[Gk] = this.perm[Gk] % 12
          }
          noise2D(kk, mk) {
            const Gk = this.permMod12,
              Qk = this.perm;
            let hk = 0,
              Hk = 0,
              Jk = 0;
            const dk = (kk + mk) * ck,
              Zk = Math.floor(kk + dk),
              Mk = Math.floor(mk + dk),
              nk = (Zk + Mk) * xk,
              ek = kk - (Zk - nk),
              Xk = mk - (Mk - nk);
            let Uk, gk;
            ek > Xk ? (Uk = 1, gk = 0) : (Uk = 0, gk = 1);
            const lk = ek - Uk + xk,
              pk = Xk - gk + xk,
              qk = ek - 1 + 2 * xk,
              Ck = Xk - 1 + 2 * xk,
              Rk = 255 & Zk,
              Pk = 255 & Mk;
            let Lk = .5 - ek * ek - Xk * Xk;
            if (Lk >= 0) {
              const kk = 3 * Gk[Rk + Qk[Pk]];
              Lk *= Lk, hk = Lk * Lk * (jk[kk] * ek + jk[kk + 1] * Xk)
            }
            let ik = .5 - lk * lk - pk * pk;
            if (ik >= 0) {
              const kk = 3 * Gk[Rk + Uk + Qk[Pk + gk]];
              ik *= ik, Hk = ik * ik * (jk[kk] * lk + jk[kk + 1] * pk)
            }
            let Ik = .5 - qk * qk - Ck * Ck;
            if (Ik >= 0) {
              const kk = 3 * Gk[Rk + 1 + Qk[Pk + 1]];
              Ik *= Ik, Jk = Ik * Ik * (jk[kk] * qk + jk[kk + 1] * Ck)
            }
            return 70 * (hk + Hk + Jk)
          }
          noise3D(kk, mk, Gk) {
            const Qk = this.permMod12,
              hk = this.perm;
            let ck, xk, dk, Zk;
            const Mk = (kk + mk + Gk) * Hk,
              nk = Math.floor(kk + Mk),
              ek = Math.floor(mk + Mk),
              Xk = Math.floor(Gk + Mk),
              Uk = (nk + ek + Xk) * Jk,
              gk = kk - (nk - Uk),
              lk = mk - (ek - Uk),
              pk = Gk - (Xk - Uk);
            let qk, Ck, Rk, Pk, Lk, ik;
            gk >= lk ? lk >= pk ? (qk = 1, Ck = 0, Rk = 0, Pk = 1, Lk = 1, ik = 0) : gk >= pk ? (qk = 1, Ck = 0, Rk = 0, Pk = 1, Lk = 0, ik = 1) : (qk = 0, Ck = 0, Rk = 1, Pk = 1, Lk = 0, ik = 1) : lk < pk ? (qk = 0, Ck = 0, Rk = 1, Pk = 0, Lk = 1, ik = 1) : gk < pk ? (qk = 0, Ck = 1, Rk = 0, Pk = 0, Lk = 1, ik = 1) : (qk = 0, Ck = 1, Rk = 0, Pk = 1, Lk = 1, ik = 0);
            const Ik = gk - qk + Jk,
              Tk = lk - Ck + Jk,
              vk = pk - Rk + Jk,
              Sk = gk - Pk + 2 * Jk,
              uk = lk - Lk + 2 * Jk,
              Dk = pk - ik + 2 * Jk,
              ak = gk - 1 + .5,
              wk = lk - 1 + .5,
              Ek = pk - 1 + .5,
              Yk = 255 & nk,
              Ok = 255 & ek,
              Kk = 255 & Xk;
            let bk = .6 - gk * gk - lk * lk - pk * pk;
            if (bk < 0) ck = 0;
            else {
              const kk = 3 * Qk[Yk + hk[Ok + hk[Kk]]];
              bk *= bk, ck = bk * bk * (jk[kk] * gk + jk[kk + 1] * lk + jk[kk + 2] * pk)
            }
            let tk = .6 - Ik * Ik - Tk * Tk - vk * vk;
            if (tk < 0) xk = 0;
            else {
              const kk = 3 * Qk[Yk + qk + hk[Ok + Ck + hk[Kk + Rk]]];
              tk *= tk, xk = tk * tk * (jk[kk] * Ik + jk[kk + 1] * Tk + jk[kk + 2] * vk)
            }
            let Bk = .6 - Sk * Sk - uk * uk - Dk * Dk;
            if (Bk < 0) dk = 0;
            else {
              const kk = 3 * Qk[Yk + Pk + hk[Ok + Lk + hk[Kk + ik]]];
              Bk *= Bk, dk = Bk * Bk * (jk[kk] * Sk + jk[kk + 1] * uk + jk[kk + 2] * Dk)
            }
            let Nk = .6 - ak * ak - wk * wk - Ek * Ek;
            if (Nk < 0) Zk = 0;
            else {
              const kk = 3 * Qk[Yk + 1 + hk[Ok + 1 + hk[Kk + 1]]];
              Nk *= Nk, Zk = Nk * Nk * (jk[kk] * ak + jk[kk + 1] * wk + jk[kk + 2] * Ek)
            }
            return 32 * (ck + xk + dk + Zk)
          }
          noise4D(kk, mk, Gk, Qk) {
            const hk = this.perm;
            let ck, xk, Hk, Jk, jk;
            const nk = (kk + mk + Gk + Qk) * dk,
              ek = Math.floor(kk + nk),
              Xk = Math.floor(mk + nk),
              Uk = Math.floor(Gk + nk),
              gk = Math.floor(Qk + nk),
              lk = (ek + Xk + Uk + gk) * Zk,
              pk = kk - (ek - lk),
              qk = mk - (Xk - lk),
              Ck = Gk - (Uk - lk),
              Rk = Qk - (gk - lk);
            let Pk = 0,
              Lk = 0,
              ik = 0,
              Ik = 0;
            pk > qk ? Pk++ : Lk++, pk > Ck ? Pk++ : ik++, pk > Rk ? Pk++ : Ik++, qk > Ck ? Lk++ : ik++, qk > Rk ? Lk++ : Ik++, Ck > Rk ? ik++ : Ik++;
            const Tk = Pk >= 3 ? 1 : 0,
              vk = Lk >= 3 ? 1 : 0,
              Sk = ik >= 3 ? 1 : 0,
              uk = Ik >= 3 ? 1 : 0,
              Dk = Pk >= 2 ? 1 : 0,
              ak = Lk >= 2 ? 1 : 0,
              wk = ik >= 2 ? 1 : 0,
              Ek = Ik >= 2 ? 1 : 0,
              Yk = Pk >= 1 ? 1 : 0,
              Ok = Lk >= 1 ? 1 : 0,
              Kk = ik >= 1 ? 1 : 0,
              bk = Ik >= 1 ? 1 : 0,
              tk = pk - Tk + Zk,
              Bk = qk - vk + Zk,
              Nk = Ck - Sk + Zk,
              Wk = Rk - uk + Zk,
              Vk = pk - Dk + 2 * Zk,
              zk = qk - ak + 2 * Zk,
              Ak = Ck - wk + 2 * Zk,
              yk = Rk - Ek + 2 * Zk,
              Fk = pk - Yk + 3 * Zk,
              fk = qk - Ok + 3 * Zk,
              rk = Ck - Kk + 3 * Zk,
              sk = Rk - bk + 3 * Zk,
              km = pk - 1 + 4 * Zk,
              mm = qk - 1 + 4 * Zk,
              Gm = Ck - 1 + 4 * Zk,
              Qm = Rk - 1 + 4 * Zk,
              hm = 255 & ek,
              cm = 255 & Xk,
              xm = 255 & Uk,
              Hm = 255 & gk;
            let Jm = .6 - pk * pk - qk * qk - Ck * Ck - Rk * Rk;
            if (Jm < 0) ck = 0;
            else {
              const kk = hk[hm + hk[cm + hk[xm + hk[Hm]]]] % 32 * 4;
              Jm *= Jm, ck = Jm * Jm * (Mk[kk] * pk + Mk[kk + 1] * qk + Mk[kk + 2] * Ck + Mk[kk + 3] * Rk)
            }
            let dm = .6 - tk * tk - Bk * Bk - Nk * Nk - Wk * Wk;
            if (dm < 0) xk = 0;
            else {
              const kk = hk[hm + Tk + hk[cm + vk + hk[xm + Sk + hk[Hm + uk]]]] % 32 * 4;
              dm *= dm, xk = dm * dm * (Mk[kk] * tk + Mk[kk + 1] * Bk + Mk[kk + 2] * Nk + Mk[kk + 3] * Wk)
            }
            let Zm = .6 - Vk * Vk - zk * zk - Ak * Ak - yk * yk;
            if (Zm < 0) Hk = 0;
            else {
              const kk = hk[hm + Dk + hk[cm + ak + hk[xm + wk + hk[Hm + Ek]]]] % 32 * 4;
              Zm *= Zm, Hk = Zm * Zm * (Mk[kk] * Vk + Mk[kk + 1] * zk + Mk[kk + 2] * Ak + Mk[kk + 3] * yk)
            }
            let jm = .6 - Fk * Fk - fk * fk - rk * rk - sk * sk;
            if (jm < 0) Jk = 0;
            else {
              const kk = hk[hm + Yk + hk[cm + Ok + hk[xm + Kk + hk[Hm + bk]]]] % 32 * 4;
              jm *= jm, Jk = jm * jm * (Mk[kk] * Fk + Mk[kk + 1] * fk + Mk[kk + 2] * rk + Mk[kk + 3] * sk)
            }
            let Mm = .6 - km * km - mm * mm - Gm * Gm - Qm * Qm;
            if (Mm < 0) jk = 0;
            else {
              const kk = hk[hm + 1 + hk[cm + 1 + hk[xm + 1 + hk[Hm + 1]]]] % 32 * 4;
              Mm *= Mm, jk = Mm * Mm * (Mk[kk] * km + Mk[kk + 1] * mm + Mk[kk + 2] * Gm + Mk[kk + 3] * Qm)
            }
            return 27 * (ck + xk + Hk + Jk + jk)
          }
        };
        var ek = Gk(66142),
          Xk = Gk(66151);

        function Uk(kk, mk, Gk) {
          return Math.abs(kk[0] - mk) + Math.abs(kk[1] - Gk)
        }

        function gk(kk, mk) {
          const Gk = kk[0] - mk[0],
            Qk = kk[1] - mk[1];
          return Gk * Gk + Qk * Qk
        }

        function lk(kk, mk, Gk) {
          const Qk = kk[0] - mk,
            hk = kk[1] - Gk;
          return Qk * Qk + hk * hk
        }

        function pk(kk, mk, Gk) {
          const Qk = kk[0] - mk,
            hk = kk[1] - Gk;
          return Math.sqrt(Qk * Qk + hk * hk)
        }

        function qk(kk, mk, Gk) {
          const Qk = gk(mk, Gk),
            hk = ((kk[0] - mk[0]) * (Gk[0] - mk[0]) + (kk[1] - mk[1]) * (Gk[1] - mk[1])) / Qk;
          let ck, xk, Hk;
          return hk < 0 ? (ck = mk[0], xk = mk[1], Hk = 0) : hk > 1 ? (ck = Gk[0], xk = Gk[1], Hk = 1) : (ck = mk[0] + hk * (Gk[0] - mk[0]), xk = mk[1] + hk * (Gk[1] - mk[1]), Hk = hk), {
            Jj: pk(kk, ck, xk),
            fracAlong: Hk,
            lineSegmentLength: Math.sqrt(Qk)
          }
        }

        function Ck(kk, mk, Gk) {
          const Qk = gk(mk, Gk),
            hk = ((kk[0] - mk[0]) * (Gk[0] - mk[0]) + (kk[1] - mk[1]) * (Gk[1] - mk[1])) / Qk;
          return pk(kk, mk[0] + hk * (Gk[0] - mk[0]), mk[1] + hk * (Gk[1] - mk[1]))
        }

        function Rk(kk) {
          if (Math.abs(kk[0]) < 1e-4) kk[0] = 0, kk[1] = 1;
          else {
            const mk = Math.sqrt(kk[0] * kk[0] + kk[1] * kk[1]);
            kk[0] = kk[0] / mk, kk[1] = kk[1] / mk
          }
        }

        function Pk(kk) {
          let mk = 0;
          for (const {
              amplitude: Gk
            }
            of kk.customOctaves) mk += Gk;
          return mk
        }
        class Lk {
          constructor(kk, mk) {
            if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== mk, "Seed must be defined"), this.customOctaves = kk, this.seed = mk, this.native = (0, Xk.U)(mk, kk), null === this.native)
              for (let Gk = 0; Gk < kk.length; Gk++) this._simplexes.push(new nk(`${mk}${Gk}`))
          }
          maxMagnitude() {
            let kk = 1;
            for (const {
                amplitude: mk
              }
              of this.customOctaves) kk += Math.abs(mk);
            return kk
          }
          getOctaves(kk, mk) {
            if (null !== this.native) return this.native.getOctaves(kk, mk);
            let Gk = 0;
            for (let Qk = 0; Qk < this.customOctaves.length; Qk++) {
              const {
                amplitude: hk,
                frequency: ck
              } = this.customOctaves[Qk];
              Gk += this._simplexes[Qk].noise2D(kk * ck, mk * ck) * hk
            }
            return Gk
          }
        }
        class ik {
          constructor(kk, mk, Gk) {
            this.customOctaves = void 0, this._simplexes = [], this.remainingAmplitudes = void 0, this.threshold = void 0, this.native = void 0, console.assert(void 0 !== Gk, "Seed must be defined"), this.customOctaves = kk, this.threshold = mk, this.remainingAmplitudes = new Array(kk.length);
            let Qk = 0;
            for (let hk = this.remainingAmplitudes.length - 1; hk >= 0; hk--) Qk += this.customOctaves[hk].amplitude, this.remainingAmplitudes[hk] = Qk;
            if (this.native = (0, Xk.U)(Gk, kk, {
                remaining: this.remainingAmplitudes,
                low: mk.low,
                high: mk.high
              }), null === this.native)
              for (let hk = 0; hk < kk.length; hk++) this._simplexes.push(new nk(`${Gk}${hk}`))
          }
          getOctaves(kk, mk) {
            if (null !== this.native) return this.native.getOctaves(kk, mk);
            let Gk = 0;
            for (let Qk = 0; Qk < this.customOctaves.length; Qk++) {
              if (Gk - this.remainingAmplitudes[Qk] > this.threshold.high || Gk + this.remainingAmplitudes[Qk] < this.threshold.low) return ek.d;
              const {
                amplitude: hk,
                frequency: ck
              } = this.customOctaves[Qk];
              Gk += this._simplexes[Qk].noise2D(kk * ck, mk * ck) * hk
            }
            return Gk
          }
        }
        class Ik {
          constructor(kk, mk) {
            let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Int16Array(kk * kk);
            this.chunkBottomLeft = mk, this.array = void 0, this.array = hk()(Gk, [kk, kk])
          }
          set(kk, mk, Gk) {
            this.array.set(kk - this.chunkBottomLeft[0], mk - this.chunkBottomLeft[1], Gk)
          }
          get(kk, mk) {
            return this.array.get(kk - this.chunkBottomLeft[0], mk - this.chunkBottomLeft[1])
          }
          int16DataAt(kk, mk) {
            return this.chunkBottomLeft[0] === kk && this.chunkBottomLeft[1] === mk ? this.array.data : null
          }
        }
        class Tk {
          constructor(kk, mk, Gk, Qk) {
            let ck = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Int16Array(kk * kk * Gk * Qk);
            if (this.chunkBottomLeft = mk, this.chunkTopRight = void 0, this.array = void 0, ck.length !== kk * kk * Gk * Qk) throw new Error(`Int16FourDArray data holds ${ck.length} values, not ${kk*kk*Gk*Qk}`);
            this.chunkTopRight = [this.chunkBottomLeft[0] + kk - 1, this.chunkBottomLeft[1] + kk - 1], this.array = hk()(ck, [kk, kk, Gk, Qk])
          }
          isInBounds(kk, mk) {
            return kk >= this.chunkBottomLeft[0] && kk <= this.chunkTopRight[0] && mk >= this.chunkBottomLeft[1] && mk <= this.chunkTopRight[1]
          }
          set(kk, mk, Gk, Qk, hk) {
            this.array.set(kk - this.chunkBottomLeft[0], mk - this.chunkBottomLeft[1], Gk, Qk, hk)
          }
          get(kk, mk, Gk, Qk) {
            return this.array.get(kk - this.chunkBottomLeft[0], mk - this.chunkBottomLeft[1], Gk, Qk)
          }
          int16DataAt(kk, mk) {
            return this.chunkBottomLeft[0] === kk && this.chunkBottomLeft[1] === mk ? this.array.data : null
          }
          fill(kk) {
            for (let mk = 0; mk < this.array.shape[0]; mk++)
              for (let Gk = 0; Gk < this.array.shape[1]; Gk++)
                for (let Qk = 0; Qk < this.array.shape[2]; Qk++)
                  for (let hk = 0; hk < this.array.shape[3]; hk++) this.array.set(mk, Gk, Qk, hk, kk)
          }
        }
        class vk {
          constructor(kk, mk, Gk) {
            let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Int16Array(kk * kk * Gk);
            this.chunkBottomLeft = mk, this.chunkTopRight = void 0, this.array = void 0, this.chunkTopRight = [this.chunkBottomLeft[0] + kk - 1, this.chunkBottomLeft[1] + kk - 1], this.array = hk()(Qk, [kk, kk, Gk])
          }
          isInBounds(kk, mk) {
            return kk >= this.chunkBottomLeft[0] && kk <= this.chunkTopRight[0] && mk >= this.chunkBottomLeft[1] && mk <= this.chunkTopRight[1]
          }
          set(kk, mk, Gk, Qk) {
            this.array.set(kk - this.chunkBottomLeft[0], mk - this.chunkBottomLeft[1], Gk, Qk)
          }
          get(kk, mk, Gk) {
            return this.array.get(kk - this.chunkBottomLeft[0], mk - this.chunkBottomLeft[1], Gk)
          }
          int16DataAt(kk, mk) {
            return this.chunkBottomLeft[0] === kk && this.chunkBottomLeft[1] === mk ? this.array.data : null
          }
        }
        class Sk {
          constructor(kk, mk) {
            let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.chunkBottomLeft = mk, this.needOutsideChunkDist = Gk, this.chunkTopRight = void 0, this.array = void 0;
            const Qk = kk + 2 * Gk,
              ck = new Array(Qk * Qk);
            this.chunkTopRight = [this.chunkBottomLeft[0] + kk - 1, this.chunkBottomLeft[1] + kk - 1], this.array = hk()(ck, [Qk, Qk])
          }
          isInBounds(kk, mk) {
            return kk >= this.chunkBottomLeft[0] && kk <= this.chunkTopRight[0] && mk >= this.chunkBottomLeft[1] && mk <= this.chunkTopRight[1]
          }
          set(kk, mk, Gk) {
            this.array.set(kk - this.chunkBottomLeft[0] + this.needOutsideChunkDist, mk - this.chunkBottomLeft[1] + this.needOutsideChunkDist, Gk)
          }
          get(kk, mk) {
            return this.array.get(kk - this.chunkBottomLeft[0] + this.needOutsideChunkDist, mk - this.chunkBottomLeft[1] + this.needOutsideChunkDist)
          }
        }
        class uk {
          constructor(kk, mk) {
            this.innerContiguousArray = kk, this.generator = mk, this.outerSparseArray = []
          }
          static create(kk, mk, Gk) {
            const Qk = new Sk(kk, mk);
            for (let hk = mk[0]; hk < mk[0] + kk; hk++)
              for (let ck = mk[1]; ck < mk[1] + kk; ck++) {
                const kk = Gk.generate(hk, ck);
                Qk.set(hk, ck, kk)
              }
            return new uk(Qk, Gk)
          }
          getOrGenerate(kk, mk) {
            var Gk;
            if (this.innerContiguousArray.isInBounds(kk, mk)) return this.innerContiguousArray.get(kk, mk);
            let Qk = null === (Gk = this.outerSparseArray[kk]) || void 0 === Gk ? void 0 : Gk[mk];
            return void 0 !== Qk || (Qk = this.generator.generate(kk, mk), this.outerSparseArray[kk] || (this.outerSparseArray[kk] = []), this.outerSparseArray[kk][mk] = Qk), Qk
          }
        }
        class Dk {
          constructor(kk) {
            this.generator = kk, this.cache = new Map
          }
          getOrGenerate(kk, mk) {
            let Gk = this.cache.get(kk);
            if (void 0 !== Gk) {
              const kk = Gk.get(mk);
              if (void 0 !== kk) return kk
            } else Gk = new Map, this.cache.set(kk, Gk);
            const Qk = this.generator.generate(kk, mk);
            return Gk.set(mk, Qk), Qk
          }
        }
        class ak {
          constructor() {
            this.columns = [], this.lastX = NaN, this.lastZ = NaN, this.lastColumn = void 0
          }
          get(kk, mk) {
            if (kk !== this.lastX || mk !== this.lastZ) {
              var Gk;
              const Qk = null === (Gk = this.columns[kk]) || void 0 === Gk ? void 0 : Gk[mk];
              if (void 0 === Qk) return;
              this.keep(kk, mk, Qk)
            }
            return this.lastColumn
          }
          getOrCreate(kk, mk) {
            return kk === this.lastX && mk === this.lastZ || this.keep(kk, mk, (this.columns[kk] ??= [])[mk] ??= []), this.lastColumn
          }
          keep(kk, mk, Gk) {
            this.lastX = kk, this.lastZ = mk, this.lastColumn = Gk
          }
        }
        class wk {
          constructor() {
            this.columns = new ak
          }
          get(kk, mk, Gk) {
            var Qk;
            return null === (Qk = this.columns.get(kk, mk)) || void 0 === Qk ? void 0 : Qk[Gk]
          }
          set(kk, mk, Gk, Qk) {
            this.columns.getOrCreate(kk, mk)[Gk] = Qk
          }
        }
        class Ek {
          constructor(kk, mk) {
            this.outerSparseArray = kk, this.innerContiguousArray = mk
          }
          get(kk, mk, Gk) {
            if (this.innerContiguousArray.isInBounds(kk, mk)) return this.innerContiguousArray.get(kk, mk, Gk);
            const Qk = this.outerSparseArray.get(kk, mk, Gk);
            if (void 0 === Qk) throw new Error(`Number not found for x=${kk}, z=${mk}, thirdIndex=${Gk}`);
            return Qk
          }
          int16DataAt(kk, mk) {
            return this.innerContiguousArray.int16DataAt(kk, mk)
          }
        }
        const Yk = new class {
          get(kk, mk, Gk) {}
        };
        class Ok {
          constructor(kk, mk) {
            this.innerContiguousArray = kk, this.generator = mk, this.outerSparseArray = new wk
          }
          static create(kk, mk, Gk, Qk) {
            const hk = new vk(kk, mk, Gk);
            for (let ck = mk[0]; ck < mk[0] + kk; ck++)
              for (let Gk = mk[1]; Gk < mk[1] + kk; Gk++) Qk.generateAndSet(ck, Gk, hk);
            return new Ok(hk, Qk)
          }
          static fromInner(kk, mk, Gk, Qk, hk) {
            return new Ok(new vk(mk, Gk, Qk, kk), hk)
          }
          getOrGenerate(kk, mk, Gk) {
            if (this.innerContiguousArray.isInBounds(kk, mk)) return this.innerContiguousArray.get(kk, mk, Gk);
            {
              const Qk = this.outerSparseArray.get(kk, mk, Gk);
              if (void 0 !== Qk) return Qk
            }
            return this.generator.generateAndSet(kk, mk, this.outerSparseArray), this.outerSparseArray.get(kk, mk, Gk)
          }
          viewJustInnerChunk() {
            return new Ek(Yk, this.innerContiguousArray)
          }
        }
        class Kk {
          constructor() {
            this.columns = new ak
          }
          get(kk, mk, Gk, Qk) {
            var hk, ck;
            return null === (hk = this.columns.get(kk, mk)) || void 0 === hk || null === (ck = hk[Gk]) || void 0 === ck ? void 0 : ck[Qk]
          }
          set(kk, mk, Gk, Qk, hk) {
            const ck = this.columns.getOrCreate(kk, mk);
            ck[Gk] || (ck[Gk] = []), ck[Gk][Qk] = hk
          }
        }
        class bk {
          constructor(kk, mk) {
            this.outerSparseArray = kk, this.innerContiguousArray = mk
          }
          get(kk, mk, Gk, Qk) {
            if (this.innerContiguousArray.isInBounds(kk, mk)) return this.innerContiguousArray.get(kk, mk, Gk, Qk);
            const hk = this.outerSparseArray.get(kk, mk, Gk, Qk);
            if (void 0 === hk) throw new Error(`Number not found for x=${kk}, z=${mk}, thirdIndex=${Gk}, fourthIndex=${Qk}`);
            return hk
          }
          int16DataAt(kk, mk) {
            return this.innerContiguousArray.int16DataAt(kk, mk)
          }
        }
        const tk = new class {
          get(kk, mk, Gk, Qk) {}
        };
        class Bk {
          constructor(kk, mk) {
            this.innerContiguousArray = kk, this.generator = mk, this.outerSparseArray = new Kk
          }
          static create(kk, mk, Gk, Qk, hk) {
            const ck = new Tk(kk, mk, Gk, Qk);
            for (let xk = mk[0]; xk < mk[0] + kk; xk++)
              for (let Gk = mk[1]; Gk < mk[1] + kk; Gk++) hk.generateAndSet(xk, Gk, ck);
            return new Bk(ck, hk)
          }
          static fromInner(kk, mk, Gk, Qk, hk, ck) {
            const xk = new Tk(mk, Gk, Qk, hk, kk);
            return new Bk(xk, ck)
          }
          getOrGenerate(kk, mk, Gk, Qk) {
            if (this.innerContiguousArray.isInBounds(kk, mk)) return this.innerContiguousArray.get(kk, mk, Gk, Qk);
            {
              const hk = this.outerSparseArray.get(kk, mk, Gk, Qk);
              if (void 0 !== hk) return hk
            }
            return this.generator.generateAndSet(kk, mk, this.outerSparseArray), this.outerSparseArray.get(kk, mk, Gk, Qk)
          }
          viewJustInnerChunk() {
            return new bk(tk, this.innerContiguousArray)
          }
        }
      },
      66142: (kk, mk, Gk) => {
        Gk.d(mk, {
          d: () => Jk,
          f: () => xk,
          g: () => dk,
          j: () => ck,
          m: () => Hk,
          q: () => hk,
          u: () => Qk
        });
        const Qk = {
            seaLevel: 0,
            bedrockLevel: -100
          },
          hk = -1e4,
          ck = 1e4,
          xk = 15,
          Hk = -1e4,
          Jk = -1e4,
          dk = 2
      },
      66156: (kk, mk, Gk) => {
        Gk.d(mk, {
          d: () => hk,
          g: () => Qk,
          j: () => Jk,
          m: () => Hk,
          n: () => xk,
          o: () => ck
        });
        let Qk = function(kk) {
            return kk[kk.GroundHeight = 0] = "GroundHeight", kk[kk.WaterHeight = 1] = "WaterHeight", kk[kk.CavesAllowedBelowY = 2] = "CavesAllowedBelowY", kk[kk.IsLake = 3] = "IsLake", kk[kk.NumFields = 4] = "NumFields", kk
          }({}),
          hk = function(kk) {
            return kk[kk.FloorY = 0] = "FloorY", kk[kk.CeilingY = 1] = "CeilingY", kk[kk.NumFields = 2] = "NumFields", kk
          }({});
        const ck = ["Cave Golem", "Draugr Zombie", "Draugr Skeleton", "Frost Golem", "Frost Zombie", "Frost Skeleton", "Draugr Knight", "Draugr Huntress", "Magma Golem"];
        let xk = function(kk) {
            return kk[kk.SURFACE = 0] = "SURFACE", kk[kk.UNDERGROUND = 1] = "UNDERGROUND", kk
          }({}),
          Hk = function(kk) {
            return kk[kk.HIGH = 0] = "HIGH", kk[kk.MEDIUM = 1] = "MEDIUM", kk[kk.VERY_HIGH = 2] = "VERY_HIGH", kk
          }({}),
          Jk = function(kk) {
            return kk[kk.DistanceToNearestFixedPrefab = 0] = "DistanceToNearestFixedPrefab", kk[kk.HeightOfNearestFixedPrefab = 1] = "HeightOfNearestFixedPrefab", kk[kk.NumFields = 2] = "NumFields", kk
          }({})
      },
      3938: (kk, mk, Gk) => {
        Gk.d(mk, {
          d: () => Jk,
          e: () => ck,
          f: () => Qk,
          j: () => Hk,
          k: () => xk,
          n: () => hk
        });
        class Qk {
          constructor(kk) {
            this.a = void 0, this.reseed(kk)
          }
          reseed(kk) {
            let mk = 2166136261;
            for (let Gk = 0; Gk < kk.length; Gk++) mk = Math.imul(mk ^ kk.charCodeAt(Gk), 16777619);
            this.a = mk
          }
          next() {
            let kk = this.a += 1831565813;
            return kk = Math.imul(kk ^ kk >>> 15, 1 | kk), kk ^= kk + Math.imul(kk ^ kk >>> 7, 61 | kk), ((kk ^ kk >>> 14) >>> 0) / 4294967296
          }
        }

        function hk(kk, mk) {
          for (let Gk = 0; Gk < kk.length; Gk++) {
            const Qk = Gk + Math.floor(mk.next() * (kk.length - Gk));
            [kk[Gk], kk[Qk]] = [kk[Qk], kk[Gk]]
          }
          return kk
        }
        class ck {
          constructor(kk) {
            if (this.distribution = void 0, kk.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(kk)}`);
            const mk = new Set;
            let Gk = 0;
            for (const hk of kk) {
              const Qk = hk.value;
              if (mk.has(Qk)) throw new Error(`Values must be unique: ${JSON.stringify(kk)}`);
              mk.add(Qk);
              const ck = hk.weight;
              if (ck <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(kk)}`);
              Gk += ck
            }
            let Qk = 0;
            this.distribution = kk.map((kk => {
              let {
                weight: mk,
                value: hk
              } = kk;
              return Qk += mk / Gk, {
                cumulativeProbability: Qk,
                value: hk
              }
            }))
          }
          sample(kk) {
            const mk = kk.next();
            for (const Gk of this.distribution)
              if (mk < Gk.cumulativeProbability) return Gk.value;
            return this.distribution[this.distribution.length - 1].value
          }
        }
        class xk {
          constructor(kk, mk) {
            let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.offset = void 0, this.multiplier = void 0, kk > mk) throw new Error(`Min must be less than or equal to Max, but Min=${kk} and Max=${mk}`);
            Gk ? (this.multiplier = kk - mk, this.offset = mk) : (this.multiplier = mk - kk, this.offset = kk)
          }
          sample(kk) {
            return kk.next() * this.multiplier + this.offset
          }
        }
        class Hk {
          constructor(kk, mk) {
            let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new xk(kk, mk, Gk), !Number.isInteger(kk) || !Number.isInteger(mk)) throw new Error(`Min and Max must be integers, but Min=${kk} and Max=${mk}`)
          }
          sample(kk) {
            const mk = this.uniformRealDistribution.sample(kk);
            return Math.floor(mk)
          }
        }
        class Jk {
          constructor(kk) {
            this.probability = kk
          }
          sample(kk) {
            return kk.next() < this.probability
          }
        }
      },
      745: (kk, mk, Gk) => {
        Gk.d(mk, {
          C: () => ek,
          F: () => Jk,
          N: () => jk,
          d: () => Hk,
          h: () => xk,
          i: () => hk,
          s: () => ck,
          t: () => Mk,
          x: () => dk,
          z: () => nk
        });
        var Qk = Gk(749);
        const hk = 36;
        let ck = function(kk) {
            return kk[kk.Maple = 0] = "Maple", kk[kk.Pine = 1] = "Pine", kk[kk.Plum = 2] = "Plum", kk[kk.Cedar = 4] = "Cedar", kk[kk.Aspen = 5] = "Aspen", kk[kk.Jungle = 6] = "Jungle", kk[kk.Palm = 7] = "Palm", kk[kk.AutumnMaple = 8] = "AutumnMaple", kk[kk.Pear = 9] = "Pear", kk[kk.Cherry = 10] = "Cherry", kk[kk.Spectral = 11] = "Spectral", kk[kk.Mango = 12] = "Mango", kk[kk.AutumnAspen = 13] = "AutumnAspen", kk[kk.Dead = 14] = "Dead", kk[kk.FallenLog = 15] = "FallenLog", kk
          }({}),
          xk = function(kk) {
            return kk[kk.COMMON = 0] = "COMMON", kk[kk.UNCOMMON = 1] = "UNCOMMON", kk[kk.RARE = 2] = "RARE", kk[kk.EPIC = 3] = "EPIC", kk[kk.LEGENDARY = 4] = "LEGENDARY", kk
          }({}),
          Hk = function(kk) {
            return kk[kk.PLAINS = 0] = "PLAINS", kk[kk.AUTUMN = 1] = "AUTUMN", kk[kk.OASIS = 2] = "OASIS", kk
          }({});

        function Jk(kk) {
          return void 0 === kk || null === kk
        }
        const dk = 32,
          Zk = 0 | Math.log2(dk);

        function jk(kk) {
          return kk >> Zk
        }

        function Mk(kk) {
          return kk << Zk
        }

        function nk(kk) {
          return JSON.stringify(kk)
        }
        nk(new Array(hk).fill(null));
        Qk.c, Number(atob("NQ==")), Number(atob("MTM="));

        function ek(kk, mk) {
          if ("Air" === kk) return 0;
          const Gk = mk[kk];
          return null === Gk || void 0 === Gk ? void 0 : Gk.id
        }
      },
      749: (kk, mk, Gk) => {
        Gk.d(mk, {
          c: () => Qk
        });
        const Qk = 895
      },
      2161: kk => {
        const mk = "object" === typeof performance && performance && "function" === typeof performance.now ? performance : Date,
          Gk = () => mk.now(),
          Qk = kk => kk === 1 / 0 || (kk => kk && kk === Math.floor(kk) && kk > 0 && isFinite(kk))(kk);
        class hk {
          constructor() {
            let {
              max: kk = 1 / 0,
              ttl: mk,
              updateAgeOnGet: Gk = !1,
              checkAgeOnGet: hk = !1,
              noUpdateTTL: ck = !1,
              dispose: xk,
              noDisposeOnSet: Hk = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            if (this.expirations = Object.create(null), this.data = new Map, this.expirationMap = new Map, void 0 !== mk && !Qk(mk)) throw new TypeError("ttl must be positive integer or Infinity if set");
            if (!Qk(kk)) throw new TypeError("max must be positive integer or Infinity");
            if (this.ttl = mk, this.max = kk, this.updateAgeOnGet = !!Gk, this.checkAgeOnGet = !!hk, this.noUpdateTTL = !!ck, this.noDisposeOnSet = !!Hk, void 0 !== xk) {
              if ("function" !== typeof xk) throw new TypeError("dispose must be function if set");
              this.dispose = xk
            }
            this.timer = void 0, this.timerExpiration = void 0
          }
          setTimer(kk, mk) {
            if (this.timerExpiration < kk) return;
            this.timer && clearTimeout(this.timer);
            const Qk = setTimeout((() => {
              this.timer = void 0, this.timerExpiration = void 0, this.purgeStale();
              for (const kk in this.expirations) {
                this.setTimer(kk, Math.max(0, kk - Gk()));
                break
              }
            }), mk);
            Qk.unref && Qk.unref(), this.timerExpiration = kk, this.timer = Qk
          }
          cancelTimer() {
            this.timer && (clearTimeout(this.timer), this.timerExpiration = void 0, this.timer = void 0)
          }
          cancelTimers() {
            return process.emitWarning('TTLCache.cancelTimers has been renamed to TTLCache.cancelTimer (no "s"), and will be removed in the next major version update'), this.cancelTimer()
          }
          clear() {
            const kk = this.dispose !== hk.prototype.dispose ? [...this] : [];
            this.data.clear(), this.expirationMap.clear(), this.cancelTimer(), this.expirations = Object.create(null);
            for (const [mk, Gk] of kk) this.dispose(Gk, mk, "delete")
          }
          setTTL(kk) {
            let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.ttl;
            const Qk = this.expirationMap.get(kk);
            if (void 0 !== Qk) {
              const mk = this.expirations[Qk];
              !mk || mk.length <= 1 ? delete this.expirations[Qk] : this.expirations[Qk] = mk.filter((mk => mk !== kk))
            }
            if (mk !== 1 / 0) {
              const Qk = Math.floor(Gk() + mk);
              this.expirationMap.set(kk, Qk), this.expirations[Qk] || (this.expirations[Qk] = [], this.setTimer(Qk, mk)), this.expirations[Qk].push(kk)
            } else this.expirationMap.set(kk, 1 / 0)
          }
          set(kk, mk) {
            let {
              ttl: Gk = this.ttl,
              noUpdateTTL: hk = this.noUpdateTTL,
              noDisposeOnSet: ck = this.noDisposeOnSet
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            if (!Qk(Gk)) throw new TypeError("ttl must be positive integer or Infinity");
            if (this.expirationMap.has(kk)) {
              hk || this.setTTL(kk, Gk);
              const Qk = this.data.get(kk);
              Qk !== mk && (this.data.set(kk, mk), ck || this.dispose(Qk, kk, "set"))
            } else this.setTTL(kk, Gk), this.data.set(kk, mk);
            for (; this.size > this.max;) this.purgeToCapacity();
            return this
          }
          has(kk) {
            return this.data.has(kk)
          }
          getRemainingTTL(kk) {
            const mk = this.expirationMap.get(kk);
            return mk === 1 / 0 ? mk : void 0 !== mk ? Math.max(0, Math.ceil(mk - Gk())) : 0
          }
          get(kk) {
            let {
              updateAgeOnGet: mk = this.updateAgeOnGet,
              ttl: Gk = this.ttl,
              checkAgeOnGet: Qk = this.checkAgeOnGet
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const hk = this.data.get(kk);
            if (!Qk || 0 !== this.getRemainingTTL(kk)) return mk && this.setTTL(kk, Gk), hk;
            this.delete(kk)
          }
          dispose(kk, mk) {}
          delete(kk) {
            const mk = this.expirationMap.get(kk);
            if (void 0 !== mk) {
              const Gk = this.data.get(kk);
              this.data.delete(kk), this.expirationMap.delete(kk);
              const Qk = this.expirations[mk];
              return Qk && (Qk.length <= 1 ? delete this.expirations[mk] : this.expirations[mk] = Qk.filter((mk => mk !== kk))), this.dispose(Gk, kk, "delete"), 0 === this.size && this.cancelTimer(), !0
            }
            return !1
          }
          purgeToCapacity() {
            for (const kk in this.expirations) {
              const mk = this.expirations[kk];
              if (!(this.size - mk.length >= this.max)) {
                const kk = this.size - this.max,
                  Gk = [];
                for (const Qk of mk.splice(0, kk)) Gk.push([Qk, this.data.get(Qk)]), this.data.delete(Qk), this.expirationMap.delete(Qk);
                for (const [mk, Qk] of Gk) this.dispose(Qk, mk, "evict");
                return
              } {
                delete this.expirations[kk];
                const Gk = [];
                for (const kk of mk) Gk.push([kk, this.data.get(kk)]), this.data.delete(kk), this.expirationMap.delete(kk);
                for (const [kk, mk] of Gk) this.dispose(mk, kk, "evict")
              }
            }
          }
          get size() {
            return this.data.size
          }
          purgeStale() {
            const kk = Math.ceil(Gk());
            for (const mk in this.expirations) {
              if ("Infinity" === mk || mk > kk) return;
              const Gk = [...this.expirations[mk] || []],
                Qk = [];
              delete this.expirations[mk];
              for (const kk of Gk) Qk.push([kk, this.data.get(kk)]), this.data.delete(kk), this.expirationMap.delete(kk);
              for (const [kk, mk] of Qk) this.dispose(mk, kk, "stale")
            }
            0 === this.size && this.cancelTimer()
          }* entries() {
            for (const kk in this.expirations)
              for (const mk of this.expirations[kk]) yield [mk, this.data.get(mk)]
          }* keys() {
            for (const kk in this.expirations)
              for (const mk of this.expirations[kk]) yield mk
          }* values() {
            for (const kk in this.expirations)
              for (const mk of this.expirations[kk]) yield this.data.get(mk)
          } [Symbol.iterator]() {
            return this.entries()
          }
        }
        kk.exports = hk
      },
      66119: kk => {
        kk.exports = function(kk) {
          for (var mk = new Array(kk), Gk = 0; Gk < kk; ++Gk) mk[Gk] = Gk;
          return mk
        }
      },
      66125: kk => {
        function mk(kk) {
          return !!kk.constructor && "function" === typeof kk.constructor.isBuffer && kk.constructor.isBuffer(kk)
        }
        kk.exports = function(kk) {
          return null != kk && (mk(kk) || function(kk) {
            return "function" === typeof kk.readFloatLE && "function" === typeof kk.slice && mk(kk.slice(0, 0))
          }(kk) || !!kk._isBuffer)
        }
      },
      66238: kk => {
        kk.exports = function(kk, mk) {
          mk = mk || 2;
          for (var Gk = 2 * (kk = kk || 1) + 1, Qk = Math.pow(Gk, mk) - 1, hk = new Array(Qk), ck = 0; ck < Qk; ck++)
            for (var xk = hk[ck] = new Array(mk), Hk = ck < Qk / 2 ? ck : ck + 1, Jk = 1; Jk <= mk; Jk++) {
              var dk = Hk % Math.pow(Gk, Jk);
              xk[Jk - 1] = dk / Math.pow(Gk, Jk - 1) - kk, Hk -= dk
            }
          return hk
        }
      },
      66110: (kk, mk, Gk) => {
        var Qk = Gk(66119),
          hk = Gk(66125),
          ck = "undefined" !== typeof Float64Array;

        function xk(kk, mk) {
          return kk[0] - mk[0]
        }

        function Hk() {
          var kk, mk = this.stride,
            Gk = new Array(mk.length);
          for (kk = 0; kk < Gk.length; ++kk) Gk[kk] = [Math.abs(mk[kk]), kk];
          Gk.sort(xk);
          var Qk = new Array(Gk.length);
          for (kk = 0; kk < Qk.length; ++kk) Qk[kk] = Gk[kk][1];
          return Qk
        }

        function Jk(kk, mk) {
          var Gk = ["View", mk, "d", kk].join("");
          mk < 0 && (Gk = "View_Nil" + kk);
          var hk = "generic" === kk;
          if (-1 === mk) {
            var ck = "function " + Gk + "(a){this.data=a;};var proto=" + Gk + ".prototype;proto.dtype='" + kk + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + Gk + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + Gk + "(a){return new " + Gk + "(a);}";
            return new Function(ck)()
          }
          if (0 === mk) {
            ck = "function " + Gk + "(a,d) {this.data = a;this.offset = d};var proto=" + Gk + ".prototype;proto.dtype='" + kk + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + Gk + "_copy() {return new " + Gk + "(this.data,this.offset)};proto.pick=function " + Gk + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + Gk + "_get(){return " + (hk ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + Gk + "_set(v){return " + (hk ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + Gk + "(a,b,c,d){return new " + Gk + "(a,d)}";
            return new Function("TrivialArray", ck)(dk[kk][0])
          }
          ck = ["'use strict'"];
          var xk = Qk(mk),
            Jk = xk.map((function(kk) {
              return "i" + kk
            })),
            Zk = "this.offset+" + xk.map((function(kk) {
              return "this.stride[" + kk + "]*i" + kk
            })).join("+"),
            jk = xk.map((function(kk) {
              return "b" + kk
            })).join(","),
            Mk = xk.map((function(kk) {
              return "c" + kk
            })).join(",");
          ck.push("function " + Gk + "(a," + jk + "," + Mk + ",d){this.data=a", "this.shape=[" + jk + "]", "this.stride=[" + Mk + "]", "this.offset=d|0}", "var proto=" + Gk + ".prototype", "proto.dtype='" + kk + "'", "proto.dimension=" + mk), ck.push("Object.defineProperty(proto,'size',{get:function " + Gk + "_size(){return " + xk.map((function(kk) {
            return "this.shape[" + kk + "]"
          })).join("*"), "}})"), 1 === mk ? ck.push("proto.order=[0]") : (ck.push("Object.defineProperty(proto,'order',{get:"), mk < 4 ? (ck.push("function " + Gk + "_order(){"), 2 === mk ? ck.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === mk && ck.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : ck.push("ORDER})")), ck.push("proto.set=function " + Gk + "_set(" + Jk.join(",") + ",v){"), hk ? ck.push("return this.data.set(" + Zk + ",v)}") : ck.push("return this.data[" + Zk + "]=v}"), ck.push("proto.get=function " + Gk + "_get(" + Jk.join(",") + "){"), hk ? ck.push("return this.data.get(" + Zk + ")}") : ck.push("return this.data[" + Zk + "]}"), ck.push("proto.index=function " + Gk + "_index(", Jk.join(), "){return " + Zk + "}"), ck.push("proto.hi=function " + Gk + "_hi(" + Jk.join(",") + "){return new " + Gk + "(this.data," + xk.map((function(kk) {
            return ["(typeof i", kk, "!=='number'||i", kk, "<0)?this.shape[", kk, "]:i", kk, "|0"].join("")
          })).join(",") + "," + xk.map((function(kk) {
            return "this.stride[" + kk + "]"
          })).join(",") + ",this.offset)}");
          var nk = xk.map((function(kk) {
              return "a" + kk + "=this.shape[" + kk + "]"
            })),
            ek = xk.map((function(kk) {
              return "c" + kk + "=this.stride[" + kk + "]"
            }));
          ck.push("proto.lo=function " + Gk + "_lo(" + Jk.join(",") + "){var b=this.offset,d=0," + nk.join(",") + "," + ek.join(","));
          for (var Xk = 0; Xk < mk; ++Xk) ck.push("if(typeof i" + Xk + "==='number'&&i" + Xk + ">=0){d=i" + Xk + "|0;b+=c" + Xk + "*d;a" + Xk + "-=d}");
          ck.push("return new " + Gk + "(this.data," + xk.map((function(kk) {
            return "a" + kk
          })).join(",") + "," + xk.map((function(kk) {
            return "c" + kk
          })).join(",") + ",b)}"), ck.push("proto.step=function " + Gk + "_step(" + Jk.join(",") + "){var " + xk.map((function(kk) {
            return "a" + kk + "=this.shape[" + kk + "]"
          })).join(",") + "," + xk.map((function(kk) {
            return "b" + kk + "=this.stride[" + kk + "]"
          })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
          for (Xk = 0; Xk < mk; ++Xk) ck.push("if(typeof i" + Xk + "==='number'){d=i" + Xk + "|0;if(d<0){c+=b" + Xk + "*(a" + Xk + "-1);a" + Xk + "=ceil(-a" + Xk + "/d)}else{a" + Xk + "=ceil(a" + Xk + "/d)}b" + Xk + "*=d}");
          ck.push("return new " + Gk + "(this.data," + xk.map((function(kk) {
            return "a" + kk
          })).join(",") + "," + xk.map((function(kk) {
            return "b" + kk
          })).join(",") + ",c)}");
          var Uk = new Array(mk),
            gk = new Array(mk);
          for (Xk = 0; Xk < mk; ++Xk) Uk[Xk] = "a[i" + Xk + "]", gk[Xk] = "b[i" + Xk + "]";
          ck.push("proto.transpose=function " + Gk + "_transpose(" + Jk + "){" + Jk.map((function(kk, mk) {
            return kk + "=(" + kk + "===undefined?" + mk + ":" + kk + "|0)"
          })).join(";"), "var a=this.shape,b=this.stride;return new " + Gk + "(this.data," + Uk.join(",") + "," + gk.join(",") + ",this.offset)}"), ck.push("proto.pick=function " + Gk + "_pick(" + Jk + "){var a=[],b=[],c=this.offset");
          for (Xk = 0; Xk < mk; ++Xk) ck.push("if(typeof i" + Xk + "==='number'&&i" + Xk + ">=0){c=(c+this.stride[" + Xk + "]*i" + Xk + ")|0}else{a.push(this.shape[" + Xk + "]);b.push(this.stride[" + Xk + "])}");
          return ck.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), ck.push("return function construct_" + Gk + "(data,shape,stride,offset){return new " + Gk + "(data," + xk.map((function(kk) {
            return "shape[" + kk + "]"
          })).join(",") + "," + xk.map((function(kk) {
            return "stride[" + kk + "]"
          })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", ck.join("\n"))(dk[kk], Hk)
        }
        var dk = {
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
        kk.exports = function(kk, mk, Gk, Qk) {
          if (void 0 === kk) return (0, dk.array[0])([]);
          "number" === typeof kk && (kk = [kk]), void 0 === mk && (mk = [kk.length]);
          var xk = mk.length;
          if (void 0 === Gk) {
            Gk = new Array(xk);
            for (var Hk = xk - 1, Zk = 1; Hk >= 0; --Hk) Gk[Hk] = Zk, Zk *= mk[Hk]
          }
          if (void 0 === Qk) {
            Qk = 0;
            for (Hk = 0; Hk < xk; ++Hk) Gk[Hk] < 0 && (Qk -= (mk[Hk] - 1) * Gk[Hk])
          }
          for (var jk = function(kk) {
              if (hk(kk)) return "buffer";
              if (ck) switch (Object.prototype.toString.call(kk)) {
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
              return Array.isArray(kk) ? "array" : "generic"
            }(kk), Mk = dk[jk]; Mk.length <= xk + 1;) Mk.push(Jk(jk, Mk.length - 1));
          return (0, Mk[xk + 1])(kk, mk, Gk, Qk)
        }
      },
      66211: (kk, mk, Gk) => {
        var Qk = Gk(66219).integer,
          hk = Gk(66222),
          ck = Gk(66230);

        function xk(kk, mk) {
          for (var Gk = 0, Qk = 0; Qk < kk.length; Qk++) Gk += Math.pow(kk[Qk] - mk[Qk], 2);
          return Gk
        }

        function Hk(kk, mk) {
          if ("function" === typeof kk.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the fixed density implementation with a distanceFunction");
          this.shape = kk.shape, this.minDistance = kk.minDistance, this.maxDistance = kk.maxDistance || 2 * kk.minDistance, this.maxTries = Math.ceil(Math.max(1, kk.tries || 30)), this.rng = mk || Math.random, this.dimension = this.shape.length, this.squaredMinDistance = this.minDistance * this.minDistance, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.minDistance / Math.sqrt(this.dimension), this.neighbourhood = ck(this.dimension), this.currentPoint = null, this.processList = [], this.samplePoints = [], this.gridShape = [];
          for (var Gk = 0; Gk < this.dimension; Gk++) this.gridShape.push(Math.ceil(this.shape[Gk] / this.cellSize));
          this.grid = Qk(this.gridShape)
        }
        Hk.prototype.shape = null, Hk.prototype.dimension = null, Hk.prototype.minDistance = null, Hk.prototype.maxDistance = null, Hk.prototype.minDistancePlusEpsilon = null, Hk.prototype.squaredMinDistance = null, Hk.prototype.deltaDistance = null, Hk.prototype.cellSize = null, Hk.prototype.maxTries = null, Hk.prototype.rng = null, Hk.prototype.neighbourhood = null, Hk.prototype.currentPoint = null, Hk.prototype.processList = null, Hk.prototype.samplePoints = null, Hk.prototype.gridShape = null, Hk.prototype.grid = null, Hk.prototype.addRandomPoint = function() {
          for (var kk = new Array(this.dimension), mk = 0; mk < this.dimension; mk++) kk[mk] = this.rng() * this.shape[mk];
          return this.directAddPoint(kk)
        }, Hk.prototype.addPoint = function(kk) {
          var mk, Gk = !0;
          if (kk.length === this.dimension)
            for (mk = 0; mk < this.dimension && Gk; mk++) Gk = kk[mk] >= 0 && kk[mk] <= this.shape[mk];
          else Gk = !1;
          return Gk ? this.directAddPoint(kk) : null
        }, Hk.prototype.directAddPoint = function(kk) {
          var mk, Gk = 0,
            Qk = this.grid.stride;
          for (this.processList.push(kk), this.samplePoints.push(kk), mk = 0; mk < this.dimension; mk++) Gk += (kk[mk] / this.cellSize | 0) * Qk[mk];
          return this.grid.data[Gk] = this.samplePoints.length, kk
        }, Hk.prototype.inNeighbourhood = function(kk) {
          var mk, Gk, Qk, hk, ck = this.dimension,
            Hk = this.grid.stride;
          for (mk = 0; mk < this.neighbourhood.length; mk++) {
            for (Gk = 0, Qk = 0; Qk < ck; Qk++) {
              if ((hk = (kk[Qk] / this.cellSize | 0) + this.neighbourhood[mk][Qk]) < 0 || hk >= this.gridShape[Qk]) {
                Gk = -1;
                break
              }
              Gk += hk * Hk[Qk]
            }
            if (-1 !== Gk && 0 !== this.grid.data[Gk] && xk(kk, this.samplePoints[this.grid.data[Gk] - 1]) < this.squaredMinDistance) return !0
          }
          return !1
        }, Hk.prototype.next = function() {
          for (var kk, mk, Gk, Qk, ck, xk, Hk; this.processList.length > 0;) {
            for (null === this.currentPoint && (this.currentPoint = this.processList.shift()), Qk = this.currentPoint, kk = 0; kk < this.maxTries; kk++) {
              for (xk = !0, Gk = this.minDistancePlusEpsilon + this.deltaDistance * this.rng(), 2 === this.dimension ? (mk = this.rng() * Math.PI * 2, ck = [Math.cos(mk), Math.sin(mk)]) : ck = hk(this.dimension, this.rng), Hk = 0; xk && Hk < this.dimension; Hk++) ck[Hk] = Qk[Hk] + ck[Hk] * Gk, xk = ck[Hk] >= 0 && ck[Hk] < this.shape[Hk];
              if (xk && !this.inNeighbourhood(ck)) return this.directAddPoint(ck)
            }
            kk === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, Hk.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, Hk.prototype.getAllPoints = function() {
          return this.samplePoints
        }, Hk.prototype.getAllPointsWithDistance = function() {
          throw new Error("PoissonDiskSampling: getAllPointsWithDistance() is not available in fixed-density implementation")
        }, Hk.prototype.reset = function() {
          var kk = this.grid.data,
            mk = 0;
          for (mk = 0; mk < kk.length; mk++) kk[mk] = 0;
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, kk.exports = Hk
      },
      66247: (kk, mk, Gk) => {
        var Qk = Gk(66219).array,
          hk = Gk(66222),
          ck = Gk(66230);

        function xk(kk, mk) {
          for (var Gk = 0, Qk = 0; Qk < kk.length; Qk++) Gk += Math.pow(kk[Qk] - mk[Qk], 2);
          return Math.sqrt(Gk)
        }

        function Hk(kk, mk) {
          if ("function" !== typeof kk.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the variable density implementation without a distanceFunction");
          this.shape = kk.shape, this.minDistance = kk.minDistance, this.maxDistance = kk.maxDistance || 2 * kk.minDistance, this.maxTries = Math.ceil(Math.max(1, kk.tries || 30)), this.distanceFunction = kk.distanceFunction, this.bias = Math.max(0, Math.min(1, kk.bias || 0)), this.rng = mk || Math.random, this.dimension = this.shape.length, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.maxDistance / Math.sqrt(this.dimension), this.neighbourhood = ck(this.dimension), this.currentPoint = null, this.currentDistance = 0, this.processList = [], this.samplePoints = [], this.sampleDistance = [], this.gridShape = [];
          for (var Gk = 0; Gk < this.dimension; Gk++) this.gridShape.push(Math.ceil(this.shape[Gk] / this.cellSize));
          this.grid = Qk(this.gridShape)
        }
        Hk.prototype.shape = null, Hk.prototype.dimension = null, Hk.prototype.minDistance = null, Hk.prototype.maxDistance = null, Hk.prototype.minDistancePlusEpsilon = null, Hk.prototype.deltaDistance = null, Hk.prototype.cellSize = null, Hk.prototype.maxTries = null, Hk.prototype.distanceFunction = null, Hk.prototype.bias = null, Hk.prototype.rng = null, Hk.prototype.neighbourhood = null, Hk.prototype.currentPoint = null, Hk.prototype.currentDistance = null, Hk.prototype.processList = null, Hk.prototype.samplePoints = null, Hk.prototype.sampleDistance = null, Hk.prototype.gridShape = null, Hk.prototype.grid = null, Hk.prototype.addRandomPoint = function() {
          for (var kk = new Array(this.dimension), mk = 0; mk < this.dimension; mk++) kk[mk] = this.rng() * this.shape[mk];
          return this.directAddPoint(kk)
        }, Hk.prototype.addPoint = function(kk) {
          var mk, Gk = !0;
          if (kk.length === this.dimension)
            for (mk = 0; mk < this.dimension && Gk; mk++) Gk = kk[mk] >= 0 && kk[mk] <= this.shape[mk];
          else Gk = !1;
          return Gk ? this.directAddPoint(kk) : null
        }, Hk.prototype.directAddPoint = function(kk) {
          var mk, Gk = 0,
            Qk = this.grid.stride,
            hk = this.samplePoints.length;
          for (this.processList.push(hk), this.samplePoints.push(kk), this.sampleDistance.push(this.distanceFunction(kk)), mk = 0; mk < this.dimension; mk++) Gk += (kk[mk] / this.cellSize | 0) * Qk[mk];
          return this.grid.data[Gk].push(hk), kk
        }, Hk.prototype.inNeighbourhood = function(kk) {
          var mk, Gk, Qk, hk, ck, Hk, Jk = this.dimension,
            dk = this.grid.stride,
            Zk = this.distanceFunction(kk);
          for (mk = 0; mk < this.neighbourhood.length; mk++) {
            for (Gk = 0, Qk = 0; Qk < Jk; Qk++) {
              if ((hk = (kk[Qk] / this.cellSize | 0) + this.neighbourhood[mk][Qk]) < 0 || hk >= this.gridShape[Qk]) {
                Gk = -1;
                break
              }
              Gk += hk * dk[Qk]
            }
            if (-1 !== Gk && this.grid.data[Gk].length > 0)
              for (var jk = 0; jk < this.grid.data[Gk].length; jk++) {
                ck = this.samplePoints[this.grid.data[Gk][jk]], Hk = this.sampleDistance[this.grid.data[Gk][jk]];
                var Mk = Math.min(Hk, Zk),
                  nk = Mk + (Math.max(Hk, Zk) - Mk) * this.bias;
                if (xk(kk, ck) < this.minDistance + this.deltaDistance * nk) return !0
              }
          }
          return !1
        }, Hk.prototype.next = function() {
          for (var kk, mk, Gk, Qk, ck, xk, Hk, Jk; this.processList.length > 0;) {
            if (null === this.currentPoint) {
              var dk = this.processList.shift();
              this.currentPoint = this.samplePoints[dk], this.currentDistance = this.sampleDistance[dk]
            }
            for (Qk = this.currentPoint, ck = this.currentDistance, kk = 0; kk < this.maxTries; kk++) {
              for (Hk = !0, Gk = this.minDistancePlusEpsilon + this.deltaDistance * (ck + (1 - ck) * this.bias), 2 === this.dimension ? (mk = this.rng() * Math.PI * 2, xk = [Math.cos(mk), Math.sin(mk)]) : xk = hk(this.dimension, this.rng), Jk = 0; Hk && Jk < this.dimension; Jk++) xk[Jk] = Qk[Jk] + xk[Jk] * Gk, Hk = xk[Jk] >= 0 && xk[Jk] < this.shape[Jk];
              if (Hk && !this.inNeighbourhood(xk)) return this.directAddPoint(xk)
            }
            kk === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, Hk.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, Hk.prototype.getAllPoints = function() {
          return this.samplePoints
        }, Hk.prototype.getAllPointsWithDistance = function() {
          var kk, mk = new Array(this.samplePoints.length),
            Gk = 0,
            Qk = 0;
          for (Gk = 0; Gk < this.samplePoints.length; Gk++) {
            for (kk = new Array(this.dimension + 1), Qk = 0; Qk < this.dimension; Qk++) kk[Qk] = this.samplePoints[Gk][Qk];
            kk[this.dimension] = this.sampleDistance[Gk], mk[Gk] = kk
          }
          return mk
        }, Hk.prototype.reset = function() {
          var kk = this.grid.data,
            mk = 0;
          for (mk = 0; mk < kk.length; mk++) kk[mk] = [];
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, kk.exports = Hk
      },
      66230: (kk, mk, Gk) => {
        var Qk = Gk(66238);
        var hk = {};
        kk.exports = function(kk) {
          return hk[kk] || (hk[kk] = function(kk) {
            var mk, Gk = Qk(2, kk),
              hk = [];
            for (Gk = Gk.filter((function(mk) {
                for (var Gk = 0, Qk = 0; Qk < kk; Qk++) Gk += Math.pow(Math.max(0, Math.abs(mk[Qk]) - 1), 2);
                return Gk < kk
              })), mk = 0; mk < kk; mk++) hk.push(0);
            return Gk.push(hk), Gk.sort((function(mk, Gk) {
              var Qk, hk = 0,
                ck = 0;
              for (Qk = 0; Qk < kk; Qk++) hk += Math.pow(mk[Qk], 2), ck += Math.pow(Gk[Qk], 2);
              return hk < ck ? -1 : hk > ck ? 1 : 0
            })), Gk
          }(kk)), hk[kk]
        }
      },
      66209: (kk, mk, Gk) => {
        var Qk = Gk(66211),
          hk = Gk(66247);

        function ck(kk, mk) {
          this.shape = kk.shape, "function" === typeof kk.distanceFunction ? this.implementation = new hk(kk, mk) : this.implementation = new Qk(kk, mk)
        }
        ck.prototype.implementation = null, ck.prototype.addRandomPoint = function() {
          return this.implementation.addRandomPoint()
        }, ck.prototype.addPoint = function(kk) {
          return this.implementation.addPoint(kk)
        }, ck.prototype.next = function() {
          return this.implementation.next()
        }, ck.prototype.fill = function() {
          return this.implementation.fill()
        }, ck.prototype.getAllPoints = function() {
          return this.implementation.getAllPoints()
        }, ck.prototype.getAllPointsWithDistance = function() {
          return this.implementation.getAllPointsWithDistance()
        }, ck.prototype.reset = function() {
          this.implementation.reset()
        }, kk.exports = ck
      },
      66222: kk => {
        kk.exports = function(kk, mk) {
          var Gk, Qk, hk, ck, xk, Hk = new Array(kk),
            Jk = Math.floor(kk / 2) << 1,
            dk = 0;
          for (xk = 0; xk < Jk; xk += 2) Gk = -2 * Math.log(mk()), Qk = Math.sqrt(Gk), hk = 2 * Math.PI * mk(), dk += Gk, Hk[xk] = Qk * Math.cos(hk), Hk[xk + 1] = Qk * Math.sin(hk);
          if (kk % 2) {
            var Zk = Math.sqrt(-2 * Math.log(mk())) * Math.cos(2 * Math.PI * mk());
            Hk[kk - 1] = Zk, dk += Math.pow(Zk, 2)
          }
          for (ck = 1 / Math.sqrt(dk), xk = 0; xk < kk; ++xk) Hk[xk] *= ck;
          return Hk
        }
      },
      66219: kk => {
        kk.exports = {
          integer: function(kk) {
            var mk, Gk = kk.length,
              Qk = 1,
              hk = new Array(Gk);
            for (mk = Gk; mk > 0; mk--) hk[mk - 1] = Qk, Qk *= kk[mk - 1];
            return {
              stride: hk,
              data: new Uint32Array(Qk)
            }
          },
          array: function(kk) {
            var mk, Gk, Qk = kk.length,
              hk = 1,
              ck = new Array(Qk),
              xk = [];
            for (mk = Qk; mk > 0; mk--) ck[mk - 1] = hk, hk *= kk[mk - 1];
            for (Gk = 0; Gk < hk; Gk++) xk.push([]);
            return {
              stride: ck,
              data: xk
            }
          }
        }
      },
      43300: (kk, mk, Gk) => {
        var Qk = Gk(43308);

        function hk(kk) {
          for (var mk, Gk, hk = 0, ck = kk.length, xk = 0; xk < kk.length;) {
            for (mk = kk[xk], Gk = 0; xk < ck && kk[xk] === mk;) ++xk, ++Gk;
            hk += Qk.log2(Gk) / 7 | 0, hk += Qk.log2(mk >>> 0) / 7 | 0, hk += 2
          }
          return hk
        }
        mk.size = hk, mk.encode = function(kk, mk) {
          mk || (mk = new Uint8Array(hk(kk)));
          for (var Gk, Qk, ck = 0, xk = mk.length, Hk = 0; Hk < kk.length;) {
            for (Gk = kk[Hk], Qk = 0; Hk < kk.length && kk[Hk] === Gk;) ++Hk, ++Qk;
            for (; ck < xk && Qk >= 128;) mk[ck++] = 128 + (127 & Qk), Qk >>>= 7;
            if (ck >= xk) throw new Error("RLE buffer overflow");
            for (mk[ck++] = Qk, Gk >>>= 0; ck < xk && Gk >= 128;) mk[ck++] = 128 + (127 & Gk), Gk >>>= 7;
            if (ck >= xk) throw new Error("RLE buffer overflow");
            mk[ck++] = Gk
          }
          return mk
        }, mk.decode = function(kk, mk) {
          for (var Gk, Qk, hk, ck, xk = mk.length, Hk = kk.length, Jk = 0, dk = 0; dk < Hk;) {
            for (Gk = 0, Qk = 0; dk < Hk && kk[dk] >= 128;) Gk += (127 & kk[dk++]) << Qk, Qk += 7;
            if (Gk += kk[dk++] << Qk, dk >= Hk) throw new Error("RLE buffer underrun");
            if (Jk + Gk > xk) throw new Error("Chunk buffer overflow");
            for (hk = 0, Qk = 0; dk < Hk && kk[dk] >= 128;) hk += (127 & kk[dk++]) << Qk, Qk += 7;
            if (dk >= Hk) throw new Error("RLE buffer underrun");
            for (hk += kk[dk++] << Qk, ck = 0; ck < Gk; ++ck) mk[Jk++] = hk
          }
          return mk
        }
      },
      43308: (kk, mk) => {
        function Gk(kk) {
          var mk = 32;
          return (kk &= -kk) && mk--, 65535 & kk && (mk -= 16), 16711935 & kk && (mk -= 8), 252645135 & kk && (mk -= 4), 858993459 & kk && (mk -= 2), 1431655765 & kk && (mk -= 1), mk
        }
        mk.INT_BITS = 32, mk.INT_MAX = 2147483647, mk.INT_MIN = -1 << 31, mk.sign = function(kk) {
          return (kk > 0) - (kk < 0)
        }, mk.abs = function(kk) {
          var mk = kk >> 31;
          return (kk ^ mk) - mk
        }, mk.min = function(kk, mk) {
          return mk ^ (kk ^ mk) & -(kk < mk)
        }, mk.max = function(kk, mk) {
          return kk ^ (kk ^ mk) & -(kk < mk)
        }, mk.isPow2 = function(kk) {
          return !(kk & kk - 1) && !!kk
        }, mk.log2 = function(kk) {
          var mk, Gk;
          return mk = (kk > 65535) << 4, mk |= Gk = ((kk >>>= mk) > 255) << 3, mk |= Gk = ((kk >>>= Gk) > 15) << 2, (mk |= Gk = ((kk >>>= Gk) > 3) << 1) | (kk >>>= Gk) >> 1
        }, mk.log10 = function(kk) {
          return kk >= 1e9 ? 9 : kk >= 1e8 ? 8 : kk >= 1e7 ? 7 : kk >= 1e6 ? 6 : kk >= 1e5 ? 5 : kk >= 1e4 ? 4 : kk >= 1e3 ? 3 : kk >= 100 ? 2 : kk >= 10 ? 1 : 0
        }, mk.popCount = function(kk) {
          return 16843009 * ((kk = (858993459 & (kk -= kk >>> 1 & 1431655765)) + (kk >>> 2 & 858993459)) + (kk >>> 4) & 252645135) >>> 24
        }, mk.countTrailingZeros = Gk, mk.nextPow2 = function(kk) {
          return kk += 0 === kk, --kk, kk |= kk >>> 1, kk |= kk >>> 2, kk |= kk >>> 4, kk |= kk >>> 8, (kk |= kk >>> 16) + 1
        }, mk.prevPow2 = function(kk) {
          return kk |= kk >>> 1, kk |= kk >>> 2, kk |= kk >>> 4, kk |= kk >>> 8, (kk |= kk >>> 16) - (kk >>> 1)
        }, mk.parity = function(kk) {
          return kk ^= kk >>> 16, kk ^= kk >>> 8, kk ^= kk >>> 4, 27030 >>> (kk &= 15) & 1
        };
        var Qk = new Array(256);
        ! function(kk) {
          for (var mk = 0; mk < 256; ++mk) {
            var Gk = mk,
              Qk = mk,
              hk = 7;
            for (Gk >>>= 1; Gk; Gk >>>= 1) Qk <<= 1, Qk |= 1 & Gk, --hk;
            kk[mk] = Qk << hk & 255
          }
        }(Qk), mk.reverse = function(kk) {
          return Qk[255 & kk] << 24 | Qk[kk >>> 8 & 255] << 16 | Qk[kk >>> 16 & 255] << 8 | Qk[kk >>> 24 & 255]
        }, mk.interleave2 = function(kk, mk) {
          return (kk = 1431655765 & ((kk = 858993459 & ((kk = 252645135 & ((kk = 16711935 & ((kk &= 65535) | kk << 8)) | kk << 4)) | kk << 2)) | kk << 1)) | (mk = 1431655765 & ((mk = 858993459 & ((mk = 252645135 & ((mk = 16711935 & ((mk &= 65535) | mk << 8)) | mk << 4)) | mk << 2)) | mk << 1)) << 1
        }, mk.deinterleave2 = function(kk, mk) {
          return (kk = 65535 & ((kk = 16711935 & ((kk = 252645135 & ((kk = 858993459 & ((kk = kk >>> mk & 1431655765) | kk >>> 1)) | kk >>> 2)) | kk >>> 4)) | kk >>> 16)) << 16 >> 16
        }, mk.interleave3 = function(kk, mk, Gk) {
          return kk = 1227133513 & ((kk = 3272356035 & ((kk = 251719695 & ((kk = 4278190335 & ((kk &= 1023) | kk << 16)) | kk << 8)) | kk << 4)) | kk << 2), (kk |= (mk = 1227133513 & ((mk = 3272356035 & ((mk = 251719695 & ((mk = 4278190335 & ((mk &= 1023) | mk << 16)) | mk << 8)) | mk << 4)) | mk << 2)) << 1) | (Gk = 1227133513 & ((Gk = 3272356035 & ((Gk = 251719695 & ((Gk = 4278190335 & ((Gk &= 1023) | Gk << 16)) | Gk << 8)) | Gk << 4)) | Gk << 2)) << 2
        }, mk.deinterleave3 = function(kk, mk) {
          return (kk = 1023 & ((kk = 4278190335 & ((kk = 251719695 & ((kk = 3272356035 & ((kk = kk >>> mk & 1227133513) | kk >>> 2)) | kk >>> 4)) | kk >>> 8)) | kk >>> 16)) << 22 >> 22
        }, mk.nextCombination = function(kk) {
          var mk = kk | kk - 1;
          return mk + 1 | (~mk & -~mk) - 1 >>> Gk(kk) + 1
        }
      },
      428: kk => {
        function mk(kk) {
          var mk = new Error("Cannot find module '" + kk + "'");
          throw mk.code = "MODULE_NOT_FOUND", mk
        }
        mk.keys = () => [], mk.resolve = mk, mk.id = 428, kk.exports = mk
      }
    },
    mk = {};

  function Gk(Qk) {
    var hk = mk[Qk];
    if (void 0 !== hk) return hk.exports;
    var ck = mk[Qk] = {
      exports: {}
    };
    return kk[Qk](ck, ck.exports, Gk), ck.exports
  }
  Gk.m = kk, Gk.n = kk => {
    var mk = kk && kk.__esModule ? () => kk.default : () => kk;
    return Gk.d(mk, {
      a: mk
    }), mk
  }, Gk.d = (kk, mk) => {
    for (var Qk in mk) Gk.o(mk, Qk) && !Gk.o(kk, Qk) && Object.defineProperty(kk, Qk, {
      enumerable: !0,
      get: mk[Qk]
    })
  }, Gk.f = {}, Gk.e = kk => Promise.all(Object.keys(Gk.f).reduce(((mk, Qk) => (Gk.f[Qk](kk, mk), mk)), [])), Gk.u = kk => "static/js/n07lhx." + (95 === kk ? "worldgenTables" : kk) + "." + {
    95: "9b5ab2a9",
    99: "53f7236a",
    100: "09cf78c8",
    101: "9276e94d",
    102: "50995d4e",
    103: "763470fd"
  } [kk] + ".chunk.js", Gk.miniCssF = kk => {}, Gk.o = (kk, mk) => Object.prototype.hasOwnProperty.call(kk, mk), Gk.r = kk => {
    "undefined" !== typeof Symbol && Symbol.toStringTag && Object.defineProperty(kk, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty(kk, "__esModule", {
      value: !0
    })
  }, Gk.j = 96, Gk.p = "/", (() => {
    var kk = Gk.u,
      mk = Gk.e,
      Qk = {},
      hk = {};
    Gk.u = function(mk) {
      return kk(mk) + (Qk.hasOwnProperty(mk) ? "?" + Qk[mk] : "")
    }, Gk.e = function(ck) {
      return mk(ck).catch((function(mk) {
        var xk = hk.hasOwnProperty(ck) ? hk[ck] : 4;
        if (xk < 1) {
          var Hk = kk(ck);
          if (mk.message = "Loading chunk " + ck + " failed after 4 retries.\n(" + Hk + ")", mk.request = Hk, Qk[ck] = "cache-bust=" + Date.now(), setTimeout((function() {
              delete hk[ck]
            }), 0), "CSS_CHUNK_LOAD_FAILED" === mk.code) {
            var Jk = Gk.miniCssF(ck);
            mk.message = mk.message.replace("Loading chunk", "Loading CSS chunk").replace(Hk, Jk), mk.request = Jk, "function" === typeof reportError ? reportError(mk) : console.error(mk);
            var dk = [];
            return Gk.f.j(ck, dk), Promise.all(dk)
          }
          throw mk
        }
        return new Promise((function(kk) {
          var mk = 4 - xk + 1;
          setTimeout((function() {
            var mk = "cache-bust=" + Date.now();
            Qk[ck] = mk, hk[ck] = xk - 1, kk(Gk.e(ck))
          }), function(kk) {
            return 500 * Math.pow(2, kk)
          }(mk))
        }))
      }))
    }
  })(), (() => {
    var kk = {
        96: 0
      },
      mk = mk => {
        var Qk, hk, ck = mk.ids,
          xk = mk.modules,
          Hk = mk.runtime,
          Jk = 0;
        for (Qk in xk) Gk.o(xk, Qk) && (Gk.m[Qk] = xk[Qk]);
        for (Hk && Hk(Gk); Jk < ck.length; Jk++) hk = ck[Jk], Gk.o(kk, hk) && kk[hk] && kk[hk][0](), kk[ck[Jk]] = 0
      };
    Gk.f.j = (Qk, hk) => {
      var ck = Gk.o(kk, Qk) ? kk[Qk] : void 0;
      if (0 !== ck)
        if (ck) hk.push(ck[1]);
        else {
          var xk = import("../../" + Gk.u(Qk)).then(mk, (mk => {
            throw 0 !== kk[Qk] && (kk[Qk] = void 0), mk
          }));
          xk = Promise.race([xk, new Promise((mk => ck = kk[Qk] = [mk]))]);
          hk.push(ck[1] = xk)
        }
    }
  })();
  var Qk = {};

  function hk(kk, mk, Gk) {
    mk in kk || Object.defineProperty(kk, mk, {
      value: Gk,
      writable: !0,
      configurable: !0
    })
  }

  function ck(kk) {
    const mk = Math.trunc(kk) || 0,
      Gk = mk < 0 ? this.length + mk : mk;
    return Gk < 0 || Gk >= this.length ? void 0 : this[Gk]
  }

  function xk(kk, mk) {
    for (let Gk = this.length - 1; Gk >= 0; Gk--)
      if (kk.call(mk, this[Gk], Gk, this)) return Gk;
    return -1
  }

  function Hk(kk, mk) {
    const Gk = xk.call(this, kk, mk);
    return -1 === Gk ? void 0 : this[Gk]
  }
  Gk.r(Qk), Gk.d(Qk, {
    vM: () => jk,
    uM: () => Mk,
    BG: () => nk,
    default: () => Ym,
    initSync: () => Em,
    HQ: () => ek,
    aM: () => Xk,
    wM: () => Uk,
    EM: () => gk,
    YM: () => lk,
    bM: () => pk,
    tM: () => qk,
    NM: () => Ck,
    WM: () => Rk,
    VM: () => Pk,
    zM: () => Lk,
    yM: () => ik,
    fM: () => Ik,
    rM: () => Tk,
    sM: () => vk,
    kn: () => Sk,
    mn: () => uk,
    Gn: () => Dk,
    Qn: () => ak,
    hn: () => wk,
    cn: () => Ek,
    xn: () => Yk,
    Hn: () => Ok,
    Jn: () => Kk,
    dn: () => bk,
    Zn: () => tk,
    jn: () => Bk,
    Mn: () => Nk,
    nn: () => Wk,
    Xn: () => Vk,
    Un: () => zk,
    gn: () => Ak,
    pn: () => yk,
    qn: () => Fk,
    Cn: () => fk,
    Rn: () => rk,
    Pn: () => sk,
    Ln: () => km,
    Tn: () => mm,
    vn: () => Gm,
    Sn: () => Qm
  }), hk(Object, "hasOwn", ((kk, mk) => Object.prototype.hasOwnProperty.call(kk, mk)));
  const Jk = Object.getPrototypeOf(Uint8Array.prototype);
  for (const UQ of [Array.prototype, Jk]) hk(UQ, "at", ck), hk(UQ, "findLast", Hk), hk(UQ, "findLastIndex", xk);
  hk(String.prototype, "at", ck), hk(String.prototype, "toWellFormed", (function() {
    return String(this).replace(/[\uD800-\uDFFF]/gu, "\ufffd")
  }));
  var dk = Gk(66110),
    Zk = Gk.n(dk);
  class jk {
    __destroy_into_raw() {
      const kk = this.__wbg_ptr;
      return this.__wbg_ptr = 0, cm.unregister(this), kk
    }
    free() {
      const kk = this.__destroy_into_raw();
      Dm.plFs(kk, 0)
    }
    encode(kk) {
      const mk = om(kk, Dm.ySkY, Dm.W4V7),
        Gk = am;
      Dm.DiYj(this.__wbg_ptr, mk, Gk)
    }
    bn() {
      return Dm.ZWIB(this.__wbg_ptr) >>> 0
    }
    constructor() {
      const kk = Dm.BcTj();
      return this.__wbg_ptr = kk, cm.register(this, this.__wbg_ptr, this), this
    }
    tn() {
      return Dm.ooLq(this.__wbg_ptr) >>> 0
    }
    Bn() {
      return Dm.X4Os(this.__wbg_ptr) >>> 0
    }
    Kn() {
      return Dm.goex(this.__wbg_ptr) >>> 0
    }
  }
  Symbol.dispose && (jk.prototype[Symbol.dispose] = jk.prototype.free);
  class Mk {
    __destroy_into_raw() {
      const kk = this.__wbg_ptr;
      return this.__wbg_ptr = 0, xm.unregister(this), kk
    }
    free() {
      const kk = this.__destroy_into_raw();
      Dm.Nanc(kk, 0)
    }
    init(kk) {
      return Dm.Qpuu(this.__wbg_ptr, kk) >>> 0
    }
    Wn(kk) {
      return Dm.YTBz(this.__wbg_ptr, kk) >>> 0
    }
    constructor(kk) {
      const mk = Dm.lXen(void 0 === (Gk = kk) || null === Gk ? Number.MAX_SAFE_INTEGER : kk >>> 0);
      var Gk;
      return this.__wbg_ptr = mk, xm.register(this, this.__wbg_ptr, this), this
    }
    Vn() {
      return Dm.ukfb(this.__wbg_ptr) >>> 0
    }
    zn() {
      return Dm.cEBS(this.__wbg_ptr) >>> 0
    }
    run(kk) {
      return Dm.Xpdp(this.__wbg_ptr, kk) >>> 0
    }
  }

  function nk(kk, mk) {
    const Gk = om(kk, Dm.ySkY, Dm.W4V7),
      Qk = am,
      hk = Dm.zCSv(Gk, Qk, mk);
    if (hk[1]) throw Pm(hk[0])
  }

  function ek() {
    Dm.dBXv()
  }

  function Xk() {
    return Dm.cnQf() >>> 0
  }

  function Uk(kk) {
    return 0 !== Dm.YOLd(kk)
  }

  function gk(kk) {
    return 0 !== Dm.klAT(kk)
  }

  function lk(kk) {
    Dm.JYXk(kk)
  }

  function pk() {
    return Dm.luWf() >>> 0
  }

  function qk() {
    return Dm.D1AR() >>> 0
  }

  function Ck() {
    return 0 !== Dm.AVjE()
  }

  function Rk() {
    return Dm.Ae0C() >>> 0
  }

  function Pk() {
    let kk, mk;
    try {
      const Gk = Dm.LNA3();
      return kk = Gk[0], mk = Gk[1], jm(Gk[0], Gk[1])
    } finally {
      Dm.fei8(kk, mk, 1)
    }
  }

  function Lk(kk) {
    Dm.Cdrq(Hm(kk))
  }

  function ik(kk) {
    const mk = pm(kk, Dm.ySkY),
      Gk = am;
    return Dm.me4Z(mk, Gk) >>> 0
  }

  function Ik(kk, mk, Gk) {
    return Dm.g3kb(kk, mk, Gk) >>> 0
  }

  function Tk() {
    return Dm.hqoI() >>> 0
  }

  function vk(kk, mk, Gk, Qk, hk) {
    return Dm.qcqm(kk, mk, Gk, Qk, hk) >>> 0
  }

  function Sk() {
    return Dm.AGpk() >>> 0
  }

  function uk() {
    return Dm.S0Ry() >>> 0
  }

  function Dk(kk) {
    const mk = Cm(kk, Dm.ySkY),
      Gk = am;
    return Dm.Yp1x(mk, Gk) >>> 0
  }

  function ak(kk, mk, Gk, Qk) {
    return Dm.GozP(kk, mk, Gk, Qk) >>> 0
  }

  function wk(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk, jk, Mk) {
    const nk = pm(Qk, Dm.ySkY),
      ek = am,
      Xk = pm(hk, Dm.ySkY),
      Uk = am,
      gk = pm(ck, Dm.ySkY),
      lk = am,
      pk = pm(xk, Dm.ySkY),
      qk = am,
      Ck = qm(Hk, Dm.ySkY),
      Rk = am,
      Pk = Cm(Jk, Dm.ySkY),
      Lk = am,
      ik = qm(dk, Dm.ySkY),
      Ik = am,
      Tk = qm(Zk, Dm.ySkY),
      vk = am;
    return Dm.J4KS(kk, mk, Gk, nk, ek, Xk, Uk, gk, lk, pk, qk, Ck, Rk, Pk, Lk, ik, Ik, Tk, vk, jk, Mk) >>> 0
  }

  function Ek() {
    return Dm.J4WD() >>> 0
  }

  function Yk(kk, mk) {
    const Gk = Cm(kk, Dm.ySkY),
      Qk = am,
      hk = pm(mk, Dm.ySkY),
      ck = am;
    return Dm.lxyc(Gk, Qk, hk, ck) >>> 0
  }

  function Ok(kk, mk, Gk, Qk, hk) {
    return Dm.mtr0(kk, mk, Gk, Qk, hk) >>> 0
  }

  function Kk() {
    return Dm.U6Eo() >>> 0
  }

  function bk(kk, mk, Gk, Qk) {
    const hk = pm(kk, Dm.ySkY),
      ck = am,
      xk = qm(mk, Dm.ySkY),
      Hk = am,
      Jk = Cm(Gk, Dm.ySkY),
      dk = am,
      Zk = Cm(Qk, Dm.ySkY),
      jk = am;
    return Dm.UCdd(hk, ck, xk, Hk, Jk, dk, Zk, jk) >>> 0
  }

  function tk(kk, mk, Gk, Qk, hk, ck, xk) {
    const Hk = pm(kk, Dm.ySkY),
      Jk = am,
      dk = qm(mk, Dm.ySkY),
      Zk = am,
      jk = Cm(Gk, Dm.ySkY),
      Mk = am,
      nk = Cm(Qk, Dm.ySkY),
      ek = am,
      Xk = Cm(hk, Dm.ySkY),
      Uk = am;
    return Dm.IpmQ(Hk, Jk, dk, Zk, jk, Mk, nk, ek, Xk, Uk, ck, xk) >>> 0
  }

  function Bk(kk, mk, Gk) {
    return Dm.Ou0k(kk, mk, Gk)
  }

  function Nk() {
    Dm.oyG8()
  }

  function Wk(kk, mk, Gk, Qk, hk) {
    const ck = pm(kk, Dm.ySkY),
      xk = am,
      Hk = Dm.J64r(ck, xk, mk, Gk, Qk, hk);
    let Jk;
    return 0 !== Hk[0] && (Jk = Jm(Hk[0], Hk[1]).slice(), Dm.fei8(Hk[0], 8 * Hk[1], 8)), Jk
  }

  function Vk(kk, mk, Gk, Qk, hk, ck, xk) {
    try {
      const Hk = pm(kk, Dm.ySkY),
        Jk = am,
        dk = Dm.oxvA(Hk, Jk, mk, Gk, Qk, hk, ck, function(kk) {
          if (1 == Rm) throw new Error("out of js stack");
          return gm[--Rm] = kk, Rm
        }(xk));
      let Zk;
      return 0 !== dk[0] && (Zk = Jm(dk[0], dk[1]).slice(), Dm.fei8(dk[0], 8 * dk[1], 8)), Zk
    } finally {
      gm[Rm++] = void 0
    }
  }

  function zk(kk, mk, Gk, Qk, hk, ck, xk) {
    const Hk = Cm(kk, Dm.ySkY),
      Jk = am,
      dk = pm(mk, Dm.ySkY),
      Zk = am,
      jk = Cm(Qk, Dm.ySkY),
      Mk = am,
      nk = pm(hk, Dm.ySkY),
      ek = am,
      Xk = Cm(ck, Dm.ySkY),
      Uk = am,
      gk = pm(xk, Dm.ySkY),
      lk = am;
    return Dm.oeCJ(Hk, Jk, dk, Zk, Gk, jk, Mk, nk, ek, Xk, Uk, gk, lk) >>> 0
  }

  function Ak() {
    return Dm.L7UF() >>> 0
  }

  function yk() {
    return Dm.YvdD() >>> 0
  }

  function Fk(kk, mk, Gk, Qk) {
    return Dm.nsAT(kk, mk, Gk, Qk) >>> 0
  }

  function fk(kk, mk, Gk, Qk, hk, ck) {
    return Dm.jdrz(kk, mk, Gk, Qk, hk, ck) >>> 0
  }

  function rk() {
    return Dm.quws() >>> 0
  }

  function sk() {
    return Dm.lUTv() >>> 0
  }

  function km() {
    return Dm.udUg() >>> 0
  }

  function mm() {
    return Dm.zwP9() >>> 0
  }

  function Gm(kk, mk, Gk, Qk) {
    return Dm.OvBz(kk, mk, Gk, Qk) >>> 0
  }

  function Qm() {
    return Dm.k4Dt() >>> 0
  }

  function hm() {
    return {
      __proto__: null,
      RMu9: {
        __proto__: null,
        ijt2: function(kk, mk) {
          return Hm(Error(jm(kk, mk)))
        },
        Svar: function(kk, mk) {
          throw new Error(jm(kk, mk))
        },
        ZQRo: function(kk, mk, Gk, Qk) {
          return Um(kk).call(Um(mk), Gk, Qk)
        },
        qUKf: function(kk) {
          Um(kk).call()
        },
        gUJH: function(kk, mk) {
          console.error(jm(kk, mk))
        },
        q049: function(kk) {
          Pm(kk)
        }
      }
    }
  }
  Symbol.dispose && (Mk.prototype[Symbol.dispose] = Mk.prototype.free);
  const cm = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((kk => Dm.plFs(kk, 1))),
    xm = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((kk => Dm.Nanc(kk, 1)));

  function Hm(kk) {
    lm === gm.length && gm.push(gm.length + 1);
    const mk = lm;
    return lm = gm[mk], gm[mk] = kk, mk
  }

  function Jm(kk, mk) {
    return kk >>>= 0, Zm().subarray(kk / 8, kk / 8 + mk)
  }
  let dm = null;

  function Zm() {
    return null !== dm && 0 !== dm.byteLength || (dm = new Float64Array(Dm.memory.buffer)), dm
  }

  function jm(kk, mk) {
    return function(kk, mk) {
      Im += mk, Im >= im && (Lm = new TextDecoder("utf-8", {
        ignoreBOM: !0,
        fatal: !0
      }), Lm.decode(), Im = mk);
      return Lm.decode(Xm().subarray(kk, kk + mk))
    }(kk >>> 0, mk)
  }
  let Mm = null;
  let nm = null;
  let em = null;

  function Xm() {
    return null !== em && 0 !== em.byteLength || (em = new Uint8Array(Dm.memory.buffer)), em
  }

  function Um(kk) {
    return gm[kk]
  }
  let gm = new Array(1024).fill(void 0);
  gm.push(void 0, null, !0, !1);
  let lm = gm.length;

  function pm(kk, mk) {
    const Gk = mk(2 * kk.length, 2) >>> 0;
    return (null !== Mm && 0 !== Mm.byteLength || (Mm = new Uint16Array(Dm.memory.buffer)), Mm).set(kk, Gk / 2), am = kk.length, Gk
  }

  function qm(kk, mk) {
    const Gk = mk(4 * kk.length, 4) >>> 0;
    return (null !== nm && 0 !== nm.byteLength || (nm = new Uint32Array(Dm.memory.buffer)), nm).set(kk, Gk / 4), am = kk.length, Gk
  }

  function Cm(kk, mk) {
    const Gk = mk(8 * kk.length, 8) >>> 0;
    return Zm().set(kk, Gk / 8), am = kk.length, Gk
  }

  function om(kk, mk, Gk) {
    if (void 0 === Gk) {
      const Gk = Tm.encode(kk),
        Qk = mk(Gk.length, 1) >>> 0;
      return Xm().subarray(Qk, Qk + Gk.length).set(Gk), am = Gk.length, Qk
    }
    let Qk = kk.length,
      hk = mk(Qk, 1) >>> 0;
    const ck = Xm();
    let xk = 0;
    for (; xk < Qk; xk++) {
      const mk = kk.charCodeAt(xk);
      if (mk > 127) break;
      ck[hk + xk] = mk
    }
    if (xk !== Qk) {
      0 !== xk && (kk = kk.slice(xk)), hk = Gk(hk, Qk, Qk = xk + 3 * kk.length, 1) >>> 0;
      const mk = Xm().subarray(hk + xk, hk + Qk);
      xk += Tm.encodeInto(kk, mk).written, hk = Gk(hk, Qk, xk, 1) >>> 0
    }
    return am = xk, hk
  }
  let Rm = 1024;

  function Pm(kk) {
    const mk = Um(kk);
    return function(kk) {
      kk < 1028 || (gm[kk] = lm, lm = kk)
    }(kk), mk
  }
  let Lm = new TextDecoder("utf-8", {
    ignoreBOM: !0,
    fatal: !0
  });
  Lm.decode();
  const im = 2146435072;
  let Im = 0;
  const Tm = new TextEncoder;
  "encodeInto" in Tm || (Tm.encodeInto = function(kk, mk) {
    const Gk = Tm.encode(kk);
    return mk.set(Gk), {
      read: kk.length,
      written: Gk.length
    }
  });
  let Sm, um, Dm, am = 0;

  function wm(kk, mk) {
    return um = kk, Dm = kk.exports, Sm = mk, dm = null, Mm = null, nm = null, em = null, Dm.sUUq(), Dm
  }

  function Em(kk) {
    if (void 0 !== Dm) return Dm;
    void 0 !== kk && (Object.getPrototypeOf(kk) === Object.prototype ? ({
      module: kk
    } = kk) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
    const mk = hm();
    kk instanceof WebAssembly.Module || (kk = new WebAssembly.Module(kk));
    return wm(new WebAssembly.Instance(kk, mk), kk)
  }
  async function Ym(kk) {
    if (void 0 !== Dm) return Dm;
    void 0 !== kk && (Object.getPrototypeOf(kk) === Object.prototype ? ({
      module_or_path: kk
    } = kk) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
    const mk = hm();
    ("string" === typeof kk || "function" === typeof Request && kk instanceof Request || "function" === typeof URL && kk instanceof URL) && (kk = fetch(kk));
    const {
      instance: Gk,
      module: Qk
    } = await async function(kk, mk) {
      if ("function" === typeof Response && kk instanceof Response) {
        if (!kk.ok) throw new Error(`failed to fetch Wasm: ${kk.status} ${kk.statusText} fetching '${kk.url}'`);
        if ("function" === typeof WebAssembly.instantiateStreaming) try {
          return await WebAssembly.instantiateStreaming(kk, mk)
        } catch (Gk) {
          if (! function(kk) {
              switch (kk) {
                case "basic":
                case "cors":
                case "default":
                  return !0
              }
              return !1
            }(kk.type) || "application/wasm" === kk.headers.get("Content-Type")) throw Gk;
          console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Gk)
        }
        const Qk = await kk.arrayBuffer();
        return await WebAssembly.instantiate(Qk, mk)
      } {
        const Gk = await WebAssembly.instantiate(kk, mk);
        return Gk instanceof WebAssembly.Instance ? {
          instance: Gk,
          module: kk
        } : Gk
      }
    }(await kk, mk);
    return wm(Gk, Qk)
  }
  class Om extends Error {
    retryable;
    constructor(kk, mk, Gk) {
      super(kk, Gk), this.retryable = mk
    }
  }
  class Km extends Om {
    linkAlive;
    constructor(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      super(kk, mk), this.linkAlive = Gk
    }
  }
  class bm extends Error {}
  globalThis.crypto, globalThis.isSecureContext, Reflect.apply, Object.defineProperty, "undefined" === typeof Response || Response.prototype.arrayBuffer, Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get, "undefined" === typeof Response || Response.prototype.clone, "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "body"), "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "type"), "undefined" === typeof ReadableStream || ReadableStream.prototype.getReader, "undefined" === typeof ReadableStreamDefaultReader || ReadableStreamDefaultReader.prototype.read, Uint8Array.prototype.set, "undefined" === typeof fetch || fetch, "undefined" === typeof WebAssembly || WebAssembly, Array.from({
    length: 256
  }, ((kk, mk) => mk.toString(16).padStart(2, "0"))), new Set;
  let tm = "unloaded",
    Bm = null,
    Nm = null,
    Wm = !1,
    Vm = null,
    zm = null;
  const Am = new Set;
  new Set;
  let ym = null,
    Fm = null,
    fm = null,
    rm = !1,
    sm = 0;

  function kG() {
    return "ready" === tm
  }

  function mG() {
    return tm
  }

  function GG() {
    return null === Bm ? "not failed" : `${Bm}: ${(kk=Nm)instanceof Error?`${kk.name}: ${kk.message}`:String(kk)}`;
    var kk
  }

  function QG() {
    if (!kG()) throw new Error(`Bloxd wasm is not ready (${mG()}): check isBloxdWasmReady() first`);
    return ym
  }

  function hG() {
    if (!zm) throw new Error("Bloxd wasm has not been instantiated");
    return zm
  }

  function cG(kk, mk) {
    let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    if (xG()) {
      let hk;
      try {
        hk = kk()
      } catch (Qk) {
        return JG(Qk, function(kk) {
          return kk instanceof bm ? "integrity" : kk instanceof Km ? "timeout" : kk instanceof Om ? "fetch" : "compile"
        }(Qk)), !1
      }
      try {
        HG(Gk, mk, hk, mk.initSync({
          module: hk
        }))
      } catch (Qk) {
        JG(Qk, "instantiate")
      }
    }
    return kG()
  }

  function xG() {
    return "unloaded" === tm && (tm = "loading", !0)
  }

  function HG(kk, mk, Gk, Qk) {
    Fm = kk, ym = mk, Vm = Gk, zm = Qk.memory;
    const {
      WM: hk
    } = mk;
    sm = "function" === typeof hk ? hk() : 0, tm = "ready",
      function() {
        if (rm) return;
        rm = !0;
        const kk = console.error;
        console.error = function() {
          for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
          const [hk] = Gk;
          "string" === typeof hk && hk.startsWith("panicked at") && (fm = hk, function() {
            if (!zm || 0 === sm) return 0;
            const kk = new Uint32Array(zm.buffer, sm, 1),
              mk = kk[0] ?? 0;
            kk[0] = 0
          }()), kk.apply(console, Gk)
        }
      }()
  }

  function JG(kk, mk) {
    tm = "failed", Bm = mk, Nm = kk, Wm = !1, console.error(`Bloxd wasm failed (${mk}):`, kk);
    const Gk = [...Am];
    Am.clear();
    for (const Qk of Gk) dG(Qk)
  }

  function dG(kk) {
    try {
      kk()
    } catch (mk) {
      console.error("A Bloxd wasm failure listener threw:", mk)
    }
  }

  function ZG() {
    return function(kk, mk) {
      if (!kG()) throw new Error(`Bloxd wasm is not ready (${mG()}): check isBloxdWasmReady() first`);
      if (ym !== kk) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${mk}`)
    }(Qk, "the wasm client's workers' exports"), Qk
  }
  const jG = ["none", "idle", "now"];

  function MG() {
    const kk = () => QG();
    return {
      memoryBytes: () => hG().buffer.byteLength,
      reserveUpFront: mk => kk().EM(mk),
      reserveAhead: mk => kk().wM(mk),
      setCeiling: mk => {
        kk().YM(mk)
      },
      lowWater: () => jG[kk().aM()] ?? "none",
      stats: () => function(kk) {
        const mk = new Uint32Array(hG().buffer, kk, 17),
          Gk = kk => mk[kk] ?? 0,
          Qk = kk => ({
            upFront: Gk(kk),
            ahead: Gk(kk + 1),
            onDemandInFrame: Gk(kk + 2),
            onDemand: Gk(kk + 3)
          });
        return {
          memoryBytes: Gk(0),
          initialBytes: Gk(1),
          liveBytes: Gk(2),
          peakLiveBytes: Gk(3),
          headroomBytes: Gk(4),
          unusedBytes: Gk(5),
          ceilingBytes: Gk(6),
          reservesRefused: Gk(7),
          grows: Qk(8),
          grownBytes: Qk(12),
          allocationsRefused: Gk(16)
        }
      }(kk().bM()),
      takeBallast: () => kk().tM(),
      takePressure: () => kk().NM()
    }
  }
  var nG = Gk(66151),
    eG = Gk(745);
  class XG {
    constructor(kk, mk, Qk, hk, ck, xk, Hk, Jk, dk) {
      var Zk, jk;
      let Mk = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : {
        ZQ: !1
      };
      this.defaultGenerator = void 0, this.layerEntries = void 0;
      const {
        ZQ: nk
      } = Mk, {
        WorldGenerator: ek
      } = Gk(66272), Xk = function(kk, mk, Gk) {
        if (null === kk) return null;
        for (const Hk of kk.dQ) CG(Hk, Gk);
        const Qk = kk.terrain;
        if (null === Qk) return {
          dQ: kk.dQ,
          buildBiomes: null
        };
        const hk = Object.hasOwn(mk, Qk.name) ? mk[Qk.name] : void 0;
        if (void 0 === hk) {
          const kk = Object.keys(mk);
          throw new Error(`Custom world-gen terrain "${Qk.name}" is not in this generator's catalogue (${kk.length>0?kk.join(", "):"empty"})`)
        }
        const ck = hk(),
          xk = function(kk, mk) {
            if (!mk.parseOptions) {
              if (null !== kk.JQ) throw new Error(`Custom world-gen terrain "${kk.name}" takes no options`);
              return null
            }
            let Gk = null;
            if (null !== kk.JQ) try {
              Gk = JSON.parse(kk.JQ)
            } catch (Qk) {
              throw new Error(`Custom world-gen terrain "${kk.name}" has invalid optionsJson: ${String(Qk)}`, {
                cause: Qk
              })
            }
            return mk.parseOptions(Gk)
          }(Qk, ck);
        return {
          dQ: kk.dQ,
          buildBiomes: kk => ck.buildBiomes(kk, xk)
        }
      }(null !== (Zk = null === Hk || void 0 === Hk ? void 0 : Hk.hQ) && void 0 !== Zk ? Zk : null, Jk, mk);
      this.defaultGenerator = new ek(kk, mk, Qk, hk, ck, xk, null, Xk, dk, nk);
      const Uk = null !== (jk = null === Hk || void 0 === Hk ? void 0 : Hk.layers) && void 0 !== jk ? jk : [];
      ! function(kk, mk) {
        for (const Qk of kk) UG(Qk, mk);
        const Gk = [...kk].sort(((kk, mk) => kk.PG - mk.PG));
        for (let Qk = 1; Qk < Gk.length; Qk++)
          if (Gk[Qk].PG < Gk[Qk - 1].LG) throw new Error(`Custom world-gen layers overlap: [${Gk[Qk-1].PG}, ${Gk[Qk-1].LG}) and [${Gk[Qk].PG}, ${Gk[Qk].LG})`)
      }(Uk, mk), this.layerEntries = Uk.map((Gk => ({
        layer: Gk,
        generator: new ek(kk, mk, Qk, hk, ck, xk, Gk, null, dk, nk)
      })))
    }
    getChunk(kk, mk, Gk, Qk) {
      for (const {
          layer: hk,
          generator: ck
        }
        of this.layerEntries)
        if (Gk >= hk.PG && Gk < hk.LG) return ck.getChunk(kk, mk, Gk - hk.iG, Qk);
      return this.defaultGenerator.getChunk(kk, mk, Gk, Qk)
    }
    getBiomeSelector() {
      return this.defaultGenerator.biomeSelector
    }
    getPrefabLootChests(kk, mk, Gk, Qk, hk) {
      return this.defaultGenerator.getPrefabLootChests(kk, mk, Gk, Qk, hk)
    }
    getTreeGenerator() {
      return this.defaultGenerator.treeGenerator
    }
    getOresForChunkColumn(kk, mk) {
      return this.defaultGenerator.getOresForChunkColumn(kk, mk)
    }
  }

  function UG(kk, mk) {
    if (kk.PG >= kk.LG) throw new Error(`Custom world-gen layer has minY (${kk.PG}) >= maxY (${kk.LG})`);
    if (kk.PG % eG.x !== 0 || kk.LG % eG.x !== 0 || kk.iG % eG.x !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${eG.x}); got minY=${kk.PG}, maxY=${kk.LG}, groundY=${kk.iG}`);
    if (function(kk, mk) {
        if (void 0 === (0, eG.C)(kk.SG, mk)) throw new Error(`Custom world-gen caves lavaPitBlock "${kk.SG}" not found in blockMetadata`);
        if (kk.uG)
          for (const Gk of kk.uG) gG(Gk, mk)
      }(kk.TG, mk), 0 === kk.AG.length) throw new Error("Custom world-gen layer must have at least one biome");
    let Gk = 0;
    for (const Qk of kk.AG) qG(Qk, mk), Gk += Qk.frequency;
    if (Gk <= 0) throw new Error("Custom world-gen layer biome frequencies must sum to > 0");
    for (const Qk of kk.kQ) CG(Qk, mk)
  }

  function gG(kk, mk) {
    const {
      blockName: Gk,
      aG: Qk,
      wG: hk,
      YG: ck
    } = kk;
    if (void 0 === (0, eG.C)(Gk, mk)) throw new Error(`Custom world-gen cave decoration blockName "${Gk}" not found in blockMetadata`);
    if (!Qk && !hk && !ck) throw new Error(`Custom world-gen cave decoration "${Gk}" must allow at least one of floor/walls/ceiling anchoring`);
    if (hk)
      for (const xk of ["meta|rot1|side", "meta|rot2|side", "meta|rot3|side", "meta|rot4|side"]) lG(Gk, xk, mk);
    if (ck && lG(Gk, "meta|rot1|top", mk), pG(kk.OG, Gk, "OG"), pG(kk.KG, Gk, "KG"), !Number.isInteger(kk.bG) || kk.bG < 0) throw new Error(`Custom world-gen cave decoration "${Gk}" minPlacements must be a non-negative integer, got ${kk.bG}`);
    if (!(0, eG.F)(kk.tG) && (pG(kk.tG.WG, Gk, "depthRamp.deepClusterChance"), kk.tG.VG <= kk.tG.zG)) throw new Error(`Custom world-gen cave decoration "${Gk}" deepY must be strictly smaller than shallowY, but ${kk.tG.VG} <= ${kk.tG.zG} `)
  }

  function lG(kk, mk, Gk) {
    const Qk = `${kk}|${mk}`;
    if (void 0 === (0, eG.C)(Qk, Gk)) throw new Error(`Custom world-gen cave decoration "${kk}" is missing directional variant "${Qk}" required for wall/ceiling anchoring`)
  }

  function pG(kk, mk, Gk) {
    if (kk < 0 || kk > 1) throw new Error(`Custom world-gen cave decoration "${mk}" ${Gk} must be in [0, 1], got ${kk}`)
  }

  function qG(kk, mk) {
    if (kk.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${kk.frequency}`);
    if (void 0 === (0, eG.C)(kk.FG, mk)) throw new Error(`Custom world-gen biome topsoilBlock "${kk.FG}" not found in blockMetadata`);
    if (void 0 === (0, eG.C)(kk.fG, mk)) throw new Error(`Custom world-gen biome lowsoilBlock "${kk.fG}" not found in blockMetadata`);
    if (0 === kk.rG.length) throw new Error("Custom world-gen biome must have at least one stoneType");
    for (const Gk of kk.rG) {
      if (Gk.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${Gk.frequency}`);
      if (void 0 === (0, eG.C)(Gk.blockName, mk)) throw new Error(`Custom world-gen biome stoneType blockName "${Gk.blockName}" not found in blockMetadata`)
    }
  }

  function CG(kk, mk) {
    if (void 0 === (0, eG.C)(kk.blockName, mk)) throw new Error(`Custom world-gen ore blockName "${kk.blockName}" not found in blockMetadata`);
    if (kk.radius < 0) throw new Error(`Custom world-gen ore "${kk.blockName}" radius must be >= 0, got ${kk.radius}`);
    if (kk.GQ <= 0) throw new Error(`Custom world-gen ore "${kk.blockName}" minDistBetweenDeposits must be > 0, got ${kk.GQ}`);
    if (kk.PG > kk.LG) throw new Error(`Custom world-gen ore "${kk.blockName}" minY (${kk.PG}) must be <= maxY (${kk.LG})`);
    if (kk.QQ < 0 || kk.QQ > 1) throw new Error(`Custom world-gen ore "${kk.blockName}" spawnChance must be in [0, 1], got ${kk.QQ}`)
  }
  const oG = "buildAFactory2/wasteland",
    RG = {
      blockName: "Uranium Ore",
      radius: 2,
      GQ: 10,
      PG: -98,
      LG: -78,
      QQ: .4
    },
    PG = [{
      blockName: "Copper Ore",
      radius: 2,
      GQ: 6,
      PG: -40,
      LG: 20,
      QQ: .6
    }, {
      blockName: "Voltite Ore",
      radius: 2,
      GQ: 10,
      PG: -75,
      LG: -55,
      QQ: .4
    }],
    LG = {
      name: oG,
      JQ: null
    };
  const iG = {
    [oG]: () => Gk(66127).b
  };
  Math.round(29.999999999999996);
  const IG = 0,
    TG = 1,
    vG = 2,
    SG = 32;
  const uG = "1336701983750492191";

  function DG() {
    {
      if ("undefined" === typeof window) return !1;
      const kk = window.location.hostname;
      return kk.includes("preprod") || kk.includes(uG)
    }
  }
  const aG = [8, 11, 15, 16, 17, 18, 19],
    wG = [];
  for (let UQ = 0; UQ <= 30; UQ++) aG.includes(UQ) || wG.push(10 * UQ);
  const EG = wG;
  EG.filter((kk => 0 !== kk));
  const YG = function(kk) {
      if (void 0 === kk || "" === kk) return 0;
      const mk = Number(kk);
      if (!EG.includes(mk)) throw new Error(`Invalid port offset "${kk}". Must be one of: ${EG.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
      return mk
    }("0"),
    OG = 4500;

  function KG(kk, mk) {
    const Gk = {};
    for (const Qk of Object.keys(kk)) Gk[Qk] = kk[Qk] + mk;
    return Gk
  }
  const bG = {
      1: 6585,
      2: 6586,
      3: 6587
    },
    tG = {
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
    BG = {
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
  ! function(kk) {
    const mk = DG() ? bG : tG;
    KG(mk, kk), KG(BG, kk)
  }(YG);
  const NG = {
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
  !0 === NG.offlineMode && (console.log("Booting in offline mode..."), !1 === NG.useLocalDatabase && console.log("useLocalDatabase is false in offline mode. Setting useLocalDatabase to true."), NG.useLocalDatabase = !0, !0 === NG.greenlightChecksEnabled && console.log("greenlightChecksEnabled is true in offline mode. Setting greenlightChecksEnabled to false."), NG.greenlightChecksEnabled = !1, NG.useBillingSandbox = !0);
  const WG = 10,
    VG = 3,
    zG = (NG.greenlightChecksEnabled, NG.greenlightChecksEnabled, {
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
  const AG = new Set;
  for (const UQ in zG) {
    const kk = zG[UQ].code;
    if (AG.has(kk)) throw new Error(`Duplicate leave code: ${kk}`);
    AG.add(kk)
  }! function() {
    const kk = FG(WG + 1, VG + 1);
    let mk = kk;
    for (; yG(mk) < kk;) mk++
  }();

  function yG(kk) {
    return kk - Math.floor(kk / 6)
  }

  function FG(kk, mk) {
    const Gk = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && mk >= 2 && kk >= 2.5,
      Qk = Math.max(kk, mk);
    let hk = 0;
    for (let ck = -Qk; ck <= Qk; ck++)
      for (let xk = -Qk; xk <= Qk; xk++)
        for (let Hk = -Qk; Hk <= Qk; Hk++) fG(kk, mk, ck, Gk && 1 === Math.abs(xk) ? 0 : xk, Hk) && hk++;
    return hk
  }

  function fG(kk, mk, Gk, Qk, hk) {
    const ck = Gk * Gk + hk * hk;
    return kk === mk ? ck + Qk * Qk <= kk * kk : kk > mk ? Math.abs(Qk) <= mk && ck + Qk * Qk <= kk * kk : ck <= kk * kk && ck + Qk * Qk <= mk * mk
  }
  const rG = 65536;
  ! function(kk) {
    const mk = 6815744 + (Gk = kk, Math.floor(33554432 * Gk / 6144)) + 135680 * kk;
    var Gk;
    Math.ceil((85983232 + mk) / rG)
  }(6144);
  const sG = 16777216;
  const kQ = "the block and item tables did not load";

  function mQ(kk, mk, Gk) {
    return new kk(hG().buffer, mk, Gk)
  }
  class GQ {
    type;
    ptr;
    length;
    currentView;
    constructor(kk, mk, Gk) {
      this.type = kk, this.ptr = mk, this.length = Gk, this.currentView = mQ(kk, mk, Gk)
    }
    view() {
      return this.currentView.length !== this.length && (this.currentView = mQ(this.type, this.ptr, this.length)), this.currentView
    }
  }
  class QQ {
    constructor() {
      this.numbers = [], this.units = []
    }
    f() {
      for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
      for (const Qk of mk) this.numbers.push(Qk)
    }
    bool(kk) {
      this.numbers.push(kk ? 1 : 0)
    }
    str(kk) {
      this.numbers.push(kk.length);
      for (let mk = 0; mk < kk.length; mk++) this.units.push(kk.charCodeAt(mk))
    }
    octaves(kk) {
      this.numbers.push(kk.seeds.length), kk.seeds.forEach(((mk, Gk) => {
        this.str(mk), this.f(kk.amplitudes[Gk], kk.frequencies[Gk])
      }))
    }
    points(kk) {
      this.str(kk.seed), this.f(kk.gridSize, kk.minDistance, kk.shapeSize)
    }
    jitter(kk) {
      this.str(kk.seed), this.f(kk.gridSize, kk.minDistance)
    }
    Jj(kk) {
      this.f(kk.cumulative.length, ...kk.cumulative)
    }
    encoded() {
      return [Float64Array.from(this.numbers), Uint16Array.from(this.units)]
    }
  }

  function hQ(kk, mk) {
    const Gk = kk.Qn;
    let Qk = null;
    const hk = kk => {
        throw mk(), new Error(`world-gen fill has no fill ${kk}`)
      },
      ck = kk => {
        try {
          return kk()
        } catch (Gk) {
          throw mk(), Gk
        }
      };
    return {
      addFill: mk => {
        const Gk = function(kk) {
          const mk = new QQ;
          mk.f(kk.AG.length);
          for (const Gk of kk.AG) "snow" in Gk ? (mk.bool(!0), mk.f(Gk.snow, Gk.stone, Gk.grass, Gk.rockyDirt, Gk.dirt)) : (mk.bool(!1), mk.f(Gk.topsoil, Gk.lowsoil));
          mk.f(kk.TG.length);
          for (const Gk of kk.TG) "Jj" in Gk ? (mk.bool(!0), mk.Jj(Gk.Jj), mk.f(...Gk.values)) : (mk.bool(!1), mk.f(Gk.block));
          return mk.f(kk.priority.length, ...kk.priority), mk.f(kk.bedrock, kk.dirt, kk.grass), mk.encoded()[0]
        }(mk);
        return ck((() => kk.Gn(Gk)))
      },
      fillColumn: (mk, Gk, Qk, xk) => {
        const Hk = ck((() => kk.hn(mk, Gk, Qk, xk.heightmap, xk.biomeIds, xk.stoneIds, xk.TG, xk.kQ, xk.uG, xk.banks, xk.flora, xk.minTerrainHeight, xk.maxTerrainHeight)));
        return 3 === Hk && hk(mk), Hk === nG.c
      },
      fillBase: (kk, Qk, ck, xk) => {
        let Hk;
        try {
          Hk = Gk(kk, Qk, ck, xk)
        } catch (Jk) {
          throw mk(), Jk
        }
        return Hk === nG.c || Hk === nG.g || Hk === nG.k ? Hk : hk(kk)
      },
      fillOut: () => ck((() => (Qk ??= new GQ(Uint16Array, kk.cn(), 32768), Qk.view())))
    }
  }

  function cQ(kk, mk) {
    kk.f(mk.multiplier, mk.offset)
  }

  function xQ(kk) {
    const mk = new QQ;
    return mk.str(kk.seed),
      function(kk, mk) {
        kk.f(mk.slots, mk.qualities.length);
        for (const Gk of mk.qualities) {
          kk.f(Gk.categories.length);
          for (const mk of Gk.categories) {
            cQ(kk, mk.numItems), kk.Jj(mk.Jj), kk.f(mk.items.length);
            for (const Gk of mk.items) {
              kk.str(Gk.name), kk.bool(null !== Gk.amount), null !== Gk.amount && cQ(kk, Gk.amount), kk.bool(null !== Gk.mob), null !== Gk.mob && kk.str(Gk.mob), kk.f(Gk.perks.length);
              for (const mk of Gk.perks) kk.str(mk)
            }
          }
          kk.f(Gk.enchantProbability), kk.str(Gk.tier), kk.f(Gk.enchantments)
        }
        kk.Jj(mk.adjectives), kk.f(mk.adjectiveNames.length);
        for (const Gk of mk.adjectiveNames) kk.str(Gk);
        kk.str(mk.alphabet)
      }(mk, kk), mk.encoded()
  }
  const HQ = new Float64Array(0),
    JQ = new Uint16Array(0);
  const dQ = new WeakMap;

  function ZQ(kk, mk) {
    var Gk;
    const Qk = kk.jn,
      hk = kk.sM;
    let ck = null;
    const xk = () => (ck ??= {
        heights: new GQ(Float64Array, kk.mn(), 2048),
        chunk: new GQ(Int16Array, kk.rM(), 32768),
        column: new GQ(Float64Array, kk.kn(), 32)
      }, ck),
      Hk = (kk, Gk) => {
        if (1 === kk) return !0;
        if (0 === kk) return !1;
        throw mk(), new Error(`world-gen caves has no generator ${Gk}`)
      };
    let Jk = null;
    const dk = () => (Jk ??= {
        fixed: new GQ(Float64Array, kk.Pn(), 5 * nG.o),
        heightmap: new GQ(Int16Array, kk.Ln(), 4096),
        biomeIds: new GQ(Int16Array, kk.gn(), 1024),
        stoneIds: new GQ(Int16Array, kk.Tn(), 1024),
        TG: new GQ(Int16Array, kk.pn(), 32768),
        column: new GQ(Float64Array, kk.Rn(), 6)
      }, Jk),
      Zk = (kk, mk) => {
        if (0 === mk.length) return;
        const Gk = kk.fixed.view();
        mk.forEach(((kk, mk) => {
          const Qk = 5 * mk;
          Gk[Qk] = kk.bottomLeftX, Gk[Qk + 1] = kk.bottomLeftZ, Gk[Qk + 2] = kk.topRightX, Gk[Qk + 3] = kk.topRightZ, Gk[Qk + 4] = kk.floorY
        }))
      },
      jk = kk => {
        throw mk(), new Error(`world-gen terrain has no generator ${kk}`)
      },
      Mk = (kk, mk) => 1 === kk || 3 === kk || 0 === kk ? kk : jk(mk),
      nk = kk.Cn,
      ek = kk.vn;
    let Xk = null,
      Uk = null;
    const gk = new TextDecoder,
      lk = kk => {
        try {
          return kk()
        } catch (Gk) {
          throw mk(), Gk
        }
      },
      pk = kk.Mn,
      qk = null !== (Gk = dQ.get(pk)) && void 0 !== Gk ? Gk : {
        value: 0
      };
    return dQ.set(pk, qk), {
      ...hQ(kk, mk),
      get generation() {
        return qk.value
      },
      reset: () => {
        qk.value++, lk((() => {
          pk()
        }))
      },
      addOctaves: (mk, Gk, Qk) => {
        const [hk, ck] = MQ(mk);
        return lk((() => kk.dn(hk, ck, Float64Array.from(Gk), Float64Array.from(Qk))))
      },
      addThreshold: (mk, Gk, Qk, hk, ck, xk) => {
        const [Hk, Jk] = MQ(mk);
        return lk((() => kk.Zn(Hk, Jk, Float64Array.from(Gk), Float64Array.from(Qk), Float64Array.from(hk), ck, xk)))
      },
      octaves: (kk, Gk, hk) => {
        let ck;
        try {
          ck = Qk(kk, Gk, hk)
        } catch (xk) {
          throw mk(), xk
        }
        if (ck !== ck && Gk - Gk === 0 && hk - hk === 0) throw mk(), new Error(`world-gen noise has no octaves ${kk}`);
        return ck
      },
      poissonCell: (mk, Gk, Qk, hk, ck) => {
        var xk;
        const Hk = jQ(mk);
        return null !== (xk = lk((() => kk.nn(Hk, Gk, Qk, hk, ck)))) && void 0 !== xk ? xk : null
      },
      poissonCellVariable: (mk, Gk, Qk, hk, ck, xk, Hk) => {
        const Jk = jQ(mk),
          dk = {
            threw: !1,
            error: void 0
          },
          Zk = (kk, mk) => {
            try {
              return Hk(kk, mk)
            } catch (Gk) {
              return dk.threw = !0, dk.error = Gk, NaN
            }
          },
          jk = lk((() => kk.Xn(Jk, Gk, Qk, hk, ck, xk, Zk)));
        if (dk.threw) throw dk.error;
        return null !== jk && void 0 !== jk ? jk : null
      },
      addCaves: mk => {
        const Gk = jQ(mk);
        return lk((() => kk.yM(Gk)))
      },
      cavesChunk: (mk, Gk, Qk, hk) => {
        const ck = lk((() => (xk().heights.view().set(hk), kk.fM(mk, Gk, Qk))));
        return Hk(ck, mk) ? xk().chunk.view().slice() : null
      },
      cavesColumn: (kk, Gk, Qk, ck, Jk) => {
        let dk, Zk;
        try {
          Zk = xk().column, dk = hk(kk, Gk, Qk, ck, Jk)
        } catch (jk) {
          throw mk(), jk
        }
        return Hk(dk, kk) ? Zk.view() : null
      },
      addTerrain: (mk, Gk, Qk, hk) => {
        const [ck, xk] = function(kk) {
          const mk = new QQ;
          mk.str(kk.seed), mk.f(kk.AG.length);
          for (const hk of kk.AG) {
            const {
              height: kk
            } = hk;
            "octaves" === kk.kind ? (mk.f(0), mk.octaves(kk.octaves)) : (mk.f(1, kk.ridgedAmplitude), mk.octaves(kk.ridged1), mk.octaves(kk.ridged2), mk.octaves(kk.nonRidged)), mk.f(hk.offsettedHeight), mk.bool(hk.hasScatteredLakes), mk.f(hk.minDistanceFromOrigin, hk.waterKept)
          }
          mk.f(kk.entries.length);
          for (const hk of kk.entries) mk.f(hk.biome, hk.frequency, hk.altEntry, hk.stoneIds.length, ...hk.stoneIds, ...hk.stoneFrequencies, hk.stonesTotalFrequency);
          mk.f(kk.biomesTotalFrequency), mk.points(kk.biomePoints), mk.octaves(kk.biomeOffset), mk.f(kk.biomeOffsetBound), mk.octaves(kk.globalOffset), mk.octaves(kk.perturb), mk.bool(kk.IG);
          const {
            water: Gk
          } = kk;
          mk.str(Gk.seed), mk.f(Gk.gridSize, Gk.cellCenterMaxOffset, Gk.riverMaxWidth, Gk.riverMaxWidthAtFlux, Gk.lakeMinRadius, Gk.lakeMaxRadius, Gk.lakeMaxRadiusAtFlux, Gk.noLakeFluxCutoff, Gk.widthOffset, Gk.needOutsideWaterDist), mk.octaves(Gk.lakeRadiusNoise), mk.f(Gk.lakeRadiusNoiseAmplitude);
          const Qk = kk.scatteredLakes;
          return mk.str(Qk.seed), mk.points(Qk.points), mk.f(Qk.minRadius, Qk.maxRadius, Qk.minGapFromHydrologyWater, Qk.needOutsideWaterDist), mk.octaves(Qk.lakeRadiusNoise), mk.f(Qk.lakeRadiusNoiseAmplitude), mk.encoded()
        }(mk), [Hk, Jk] = null === Qk ? [HQ, JQ] : function(kk) {
          const mk = new QQ;
          mk.str(kk.seed), mk.f(kk.kQ.length);
          for (const Qk of kk.kQ) mk.f(Qk.vH, Qk.radius, Qk.PG, Qk.LG, Qk.QQ), mk.jitter(Qk.points);
          const {
            uG: Gk
          } = kk;
          mk.jitter(Gk.points), mk.f(Gk.configs.length);
          for (const Qk of Gk.configs) {
            mk.f(Qk.anchors.length);
            for (const kk of Qk.anchors) mk.f(...kk.offset, kk.vH), mk.bool(kk.below);
            mk.f(Qk.clusterBoxSize, Qk.KG, Qk.bG, Qk.OG), mk.bool(null !== Qk.ramp), null !== Qk.ramp && mk.f(...Qk.ramp)
          }
          mk.f(Gk.maxHalfBox, Gk.air.length);
          for (const Qk of Gk.air) mk.bool(Qk);
          mk.f(kk.floras.length);
          for (const Qk of kk.floras) {
            mk.str(Qk.seed), mk.f(...Qk.chances, ...Qk.ids, Qk.cactusChance, Qk.maxCactusHeight);
            const {
              flowers: kk
            } = Qk;
            if (mk.bool(null !== kk), null !== kk) {
              mk.points(kk.points), mk.f(kk.flowers.length);
              for (const Gk of kk.flowers) mk.f(Gk.patchChance, Gk.insidePatchSpawnChance, Gk.patchRadius, Gk.vH);
              mk.f(kk.maxPatchRadius, kk.totalPatchChance)
            }
          }
          mk.f(kk.AG.length);
          for (const Qk of kk.AG) mk.f(Qk.topwaterBlock), mk.bool(Qk.hasScatteredLakes), mk.f(Qk.maxFloraHeight, Qk.flora);
          return mk.f(kk.baseFlora, kk.lilyPadId), mk.encoded()
        }(Qk), [dk, Zk] = null === hk ? [HQ, JQ] : function(kk) {
          const mk = new QQ;
          mk.str(kk.seed), mk.f(kk.prefabRadius, kk.Gw.length);
          for (const Gk of kk.Gw) mk.f(Gk.prefabType, Gk.density), mk.jitter(Gk.points);
          mk.Jj(kk.rotation), mk.Jj(kk.mirror), mk.f(kk.rotationValues.length, ...kk.rotationValues), mk.f(kk.mirrorValues.length);
          for (const Gk of kk.mirrorValues) mk.bool(Gk);
          mk.f(kk.prefabs.length);
          for (const Gk of kk.prefabs) {
            mk.f(...Gk.dims), mk.bool(Gk.centreGrounding), mk.f(Gk.groundingPoints.length);
            for (const kk of Gk.groundingPoints) mk.f(...kk);
            mk.f(Gk.groundingRadius), mk.bool(null !== Gk.underground), null !== Gk.underground && mk.f(...Gk.underground), mk.f(Gk.yOffset), mk.bool(Gk.transformations), mk.f(Gk.clearingRadiusSq);
            for (const kk of [Gk.chests, Gk.spawners]) {
              mk.f(kk.length);
              for (const Gk of kk) mk.f(...Gk.local), mk.Jj(Gk.Jj)
            }
          }
          mk.f(kk.AG.length);
          for (const Gk of kk.AG) {
            for (const kk of Gk.tables) mk.bool(null !== kk), null !== kk && (mk.f(kk.density), mk.Jj(kk.Jj), mk.f(kk.prefabs.length, ...kk.prefabs));
            for (const kk of [Gk.lakeEdgeMax, Gk.maxRelief, Gk.treeMinDist]) mk.bool(null !== kk), null !== kk && mk.f(kk);
            mk.f(Gk.densityDist, Gk.treeChances.length);
            for (const kk of Gk.treeChances) mk.f(...kk);
            mk.f(Gk.totalTreeChance)
          }
          mk.points(kk.treePoints), mk.f(kk.treeMin, kk.treeMax, kk.maxTreeRadius, kk.treeInfos.length);
          for (const Gk of kk.treeInfos) mk.f(Gk.minHeight, Gk.maxHeight, Gk.vineProbability);
          return mk.f(kk.fallenLogType), mk.encoded()
        }(hk);
        return lk((() => kk.Un(ck, xk, null !== Gk && void 0 !== Gk ? Gk : 4294967295, Hk, Jk, dk, Zk)))
      },
      terrainChunk: (mk, Gk, Qk, hk) => {
        const ck = lk(dk),
          xk = lk((() => (Zk(ck, hk), kk.qn(mk, Gk, Qk, hk.length))));
        return 0 === Mk(xk, mk) ? null : {
          heightmap: ck.heightmap.view(),
          biomeIds: ck.biomeIds.view(),
          stoneIds: ck.stoneIds.view(),
          TG: 1 === xk ? ck.TG.view() : null
        }
      },
      terrainColumn: (kk, Gk, Qk, hk, ck, xk) => {
        let Hk, Jk;
        try {
          const mk = dk();
          Jk = mk.column, Zk(mk, xk), Hk = nk(kk, Gk, Qk, hk, ck, xk.length)
        } catch (jk) {
          throw mk(), jk
        }
        return 1 === Mk(Hk, kk) ? Jk.view() : null
      },
      terrainSurface: (mk, Gk, Qk, hk) => 1 !== ((kk, mk) => 1 === kk || 0 === kk ? kk : jk(mk))(lk((() => ek(mk, Gk, Qk, hk))), mk) ? null : lk((() => (Xk ??= new GQ(Float64Array, kk.Sn(), 15), function(kk, mk) {
        const [Gk, Qk, hk, ck, xk, Hk, Jk, dk] = kk, Zk = kk[8], jk = kk[9], Mk = 1 === kk[10], nk = mQ(Int32Array, Gk, hk + ck + xk + Hk + Jk);
        let ek = 0;
        const Xk = kk => {
            const mk = nk.slice(ek, ek + kk);
            return ek += kk, mk
          },
          Uk = Xk(hk),
          gk = Xk(ck),
          lk = Xk(xk),
          pk = Xk(Hk),
          qk = Xk(Jk);
        let Ck = null;
        if (mk & nG.E) {
          const kk = mQ(Float64Array, Qk, dk);
          Ck = [];
          for (let mk = 0; mk + 3 < kk.length; mk += 4) Ck.push({
            x: kk[mk],
            y: kk[mk + 1],
            z: kk[mk + 2],
            vH: kk[mk + 3]
          })
        }
        const [Rk, Pk, Lk, ik] = kk.subarray(11, 15), Ik = 0 === ik ? null : mQ(Float64Array, Rk, Pk + Lk);
        return {
          kQ: mk & nG.G ? Uk : null,
          uG: Ck,
          surface: mk & nG.J ? {
            minTerrainHeight: Zk,
            maxTerrainHeight: jk,
            hasWater: Mk,
            water: gk,
            banks: lk,
            flora: pk,
            lilyPads: qk
          } : null,
          prefabs: null !== Ik && ik & nG.A ? Ik.slice(0, Pk) : null,
          trees: null !== Ik && ik & nG.D ? Ik.slice(Pk, Pk + Lk) : null
        }
      }(Xk.view(), hk)))),
      addLoot: mk => {
        const [Gk, Qk] = xQ(mk);
        return lk((() => kk.xn(Gk, Qk)))
      },
      lootChest: (Gk, Qk, hk, ck, xk) => {
        let Hk, Jk = null;
        try {
          if (Hk = kk.Hn(Gk, Qk, hk, ck, xk), 1 === Hk) {
            Uk ??= new GQ(Float64Array, kk.Jn(), 2);
            const [mk, Gk] = Uk.view();
            Jk = gk.decode(mQ(Uint8Array, mk, Gk))
          }
        } catch (dk) {
          throw mk(), dk
        }
        if (1 === Hk || 0 === Hk) return Jk;
        throw mk(), new Error(`world-gen loot has no generator ${Gk}`)
      }
    }
  }

  function jQ(kk) {
    const mk = new Uint16Array(kk.length);
    return nQ(kk, mk, 0), mk
  }

  function MQ(kk) {
    let mk = 0;
    for (const ck of kk) mk += ck.length;
    const Gk = new Uint16Array(mk),
      Qk = new Uint32Array(kk.length);
    let hk = 0;
    return kk.forEach(((kk, mk) => {
      hk = nQ(kk, Gk, hk), Qk[mk] = kk.length
    })), [Gk, Qk]
  }

  function nQ(kk, mk, Gk) {
    for (let Qk = 0; Qk < kk.length; Qk++) mk[Gk + Qk] = kk.charCodeAt(Qk);
    return Gk + kk.length
  }

  function eQ(kk) {
    return function(kk) {
      return cG((() => kk), Qk)
    }(kk)
  }
  const XQ = globalThis.WorkerGlobalScope;
  if (void 0 !== XQ && globalThis instanceof XQ) {
    const kk = Promise.all([Gk.e(100), Gk.e(102), Gk.e(101), Gk.e(103), Gk.e(99), Gk.e(95)]).then((() => Gk(68012))).then((kk => {
      let {
        worldGenMetadata: mk
      } = kk;
      return mk
    }));
    kk.catch((() => {})),
      function(kk, mk) {
        let {
          initWasm: Gk = eQ,
          terrains: Qk,
          loadTables: hk,
          now: ck,
          loadNoise: xk = ZG
        } = mk, Hk = 0, Jk = null, dk = null, jk = null, Mk = null, nk = new Uint16Array(0), ek = !1, Xk = !1;
        const Uk = function(kk, mk, Gk) {
            let Qk = 0,
              hk = -1,
              ck = !1;
            const xk = () => {
              if (ck) return;
              let xk;
              Qk = 0;
              try {
                xk = kk.stats()
              } catch (Hk) {
                return ck = !0, void Gk(Hk)
              }
              hk = xk.memoryBytes, mk(xk)
            };
            return {
              now: xk,
              afterJob: () => {
                Qk++, (Qk >= 64 || kk.memoryBytes() !== hk) && xk()
              }
            }
          }(MG(), (mk => {
            kk.postMessage({
              type: "memory",
              stats: mk
            })
          }), (mk => {
            Xk = !0, dk = null, kk.postMessage({
              type: "lost",
              reason: `its memory stats trapped (${String(mk)})`
            })
          })),
          gk = (kk, mk) => {
            if (!dk) throw new Error("no encoder");
            try {
              const Gk = dk.Kn();
              new Uint16Array(hG().buffer, Gk, kk.length).set(kk), dk.encode(mk);
              const Qk = function(kk) {
                return String.fromCharCode(...new Uint8Array(hG().buffer, kk.bn(), 32))
              }(dk);
              return ek = !0, Qk
            } catch (Gk) {
              throw Xk = !0, Gk
            }
          };
        kk.onmessage = mk => {
          let {
            data: lk
          } = mk;
          switch (lk.type) {
            case "start":
              Hk = lk.Nj, nk = new Uint16Array(Hk * Hk * Hk),
                function(mk) {
                  if (32 === Hk)
                    if (Gk(mk)) {
                      try {
                        MG().setCeiling(sG)
                      } catch (Qk) {
                        return void kk.postMessage({
                          type: "lost",
                          reason: `the memory ceiling was not set (${String(Qk)})`
                        })
                      }
                      try {
                        jk = ZQ(xk(), (() => {
                          Xk = !0
                        }))
                      } catch (Qk) {
                        return void kk.postMessage({
                          type: "lost",
                          reason: `world-gen noise did not start (${String(Qk)})`
                        })
                      }
                      try {
                        dk = new(ZG().vM)
                      } catch (Qk) {
                        return void kk.postMessage({
                          type: "lost",
                          reason: `GeneratedChunkEncoder did not start (${String(Qk)})`
                        })
                      }
                      hk().then((mk => {
                        Jk = mk, kk.postMessage({
                          type: "started"
                        }), Uk.now()
                      }), (mk => {
                        kk.postMessage({
                          type: "lost",
                          reason: `${kQ} (${String(mk)})`
                        })
                      }))
                    } else kk.postMessage({
                      type: "lost",
                      reason: `wasm did not start (${GG()})`
                    });
                  else kk.postMessage({
                    type: "lost",
                    reason: `chunk size ${Hk} is not the encoder's 32`
                  })
                }(lk.module);
              break;
            case "seed": {
              const {
                settings: kk
              } = lk;
              if (Mk = null, null === kk) break;
              if (null === Jk || null === jk) throw new Error("a map's seed before the worker started");
              try {
                jk.reset();
                const mk = Jk;
                Mk = (0, nG.ab)(jk, (() => new XG(Hk, mk.blockMetadata, mk.itemMetadata, kk.gG, !1, kk.lG, kk.qG, Qk, gk, {
                  ZQ: kk.ZQ
                })))
              } catch (pk) {
                console.error("[bloxd-wasm-client] the map's world generator did not start", pk)
              }
              break
            }
            case "generate":
              ! function(mk, Gk, Qk, hk, xk) {
                if (Xk || !dk) return void kk.postMessage({
                  type: "result",
                  ticket: mk,
                  status: vG,
                  workerUs: 0,
                  bytes: xk,
                  len: 0
                }, [xk]);
                ek = !1;
                const Jk = ck();
                let gk = !1;
                if (Mk && jk) {
                  nk.fill(0);
                  const kk = Mk;
                  gk = void 0 !== (0, nG.ab)(jk, (() => kk.getChunk(Zk()(nk, [Hk, Hk, Hk]), Gk, Qk, hk)))
                }
                const lk = (pk = Jk, qk = ck(), Math.min(4294967295, Math.max(0, Math.round(1e3 * (qk - pk)))));
                var pk, qk;
                let Ck = null;
                if (!Xk && gk && ek) try {
                  Ck = function(kk, mk) {
                    const Gk = kk.tn(),
                      Qk = SG + Gk,
                      hk = mk.byteLength >= Qk ? mk : new ArrayBuffer(Qk),
                      ck = hG().buffer,
                      xk = new Uint8Array(hk, 0, Qk);
                    return xk.set(new Uint8Array(ck, kk.bn(), SG)), xk.set(new Uint8Array(ck, kk.Bn(), Gk), SG), {
                      bytes: hk,
                      len: Qk
                    }
                  }(dk, xk)
                } catch {
                  Xk = !0
                }
                Xk ? (dk = null, kk.postMessage({
                  type: "result",
                  ticket: mk,
                  status: vG,
                  workerUs: lk,
                  bytes: xk,
                  len: 0
                }, [xk])) : null === Ck ? kk.postMessage({
                  type: "result",
                  ticket: mk,
                  status: TG,
                  workerUs: lk,
                  bytes: xk,
                  len: 0
                }, [xk]) : Ck.bytes === xk ? kk.postMessage({
                  type: "result",
                  ticket: mk,
                  status: IG,
                  workerUs: lk,
                  bytes: xk,
                  len: Ck.len
                }, [xk]) : kk.postMessage({
                  type: "result",
                  ticket: mk,
                  status: IG,
                  workerUs: lk,
                  bytes: Ck.bytes,
                  len: Ck.len,
                  spare: xk
                }, [Ck.bytes, xk]), Xk || Uk.afterJob()
              }(lk.ticket, lk.x, lk.y, lk.z, lk.bytes)
          }
        }
      }(globalThis, {
        terrains: iG,
        loadTables: () => kk,
        now: () => performance.now()
      })
  }
})();