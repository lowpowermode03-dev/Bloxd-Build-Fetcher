/*! For license information please see bh5xp.worldgenWorker.bb06510d.chunk.js.LICENSE.txt */
(() => {
  var tt = {
      65963: (tt, rt, Bt) => {
        Bt.d(rt, {
          b: () => xr
        });
        var kt = Bt(65999),
          St = Bt(65981),
          Nt = Bt(66101);

        function gt(tt) {
          let rt = 2166136261;
          for (let Bt = 0; Bt < tt.length; Bt++) rt = Math.imul(rt ^ tt.charCodeAt(Bt), 16777619);
          return rt
        }

        function Lt(tt) {
          return gt(`${tt}Wasteland`)
        }

        function Yt(tt, rt, Bt) {
          let kt = Math.imul(tt, 668265261) ^ Math.imul(rt, 374761393) ^ Bt;
          return kt = Math.imul(kt ^ kt >>> 15, 2246822507), kt = Math.imul(kt ^ kt >>> 13, 3266489909), kt ^= kt >>> 16, (kt >>> 0) / 4294967296
        }

        function Dt(tt, rt, Bt, kt) {
          return Yt(tt, Bt, kt ^ Math.imul(rt, 1540483477))
        }
        const dt = {
          dustFlats: 30,
          scorchedMesa: 18,
          shatteredHighlands: 14,
          ruinFields: 12,
          saltFlats: 7,
          survivorGrove: 5
        };
        const xt = .3,
          nt = 528734635,
          Ut = {
            dustFlats: .75,
            scorchedMesa: xt,
            shatteredHighlands: xt,
            ruinFields: xt,
            saltFlats: xt,
            survivorGrove: 0
          };

        function Mt(tt, rt, Bt) {
          return Yt(tt, rt, Bt ^ nt)
        }

        function it(tt, rt, Bt, kt) {
          return 36 * (1 === kt ? tt : rt) + 2 + Math.floor(32 * Yt(tt, rt, Bt ^ nt ^ kt))
        }
        var Wt = Bt(65972),
          ft = Bt(65986);
        const Kt = 160,
          Zt = 10,
          Xt = 3 * (Math.ceil(50 / 6) + 1) + 2 + Zt,
          Qt = .9238795325112867,
          wt = .7071067811865476,
          ht = .3826834323650898,
          Ot = [
            [1, 0],
            [Qt, ht],
            [wt, wt],
            [ht, Qt]
          ].flatMap((tt => {
            let [rt, Bt] = tt;
            return [
              [rt, Bt],
              [-Bt, rt],
              [-rt, -Bt],
              [Bt, -rt]
            ]
          }));
        let jt = null,
          Pt = null,
          ct = 0;

        function bt(tt, rt, Bt) {
          ! function(tt) {
            tt !== jt && (jt = tt, Pt = (0, Wt.k)(tt), ct = Lt(tt))
          }(tt);
          const kt = 625341585 ^ ct,
            St = Kt - 2 * Xt,
            Nt = rt * Kt + Xt + Math.floor(Yt(rt, Bt, 1 ^ kt) * St),
            gt = Bt * Kt + Xt + Math.floor(Yt(rt, Bt, 2 ^ kt) * St),
            Dt = Math.round(-8 + Pt.getOctaves(Nt, gt)),
            dt = -46 + Math.floor(7 * Yt(rt, Bt, 3 ^ kt)),
            xt = Dt - dt;
          if (xt < 20 || xt > 50) return null;
          const nt = Math.ceil(xt / 6);
          return {
            x: Nt,
            z: gt,
            topY: Dt,
            floorY: dt,
            turns: nt,
            pitch: xt / nt,
            radius: 3 * (nt + 1) + 2
          }
        }

        function mt(tt, rt, Bt, kt) {
          const St = bt(tt, rt, Bt);
          if (!St || "saltFlats" !== kt(St.x, St.z)) return null;
          const Nt = St.radius + Zt + 2;
          for (const [gt, Lt] of Ot)
            for (const tt of [Nt, Nt / 2])
              if ("saltFlats" !== kt(Math.round(St.x + gt * tt), Math.round(St.z + Lt * tt))) return null;
          return St
        }

        function yt(tt, rt, Bt, kt) {
          const St = rt - tt.x,
            Nt = Bt - tt.z,
            gt = Math.sqrt(St * St + Nt * Nt);
          if (gt >= tt.radius + Zt) return null;
          if (gt >= tt.radius) {
            const rt = gt - tt.radius,
              Bt = Math.floor(rt),
              St = Math.min(Math.max(kt, tt.topY - Bt), tt.topY + Bt);
            return St + Math.round((kt - St) * rt / Zt)
          }
          const Lt = function(tt, rt) {
              const Bt = Math.abs(tt),
                kt = Math.abs(rt);
              if (0 === Bt && 0 === kt) return 0;
              const St = Math.min(Bt, kt) / Math.max(Bt, kt);
              let Nt = St * (Math.PI / 4 + .273 * (1 - St)) / (2 * Math.PI);
              return kt > Bt && (Nt = .25 - Nt), tt < 0 && (Nt = .5 - Nt), rt < 0 ? 1 - Nt : Nt
            }(St, Nt),
            Yt = (tt.radius - gt) / 3 - Lt,
            Dt = Math.floor(Yt);
          if (Dt < 0) return tt.topY;
          if (Dt >= tt.turns) return tt.floorY;
          const dt = 3 * (Yt - Dt) >= 2 ? 1 : 0;
          return Math.round(tt.topY - tt.pitch * (Dt + Lt)) + dt
        }

        function Ft(tt, rt, Bt) {
          const kt = tt.radius + Zt,
            St = rt - tt.x,
            Nt = Bt - tt.z;
          return St * St + Nt * Nt < kt * kt
        }
        const pt = ["White Baked Clay", "Clay", "Sand", "Light Gray Baked Clay", "Clay", "White Baked Clay", "Andesite", "Light Gray Baked Clay", "Stone", "Andesite", "Stone"],
          st = ["Chalk", "Sand", "Clay"],
          Ct = -40,
          Vt = -20,
          Tt = .05;
        class ut {
          constructor(tt, rt, Bt, kt) {
            this.seed = tt, this.fine = Bt, this.lookAt = kt, this.salt = void 0, this.cells = new Map, this.lastCellX = NaN, this.lastCellZ = NaN, this.lastHole = null, this.upperBandIds = void 0, this.bandIds = void 0, this.copperId = void 0, this.clayId = void 0, this.gravelId = void 0, this.salt = Lt(tt);
            const St = tt => rt[tt].id;
            this.upperBandIds = st.map(St), this.bandIds = pt.map(St), this.copperId = St("Copper Ore"), this.clayId = St("Clay"), this.gravelId = St("Gravel")
          }
          carveGround(tt, rt, Bt) {
            const kt = this.cellHole(tt, rt);
            return kt ? yt(kt, tt, rt, Bt) : null
          }
          taking(tt, rt) {
            const Bt = this.cellHole(tt, rt);
            return Bt && Ft(Bt, tt, rt) ? Bt : null
          }
          clearsPrefab(tt, rt, Bt, kt, St) {
            const Nt = Bt + Xt;
            for (let gt = Math.floor((tt - Nt) / Kt); gt <= Math.floor((tt + Nt) / Kt); gt++)
              for (let Lt = Math.floor((rt - Nt) / Kt); Lt <= Math.floor((rt + Nt) / Kt); Lt++) {
                const Nt = this.holeIn(gt, Lt);
                if (Nt && St >= Nt.floorY - ft.c && kt <= Nt.topY + Zt) {
                  const kt = Nt.radius + Zt + Bt;
                  if ((Nt.x - tt) ** 2 + (Nt.z - rt) ** 2 < kt * kt) return !1
                }
              }
            return !0
          }
          wallBlock(tt, rt, Bt, kt) {
            const St = this.taking(tt, Bt);
            if (!St || kt >= St.topY) return 0;
            if (rt === kt && rt <= St.floorY) return this.fine(tt, Bt) > .2 ? this.clayId : this.gravelId;
            if (rt >= Ct && rt <= Vt && Dt(tt, rt, Bt, 1779033703 ^ this.salt) < Tt) return this.copperId;
            const Nt = Math.floor((-10 - rt - Math.round(this.fine(tt, Bt))) / 3);
            return Nt < 0 ? this.upperBandIds[-Nt % this.upperBandIds.length] : this.bandIds[Math.min(Nt, this.bandIds.length - 1)]
          }
          cellHole(tt, rt) {
            return this.holeIn(Math.floor(tt / Kt), Math.floor(rt / Kt))
          }
          holeIn(tt, rt) {
            if (tt === this.lastCellX && rt === this.lastCellZ) return this.lastHole;
            const Bt = 65536 * tt + rt;
            let kt = this.cells.get(Bt);
            return void 0 === kt && (this.cells.size >= 4096 && this.cells.clear(), kt = mt(this.seed, tt, rt, this.lookAt), this.cells.set(Bt, kt)), this.lastCellX = tt, this.lastCellZ = rt, this.lastHole = kt, kt
          }
        }
        var Jt = Bt(66034);
        const At = new Set(["rock", "rubble", "dryCactus", "bone"]);
        class qt {
          constructor(tt, rt, Bt, kt, St, Nt) {
            this.vx = rt, this.chances = St, this.mound = Nt, this.order = ["deadBush", "rock", "rubble", "dryCactus", "bone", "grass", "tallGrass"], this.ids = void 0, this.salt = void 0, this.sinkholes = void 0, this.salt = Bt.salt ^ gt(kt), this.sinkholes = Bt.sinkholes;
            const Lt = rt => tt[rt].id;
            this.ids = {
              deadBush: Lt("Dead Bush"),
              rock1: Lt("Andesite"),
              rock2: Lt("Stone"),
              rock3: Lt("Messy Stone"),
              rubble1: Lt("Mossy Messy Stone"),
              rubble2: Lt("Cracked Stone Bricks"),
              rubble3: Lt("Messy Stone"),
              dryCactus: Lt("Dry Fat Cactus"),
              bone: Lt("Bone Block"),
              grass: Lt("Grass"),
              tallGrass: Lt("Tall Grass"),
              tallGrassTop: Lt("Tall Grass|Top")
            }
          }
          addBiomeFloraToColumn(tt, rt, Bt, kt, St, Nt, gt) {
            const Lt = this.mound(kt, Nt);
            if (Lt) {
              const Yt = gt + 1 - St;
              for (let St = 0; St < Lt.height && Yt + St < this.vx; St++) Yt + St >= 0 && tt.set(kt - rt, Yt + St, Nt - Bt, Lt.block);
              return
            }
            const Dt = Yt(kt, Nt, this.salt);
            let dt = 0;
            for (const nt of this.order) {
              var xt;
              if (dt += null !== (xt = this.chances[nt]) && void 0 !== xt ? xt : 0, Dt < dt) return void(At.has(nt) && this.sinkholes.taking(kt, Nt) || this.place(tt, kt - rt, gt + 1 - St, Nt - Bt, nt, Yt(kt, Nt, 1540483477 ^ this.salt)))
            }
          }
          place(tt, rt, Bt, kt, St, Nt) {
            const gt = (St, Nt) => {
                Bt + St >= 0 && Bt + St < this.vx && tt.set(rt, Bt + St, kt, Nt)
              },
              Lt = this.ids;
            if ("rock" === St) {
              const tt = Nt < .5 ? Lt.rock1 : Nt < .8 ? Lt.rock2 : Lt.rock3;
              gt(0, tt), Nt < .3 && gt(1, tt)
            } else "rubble" === St ? gt(0, Nt < .55 ? Lt.rubble1 : Nt < .75 ? Lt.rubble2 : Lt.rubble3) : "dryCactus" === St ? (gt(0, Lt.dryCactus), Nt < .5 && gt(1, Lt.dryCactus)) : "tallGrass" === St ? (gt(0, Lt.tallGrass), gt(1, Lt.tallGrassTop)) : gt(0, Lt[St])
          }
        }
        class zt extends Jt.e {
          constructor(tt, rt, Bt, kt, St, Nt) {
            super(tt, rt, Bt, kt, St, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null), this.noise = Nt, this.grassChance = 0, this.tallGrassChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = null, this.maxFloraHeight = 3, this.waterKept = .25, this.maxSurfacePrefabRelief = 6, this.floraChances = void 0, this.canyonStrength = 1, this.canyonDepth = 26, this.outcropChance = void 0, this.ids = void 0;
            const gt = {};
            for (const Lt of ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "Brown Baked Clay", "Red Baked Clay", "Yellow Baked Clay", "Light Gray Baked Clay", "White Baked Clay", "Copper Ore", "Gold Ore", "Coal Ore", "Iron Ore"]) gt[Lt] = rt[Lt].id;
            this.ids = gt, this.lowsoilBlockType = gt.Dirt
          }
          init() {
            super.init(), this.floraGenerator = new qt(this.blockMetadata, this.vx, this.noise, this.seed, this.floraChances, ((tt, rt) => this.mound(tt, rt)))
          }
          getHeightmapVal(tt, rt) {
            const Bt = this.getGroundHeight(tt, rt);
            return this.canyonStrength > 0 ? Bt - this.canyonStrength * this.canyonDepth * this.noise.canyonDepth(tt, rt) : Bt
          }
          carveGround(tt, rt, Bt) {
            return this.noise.sinkholes.carveGround(tt, rt, Bt)
          }
          allowsPrefab(tt, rt, Bt, kt, St) {
            return this.noise.sinkholes.clearsPrefab(tt, rt, Bt, kt, St)
          }
          getTopsoilBlock(tt, rt, Bt) {
            const kt = this.noise.sinkholes.wallBlock(tt, rt, Bt, rt);
            return kt || (this.outcropDistance(tt, Bt) <= 2 ? function(tt, rt, Bt, kt) {
              return Dt(tt, rt, Bt, kt ^ nt) < .85
            }(tt, rt, Bt, this.noise.salt) ? this.ids["Copper Ore"] : this.ids.Andesite : this.soilTop(tt, rt, Bt))
          }
          soilTop(tt, rt, Bt) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(tt, rt, Bt, kt) {
            const St = this.noise.sinkholes.wallBlock(tt, rt, Bt, kt);
            return St || (rt >= kt - 2 && this.outcropDistance(tt, Bt) <= 1 ? this.ids["Copper Ore"] : this.soilBelow(tt, rt, Bt, kt))
          }
          soilBelow(tt, rt, Bt, kt) {
            return this.copperSeam(tt, rt, Bt) || this.lowsoilBlockType
          }
          outcropDistance(tt, rt) {
            const Bt = function(tt, rt, Bt, kt) {
              const St = Math.floor(tt / 36),
                Nt = Math.floor(rt / 36);
              return Mt(St, Nt, Bt) >= kt ? 1 / 0 : Math.abs(tt - it(St, Nt, Bt, 1)) + Math.abs(rt - it(St, Nt, Bt, 2))
            }(tt, rt, this.noise.salt, this.outcropChance);
            return Bt <= 2 && this.noise.sinkholes.taking(tt, rt) ? 1 / 0 : Bt
          }
          mound(tt, rt) {
            const Bt = function(tt, rt, Bt, kt) {
              return 0 === kt || 1 === kt && Yt(tt, rt, Bt ^ nt ^ 3) < .5 ? 2 - kt : 0
            }(tt, rt, this.noise.salt, this.outcropDistance(tt, rt));
            return Bt > 0 ? {
              block: this.ids["Copper Ore"],
              height: Bt
            } : null
          }
          copperSeam(tt, rt, Bt) {
            return function(tt, rt, Bt, kt, St) {
              const Nt = 1013904242 ^ kt;
              if ((7 & rt) !== (7 & Nt) || Dt(tt >> 3, rt, Bt >> 3, Nt) >= .5) return !1;
              const gt = St(tt, Bt);
              return gt > .05 && gt < .95 && Dt(tt, rt, Bt, Nt) < .75
            }(tt, rt, Bt, this.noise.salt, ((tt, rt) => this.noise.canyonDepth(tt, rt))) ? this.ids["Copper Ore"] : 0
          }
          getDryBedBlock(tt, rt, Bt) {
            const kt = this.noise.patch(tt + 900, Bt);
            return kt > .45 ? this.ids.Sand : kt < -.6 ? this.ids.Clay : this.ids.Gravel
          }
        }

        function lt(tt) {
          return tt < 0 ? 0 : tt > 1 ? 1 : tt
        }
        class ot {
          constructor(tt, rt, Bt) {
            this.salt = void 0, this.sinkholes = void 0, this.canyon = void 0, this.canyonWarp = void 0, this.canyonMask = void 0, this.patchNoise = void 0, this.fineNoise = void 0, this.canyonAtX = NaN, this.canyonAtZ = NaN, this.canyonAt = 0, this.salt = Lt(tt), this.sinkholes = new ut(tt, rt, ((tt, rt) => this.fine(tt, rt)), ((tt, rt) => {
              return kt = Bt(tt, rt), Object.hasOwn(dt, kt.key) ? kt.key : null;
              var kt
            })), this.canyon = new St.h([{
              amplitude: 1,
              frequency: 1 / 260
            }], `${tt}WastelandCanyon`), this.canyonWarp = new St.h([{
              amplitude: 28,
              frequency: 1 / 90
            }], `${tt}WastelandCanyonWarp`), this.canyonMask = new St.h([{
              amplitude: 1,
              frequency: 1 / 650
            }], `${tt}WastelandCanyonMask`), this.patchNoise = new St.h([{
              amplitude: 1,
              frequency: 1 / 48
            }, {
              amplitude: .4,
              frequency: 1 / 14
            }], `${tt}WastelandPatch`), this.fineNoise = new St.h([{
              amplitude: .75,
              frequency: 1 / 16
            }, {
              amplitude: .25,
              frequency: .2
            }], `${tt}WastelandFine`)
          }
          canyonDepth(tt, rt) {
            if (tt === this.canyonAtX && rt === this.canyonAtZ) return this.canyonAt;
            let Bt = 0;
            const kt = lt(2.5 * (this.canyonMask.getOctaves(tt, rt) + .15));
            if (kt > 0) {
              const St = Math.abs(this.canyon.getOctaves(tt + this.canyonWarp.getOctaves(tt, rt), rt + this.canyonWarp.getOctaves(tt + 311, rt - 173))),
                Nt = .09 * kt;
              if (St < Nt) {
                const tt = lt((Nt - St) / (.45 * Nt));
                Bt = tt * tt * (3 - 2 * tt)
              }
            }
            return this.canyonAtX = tt, this.canyonAtZ = rt, this.canyonAt = Bt, Bt
          }
          patch(tt, rt) {
            return this.patchNoise.getOctaves(tt, rt)
          }
          fine(tt, rt) {
            return this.fineNoise.getOctaves(tt, rt)
          }
        }
        var et = Bt(3863),
          Ht = Bt(467),
          vt = Bt(66017),
          It = Bt(66009);
        const Gt = "oldWorks";

        function Rt(tt) {
          return Uint8Array.from(atob(tt), (tt => tt.charCodeAt(0)))
        }
        let Et = null;

        function tr() {
          return Et ??= function() {
            const tt = new vt.e;
            return tt.set(0, 0, 0, Rt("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")), tt.set(0, 1, 0, Rt("isgBAAOAAR0AA4ABHQADgAEdAAOAAR0AAYABAlYdAAJWAYABHQADVh4AAYABngYAAYABAX8BgAEdAAGAAQF/AYABHQABgAEBfwGAAR0AAYABAX8BgAEdAAGAAQF/AVYdAAFWAX8BgAEdAAFWAX8eAAFWAX8BVp0GAAOAAR0AA4ABHQADgAEdAAOAAR0AA1YdAAGAAQJWHQADgAEeAAFWlCYA")), new It.d(Gt, {
              x: 0,
              y: 0,
              z: 0
            }, {
              x: 29,
              y: 40,
              z: 29
            }, tt)
          }(), Et
        }
        const rr = 3,
          Br = 6,
          kr = {
            name: Gt,
            get schematic() {
              return tr()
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
              qualityDistribution: new et.f([{
                value: Ht.f.UNCOMMON,
                weight: 1
              }, {
                value: Ht.f.RARE,
                weight: 2
              }, {
                value: Ht.f.EPIC,
                weight: 1
              }])
            }],
            spawnerBlockLocations: [{
              localX: 10,
              localY: 2,
              localZ: 16,
              mobTypeDistribution: new et.f([{
                value: "Draugr Zombie",
                weight: 1
              }])
            }]
          };

        function Sr(tt, rt, Bt) {
          return (0, Jt.eb)(tt, [{
            prefab: kr,
            frequency: Bt
          }, ...Jt.d.map((tt => ({
            prefab: tt,
            frequency: rt
          })))])
        }
        class Nr extends zt {
          constructor(tt, rt, Bt, Nt, gt, Lt) {
            super(tt, rt, Bt, `${Nt}DustFlats`, gt, Lt, Sr(kt.m.MEDIUM, 1.25, rr)), this.key = "dustFlats", this.floraChances = {
              deadBush: .012,
              rock: .0015,
              bone: 2e-4
            }, this.deadTreeChance = 3, this.fallenLogChance = 1, this.outcropChance = Ut.dustFlats, this.height = void 0, this.treeMinDist = 20, this.topsoilBlockType = this.ids["Dry Grass Block"], this.height = new St.h([{
              amplitude: 5,
              frequency: 1 / 90
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${Nt}DustFlatsHeight`)
          }
          getGroundHeight(tt, rt) {
            return -2 + this.height.getOctaves(tt, rt)
          }
          soilTop(tt, rt, Bt) {
            const kt = this.noise.patch(tt, Bt);
            if (kt > .45) return this.ids.Gravel;
            if (kt < -.55) return this.ids.Sand;
            const St = this.noise.fine(tt, Bt);
            return St > .3 ? this.ids["Messy Dirt"] : St < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
        }
        class gr extends zt {
          constructor(tt, rt, Bt, kt, Nt, gt) {
            super(tt, rt, Bt, `${kt}ScorchedMesa`, Nt, gt), this.key = "scorchedMesa", this.floraChances = {
              deadBush: .015,
              dryCactus: .0012,
              rock: 8e-4
            }, this.outcropChance = Ut.scorchedMesa, this.deadTreeChance = 1, this.strataDepth = 90, this.canyonStrength = 1.3, this.height = void 0, this.bandPalette = void 0, this.treeMinDist = 45, this.topsoilBlockType = this.ids["Red Sand"], this.lowsoilBlockType = this.ids["Orange Baked Clay"], this.height = new St.h([{
              amplitude: 40,
              frequency: 1 / 300
            }, {
              amplitude: 12,
              frequency: 1 / 80
            }], `${kt}ScorchedMesaHeight`);
            const Lt = this.ids;
            this.bandPalette = [Lt["Orange Baked Clay"], Lt["Baked Clay"], Lt["Orange Baked Clay"], Lt["Brown Baked Clay"], Lt["Red Baked Clay"], Lt["Orange Baked Clay"], Lt["Yellow Baked Clay"], Lt["Baked Clay"], Lt["Light Gray Baked Clay"], Lt["Red Baked Clay"], Lt["White Baked Clay"], Lt["Brown Baked Clay"]]
          }
          getGroundHeight(tt, rt) {
            const Bt = this.height.getOctaves(tt, rt) + 8;
            if (Bt <= 6) return .6 * Bt;
            const kt = (Bt - 6) / 9,
              St = Math.floor(kt);
            return 3.6 + 9 * (St + lt((kt - St - .7) / .3)) * 1.5
          }
          soilTop(tt, rt, Bt) {
            return rt >= 12 ? this.ids["Red Sand"] : this.noise.fine(tt, Bt) > .45 ? this.ids["Messy Dirt"] : this.ids["Red Sand"]
          }
          soilBelow(tt, rt, Bt, kt) {
            return rt >= kt - 1 ? this.ids["Red Sand"] : this.getStrataBlock(tt, rt, Bt, kt) || this.lowsoilBlockType
          }
          getStrataBlock(tt, rt, Bt, kt) {
            if (rt < -8) return 0;
            const St = this.noise.patch(.25 * tt, .25 * Bt),
              Nt = Math.floor((rt + 4 * St) / 3);
            return function(tt, rt, Bt, kt, St, Nt, gt) {
              const Lt = 1541459225 ^ kt;
              return St > .15 && rt >= gt - 16 && Yt(Nt, 1, Lt) < .25 && Dt(tt, rt, Bt, Lt) < .06
            }(tt, rt, Bt, this.noise.salt, St, Nt, kt) ? this.ids["Gold Ore"] : this.bandPalette[Math.floor(Yt(Nt, 0, this.noise.salt) * this.bandPalette.length)]
          }
          getDryBedBlock(tt, rt, Bt) {
            return this.ids["Red Sand"]
          }
        }
        class Lr extends zt {
          constructor(tt, rt, Bt, kt, Nt, gt) {
            super(tt, rt, Bt, `${kt}ShatteredHighlands`, Nt, gt), this.key = "shatteredHighlands", this.floraChances = {
              deadBush: .006,
              rock: .004
            }, this.outcropChance = Ut.shatteredHighlands, this.deadTreeChance = 2, this.fallenLogChance = 1, this.strataDepth = 24, this.canyonStrength = .3, this.ridge1 = void 0, this.ridge2 = void 0, this.bumps = void 0, this.treeMinDist = 30, this.topsoilBlockType = this.ids["Rocky Dirt"], this.ridge1 = new St.h([{
              amplitude: 60,
              frequency: 1 / 240
            }], `${kt}HighlandsRidge1`), this.ridge2 = new St.h([{
              amplitude: 25,
              frequency: 1 / 110
            }], `${kt}HighlandsRidge2`), this.bumps = new St.h([{
              amplitude: 6,
              frequency: .02
            }], `${kt}HighlandsBumps`)
          }
          getGroundHeight(tt, rt) {
            return 1.2 * (85 - Math.abs(this.ridge1.getOctaves(tt, rt)) - Math.abs(this.ridge2.getOctaves(tt, rt))) - 25 + this.bumps.getOctaves(tt, rt)
          }
          soilTop(tt, rt, Bt) {
            const kt = this.noise.fine(tt, Bt);
            return rt > 58 ? kt > .35 ? this.ids.Gravel : kt < -.4 ? this.ids.Andesite : this.ids.Stone : rt > 36 ? kt > .25 ? this.ids.Gravel : kt < -.45 ? this.ids.Stone : this.ids["Rocky Dirt"] : kt > .3 ? this.ids["Messy Dirt"] : kt < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
          soilBelow(tt, rt, Bt, kt) {
            const St = this.peakSeam(tt, rt, Bt);
            return 0 !== St ? St : rt > 50 ? this.ids.Stone : rt > 34 ? this.ids["Rocky Dirt"] : this.ids.Dirt
          }
          getStrataBlock(tt, rt, Bt, kt) {
            return this.peakSeam(tt, rt, Bt)
          }
          peakSeam(tt, rt, Bt) {
            const kt = function(tt, rt, Bt, kt) {
              if (rt <= 40 || rt % 3 !== 0) return null;
              const St = 2600822924 ^ kt,
                Nt = Yt(rt, 0, St),
                gt = Nt < .4 ? "Coal Ore" : Nt < .7 ? "Iron Ore" : null;
              return null === gt || Dt(tt >> 2, rt, Bt >> 2, St) >= .25 ? null : Dt(tt, rt, Bt, St) < .65 ? gt : null
            }(tt, rt, Bt, this.noise.salt);
            return kt ? this.ids[kt] : 0
          }
        }
        class Yr extends zt {
          constructor(tt, rt, Bt, Nt, gt, Lt) {
            super(tt, rt, Bt, `${Nt}RuinFields`, gt, Lt, Sr(kt.m.HIGH, 2.25, Br)), this.key = "ruinFields", this.floraChances = {
              deadBush: .02,
              rubble: .008,
              rock: .001,
              bone: 3e-4
            }, this.outcropChance = Ut.ruinFields, this.deadTreeChance = 3, this.fallenLogChance = 2, this.canyonStrength = .45, this.height = void 0, this.treeMinDist = 12, this.topsoilBlockType = this.ids["Overgrown Dry Grass Block"], this.height = new St.h([{
              amplitude: 3,
              frequency: 1 / 80
            }, {
              amplitude: 1.5,
              frequency: .04
            }], `${Nt}RuinFieldsHeight`)
          }
          getGroundHeight(tt, rt) {
            return -3 + this.height.getOctaves(tt, rt)
          }
          soilTop(tt, rt, Bt) {
            const kt = Yt(tt, Bt, 461845907 ^ this.noise.salt);
            return kt < .05 ? this.ids["Mossy Messy Stone"] : kt < .08 ? this.ids["Messy Stone"] : kt < .09 ? this.ids["Cracked Stone Bricks"] : this.noise.fine(tt, Bt) > -.1 ? this.ids["Overgrown Dry Grass Block"] : this.ids["Dry Grass Block"]
          }
        }
        class Dr extends zt {
          constructor(tt, rt, Bt, kt, Nt, gt) {
            super(tt, rt, Bt, `${kt}SaltFlats`, Nt, gt), this.key = "saltFlats", this.floraChances = {
              deadBush: .002,
              bone: 6e-4
            }, this.outcropChance = Ut.saltFlats, this.canyonStrength = 0, this.strataDepth = 6, this.height = void 0, this.treeMinDist = null, this.topsoilBlockType = this.ids.Chalk, this.lowsoilBlockType = this.ids.Sand, this.height = new St.h([{
              amplitude: 1.5,
              frequency: 1 / 120
            }, {
              amplitude: .6,
              frequency: .05
            }], `${kt}SaltFlatsHeight`)
          }
          getGroundHeight(tt, rt) {
            return -8 + this.height.getOctaves(tt, rt)
          }
          soilTop(tt, rt, Bt) {
            const kt = this.noise.patch(tt, Bt);
            return kt > .5 ? this.ids.Sand : kt < -.55 ? this.ids.Clay : this.ids.Chalk
          }
          soilBelow(tt, rt, Bt, kt) {
            return rt >= kt - 2 ? this.ids.Sand : this.ids.Clay
          }
          getStrataBlock(tt, rt, Bt, kt) {
            return this.noise.sinkholes.wallBlock(tt, rt, Bt, kt)
          }
        }
        class dr extends zt {
          constructor(tt, rt, Bt, kt, Nt, gt) {
            super(tt, rt, Bt, `${kt}SurvivorGrove`, Nt, gt), this.key = "survivorGrove", this.floraChances = {
              grass: .12,
              tallGrass: .015,
              deadBush: .004
            }, this.mapleTreeChance = 6, this.deadTreeChance = 1, this.canyonStrength = .3, this.outcropChance = Ut.survivorGrove, this.height = void 0, this.treeMinDist = 9, this.topsoilBlockType = this.ids["Grass Block"], this.height = new St.h([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${kt}SurvivorGroveHeight`)
          }
          getGroundHeight(tt, rt) {
            return -3 + this.height.getOctaves(tt, rt)
          }
          soilTop(tt, rt, Bt) {
            return this.noise.fine(tt, Bt) < -.6 ? this.ids["Dry Grass Block"] : this.ids["Grass Block"]
          }
          getDryBedBlock(tt, rt, Bt) {
            return this.ids.Dirt
          }
        }
        const xr = {
          buildBiomes: function(tt) {
            let {
              vx: rt,
              blockMetadata: Bt,
              worldGenerator: kt,
              seed: St,
              biomeOpts: gt,
              biomeAt: Lt
            } = tt;
            const Yt = [rt, Bt, kt, St, gt, new ot(St, Bt, Lt)],
              Dt = {
                dustFlats: new Nr(...Yt),
                scorchedMesa: new gr(...Yt),
                shatteredHighlands: new Lr(...Yt),
                ruinFields: new Yr(...Yt),
                saltFlats: new Dr(...Yt),
                survivorGrove: new dr(...Yt)
              },
              xt = (0, Nt.k)(Bt);
            return Object.keys(dt).map((tt => ({
              biome: Dt[tt],
              frequency: dt[tt],
              altBiome: null,
              ...xt
            })))
          }
        }
      },
      452: (tt, rt, Bt) => {
        Bt.d(rt, {
          c: () => kt
        });
        class kt {
          constructor(tt, rt) {
            this.keyToValueTable = tt, this.valueToKeyTable = void 0;
            const Bt = {};
            for (const kt in this.keyToValueTable) {
              const tt = this.keyToValueTable[kt];
              if (void 0 !== Bt[tt]) throw new Error(`Duplicate value found in bi-directional table: ${String(tt)}`);
              Bt[tt] = "string" === rt ? kt : Number(kt)
            }
            this.valueToKeyTable = Bt
          }
          get(tt) {
            return this.keyToValueTable[tt]
          }
          reverseGet(tt) {
            return this.valueToKeyTable[tt]
          }
        }
      },
      66009: (tt, rt, Bt) => {
        Bt.d(rt, {
          d: () => St
        });
        var kt = Bt(66017);
        class St {
          constructor(tt, rt, Bt, St) {
            let Nt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new kt.e,
              gt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {
                x: 0,
                y: 0,
                z: 0
              },
              Lt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              Yt = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
            this.name = tt, this.startOffset = rt, this.dimensions = Bt, this.rleChunkStorage = St, this.blockData = Nt, this.pasteOffset = gt, this.lobbyCode = Lt, this.disjoint = Yt
          }
          getRLEChunk(tt, rt, Bt) {
            return this.rleChunkStorage.get(tt, rt, Bt)
          }
          getNumRLEChunks() {
            return this.rleChunkStorage.getNumItems()
          }* getRLECoords() {
            const tt = [0, 0, 0];
            for (const {
                x: rt,
                y: Bt,
                z: kt
              }
              of this.rleChunkStorage) tt[0] = rt, tt[1] = Bt, tt[2] = kt, yield tt
          }
        }
      },
      66017: (tt, rt, Bt) => {
        Bt.d(rt, {
          e: () => kt
        });
        class kt {
          constructor() {
            this.storage = new Map, this.zeroStorage = new Map, this.mutationCountMask = 2147483647, this.mutationCount = 0, this.itemCount = 0, this.hasBoxes = !1
          }
          set(tt, rt, Bt, kt) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const St = 1023 & tt | (1023 & rt) << 10 | (1023 & Bt) << 20;
            let Nt = kt;
            if (Yt(tt) && Yt(rt) && Yt(Bt) || (Nt = new Dt(tt, rt, Bt, kt), this.hasBoxes = !0), Math.abs(tt) < 512 && Math.abs(rt) < 512 && Math.abs(Bt) < 512) {
              const tt = this.unbox(this.zeroStorage.get(St));
              return this.zeroStorage.has(St) || this.itemCount++, this.zeroStorage.set(St, Nt), tt
            }
            const gt = tt >> 10 & 1023 | (rt >> 10 & 1023) << 10 | (Bt >> 10 & 1023) << 20;
            let Lt = this.storage.get(gt);
            Lt || (Lt = new Map, this.storage.set(gt, Lt));
            const dt = this.unbox(Lt.get(St));
            return Lt.has(St) || this.itemCount++, Lt.set(St, Nt), dt
          }
          get(tt, rt, Bt) {
            var kt;
            const St = 1023 & tt | (1023 & rt) << 10 | (1023 & Bt) << 20;
            if (Math.abs(tt) < 512 && Math.abs(rt) < 512 && Math.abs(Bt) < 512) return this.unbox(this.zeroStorage.get(St));
            const Nt = tt >> 10 & 1023 | (rt >> 10 & 1023) << 10 | (Bt >> 10 & 1023) << 20;
            return this.unbox(null === (kt = this.storage.get(Nt)) || void 0 === kt ? void 0 : kt.get(St))
          }
          remove(tt, rt, Bt) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const kt = 1023 & tt | (1023 & rt) << 10 | (1023 & Bt) << 20;
            if (Math.abs(tt) < 512 && Math.abs(rt) < 512 && Math.abs(Bt) < 512) return void(this.zeroStorage.delete(kt) && this.itemCount--);
            const St = tt >> 10 & 1023 | (rt >> 10 & 1023) << 10 | (Bt >> 10 & 1023) << 20,
              Nt = this.storage.get(St);
            Nt && Nt.delete(kt) && this.itemCount--
          }
          removeBy(tt) {
            for (const {
                x: rt,
                y: Bt,
                z: kt,
                val: St
              }
              of this.iterate(!0)) {
              tt(rt, Bt, kt, St) && this.remove(rt, Bt, kt)
            }
          }
          unbox(tt) {
            return this.hasBoxes && xt(tt) ? tt.val : tt
          }* iterate(tt) {
            let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ut;
            const Bt = this.mutationCount;
            for (const kt of rt(this.zeroStorage)) {
              if (!this.zeroStorage.has(kt)) continue;
              const rt = this.zeroStorage.get(kt);
              if (this.hasBoxes && xt(rt) ? yield {
                  x: rt.x,
                  y: rt.y,
                  z: rt.z,
                  val: rt.val
                } : yield {
                  x: St(kt),
                  y: Nt(kt),
                  z: gt(kt),
                  val: rt
                }, !tt && Bt !== this.mutationCount) throw new Mt
            }
            for (const kt of rt(this.storage)) {
              const St = this.storage.get(kt);
              if (St)
                for (const Nt of rt(St)) {
                  if (!St.has(Nt)) continue;
                  const rt = St.get(Nt);
                  if (this.hasBoxes && xt(rt) ? yield {
                      x: rt.x,
                      y: rt.y,
                      z: rt.z,
                      val: rt.val
                    } : yield {
                      x: Lt(kt, Nt, 0),
                      y: Lt(kt, Nt, 10),
                      z: Lt(kt, Nt, 20),
                      val: rt
                    }, !tt && Bt !== this.mutationCount) throw new Mt
                }
            }
          }
          entries() {
            return Array.from(this.iterate(!0))
          }
          iterateUnorderedAllowingMutation() {
            return this.iterate(!0, nt)
          }
          forEachUnordered(tt) {
            this.zeroStorage.forEach(((rt, Bt) => {
              this.hasBoxes && xt(rt) ? tt(rt.x, rt.y, rt.z, rt.val) : tt(St(Bt), Nt(Bt), gt(Bt), rt)
            })), this.storage.forEach(((rt, Bt) => {
              rt.forEach(((rt, kt) => {
                this.hasBoxes && xt(rt) ? tt(rt.x, rt.y, rt.z, rt.val) : tt(Lt(Bt, kt, 0), Lt(Bt, kt, 10), Lt(Bt, kt, 20), rt)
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
            let tt = 0;
            for (const rt of this.storage.values()) tt += rt.size;
            return tt += this.zeroStorage.size, tt
          }
        }

        function St(tt) {
          return tt << 22 >> 22
        }

        function Nt(tt) {
          return tt << 12 >> 22
        }

        function gt(tt) {
          return tt << 2 >> 22
        }

        function Lt(tt, rt, Bt) {
          return ((tt >> Bt & 1023) << 10 | rt >> Bt & 1023) << 12 >> 12
        }

        function Yt(tt) {
          return tt << 12 >> 12 === tt && (0 !== tt || 1 / tt > 0)
        }
        class Dt {
          constructor(tt, rt, Bt, kt) {
            this.x = tt, this.y = rt, this.z = Bt, this.val = kt, dt.add(this)
          }
        }
        const dt = new WeakSet;

        function xt(tt) {
          return "object" === typeof tt && null !== tt && dt.has(tt)
        }

        function nt(tt) {
          return Array.from(tt.keys())
        }

        function Ut(tt) {
          return Array.from(tt.keys()).sort(((tt, rt) => tt - rt))
        }
        class Mt extends Error {
          constructor() {
            super(`${kt.name} has been mutated during iteration`)
          }
        }
      },
      66097: (tt, rt, Bt) => {
        Bt.d(rt, {
          e: () => kt,
          f: () => gt
        });
        class kt {
          constructor(tt, rt, Bt) {
            var kt;
            this.name = tt, this.max = rt, this.oV = Bt, this.head = new Lt(0, null, null), this.size = 0, this.epoch = 0, this.epochStartMs = Date.now(), this.hits = 0, this.misses = 0;
            const St = setInterval((() => {
              this.dropIdleEntriesIfDue(Date.now())
            }), Bt);
            null === (kt = St.unref) || void 0 === kt || kt.call(St)
          }
          setMax(tt) {
            for (this.max = tt; this.size > tt;) this.drop(this.head.prev)
          }
          partition() {
            return new St(this)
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
          recordLookup(tt) {
            if (void 0 !== tt) return this.hits++, tt.epoch = this.epoch, this.head.next !== tt && (Yt(tt), this.linkFirst(tt)), tt.value;
            this.misses++
          }
          add(tt) {
            this.dropIdleEntriesIfDue(Date.now()), tt.epoch = this.epoch, this.linkFirst(tt), this.size++, this.size > this.max && this.drop(this.head.prev)
          }
          replace(tt, rt) {
            Yt(tt), this.size--, this.add(rt)
          }
          dropIdleEntriesIfDue(tt) {
            tt - this.epochStartMs >= this.oV && (this.dropEntriesIdleSince(this.epoch - 1), this.epoch++, this.epochStartMs = tt)
          }
          dropEntriesIdleSince(tt) {
            for (; this.size > 0 && this.head.prev.epoch < tt;) this.drop(this.head.prev)
          }
          drop(tt) {
            Yt(tt), tt.entries.delete(tt.key), this.size--
          }
          linkFirst(tt) {
            const rt = this.head.next;
            tt.prev = this.head, tt.next = rt, rt.prev = tt, this.head.next = tt
          }
        }
        class St {
          constructor(tt) {
            this.partitioner = tt, this.entries = new Map
          }
          get(tt, rt) {
            return this.partitioner.recordLookup(this.entries.get(gt(tt, rt)))
          }
          set(tt, rt, Bt) {
            const kt = gt(tt, rt),
              St = new Lt(kt, Bt, this.entries),
              Nt = this.entries.get(kt);
            this.entries.set(kt, St), void 0 === Nt ? this.partitioner.add(St) : this.partitioner.replace(Nt, St)
          }
        }
        const Nt = 2 ** 25;

        function gt(tt, rt) {
          return tt > -Nt && tt < Nt && rt > -Nt && rt < Nt ? tt * (2 * Nt) + rt : `${tt}|${rt}`
        }
        class Lt {
          constructor(tt, rt, Bt) {
            this.key = tt, this.value = rt, this.entries = Bt, this.prev = this, this.next = this, this.epoch = 0
          }
        }

        function Yt(tt) {
          tt.prev.next = tt.next, tt.next.prev = tt.prev
        }
      },
      66026: (tt, rt, Bt) => {
        function kt(tt) {
          const rt = atob(tt),
            Bt = new Uint8Array(rt.length);
          for (let kt = 0; kt < rt.length; kt++) Bt[kt] = rt.charCodeAt(kt);
          return Bt
        }
        Bt.d(rt, {
          c: () => kt
        })
      },
      66034: (tt, rt, Bt) => {
        Bt.d(rt, {
          b: () => qt,
          d: () => jt,
          e: () => bt,
          h: () => et,
          k: () => Ht,
          l: () => Et,
          m: () => mt,
          o: () => ut,
          p: () => Rt,
          t: () => Gt,
          u: () => zt,
          y: () => yt,
          A: () => Vt,
          D: () => Ft,
          G: () => At,
          J: () => lt,
          K: () => st,
          O: () => Jt,
          P: () => pt,
          T: () => vt,
          W: () => It,
          X: () => ot,
          _: () => Tt,
          cb: () => Ct,
          eb: () => ct
        });
        var kt = Bt(65981),
          St = Bt(467),
          Nt = Bt(66039),
          gt = Bt(65999),
          Lt = Bt(66009),
          Yt = Bt(66017),
          Dt = Bt(66026);

        function dt(tt, rt, Bt) {
          const kt = new Yt.e;
          for (const Nt of Bt) {
            const tt = kt.get(Nt.chunkX, Nt.chunkY, Nt.chunkZ);
            if (!(0, St.D)(tt)) throw new Error(`Duplicate chunk at ${Nt.chunkX}, ${Nt.chunkY}, ${Nt.chunkZ}`);
            kt.set(Nt.chunkX, Nt.chunkY, Nt.chunkZ, Nt.rle)
          }
          return new Lt.d(tt, {
            x: 0,
            y: 0,
            z: 0
          }, rt, kt)
        }
        const xt = {
          treeJungleLarge1: dt("treeJungleLarge1", {
            x: 31,
            y: 33,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Dt.c)("gIACAA==")
          }]),
          treeJungleLarge2: dt("treeJungleLarge2", {
            x: 28,
            y: 35,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Dt.c)("gIACAA==")
          }]),
          treeMapleLarge1: dt("treeMapleLarge1", {
            x: 24,
            y: 27,
            z: 24
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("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")
          }]),
          treeMapleLarge2: dt("treeMapleLarge2", {
            x: 32,
            y: 34,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("iB4AAdIBAgAB0gEdAAHSAQEAAdIBHAAB0gGeBwAB0gEeAATSAQIAAdIBGQAB4w8BAALSAQIAAdIBGQAG0gEeAAHSAeoFAAHSAQIAAeMPAQAC0gEaAAHSAQIAAdIBAQAB0gEZAAHSARkAAdIBBAAB4w8B0gEZAAHSAQQAAdIBEQAB0gEDAAHSARwABdIBGQAB0gEBAAXSARoACNIBGQAB0gEBAAHSAQEAAtIBHAAB0gEBAAHSAY0FAALSAR0AAdIBAgAB0gEYAAHSAQEAAdIBAQAE0gEXAAjSARMAAtIBAgAB0gECAAHSAQQAAtIBEgAB0gEBAAHSAQMAA9IBAwAB0gETAAHSAQoAAdIBDAAD0gECAAHSAQEAAdIBGAAD0gEBAATSARkAAtIBAeMPAdIBAQAD0gEWAAHSAQEAAtIBBQAB4w8YAAHjDwHSAQEAAdIBHwAB0gEBAAHSAaoFAAHSAQIAAdIBAQAB0gEOAAHSAQYAAdIBAwAB0gECAALSAQHjDw0AAdIBBAAC0gEEAAHSAQIAA9IBAQAC0gENAAHSAQQAAeMPAQAB0gEBAAfSARQABNIBAQAC0gEBAAPSAQEAAtIBFAAC0gECAAPSAQEAAdIBAQAB0gEMAAHSAQEAAdIBAeMPAdIBAwAB0gEBAAHSAQMAAdIBEQAB0gECAAHSAQHjDwEAAtIBFgAD0gEBAAHSAQMAAtIBFgAB0gECAALSAQEAAdIBGQAB0gEFAALSAQEAAdIBHAAD0gEdAAHSAR8AAdIB3QQAAdIBAQAB0gEGAAHSAQUAAQkDAAHSAQwAA9IBBAAB0gEBAALSAQMAAdIBAQAB0gEBAAHSAQ4AAtIBBAAB0gEBAAHSAQMAAuMPAQAB0gEB4w8B0gEB4w8MAAHSAQUAAdIBAQAB0gECAAHSAQEABdIBFAAB0gEBAAHSAQMABdIBAgAB4w8UAAHSAQIAAtIBAQAD0gEPAAHjDwcAAdIBBAAC0gEQAALSAQEAAtIBAQAB0gEXAAHjDwEABdIBAQAB0gEYAAHSAQHjDwHSAQEAAtIBAQAC0gEWAAXSAQIAAdIBGgAC0gEfAAHSAQIAAdIBAQAB0gEdAAHSAb0DAAHSAQIAAdIBHQAB0gF9AALSAQEAAdIBBgAC0gEBAAHSAQEAAQkBAAHSAQ0AAdIBAgABCQHSAQQAAtIBAQAB0gEBAAHSAQMAAtIBDgAC0gEGAALSAQIAAtIBAgAB0gENAAHSAQEAAdIBAQAB0gECAAEJAtIBAQAB0gECAAHSAQEAAtIBAQAB0gEMAAHSAQcAAdIBAwAG0gEVAAHSAQQAA9IBAQAB4w8B0gEcAAHjDwLSAQ4AAtIBAeMPAQAB0gEBCQIAAtIBFgAE0gEBAAHSAQEAA9IBFwAB0gEBAAPSAQEAAdIBAQAB0gEWAALSAQEABNIBGQAB0gEBAAXSARkAAdIBAQAC0gEBAAPSARsAAdIBAgAB4w+9AwAC0gEdAAPSAQEAAdIBHAAB0gFgAALSAQMAAQkB0gEBAAHSAQIAAgkDAAHSAQsAAdIBAQkB0gEBCQYABtIBAQABCQEAA9IBCQAB0gEBAAXSAQQABNIBAeMPBAAB4w8B0gEMAAHjDwHSAQEAAtIBAgkD0gEDAAHSAQYAAdIBCwAB0gEFAAHSAQEJBAAC0gEBAAHSAQQAAdIBEQAD0gEDAAPSAREAAtIBAQkDAAHSAQEAAdIBBQAC0gENAAHSAQEAAtIBAgABCQHSAQEAAdIBFgAB0gEB4w8G0gEBAAHSAQEAAdIBFQAC0gECAAPSAQEAAdIBFwAC0gEBAATSARkAAtIBAQAG0gEYAAHSAQEABNIBGwAB4w8BAAHSAQEAAdIBvAMAAdIBAQAD0gEbAAPSAR4AAtIBAeMPSQAB0gERAALSAQIJBAABCQMAAgkB4w8DAAHSAQwAAtIBAQkB0gEBAAHSAQEJBAAB0gEDAALSAQIAAeMPAdIBDgAD0gEBCQMAAdIBAwAC0gECAAHSAQEAAtIBCgAB0gEBAATSAQIAA9IBAgAC0gEB4w8BAAHSAQEABNIBCwAB0gELAAHSAQIAAdIBAgAB4w8C0gERAAHjDwLSAQMAAdIBAgAB0gEBAALSAQ0AAdIBAQkBAAHjDwIAAdIBAeMPAwAB4w8B0gEQAALSAQEABdIBAeMPAQAB0gEVAALSAQMABdIBGgAC0gEB4w8B0gECAAHSARUAAdIBAwAB0gEBAALSARkAAeMPAdIBAeMPAdIBAQAB0gEcAAXSARsABNIBHgAB4w+eAwAB0gEBCQHSAR0AAdIBAQAC0gEbAALSAQEAAdIBHQAB0gEFAAEJHwADCQQAAdIBEQAB0gEBAAEJBwABCQEAAdIBAQAB0gEQAAPSAQEAAdIBAQkHAAHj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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Dt.c)("gIACAA==")
          }]),
          treePalmLarge1: dt("treePalmLarge1", {
            x: 11,
            y: 14,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("xQoAAeYP/gcAA/ADnQgAA/AD2wcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AOdBQAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMbAAHmDwHwAwIAAfYDAgAB8AMB5g8ZAAXwAx0AAfADvAcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AP8BwAD8APdBwAD8AP+BwAB5g+6tQEA")
          }]),
          treePalmLarge2: dt("treePalmLarge2", {
            x: 13,
            y: 16,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("hgsAAeYP/gcAA/ADnQgAA/AD/QcAA/AD2gcAAfADBwAB8AMYAALwAwEAAfADAQAC8APcBAAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDGgAB5g8B8AMDAAH2AwMAAfADAeYPFwAH8AMcAAHwA7sHAAHwAwcAAfADGAAC8AMBAAHwAwEAAvAD+wcAA/AD/QcAA/AD3QcAA/AD/gcAAeYP+aQBAA==")
          }]),
          treePineLarge1: dt("treePineLarge1", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Dt.c)("zUgAA9AB/AcAAdABAagNBNABGwAD0AGdBwAB0AEgAALQARsAAeQPBtABGgAD0AEBCgHQAR0AAtABHgAC0AEfAAHkD7wGAALQAQIKHQAB0AECCgHQARsAAtABAgoC0AEBqA0ZAAHQAQMKAtABGwAC0AEBCgHQAR0AAdABAQoB0AEdAAPQAR4AAeQPnQYAAdABAgoB0AEbAAHQAQHkDwIKAtABGQAD0AECCgPQARkAAtABAwoB0AEcAAPQAR4AAtABHgAB0AEfAAHQAb0GAAHQAQEAAagNAdABGgAD0AEB5A8E0AEaAAHQAQEKA9ABHAAD0AG7BwAG0AEcAAHQAQEAAdABj4cBAA==")
          }]),
          treePineLarge2: dt("treePineLarge2", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Dt.c)("y1AAA9ABvAcAAtABAagNPAABqA0F0AEbAAHkDwLQAZwHAAPQAQHkDx4AAtABGwAG0AEbAAHQAQHkDwHQAQEKAdABHAAD0AH7BgAD0AECCh0AAdABAgoB0AEaAAHkDwLQAQIKAtABGgAB0AEDCgLQARoAAtABAgoB0AEcAAPQAR4AAdABHwAB0AGcBgAB0AEB5A8B0AECCgHQAQGoDRsAAdABAgoB0AEaAAPQAQIKA9ABGQAC0AEDCgHQARoAAdABAwoB0AEcAAHQAQEKAdABHQAB0AEB5A8B0AEdAALQAZwGAAfQARwAAdABHAAC0AEB5A8F0AEZAALQAQEKAdABAeQPAtABGgAB0AEB5A8BCgHQAR0AAtAB2wYAB9ABOgAC0AEB5A8C0AEdAAHQAQHkDwLQAR0AAdAB/QYAA9ABAeQP8ncA")
          }]),
          treeSpectralLarge1: dt("treeSpectralLarge1", {
            x: 37,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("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AuAMAv8MAwAD/wwTAAH/DAEAA+AMBQAC4AwB/wwTAAH/DAEAA+AMBAAF/wwHAAL/DAkAAv8MAuAMAf8MAQAB/wwCAAH/DAHgDAEAAeAMCAAD/wwDAAHgDAQAAf8MAgAB4AwFAAT/DAgABP8MAQAD4AwDAAH/DAEAAf8MAQAB/wwEAAHdDALgDAH/DAcABv8MA+AMAwAB/wwBAAHgDAH/DAEAAeAMBwAB/wwFAALgDAP/DAMAAuAMCAAB/wwLAAH/DAEAAf8MAuAMBQAB/wwXAAHgDAL/DBsAAf8MAgAB/wwB4AwB/wwGAATgDAQAAf8MDgAB4AwBAAH/DAYABOAMBAAB/wwSAAPgDAMABv8MAQAB/wwNAAH/DAHgDAIAA+AMAf8MAgAH/wwBAAH/DMcDAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAC/wwB4AwB/wwUAALgDAH/DAUAAf8MAuAMAv8MEgAE4AwFAAb/DBEAA+AMAQAB/wwFAAHgDAb/DAMAAv8MCAAB/wwD4AwD/wwDAAHgDAMAAf8MAwAC4AwCAAP/DAMAAuAMAgAD4AwBAAHgDAH/DAHgDAQAAf8MBgAC/wwC4AwD/wwB4AwCAATgDAEAAf8MAwAB/wwLAAP/DAEAAuAMBQAD4AwCAAH/DAMAAf8MDgAB4AwD/wwFAAHgDBcAAf8MAeAMAf8MBgAB4AwUAAH/DAHgDAH/DAcAA+AMDAAB/wwIAAHgDAQAAeAMAf8MAQAB3QwD4AwCAAH/DAgAAf8MAwAB/wwIAAPgDAIAAd0MA/8MAQAB/wwIAAH/DAMAAf8MAwAB/wwB4AwB/wwCAALgDAL/DAEABv8MiQUAAuAMFAAC4AwGAAL/DAPgDAEAAf8MDwAD4AwIAAT/DALgDA4AB+AMBAAB/wwBAAL/DAEAAv8MAuAMAf8MAQAC4AwBAAHgDAMABuAMAv8MAQAB/wwBAAH/DAQAAf8MAeAMAwAC4AwBAAbgDAEABuAMAQAB/wwOAAL/DAEAA+AMAQAH4AwDAAH/DBEAAf8MAuAMAf8MBQAB4AwFAAP/DAEAAf8MDQAB/wwGAAPgDAQAA/8MAQAB/wwMAAL/DAUABOAMBAAD/wwBAAH/DAwAAf8MAwAB/wwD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/wwCAAL/DAHgDAH/DAkAAv8MAgAB/wwDAAL/DAEAAf8MAuAMAQAB/wwBAAHgDAEAAeAMAf8MAeAMAf8MCQAD/wwFAAHgDAEAAv8MAQAC4AwB/wwB4AwB/wwCAAHgDAL/DAwAAv8MBAAB/wwB4AwD/wwBAAL/DAEAAf8MAQAD/wwJAAL/DAHdDAYAAf8MAQAB3QwBAALgDAL/DAEAA/8MVgAH4AwaAAXgDPgDAAHgDB8AAuAMIAAB4AwyAAH/DAEAAf8MHwAB4AwdAAH/DAEAAv8MAQAB/wwbAAP/DAHgDAoAAuAMEAAB4AwBAAH/DAgAAv8MBOAMBQAB/wwUAAH/DAEAAf8MBuAMAf8MAgAB/wwSAAn/DAHgDAEAA+AMEgAB/wwBAAL/DAHgDAEAAf8MAeAMAQAC/wwB3QwUAAH/DAMAAd0MAf8MAd0MAf8MAQAB3QwB/wxYAAXgDJAEAAH/DB8AAf8MEgAB/wwMAAH/DBIAAf8MDAAB/wwKAAH/DAcAAf8MCwAB/wwB4AwKAAH/DAcAAf8MCwAB4AwB/wwBAAH/DAgAAf8MBwAB/wwLAAL/DAoAAf8MBwAB/wwOAAH/DAgAAf8MAeAMBgAB/wwNAAH/DAcAAf8MAQAG4AwB/wwB4AwB/wwYAAH/DAfgDBcAAeAMAv8MA+AMAv8MAQAC/wwVAAHgDAH/DAEAA/8MAQAD/wwYAAL/DAHdDAH/DAHgDJkGAAH/DBMAAf8MAQAB4AwJAAH/DBMAAeAMCwAB/wwfAAL/DAMAA+AMAf8MFAAC4AwBAAP/DAbgDAH/DBMAAv8MAQAC4AwD/wwD4AwC/wwUAAv/DBkAA/8MAd0MAf8MAeAMAf8M2gUAAf8MHwAB/wwCAAH/DBMAAf8MCAAB/wwCAAH/DAIAAf8MEAAB/wwIAAH/DAIAAf8MAgAB/wwQAAH/DAcAAf8MAeAMAgAB/wwCAAH/DBAAAf8MAQAD/wwHAAH/DAEAAv8MDwAB/wwC4AwD/wwB4AwBAAH/DAEAAf8MAQAD4AwBAAH/DA8ABv8MAuAMAgAB/wwB4AwB/wwC4AwC/wwRAAH/DAEAAv8MAeAMAf8MAeAMBP8MAeAMAQAB4AwB/wwRAAHdDAL/DAHdDAIAAd0MAf8MAt0MAQAD/wyvBgAB/wwfAAH/DAMAA/8MAwAB/wwVAAH/DAIABf8MAgAB/wwEAAH/DBAAAf8MAQAB4AwF/wwB4AwBAAH/DAIAAf8MAgAB/wwQAAf/DALgDAH/DAHgDAX/DBEAAf8MAQAD/wwC4AwD/wwCAAHdDAH/DAHdDBIABf8MAgAB3QzZBQAB/wwfAAH/DB8AAf8MCwAB/wwTAAH/DAsAAf8MEgAB4AwD/wwJAAH/DBEABv8MCAAB4AwQAAH/DAHgDAX/DALgDAQAAv8MAeAMEAAH/wwF4AwBAAHgDAH/DBEAAd0MBv8MA+AMAf8MBAAB/wwRAAHdDAH/DALdDAL/DAHdDAL/DEgA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Dt.c)("w18AAf8M3wcAAf8MPAAB/wzBBgAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MHQAB4AwBAAH/DL0HAAH/DAHgDAEAAf8MHQAD4AwB/wwbAAX/DPsFAAH/DB8AAf8MYAAB/ww/AAPgDAH/DBsABeAMHAAD4AycBwAB/wwfAALgDAP/DBsABOAMHAAC4AwD/wybBgAB/wwfAAH/DCIAAf8MHAAB/wwB4AwBAAH/DBwAAf8MAQAC/wwcAAHgDAIAAf8MHAAD4AwB/wwcAAHgDAP/DJwFAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MXwAB/wwfAAHgDAH/DB4AAf8MHwAC/wwBAAHgDBwABP8MnAYAAf8MfwAB/wwfAAH/DB8AAf8MAeAMAf8MHQAB/wygDwAB/wwfAAH/DB8AAf8MHwAB/wzeDgAB/ww/AAH/DL8IAAH/DB8AAf8M3wYAAf8MHwAB/wwfAAHgDP8wAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Dt.c)("EgAB/wwfAAH/DN8HAALgDAH/DB0AAeAMAd0M3QcAAf8MA+AMAf8MHAAB/wwB4AwC3QwcAAH/DAHgDB4AAd0MngcAAf8MA+AMAf8MGwAC/wwB4AwB/wwcAAH/DALgDAL/DBsAAf8MnQcAAeAMAQAE4AwB/wwEAAL/DBQAAv8MAuAMBQAB4AwXAAH/DAHgDAL/DAUAAd0MAf8MFQAD/wwB3QwdAAH/DP0GAAH/DAPgDAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAC/wwB4AwBAAHgDAQAAd0MAuAMEwAB4AwD/wwB4AwB/wwFAAL/DBUAAf8MAQAB3QwB/wwGAAH/DBQAAf8MAd0M/QYAAf8MAeAMA/8MAwAD/wwC4AwB/wwB4AwQAAH/DAEABP8MBAAC/wwB4AwC/wwRAAb/DAQABP8MFAAC/wwJAAHdDBQAAv8M/QYAAeAMBf8MBAAC4AwTAAf/DAMAAuAMA/8MEQAH/wwDAAHdDAIAAf8MEwAE/wwB3QwcAAHdDPwGAAH/DALgDAX/DAEAAeAMBP8MAQAC4AwPAAL/DAHgDAX/DAIAAv8MAt0MAf8MEQAB/wwB4AwG/wwKAAH/DA8AAf8MAd0MA/8MCwAB/wwPAAH/DA8AAf8M5gYAAv8MBgAC4AwF/wwB4AwBAAX/DAsAAf8MBQAB/wwBAAHgDAX/DAMAAv8MAd0MDAAB3QwFAAHgDAEABv8MEAAB/wwIAAH/DAHdDAEAAf8MAd0MAf8MGgAB/wz2BgAB/wwHAAH/DALgDAEAA/8MAQAH/wwDAAH/DAQAAv8MAuAMBAAC/wwB4AwB/wwBAAP/DAEAAv8MAd0MA/8MBAAB/wwEAAH/DAHgDAHdDAL/DAIAA/8MAuAMAQAD/wwLAAH/DAQAAv8MBwAB4AwB/wwB3QwBAAH/DAwAAv8MHwAB/wzmBgAB4AwBAAL/DAMAAf8MAuAMAf8MAeAMAgAI/wwJAAL/DALgDAQABP8MAwAH/wwKAAP/DAQAAv8MAeAMAf8MBQAB3QwC/wwEAAL/DALgDAYAAf8MBQAC4AwD/wwMAAPgDA0AAd0MEAAC3QzpBgAC4AwB/wwBAAH/DAEAAeAMAf8MAwAH/wwBAAH/DAsAAeAMAf8MAQAB/wwBAAL/DAHgDAH/DAMABf8MAwAB/wwB4AwB/wwIAAP/DAMAAf8MAd0MAv8MBAAD/wwB3QwB/wwCAALgDAEAAf8MBwAC/wwDAAH/DAIAAt0MCAAB/wwDAAH/DAEAAf8MHwAB/wziBgAB/wwDAAH/DAEAAf8MAQAD/wwDAAH/DAHdDAH/DAEABv8MAQAB4AwGAAL/DAIAAv8MAQAE/wwB4AwB/wwB4AwB/wwDAAb/DAIAAuAMBAAC/wwCAAf/DAHdDAP/DAQACP8MBgAB/wwBAAL/DAkAAf8MCAAB3QwC/wwIAAP/DBMAAv8MCQAB/wwB3QwUAAH/DAHdDMwGAAX/DAEAAv8MAeAMAwAE/wwE4AwBAAH/DAMAAf8MAeAMAf8MBOAMBf8MAuAMAf8MBAAE/wwCAALgDAQAAf8MAQAB/wwC4AwI/wwBAAHdDAH/DAUAAd0MAv8MAQAC4AwB/wwB4AwEAAb/DAIAA/8MCgAD/wwB4AwC/wwGAAX/DBEAAf8MAd0MAeAMAQAC/wwEAAHdDAEAA/8MEwAB3QwIAAL/DBYAAf8MpgYAAf8MAQAE4AwF/wwBAAH/DAEAAf8MBgAF4AwBAAL/DAIAAeAMAf8MBOAMBv8MAQAC4AwGAAH/DAEABeAMBQAE4AwH/wwJAAH/DAEAAf8MAQAE4AwCAAHgDAH/DAPgDAL/DAHdDAH/DAHdDAL/DAoAAf8MAgAC/wwBAAHgDAH/DAMAAv8MAQAB/wwBAAH/DBAAAv8MAQAC/wwB4AwBAAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAF/wwEAAHdDAH/DBUAAv8MAd0MqAYAA+AMBf8MCQAB/wwE4AwBAAH/DAEAAf8MAwAB/wwBAATgDAX/DAkAAeAMBP8MA+AMAf8MAgAC/wwC4AwBAAf/DAkAAd0MBP8MA+AMAgAB/wwCAAH/DAHgDAL/DAHgDAHdDAL/DAHdDAsAAf8MAeAMA/8MA+AMAQAB3QwBAAT/DAHgDAH/DBAAAd0MAQAB/wwBAAP/DAIAAv8MAwAC/wwRAAH/DAHdDAIAAf8MAeAMBAAB/wwC3QwVAAL/DKgGAAH/DAPgDAf/DAcACP8MBgAH/wwBAAP/DAYABv8MAQAC4AwEAAL/DAMABP8MCwAC/wwB3QwB/wwE4AwDAAb/DBIAAf8MBOAMBAAB4AwB/wwBAAHgDAL/DBEAAeAMAf8MAuAMAf8MBAAB/wwB3QwC/wwB3QwSAAL/DAHgDAH/DAcAAd0MFQAC/wwB3QwB/wypBgAB/wwB3QwB/wwBAAX/DAcABP8MAQAB4AwB/wwGAAL/DAUABf8MBgAB/wwB3QwB/wwB4AwCAAHgDAgAAv8MBQAB/wwB3QwB/wwKAAL/DAPgDAYAA/8MEgAC/wwD4AwGAAHgDAH/DBMAAf8MAeAMA/8MBgAC/wwTAAHdDAP/DB4AAv8MqgYAAd0MAgAG/wwIAAHgDAEAAeAMAf8MAeAMAf8MDQAD/wwB3QwB/wwIAAP/DAEAAuAMDgAC/wwLAAL/DAPgDBwAAf8MA+AMHAAD/wweAAHdDAH/DAHdDMwGAAb/DAcAAv8MAgAB/wwQAAL/DAoAAd0MAv8MAQAB/wwB4AwOAAHdDA0AAv8MAuAMHQAC/wwB4AwcAAH/DAHdDAH/DAHgDB4AAv8MzgYAAv8MAd0MCQAB/wwBAAH/DCIAAeAMHgAC4AwdAAL/DAHgDBwAAf8MAQAC/wweAAHdDP8GAAL/DB8AAeAMHQAC/wwB4AwfAAHgDP4GAAH/DB8AAf8MHwAB4AwgAAH/DB4AAv8M3wcAAf8MgD8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Dt.c)("oDgAAf8MHwAB/wwfAAHgDB8AAv8M3gcAAeAMAf8MHgAB4AwB3QyfBwAB/wwfAAH/DB4AAeAMAf8MHgAB/wwB4Ay+BwAB4AwfAAHgDAH/DJ4PAAH/DP8HAAH/DAIAAv8MHAAB/wwB3QzdBwAC/wwBAAH/DAHgDBwAAd0MAeAMAd0M3AcAA+AMAv8MGwAB3QwB/wwB3QwC/wzbBwAE/wwB4AwbAAHdDAL/DAHgDNwHAAL/DAHgDAH/DBwAAf8MAd0MAf8MAd0MHAAB/wwfAAH/DD8AAf8M3wYAAf8MAeAMAv8MHAAB4AwC/wxdAAH/DP8GAAH/DAIAAf8MHAAD/wwdAAHgDAH/DAHdDB0AAeAMHwAB/wwfAAHdDOAGAAH/DB4AAv8MHgAB4AwB/wwfAAH/DB4AAf8MHwAB/wzgBgAB/wweAAL/DB4AAeAMAv8MHQAC/wwfAAH/DB4AAd0MgAcAAf8MPgAC/wweAAH/DL8HAAH/DB8AAf8MAQAB/wweAAH/DP4GAAH/DB8AAf8MHwAB/wwgAAH/DB4AAf8M/z4A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("zgQAAf8MHwAB/wwfAAH/DB8AAeAMHQAC/wwB4AwFAAH/DBcAAv8MAQAB/wwEAAH/DBcAA/8MAgAE/wwYAALgDAEABf8MGQAH/wwBAALgDAEAAf8MAgAC/wwRAAb/DALgDAEAAf8MAeAMFgAB3QwE/wwBAAHgDB0AAd0MAeAMAf8MAeAM9QUAA/8MHQAC4AwB/wwdAAT/DBsAAf8MAeAMAQAB4AwcAAT/DAEAA/8MGQAB4AwB3QwB/wwBAAP/DBwABP8MAgAB4AwdAAH/DAEAAf8MAeAMHgAB3QwB/wzYBAAB/wwcAAH/DAIAAf8MHAAB/wwCAAH/DBwAAf8MAgAB/wwcAAH/DAIAAf8MHAAC/wwB4AwB/wwcAAH/DALgDAL/DBsABv8MGgAB/wwB4AwG/wwXAAHgDAH/DAHdDAEAAf8MAwAC4AwXAAH/DAYAAv8MAeAMHAAD/wwB3QwB4AwfAAH/DB8AAf8MlwYAAuAMHAAC/wwD4AwBAAH/DBoABP8MAuAMGgAB3QwC/wwBAAL/DALgDAH/DBgAAf8MAeAMAwAC4AwB/wwdAAHdDAH/DAHdDAHgDB8AAf8MvgUAAf8MFgAB/wwIAAH/DBYAAf8MCAAB/wwWAAH/DAgAAf8MFgAB/wwBAAHgDAL/DAQAAf8MFgAB/wwB4AwB/wwBAAL/DAMAAf8MFwAB/wwC4AwB/wwB4AwC/wwBAAH/DBgAAf8MAeAMAf8MAQAB4AwD/wwZAAHdDAIAAd0MAf8MAd0MqtkBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Dt.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Dt.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Dt.c)("gIACAA==")
          }]),
          treeSpectralLarge2: dt("treeSpectralLarge2", {
            x: 34,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Dt.c)("4EcAAf8MwR4AAf8MHwAB/wwfAAH/DB8AAf8MHQAB/wwBAAH/DP0GAAL/DB4AAv8MHgAC/wweAALgDAH/DB0AAf8MHwAB4AwBAAH/DB0AAf8MAQAB/wyABgAB/wwcAAL/DAEAAf8MHAAE/wwcAAT/DBwABP8MHAAC/wwB4AwB/wwcAAPgDAH/DBwAA/8MHQAC/wyeBgAC/wweAAP/DB0AA/8MHQAD/wwdAAL/DB4AAeAMAv8MHQAB/wwCAAH/DBwAAf8MwAUAAf8MHwAB/wwfAAH/DB4AAv8MHgAD/wwdAAP/DB0AA/8MHQAC/wweAAP/DB0AAv8MHgAD/wz/BQAB/wwfAAL/DBwABP8MHAAC/wwB3QwdAAL/DB4AAv8MHgAB/wwfAAHgDAH/DB4AAv8MoAYAAuAMHAAD/wwdAAL/DB4AAf8MAd0MHgAB/wwfAAH/DB8AAf8MHwAB/wyBBgAB/wwfAAL/DBwAA+AMHgAB4AweAAH/DL8HAAH/DAEAAf8MHQAC/wy+WQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Dt.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Dt.c)("gEAAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DL8HAAHgDB8AAeAMHwAB4AwfAAH/DP8GAAHgDB8AAuAMHgAB4AwfAAL/DB4AAf8M4AYAAf8MHwAB/wweAAHgDAH/DB4AAv8MHgAB/wwB3QzeBwAB/wwfAAH/DN8WAAL/DP4HAAHdDAH/DP4HAAH/DP93AA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("7wMAAf8MHwAB/wwfAAH/DB8AAf8MHAAB4AwCAAH/DBsAAf8MAuAMAv8MHAAB/wwC4AwcAAT/DAHgDBsABP8MHQAD3QydBgAB/wwfAAH/DB8AAf8MHwAB/wwgAAH/DEAAAf8MHQAD/wzx8QEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Dt.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Dt.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Dt.c)("gIACAA==")
          }])
        };

        function nt(tt, rt, Bt) {
          const kt = new Yt.e;
          for (const Nt of Bt) {
            const tt = kt.get(Nt.chunkX, Nt.chunkY, Nt.chunkZ);
            if (!(0, St.D)(tt)) throw new Error(`Duplicate chunk at ${Nt.chunkX}, ${Nt.chunkY}, ${Nt.chunkZ}`);
            kt.set(Nt.chunkX, Nt.chunkY, Nt.chunkZ, Nt.rle)
          }
          return new Lt.d(tt, {
            x: 0,
            y: 0,
            z: 0
          }, rt, kt)
        }
        const Ut = {
          rockJungleLarge1: nt("rockJungleLarge1", {
            x: 30,
            y: 19,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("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")
          }]),
          rockJungleLarge2: nt("rockJungleLarge2", {
            x: 29,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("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")
          }]),
          rockJungleLarge3: nt("rockJungleLarge3", {
            x: 29,
            y: 22,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("iwkAAWcdAAVnAgABZxMAAWcDAAtnEQAFZwEAA2cBAAVnEgADZwcAA2f5BQAIAhgAAaMPAQIBow8DAgKjDxgAAQ4Bow8BAAOjDxoAAQ4EAAEOGQABZwEOAWcDAAEOGAAFZwEAAWcBDgFnAQABZwMAAWcOAAFnAgAPZwwABWcBAANnAQAFZwEAA2cNAAVnAQAIZxMAA2cDAANn2AUADRwCAhEABwIFHAICAaMPEQANAgGjDxIAB6MPBQIBow8TAAEOBAABZwEABaMPFAABDgIABWcCAAFnBAABZw8AAWcBDgFnAQAPZwwABWcBAANnAQAKZwwABWcBAAhnAgADZw4AA2cCAAVnHAADZ7cFABAcAgIOAAcCCBwCAgGjDw4ACAIGHAICAaMPDwAHow8CAgMcAwIBow8BDhEAAZYBAQABZwIAAaMPBgIBow8BAAEOEwAEZwGjDwMCAqMPAQABZwEOAWcPAAFnAwADZwEAA6MPB2cMAAVnAgABZwEOAWcBAANnAQAFZwwABWcBAAVnBQADZw4AA2cCAAVnHAADZ7YFAAYcAQILHAECDQAHAgscAQINAAYCAQYBAgkcAQIBow8NAAajDwF+AQIIHAICFQABow8BAgYcAgIBow8WAAMCARwEAgGjDwFnDgABZwMAAWcDAAGjDwYCAaMPBGcMAAVnAwABZwKjDwECA6MPBWcNAANnAgAFZwGjDwGWAQMAA2cTAAVnHAADZ7UFAAUcAwIMHAECCwAIAgscAQIBow8LAAUCAwYKHAICDAAFow8DfgECCRwBAgGjDw4AA5YBAwABAgkcAaMPFQABow8HHAICAgABZwkAAWcDAAFnBgABAgUcAwIDZwkABWcEAAFnAQAHAgKjDwJnCwADZwUAAmcBow8FAgGjDwEAAZYBFgACZwWjDx8AAZYBAQABZwMAAWcbAAVnHAADZxIAAWcDAAFnGwAFZxwAA2eWBAADHAUCDBwBAgsACAILHAECAaMPCwADAgUGCxwBAgwAA6MPBX4KHAECAaMPFAAKHAECAWcDAAFnEAAJHAECAaMPBWcIAAFnBwABAggcAQICAANnBwAFZwUAAgIFHAICAaMPDAAFZwUACQIOAANnBgACow8FAgKjDxkABaMPAwABZxkAAZYBAwAFZxsABWcTAAFnCAADZxIABWcbAAVnHAADZ/YDAAMcBQIMHAECCwAIAgwcAaMPCwADAgUGCxwBAgwAA6MPBX4LHAECDAABDgcACxwBow8BAAFnCgABDgcAChwBAgVnBwABZwEOAWcGAAocAQIFZwYABWcFAAkcAQIBow8BAANnBwAFZwUAAQIHHAICAQ4MAANnBgAJAgGjDwEOFQABow8HAgGjDwFnAQ4BZxQAAQ4How8FZxMAAQ4GAAGWAQVnEgABZwEOAWcHAANnEgAFZxsABWccAANnAgABZwMAAWcbAAVnHAADZ7ADAAECAhwFAgwcAgIKAAgCDBwCow8KAAGjDwICBgYLHAEAAQ4LAAKjDwZ+ChwBAgEAAQ4TAAocAQIBZwEOAWcRAAscAaMPBGcIAAFnBwAKHAECBWcGAAVnBQAKHAECAQADZwcABWcFAAECCBwBAgGjDwwAA2cGAAICBRwDAhYAAaMPCAIBow8BZxUAAZYBAaMPBQICow8EZxUABaMPAQAFZxMAAWcIAANnEgAFZxsABWccAANnBAABZx0ABWcbAAVnHAADZ5ADAAECAhwFAgwcAgIKAAgCDBwBAgGjDwoAAaMPAgIHBgocAaMPDAACow8HfgocDgABlgEHAAkcAQIBAAFnCAABZwMAAWcGAAocAQIEZwYABWcFAAscAaMPBGcGAAVnBQAKHAECAQADZwgAA2cGAAocAQIVAAECBxwCAgGjDxUAAgIFHAMCAgABZxMAAaMPBwICow8DZxQAAaMPBQIBow8BAANnEgABZwMABaMPFwAFZwMAAQ4YAANnBAABDh4AAWcBDgFnHAAFZxsABWccAANnkAMAAQIBHAYCDRwBAgoACAINHAGjDwoAAaMPAQIIBgocAQILAAGWAQGjDwh+A7oNASgGHAECDAABlgEIAAO6DQEoBhwBow8CAAFnCAABZwkAChwEZwYABWcHAAkcAQIDZwcABWcFAAocAgILAANnBgAKHAECAaMPFAAJHAECAaMPFQABAgccAgIWAAQCARwEAgGjDxYAAaMPBwIBow8YAAOjDwECA6MPGQABlgECAAGjDx8AAZYBIQABZx0ABWcbAAVnHAADZ5ADAAECARwGAg4cCgAIAg4cCgABow8BAggGCxwBAgoAAQ4Bow8IfgO6DQEoBhwCAgoAAQ4GAAF+AgADug0BKAYcAQIBow8JAAFnAQ4BZwUAAX4CAAO6DQccAaMPCQAFZwQAAX4CAAocCgAFZwQAAX4LHAECCwADZwUAAn4JHAICFAAJHAICAaMPFAABAgccAgIBow8BlgEUAAMCAxwDAgGjDxYAAaMPBwIBow8YAAKjDwMCAqMPGwADow8+AAFnAwABZxsABWccAANnsAMAAQIBHAYCDhwKAAgCDhwKAAGjDwECCAYMHAsAAaMPCH4Dug0BKAccAQIRAAF+AgADug0BKAccAQIKAAFnBgABfgIAA7oNBxwBAgGjDwgABWcEAAF+AgAKHAECAZYBCAAFZwQAAX4LHAECAaMPCgADZwUAAn4JHAICFAAJHAICAaMPAwABZxAAAQIHHAICAaMPBWcQAAICBRwCAgGjDwIAA2cRAAGjDwcCAaMPFwABlgEBow8FAgGjDxoABaMPGwABlgECAAGWAZIEAAECAhwFAg4cCgAIAg4cCgABow8CAgcGDBwLAAKjDwd+A7oNASgIHBEAAX4CAAO6DQEoBxwBAggAAWcDAAFnBAABfgIAA7oNBxwCAggABWcEAAF+AgAJHAICAaMPCQADZwUAAX4KHAICAaMPEgACfgkcAQIBow8UAAgcAgIBow8CAAFnEgABAgccAgIBAAVnEAADAgMcAgICow8BAAVnEAABow8HAgQAA2cSAAKjDwMCAqMPGwADow8eAAGWAZMEAAECAhwFAg4cCgAIAg4cCgABow8CAgcGDBwLAAKjDwd+A7oNASgIHAgAAWcDAAFnBwADug0BKAccAQIIAAVnBwAJHAMCCQADZwYAChwDAgGjDxIAChwBAgKjDwEOEgAKHAGjDwIAAQ4SAAgcAgICAAFnAQ4BZxEAAQIHHAICAQAFZxAABAIBHAMCAqMPAQAFZxAAAaMPBwIEAANnEgADow8BAgOjDxYAAWcDAAFnAQABow8ZAAVnHAADZ/YDAAECAxwEAg4cCgABow8HAg4cCgABlgEDAgYGDBwLAAOjDwZ+CxwBAgoAAWcJAAocAgIIAAVnBgAJHAMCAaMPCAAFZwUAChwCAgGjDwGWAQkAA2cGAAocAqMPFAAJHAECFgABAgccAgIDAAFnEgACAgUcAgIBow8BAAVnEAABow8HAgGjDwIABWcQAAGWAQGjDwUCAaMPBAADZxMABaMPGQABZwUAAWcDAAFnEwAFZwMABWcTAAVnBAADZxUAA2fWAwACAgIcBAIOHAoAAaMPBwIOHAoAAQ4Bow8CAgUGDBwBAgoAAQ4BAAKjDwV+CxwCAgkAAWcBDgFnAQABlgEFAAocAgIBow8IAAVnBQAKHAICAaMPCQAFZwUAChwBAgGjDwsAA2cGAAkcAQIBow8VAAkcAQIBlgEVAAICBRwCAgGjDwEAAWcDAAFnEAAJAgIABWcQAAKjDwUCAqMPAwADZxEAAQ4BAAWjDxkAAQ4eAAFnAQ4BZwYAAWcVAAVnAwAFZxMABWcDAAVnFAADZwUAA2fQAwADHAMCDhwMAAYCDRwBAgwAAwIDBgwcAgIMAAOjDwN+DBwBAgGjDwoAAWcHAAscAQIBow8BlgEIAAVnBQAKHAICCgAFZwMAAWcBAAocAQIBow8LAAhnAQAJHAECAaMPEAADZwIAAQIIHAECFgAJAgGjDxYAAaMPCAIYAAijDxwAAZYBAgABDh8AAQ4XAAFnBgABZwEOAWcUAAVnAwAFZxMABWcDAAVnFAADZwUAA2fQAwABAhIcAQIMAAGjDwQCDRwCAg0ABQIMHAECAaMPDQAEow8BAgscAQIBow8JAAFnAwABZwIAAZYBAQABow8KHAICCgAFZwUAChwBAgGjDwsAA2cCAAFnAwAJHAECAaMPAgABZwwABWcBAAICBxwBAgRnDAAFZwEACQIBow8DZw4ABGcBAAKjDwcCFQAEZwejDxYAA2cBAAGWAVoAAWcDAAFnBQABZxUABWcDAAVnFAADZwQABWccAANn0QMAAQIQHAICDQABow8CAgwcAwIBow8NAAGWAQMCCxwCAgGjDwGWAQ4AAqMPAgIJHAECAqMPEAABDgEAAaMPAgIIHAECEgABDgIAAaMPAQIIHAGjDxEAAWcBDgFnAgABow8BAgYcAQICAAFnDgAFZwIACAIFZwwABWcCAAGjDwYCAaMPBWcNAANnAgABZwEABqMPAWcBAANnEQAFZwEABWcVAAVnAgADZxcAA2dEAAFnAwABZxsABWccAANn8gMAAQIPHAECDwABow8BAgwcAgIBow8QAAICChwDAhEAAaMPAgIJHAECAqMPEQABlgEBow8CAgccAQIBow8BAAEOEwABow8EAgQcAQICAAEOEAABZwMAAaMPBwIBow8BAAFnAQ4BZw0ABWcBAAEOA6MPBAIBAAVnDAAFZwEAAQ4DAASjDwEABWcNAANnAQABZwEOAWcEAAFnAwADZxEABWcBAAVnFQAFZwEABWcWAANnAwADZ/UEAAICCxwCAhEAAaMPAgIJHAICAaMPEgABow8CAgccAgIBow8UAAGjDwMCBBwCAgGjDwGWARQAAWcBow8HAgGjDxYAAmcCow8EAgGjDxIAAWcDAAFnAQADZwSjDwQAAWcOAAVnBAABlgECAAEOAgAFZw0AA2cIAAEOAgAFZxIAAWcEAAFnAQ4BZwIAA2cRAAVnAQAFZxUABWcBAAVnFgADZwMAA2f3BAACAgccAgIVAAGjDwICBRwCAgGjDxYAAaMPBwIBow8YAAGjDwUCAaMPGQABZwWjDxgABWcCAAGWARgABWcFAAFnAwABZxIAA2cGAAVnHAADZxEAAWcDAAFnAwABZxcABWcBAAVnFgADZwIABWccAANn+QQABwIZAAKjDwMCAqMPGQABDgEAA6MPGwABDgIAAZYBGwABZwEOAWccAAVnGwAFZxwAA2dBAAFnAwABZxsABWccAANnmQYAAWcdAAVnGwAFZxwAA2ecBwABZwMAAWcbAAVnHAADZ7IuAA==")
          }]),
          rockJungleLarge4: nt("rockJungleLarge4", {
            x: 29,
            y: 24,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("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")
          }]),
          rockJungleLarge5: nt("rockJungleLarge5", {
            x: 32,
            y: 25,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Dt.c)("gIACAA==")
          }]),
          rockJungleLarge6: nt("rockJungleLarge6", {
            x: 30,
            y: 28,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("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")
          }]),
          rockSnowLarge1: nt("rockSnowLarge1", {
            x: 36,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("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AR0LHBQAAR0KHAEdFAAB3QwBHQkcAdUMFQACHQHVDAccAd0MFQAB3QwDHQYcFwAC3QwBHQYcGQAB3QwFHAEdGgABHQQcAdUMGgACHQIcAdUMAd0MGgAB3QwBHQEcAdUMAR0SABMcBh0GHAEAExwE3QwCHQYcAQATHAQAAt0MBhwBAAEdERwBHQYABhwBAAEdERwBHQYABhwBAAHdDBEcAd0MBgAGHAIAERwHAAYcAgARHAcABhwCABEcBwABHQUcAgABHQ8cAdUMBwABHQUcAgABHQ8cAR0HAAHdDAUcAgAB3QwPHAHdDAgABRwDAA8cCQAFHAMADxwJAAUcAwAPHAkAAR0EHAMAAdUMDRwBHQkAAdUMBBwDAAEdDRwBHQkAAd0MBBwDAAHdDA0cAd0MCgADHAHVDAQADRwLAAIcAh0EAA0cCwACHAEdAd0MBAABHQwcCwABHAEdAd0MBQABHQwcCwACHQYAAd0MDBwLAAEdAd0MBwAMHAsAAd0MCAABHQocAR0UAAEdChwBHRQAAd0MAR0JHAHdDBUAAdUMCRwWAAHdDAEdBxwBHRcAAh0GHAEdFwAB3QwBHQYcAd0MGAAB3QwB1QwEHAEdEgATHAMdAdUMAh0GHAEAExwF3QwB1QwGHAEAExwFAAHdDAYcAQATHAYABhwBAAEdERwBHQYABhwBAAHVDBEcAR0GAAYcAQAB3QwRHAHdDAYABhwCABEcBwABHQUcAgARHAcAAR0FHAIAERwHAAHdDAUcAgARHAgABRwCAAEdDxwB1QwIAAUcAgAB1QwPHAEdCAAFHAIAAd0MDxwB3QwIAAUcAwAPHAkAAdUMAxwBHQMADxwJAAEdAxwBHQMAAR0NHAHVDAkAAd0MAxwB3QwDAAEdDRwB1QwKAAMcBAAB3QwNHAHdDAoAAdUMARwB1QwFAA0cCwABHQHVDAEdBQANHAsAAd0MAR0B3QwFAAEdDBwMAAHdDAYAAR0MHBMAAd0MDBwUAAscAR0UAAEdChwBHRQAAR0KHAHdDBQAAd0MAR0JHBYAAR0IHAHVDBYAAd0MAdUMBxwBHRcAAdUMBhwBHQHdDBcAAd0MBhwBHRIAExwB3QwBHQLVDAIdBhwBABMcAQAE3QwBHQYcAQATHAUAAd0MAR0FHAEAExwGAAEdBRwBABMcBgAB3QwFHAEAAR0RHAEdBwAFHAEAAR0RHAEdBwAFHAEAAd0MERwB3QwHAAUcAgARHAgABRwCABEcCAAFHAIAAR0QHAgAAR0DHAEdAgABHQ8cAR0IAAEdAxwBHQIAAd0MDxwBHQgAAd0MAxwB3QwDAA8cAd0MCQADHAQADxwKAAHVDAEcAR0EAA8cCgABHQEcAdUMBAAPHAoAAd0MAdUMAd0MBAABHQ0cAR0LAAEdBQABHQ0cAR0LAAHdDAUAAd0MDRwB3QwSAA0cEwANHBMAAR0LHAEdEwABHQscAR0TAAHdDAEdChwB3QwUAAEdChwVAAHdDAocFgABHQkcFgABHQgcAR0WAAHdDAgcAR0XAAccAR0B3QwXAAHVDAYcAR0SABMcAR0B3QwCHQHVDAEdBhwBABMcAd0MAQAE3QwBHQUcAQATHAYAAh0DHAEdAQATHAYAAd0MAR0DHAEdAQABHREcAR0HAAHdDAMcAd0MAQAB1QwRHAEdCAADHAIAAd0MERwB3QwIAAMcAwARHAkAAR0BHAEdAwARHAkAAx0DAAEdEBwJAAHdDAEdAd0MAwABHRAcCgAB3QwEAAHdDA8cAR0QAA8cAR0QAA8cAd0MEAAPHBEADxwRAAEdDRwB1QwRAAEdDRwB1QwRAAHdDA0cAd0MEgABHQwcEwABHQwcEwAB3QwLHAEdFAALHAEdFAAB1QwKHAHdDBQAAdUMChwVAAHdDAEdCBwBHRYAAR0IHAHVDBYAAd0MCBwB3QwXAAgcGAAHHAEdGAABHQYcAR0YAAEdBRwBHQHdDBIAAR0SHAcdBRwBAAHdDBIcAh0E3QwFHQEcAgASHALdDAQAAd0MAx0B1QwBHQIAERwB1QwHAATdDAEdAgARHAEdCwAB3QwCABEcAd0MDgARHA8AERwPAAEdEBwPAAEdDxwBHQ8AAd0MDxwBHRAADxwB3QwQAAEdDhwRAAEdDhwRAAHdDA4cEgANHAEdEgANHAEdEgAB1QwMHAHdDBIAAR0MHBMAAd0MDBwUAAscAR0UAAscAR0UAAIdCRwB3QwUAAIdCRwVAALdDAgcAR0XAAgcAR0XAAEdBxwB3QwXAAEdBxwYAAHdDAYcAR0ZAAYcAR0ZAAUcAR0B3QwZAAEdBBwBHRMAAd0MFBwFHQHVDAQcAgAUHAXdDAEdBBwCABIcAR0B1QwFAAHdDAEdAxwCABIcAR0B1QwGAAEdAxwCABIcAt0MBgAB3QwDHAIAAR0RHAkAAxwCAAHVDBEcCQADHAIAAd0MERwJAAMcAwAPHAHVDAEcCQABHQIcAwABHQ4cAdUMARwJAAEdAhwDAAEdDhwB3QwBHAkAAd0MAh0DAAHdDA4cAQABHQoAAh0EAA4cAQAB1QwKAALdDAQADRwB1QwBAAHdDBAAAR0MHAEdEgABHQwcAd0MEgAB3QwMHBQADBwUAAscAR0UAAMdCBwBHRQAAx0IHAHdDBQAA90MCBwYAAccAR0YAAccAR0YAAEdBhwB3QwYAAEdBhwZAAHdDAUcAR0aAAUcAR0aAAQcAdUMAd0MGgAEHAHVDBsAAR0CHAEdAd0MGwABHQEcAh0VABQcAdUMBR0EHAIAFBwBHQXdDAQcAgAUHAHdDAUABBwCAAEdEhwBHQYABBwCAAEdEhwB1QwGAAQcAgAB3QwBHQ4cAR0CHAHdDAYABBwDAAEdDhwBHQIcBwABHQMcAwAB3QwOHAHdDAIcBwABHQMcBAAOHAEAAhwHAAHdDAMcBAABHQ0cAQACHAgAAxwEAAIdDBwBAAEcAR0IAAEdARwBHQQAAd0MAdUMCxwBHQEAARwBHQgAAR0BHAHVDAUAAd0MCxwBHQEAARwB3QwIAAHdDAHVDAHdDAYACxwB3QwBAAEcCgABHQcACxwCAAEcCgAB3QwHAAscAgABHBIAChwBHQIAAdUMEgABHQkcAdUMAgABHRIAAh0IHAHdDAIAAd0MEgAB3QwB1QwBHQccFwAB3QwBHQYcAdUMGAAB3QwBHQUcAR0ZAAEdBRwB3QwZAAHdDAQcAR0bAAQcAR0bAAMcAR0B3QwbAAEdAhwB1QwcAAEdARwBHQHdDBwAAd0MARwBHR4AAR0B3QweAAEdHwAB3QwWAAHVDBQcBB0B1QwEHAIAAR0THAIdBN0MBBwCAAHdDBMcAR0B3QwEAAQcAwATHAHdDAUABBwDAAEdEhwGAAQcAwABHRIcBgAEHAMAAd0MEhwGAAQcBAAB1QwMHAEdAxwB1QwGAAEdAxwEAAEdDBwB1QwDHAHVDAYAAR0DHAQAAd0MAR0LHAHdDAMcAd0MBgAB3QwDHAUAAR0LHAEAAxwIAAMcBQAB3QwLHAEAAxwIAAMcBgABHQkcAR0BAAMcCAABHQEcAdUMBgACHQgcAR0BAAMcCAABHQEcAR0GAAHdDAHVDAgcAd0MAQACHAEdCAAB3QwBHQHdDAcAAd0MCBwCAAIcAR0JAAEdCQAHHAEdAgACHAHdDAkAAd0MCQABHQYcAR0CAAIcFAAB1QwBHQUcAd0MAgACHBQAAd0MAh0EHAMAARwBHRUAAd0MAR0DHAEdAwABHAEdFgAB3QwDHAEdAwABHAHdDBcAAx0B3QwDAAEcGAABHQLVDAQAAR0YAAPdDAQAAR0fAAHdDM8BAAHdDBUcAdUMAx0EHAMAAR0SHAEdAdUMAR0C3QwBHQQcAwABHRIcAh0B3QwCAAHdDAQcAwAB3QwNHAEdBBwC3QwEAAQcBAABHQwcAR0EHAYABBwEAAHVDAwcAd0MBBwGAAEdAxwEAAHdDAwcAQAEHAYAAR0DHAUAAR0LHAEABBwGAAHdDAMcBQABHQocAR0BAAMcAR0HAAMcBQAB3QwKHAEdAQADHAEdBwADHAYAAR0JHAHdDAEAAxwB3QwHAAHVDAEcAR0GAAHVDAkcAgADHAgAAR0BHAEdBgAB3QwBHQccAR0CAAMcCAAB3QwBHQHdDAcAAR0HHAEdAgADHAkAAR0IAAHdDAccAd0MAgADHAkAAd0MCQABHQYcAwADHBMAAR0FHAHVDAMAAhwB1QwTAAHdDAHVDAQcAR0DAAIcAdUMFAABHQHVDAIcAR0B3QwDAAIcAd0MFAAB3QwB1QwCHAEdBAACHBYAAd0MAh0B3QwEAAEcAR0XAAIdBQABHAEdFwAC3QwFAAEcAd0MHgABHR8AAR0fAAHdDNABAAHdDBUcBB0DHAQAAR0SHAIdAt0MAh0DHAQAAR0RHAMdAgAC3QwDHAQAAd0MCxwB1QwFHAEdAt0MBAADHAUAAR0KHAEdBRwB3QwGAAMcBQABHQocAd0MBRwHAAEdAhwFAAHdDAocAQAFHAcAAR0BHAEdBgAJHAIdBRwHAAHdDAIdBgABHQgcAh0EHAEdCAABHQHdDAYAAR0IHALdDAQcAR0IAAHdDAcAAd0MAR0HHAIABBwB3QwRAAEdBhwBHQIABBwSAAHdDAEdBRwBHQIABBwTAAEdBBwB1QwB3QwCAAQcEwAB3QwB1QwDHAEdAwADHAEdFAABHQIcAR0B3QwDAAMcAR0UAAHdDAMdBAADHAHdDBUAAh0B3QwEAAMcFgAC3QwFAAMcHQACHAEdHQABHQHVDAEdHQACHQHdDB0AAt0MsgIAFxwCAAIcBQAXHAIAAR0BHAUAAR0WHAIAAh0FAAEdFRwBHQIAAd0MAR0FAAHdDBUcAR0DAAHdDAYAAdUMFBwB3QwKAAEdDxwB1QwDHAEdCwAB3QwBHQYcAh0FHAHVDAEdAhwCHQwAAR0FHAEdAdUMAR0FHAEdAd0MAtUMAR0B3QwMAAHdDAEdAxwC1QwC3QwFHAHdDAEAAh0B3QwOAAEdAxwBHQHdDAIABBwBHQIAAt0MDwAB3QwB1QwCHQHdDAMAAR0DHAEdFAADHQQAAR0DHAHdDBQAA90MBAAB3QwDHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MswMAAR0OHAEABxwB1QwCHAYAAd0MFhwB3QwCHAcAAR0VHAEAAhwHAAHVDAEdExwBHQEAAh0HAAHdDAIdARwEHQ0cAR0BAAIdCAAB3QwDHQLVDAIdDBwB3QwBAALdDAkAAd0MAR0E3QwBHQwcDgAB3QwEAAHdDAEdBBwB1QwGHBQAAR0C1QwEHQUcFAAB3QwBHQLVDAEdAd0MAdUMBRwVAATdDAEAAd0MBRwbAAUcGwAB1QwEHBsAAR0EHBsAAd0MBBwcAAQcHAAEHBwAAR0CHAEdHAABHQIcAR0cAAHdDAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AARwfAAEcHwABHR8AAR0fAAHdDKsBAAEdGRwGAAEdGRwGAAHdDAHVDBgcBwADHRMcAR0CHAcAAd0MAx0B1QwCHQ8cAdUMAhwIAALdDAEdAtUMAR0B1QwOHAHdDAIcCgAE3QwBHQHVDAwcAR0BAAIcDgAB3QwB1QwMHAEdAQABHQEcDwAB3QwEHAIdAdUMBRwB3QwBAAEdARwQAAEdAxwDHQUcAgAB3QwBHRAAAR0DHAPdDAUcAwAB1QwQAAHdDAMcAwAFHAMAAd0MEQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwBHQHdDAMABRwWAAEdBAAFHBYAAd0MBAAFHBsAAR0EHBsAAdUMBBwbAAHdDAQcHAAEHBwABBwcAAEdAhwB1QwcAAEdAhwBHRwAAd0MAR0BHAHdDB0AAR0BHB4AAd0MARwfAAEdHwABHR8AAd0MSAAB3QwcHAQAHBwEAAQcAR0XHAQABBwCHRYcBAADHAEdAd0MAdUMAR0VHAQAAR0BHALVDAEAAd0MAdUMEhwBHQIcBAABHQEcAR0B3QwCAAHdDAMcAdUMAR0NHAEdAhwEAAHdDAEdAd0MBAABHQEcAdUMAh0FHAEdBhwBHQHdDAIcBQAB1QwFAAEdARwB1QwC3QwFHAEdBhwBHQEAAhwFAAHdDAUAAd0MAR0B3QwCAAUcAd0MBhwB3QwBAAHVDAEcDAABHQMABRwBAAEdBRwCAALVDAwAAd0MAwAFHAEAAR0FHAIAAd0MAR0QAAEdAxwBHQEAAd0MBRwDAAHdDBAAAR0DHAEdAgAFHBQAAd0MAxwB3QwCAAUcFQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwB1QwB3QwDAAUcFgABHQQABRwWAAHdDAQAAR0DHAHVDBsAAdUMAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MiQEAHRwDAB0cAwAFHAIdFhwDAAUcAdUMAR0THAHVDAIcAwAFHALdDAEdEhwB1QwCHAMAAR0DHAEdAgABHRIcAd0MAhwDAAEdAxwBHQIAAd0MAxwCHQUcAR0GHAHVDAEAAhwDAAHdDAMcAd0MAwADHALVDAUcAR0GHAHVDAEAAR0BHAQAAxwEAAMcAt0MBRwB3QwBHQUcAd0MAQABHQEcBAADHAQAAR0BHAEdAgAFHAEAAR0FHAIAAd0MAdUMBAAB1QwBHAEdBAADHQIABRwBAAHdDAUcAwABHQQAAR0BHAEdBAAB3QwBHQHdDAIABRwCAAUcAwAB3QwEAAHdDAEdAd0MBQAB3QwDAAUcAgAFHAkAAR0KAAEdAxwB1QwCAAUcCQAB3QwKAAEdAxwBHQIABRwUAAHdDAMcAd0MAgAFHBUAAxwDAAUcFQABHQEcAdUMAwABHQMcAR0VAAMdAwAB1QwDHAHVDBUAAd0MAR0B3QwDAAHdDAMcAd0MFgAB3QwFAAMcHQADHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MqQEAHRwDAB0cAwAFHAEdAdUMFhwDAAUcAdUMAR0THAIdARwDAAUcAt0MAR0DHAEdDRwEHQMABRwCAAEdAxwBHQYcAh0FHAEdAt0MAdUMAwAFHAIAAd0MAxwB3QwBHQUcAh0FHAHdDAIAAd0MAwABHQMcAR0DAAMcAQABHQUcAt0MBRwHAAHVDAMcAdUMAwABHQEcAR0BAAHdDAUcAgAFHAcAAd0MAxwB3QwDAAMdAgAFHAIABRwIAAMcBAAB3QwB1QwB3QwCAAUcAgAFHAgAAxwFAAHdDAMABRwCAAQcAR0IAAEdAhwJAAEdAxwB1QwCAAEdAxwB1QwIAAHVDAIcCQAB1QwDHAHVDAIAAR0DHAHdDAgAAd0MARwBHQkAAd0MAxwB3QwCAAHdDAMcCgABHAHVDAoAAdUMARwBHQQAAxwKAAEdAd0MCgABHQEcAR0EAAMcCgAB1QwLAAHdDAEdAd0MBAABHQEcAR0KAAHdDAwAAR0FAAEdARwBHRcAAd0MBQAB3QwBHQHdDB4AAR0fAAHdDMkCAB0cAwAdHAMABhwBHRQcAR0B1QwDAAUcAx0DHAHVDAEdDBwB1QwDHQMABRwBHQHdDAHVDAEdAdUMAx0FHAEdAdUMBBwB1QwCHQLdDAMAAR0DHAEdAd0MAQAB3QwC1QwBHQLdDAUcAx0DHAEdAt0MBQABHQMcAR0DAAPdDAIABRwC3QwBHQMcAd0MBwAB3QwDHAHdDAgABRwCAAHdDAMcCQADHAkAAR0DHAEdAwAB1QwBHAEdCQADHAkAAR0DHAEdAwABHQEcAdUMCQAC1QwBHAkAAd0MAxwB3QwDAAHdDAEdAd0MCQAC1QwBHAoAAxwFAAEdCgAC3QwBHQoAAdUMARwBHQUAAd0MDAAB1QwKAAHVDAIdEgAB3QwKAAHdDAEdAd0MHgAB3QyQBAAB3QwGHAIAFBwEAAYcAR0BAAEdCxwBHQccBAAFHAIdAdUMAx0B1QwHHAEdAtUMBhwEAAQcAh0D3QwE1QwEHAMdAd0MAdUMBRwBHQQABBwB1QwB3QwDAAPdDAEdBBwCHQHdDAEAAd0MAh0DHAEdBAAB1QwDHAHdDAcAAd0MAR0BHAIdAt0MAwAB1QwBHQIcAdUMAd0MBAAB1QwCHAHVDAkABB0FAALdDAEdARwBHQUAAd0MAdUMARwBHQkAAd0MAdUMAt0MBwACHQHdDAYAAR0BHAHdDAoAAd0MCQAB3QwBHQcAAd0MARwWAAHdDAgAAR0fAAEdHwAB3Qz+BAAFHAEdDRwBHQccBQAFHAHdDAUcAR0B1QwBHQUcAR0HHAUABRwBAAQcAR0B1QwCHQHVDAIcAh0B3QwHHAUABBwBHQEAAxwB1QwBHQPdDAIdAdUMAh0BAAEdBhwFAAEdAxwBHQEAAxwBHQHdDAMAAd0MAdUMAR0C3QwBAAEdBhwFAAEdAxwB3QwBAAMcAd0MBQAC3QwDAAHdDAYcBQAB3QwDHAIAAdUMARwBHQwABhwGAAHVDAEcAR0CAAMdDAAB1QwFHAYAAR0BHAEdAgAB3QwB1QwB3QwMAAHVDAUcBgAB3QwB1QwB3QwDAAHdDA0AAd0MBRwHAAEdEwAFHAcAAd0MEwAFHBsAAR0DHAEdGwABHQMcAdUMGwAB3QwBHQEcAR0B3QwcAAMdHQAB3QwBHQHdDB4AAd0MxwMACxwCHQ4cBQAKHAEdAdUMAx0MHAUAChwB1QwC3QwB1QwBHQwcBQAKHAHdDAIAAt0MAR0LHAUAAR0DHAEdBRwFAAEdCxwFAAEdAxwB1QwFHAUAAd0MAR0KHAUAAd0MAxwB3QwB1QwDHAEdBgABHQocBgADHAEAAR0DHAHVDAYAAd0MAR0CHAEdBhwGAAMcAQAB3QwDHAHdDAcAAh0BHAEdBhwGAAEdARwBHQIAAxwIAAHdDAHVDAEdAd0MBhwGAAMdAgABHQEcAR0JAAHdDAEdAQAGHAYAAd0MAR0B3QwCAAEdARwBHQoAAd0MAQAGHAcAAd0MAwAB3QwBHQHdDAwABhwMAAEdDQABHQUcDAAB3QwNAAHVDAUcGgAB3QwFHBsABRwbAAUcGwABHQMcAR0bAAHVDAMcAdUMGwAB3QwBHQEcAR0B3QwcAAEdAdUMAR0dAAHdDAHVDAHdDB4AAd0MhwIACxwDHQ0cBQAKHAEdAdUMAh0B1QwMHAUAChwBHQPdDAEdDBwFAAEdCRwB3QwDAAHdDAwcBQAB1QwDHAHVDAUcBQAB1QwLHAUAAd0MAxwB1QwFHAUAAR0LHAYAAxwB3QwFHAUAAd0MCxwGAAEdARwBHQEAAdUMAxwBHQYACxwGAAMdAQABHQMcAR0GAAscBgAB3QwB1QwB3QwBAAHdDAMcAd0MBgALHAcAAd0MAwADHAcAAdUMChwLAAEdAhwHAAEdChwLAAEdARwBHQcAAd0MAhwCHQYcCwAB3QwCHQgAAhwB1QwBHQYcDAABHQHdDAgAAR0BHALdDAYcDAAB3QwJAAEdARwCAAYcFgAB3QwBHQIABhwXAAEdAgAGHBcAAd0MAgABHQUcGgABHQUcGgAB3QwEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAR0BHAEdHQACHQHVDB0AAd0MAR0B3QweAAHdDGYAAd0MAdUMChwCHQHVDAEdDBwFAAHdDAMcAR0FHAIdAdUMAd0MAdUMDBwGAAMcAR0FHAEdAt0MAQAB3QwMHAYAAR0BHAEdAd0MBRwB3QwEAAwcBgADHQEABRwFAAwcBgAB3QwBHQHdDAEAAR0DHAEdBQAMHAcAAd0MAgABHQMcAdUMBQAEHAEdBxwKAAHdDAMcAd0MBQABHQMcAR0HHAsAAxwGAAEdAxwB3QwHHAsAAR0CHAYAAd0MAxwBAAccCwABHQEcAR0HAAscCwAB3QwCHQcACxwMAAHVDAHdDAcACxwMAAHdDAgAAxwBHQccFQAB1QwCHAIdBhwVAAEdAhwB3QwBHQYcFQAB3QwCHAEAAd0MBhwWAAIcAgAGHBYAAhwCAAYcFgABHQEcAgAGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwB1QwbAAHVDAMcAd0MGwAB3QwBHQEcAR0dAALVDAEdHQAB3QwBHQHdDB4AAd0MJgAC3QwBAAPdDAEdBxwBHQHVDAwcCgABHQYcAR0C3QwMHAoAAd0MBhwBHQIADBwLAAYcAd0MAgAMHAsABhwDAAwcCwABHQEcAR0CHAEdAwAMHAsAAR0BHAHVDAIcAR0DAAwcCwAB3QwBHQHdDAIdAd0MAwAMHAwAAR0BAAIdBAABHQscDAAB3QwBAALdDAQAAR0LHBQAAd0MCxwVAAMcAR0HHBUAAxwBHQccFQADHAHdDAccFQADHAEABxwVAAMcAQABHQYcFQABHQIcAQABHQYcFQABHQIcAQAB3QwGHBUAAd0MAhwCAAYcFgACHAIABhwWAAEdARwCAAYcFgAB1QwBHAIAAdUMBRwWAAHdDAEcAgABHQUcFwABHQIAAd0MBRwXAAHVDAMABRwXAAHdDAMABBwBHRsAAR0DHAHVDBsAAR0DHAHdDBsAAd0MAR0BHAEdHQADHR0AAd0MAR0B3QweAAHdDAMAAt0MAR0DHAEdAwABHQYcAt0MDBwDAAHdDAMcAd0MAwAB3QwGHAIADBwEAAMcBQABHQUcAgAMHAQAAxwFAAEdBRwCAAwcBAADHAUAAd0MBRwCAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAAB3QwB1QwB3QwGAAHdDAMcAd0MAgABHQscBQABHQgAAxwDAAEdCxwFAAHdDAgAAxwDAAHdDAscDgABHQEcAR0EAAMcAR0HHA4AAR0BHAEdBAADHAEdBxwOAAHdDAEdAd0MBAADHAHdDAccDwABHQUAAxwBAAccDwAB3QwFAAEdAhwBAAccFQAB1QwCHAEABxwVAAHdDAIcAQAHHBYAAhwBAAEdBhwWAAIcAQABHQYcFgABHQEcAQAB3QwGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwBHRsAAR0DHAHdDBsAAd0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MIgAC3QwB1QwFHAMAAR0GHALdDAwcAgAB3QwFHAMAAdUMBhwCAAwcAwAFHAMAAd0MAR0FHAIAAR0LHAMABRwEAAHVDAUcAgABHQscAwAFHAQAAd0MBRwCAAHdDAMcAR0HHAMAAdUMAxwBHQUABRwDAAMcAdUMBxwDAAEdAxwBHQUABRwDAAMcAd0MBxwDAAHdDAMcAd0MBQAEHAEdAwADHAEABxwEAAMcBgAEHAHVDAMAAxwBAAccBAADHAYABBwB3QwDAAMcAQAHHAQAAdUMARwBHQYAAR0DHAQAAR0CHAEABxwEAAEdARwBHQYAAR0DHAQAAR0CHAEABxwEAAHdDAEcAd0MBgAB3QwBHQEcAR0EAAHdDAIcAQAHHAUAAR0IAAEdARwBHQUAAhwBAAccBQABHQgAAd0MAR0B3QwFAAEdARwBAAccBQAB3QwJAAEdBgABHQEcAQAHHA8AAd0MBgAB3QwBHQEAAR0GHBcAAR0BAAEdBhwXAAHdDAEAAd0MAR0FHBoAAR0EHAEdGgAB3QwEHAHVDBsABBwB3QwbAAEdAxwcAAEdAxwcAAHdDAIcAR0dAAMdHQACHQHdDB0AAt0MggEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Dt.c)("gCgAARwfAAEcHwAB1QwfAAEdHwAB3Qz/BgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8FAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB3QzfBQABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAR0dAAEcAdUMAR0dAAEdAdUMAd0MHQABHQHdDB4AAd0M/wYAAhwBHQHdDBwAAhwB1QwdAAHVDAEdAd0MHQACHR4AAt0M/gYAAhwBHQHdDBwAARwBHQHVDB0AAh0B3QwdAAEdAd0MHgAB3Qz/BgABHAEdAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8EAAEcAdUMAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/BAACHAEdAd0MHAABHAIdHQABHAEdAd0MHQABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MvwUAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAEdAd0MHgAB3QzfBgACHAEdAd0MHAABHAIdHQAB1QwBHQHdDB0AAdUMAd0MHgAB3Qz/BgACHAHdDB0AARwBHR4AAR0B1QweAAEdAd0MHgAB3Qz/BgABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M3wUAAhwB3QwdAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MnwUAARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8GAAEdHwAB1QwfAAHdDL8HAAEcAd0MHgAB1QwfAAEdHwAB3QyfBwABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAdUMHwAB3Qz/BQACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwAB1QwfAAHdDJ8EAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3QyfAwADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDP8CAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAHVDB0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwB1QweAAEcAd0MHgABHB8AAR0fAAEdHwAB3QzfAgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAHVDB0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwAB1QwfAAEdHwAB3QyfAgADHB0AAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3Qz/AQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Dt.c)("jigAAd0M/AcAAd0MAR0B1QwB3QwdAAEdAd0MHgAB3Qy8BwAB1QwBHAEdAhwBHRoAAd0MBB0B3QwbAAEdAd0MAh0cAAHdDAEAAt0MmgcAAR0FHAHdDBkAAh0BHAEdAdUMAR0aAAHdDAEdAdUMAx0bAAHdDAHVDAPdDBwAAd0M/AYAAR0B1QwFHAHdDBgAAd0MAh0DHAEdGgAB3QwBHQMcAR0bAAHdDAIcAR0B3QwcAAEcAh0dAAHVDAEdAd0MHQABHQHdDB4AAd0MnAYAAd0MAdUMBBwBHRoAAh0CHAEdAd0MGgAB3QwCHQEcAR0cAAHdDALVDAHdDB0AAd0MAR0fAAHdDNwGAAMdARwBHQHdDBoAAd0MAx0B1QwcAALdDAEdAd0MHgAB3QydBwAB3QwCHQHdDB0AAR0B3QweAAHdDLWfAQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Dt.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("AQAB3QwBHQUcAgAB3QwBHQYcAwALHAIAAd0MBRwDAAEdBhwDAAscAwAFHAMAAd0MAR0FHAMAAdUMChwDAAUcBAABHQUcAwABHQocAwAFHAQAAd0MBRwDAAHdDAocAwAFHAUABBwBHQQAChwDAAUcBQAEHAEdBAAKHAMABBwBHQUABBwB3QwEAAEdAhwBHQYcAwAEHAEdBQAEHAUAAh0BHAHVDAYcAwAEHAHdDAUAAR0DHAUAAd0MAR0B1QwB3QwGHAMAAdUMAxwGAAHVDAEdAhwGAAHdDAEdAQAGHAMAAdUMAxwGAAHdDAEdARwBHQcAAd0MAQAGHAMAAd0MAR0BHAEdBwAB3QwCHQkABhwEAAEdARwBHQgAAR0B3QwJAAYcBAAB3QwBHQHdDAgAAd0MCgAGHAUAAdUMFAAGHAUAAd0MFAAGHBoABhwaAAIdBBwaAAEdAdUMBBwaAALdDAEdARwBHQEcHAADHQEcHAAB3QwBHQHdDAHVDB0AAd0MAQAB1QwfAAHdDOIBAAHdDAUcAd0MAQAB3QwB1QwGHAcAAR0GHAMABRwDAAIdBRwHAAHVDAYcAwAFHAMAAd0MAR0EHAEdBwAB3QwGHAMABRwEAAHdDAQcAR0IAAYcAwAFHAUAAdUMAxwB3QwIAAYcAwAEHAEdBQABHQMcCQAGHAMABBwB1QwFAAHdDAMcCQAGHAMABBwB3QwGAAMcCQABHQUcAwAEHAcAAxwJAAEdBRwDAAEdAxwHAAIcAR0JAAHdDAUcAwABHQIcAR0HAAHVDAIdCgAFHAMAAd0MAhwBHQcAAh0B3QwKAAUcBAABHAEdAd0MBwAC3QwLAAUcBAABHAEdFQAFHAQAARwB3QwVAAUcBAABHRYABRwEAAHVDBYAAdUMBBwEAAHdDBYAAR0BHAHVDAIcGwAB3QwCHQIcHAABHQHdDAIcHAAB3QwBAAEdARweAAHVDAEdHgAB3QwBHR8AAd0MggIAAd0MBRwB3QwBAALdDAMdAd0MCgAB3QwFHAMAAR0DHAEdBAADHQwABRwDAAEdAxwBHQQAA90MDAAFHAMAAd0MAxwB3QwTAAUcBAADHBQAAR0EHAQAAxwUAAHVDAQcBAADHBQAAd0MBBwEAAMcFQABHQMcBAACHAEdFQABHQMcBAACHAEdFQAB3QwDHQQAAhwB3QwWAAMdBAABHAEdFwAD3QwEAAIdHgABHQHdDB4AAd0MvgQAAt0MAR0B1QwBHQMAA90MFwAB3QwC1QweAALdDLjnAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Dt.c)("AxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AARwB1QweAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M/wEAAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwAB1QwfAAHVDB8AAd0MnwUAARwfAAEdHwAB1QwfAAHdDJ/vAQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Dt.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Dt.c)("gIACAA==")
          }]),
          rockSnowLarge2: nt("rockSnowLarge2", {
            x: 36,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("BgACHAHVDAHdDBwAAR0BHAEdHQABHQHVDAHdDB0AAd0MAR0fAAH6Cf4GAAUcAR0GAATdDAcAAR0CHAYABRwB3QwRAAHdDAIcBgAFHBMAAhwGAAUcEwACHAYAAR0EHBMAAdUMARwGAAIdAhwBHRMAAdUMARwGAAHdDAHVDAIcAR0TAAHdDAEdBwAB3QwBHQEcAd0MFAAB1QwIAAHVDAEcFQAB3QwIAAHdDAEdHwAB1QwfAAHdDJwFAAEdBRwEAAccAd0MBAAB3QwDHAYAAR0FHAQAAR0GHAYAAxwGAAHdDAUcBAABHQYcBgADHAcABRwEAAHdDAUcAR0GAAMcBwAEHAEdBQADHAEdARwB1QwGAAHVDAIcBwAEHAEdBQABHQEcAh0BHAHdDAYAAdUMAhwHAAQcAd0MBQADHQHdDAEdBwAB3QwCHAcAAR0DHAYAAfoJAR0B3QwBAAEdCAACHAcAAR0DHAcAAd0MAgAB+gkIAAIcBwAB+gkBHQEcAR0TAAEdARwIAAMdEwAB1QwBHQgAAd0MAR0B3QwTAAHdDAEdCQAB3QwVAAHdDOYEAAHdDAUcAwAIHAHdDAQAAd0MAxwHAAUcAwAB1QwHHAYAAxwHAAUcAwABHQccBgADHAcABRwDAAHdDAccBgADHAcABRwEAAccBgADHAcABRwEAAccBgADHAcAAdUMAxwBHQQABhwBHQYAAR0CHAcAAR0DHAHVDAQAAR0DHAMdBgABHQIcBwAB3QwDHAHdDAQAAR0DHAIdAd0MBgAB3QwCHAgAAxwFAAHdDAMcAt0MCAACHAgAAdUMARwBHQYAAxwKAAEdARwIAAEdARwBHQYAAxwKAAEdARwIAAHdDAEdAd0MBgADHAoAAd0MAR0JAAHVDAcAAxwLAAEdCQAB+gkHAAMcCwAB3QwRAAMcCwAB3gwRAAMcCwAB3gwRAAIcAR0LAAHeDBEAARwCHR0AARwBHQH6CR0AAR0B3QweAAEdHwAB+gmvAgAB3QwFAAUcAwAIHAHdDAUAAxwHAAUcAwAIHAYAAxwHAAUcAwAIHAYAAxwHAAUcAwAHHAEdBgADHAcAAR0DHAEdAwAHHAEdBgABHQIcBwABHQMcAR0DAAHVDAUcAR0B3QwGAAEdAhwHAAHdDAMcAd0MAwABHQUcAR0HAAHdDAIcCAADHAQAAd0MBRwB3QwIAAIcCAADHAUABRwJAAIcCAABHQEcAR0FAAUcCQABHQEcCAACHQHVDAUABRwJAAIdCAAB3QwBHQHdDAUAAR0BHAEtAhwJAAHdDAEdCQAB3QwGAAEdARwBLQIcCgAB3QwQAAHdDAEcAS0CHBwAAxwBHRwAAxwBHRwAARwBHQHVDAHdDBwAAx0dAAHVDALdDB0AAd0MjgMAAR0BHAEdAd0MAwABHQMcAR0BAALdDAccAd0MBgABHQIcAdUMARwB1QwEAAHdDAMcAd0MAwAHHAcAAd0MAhwB3QwBHQHdDAUAAxwEAAccCAACHAEAAR0GAAMcBAAHHAgAAhwBAAH6CQYAAdUMARwBHQQABxwIAAEdARwIAAEdARwBHQQABxwIAAEdARwIAAHdDAEdAd0MBAABHQUcAR0IAAHdDAHVDAkAAR0FAAEdBRwBHQkAAR0JAAHdDAUAAd0MBRwB3QwJAAHdDBAABRwbAAUcGwAFHBsAAR0DHAHVDBsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAHVDAEcAdUMHQAC1QwBHR0AAd0MAR0B3QweAAHdDI0DAAUcAR0DAAHdDAEAAd0MAR0BHAEdBxwCAAH6CQEAAd0MBAAB+gkFHAHdDAYAAh0B1QwHHAoAAR0EHAcAAd0MAdUMAd0MBxwKAAEdBBwIAAHdDAEABxwKAAHdDAEcAR0BHAEdCgAHHAsAAh0BHAHVDAoAAR0FHAHVDAsAAR0B3QwBHQH6CQoAAR0FHAHVDAsAAd0MAQAB1QwLAAHdDAUcAd0MDQAB3QwMAAUcGwAFHBsABRwbAAHVDAMcAR0bAAEdAxwB1QwbAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAR0B+gkeAAHdDK0DAAEdBRwDAA0cAgAB3QwB1QwBHAEdBAABHQUcAwAFHAIdBRwBHQMAAdUMARwB1QwEAAH6CQUcAwAFHAIdBRwB1QwDAAHdDAEdAd0MBQAFHAMAAR0DHAEdAt0MBRwB3QwEAAEdBgABHQMcAR0DAAEdAxwBHQIABRwFAAHdDAYAAdUMAxwB1QwDAAHdDAMcAd0MAgAFHAwAAd0MAxwB3QwEAAMcAwAFHA0AAxwFAAMcAwAB1QwDHAEdDQADHAUAAxwDAAEdAxwBHQ0AAR0BHAEdBQADHAMAAd0MAxwB3QwNAAEdARwBHQUAAR0CHAQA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GgABHQUcGgAB3QwB1QwDHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAdUMAd0MHgAB3QxyAAHdDAEdAd0MAwAB+gkMHAHdDAEAAfoJAd0MBAABHAUAAR0FAAEdCxwIAAEcBQAB3QwFAAEdCxwIAAEcCwAB3QwLHAgAARwMAAscCAABHAwAAR0JHAEdCAABHAwAAdUMCRwB1QwIAAEcDAAB3QwJHAHdDAgAARwNAAkcCQABHA0ACRwJAAEdDQAJHAkAAR0NAAkcCQAB3QwNAAkcFwAJHBcAAR0HHAHVDBcAAdUMBxwBHRcAAd0MBxwB3QwYAAccGQAHHBkABxwZAAccGQABHQUcAdUMGQAB1QwFHAHVDBkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAEdBBwbAAIdAxwbAAHdDAEdAdUMAhwbAAHeDAHdDAMdHQAB3QwCHRAABRwCAAHdDAwcAR0GAAEcBAAB1QwDHAEdAwAMHAEdBgABHAQAAdUMAxwBHQMACxwBHQHdDAYAARwEAAHdDAMcAd0MAwALHAEdBwABHAUAAxwEAAscAd0MBwABHAUAAR0BHAEdBAALHAgAARwFAAMdBAALHAgAARwFAAHdDAHVDAHdDAQACxwIAAEcBgAB3QwFAAEdCRwBHQgAARwMAAEdCRwBHQgAARwMAAHdDAkcAd0MCAABHQ0ACRwJAAEdDQAJHAkAAd0MDQAJHBcACRwXAAkcFwAJHBcAAR0HHAEdFwABHQccAR0XAAHdDAccAd0MGAAHHBkABxwZAAccGQAHHBkABxwZAAEdBhwZAAEdBhwZAAHdDAYcGgAGHBoABhwaAAEdAxwBHQEcGgAB1QwDHAEdAdUMDgAHHAEAAd0MDRwB3QwDAAH6CQHdDAEcAwABHQUcAR0CAA0cBgABHAMAAR0FHAEdAgAMHAHVDAYAARwDAAHdDAUcAd0MAgAMHAHVDAYAARwEAAUcAwALHAEdAd0MBgABHAQABRwDAAscAdUMBwABHAQABRwDAAscAd0MBwABHAQAAR0DHAHVDAMACxwIAAEcBAAB1QwDHAEdAwALHAgAARwEAAHdDAMcAd0MAwABHQkcAR0IAAEdBQADHAQAAR0JHAEdCAAB1QwFAAEdARwBHQQAAd0MCRwB3QwIAAHdDAUAAR0B1QwBHQUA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AR0EAAEdBRwQAAUcAR0EAAHdDAEdBBwQAAEdBBwB3QwFAAEdBBwQAAHVDAMcAR0GAAHdDAQcEAAB3QwDHAHVDAcABBwRAAMcAd0MBwAEHBEAAhwBHQgAAR0CHAEdEQADHQgAAR0CHAEdEQAB1QwBHQH6CQgAAd0MARwB1QwB3QwRAAHdDAH6CQoAAdUMAR0eAAEdAd0MHgAB3Qz7AgABHQccBQAB3QwB1QwB3QwGAAccAgABHAHdDAccBgAB3QwHAAHVDAUcAR0CAAEdAQAHHA4AAR0FHAEdAgABHQEABxwOAAHdDAUcAfoJAgAB3QwBAAccDwAFHAUABxwPAAUcBQAHHA8ABRwFAAccDwABHQQcBQAHHA8AAdUMBBwFAAHVDAUcAR0PAAHdDAQcBQABHQUcAR0QAAEdAxwFAAHdDAUcAd0MEAACHQHVDAEcBgAFHBEAAd0MAh0BHAYABRwSAALdDAHVDAYABRwUAAEdBgAB1QwEHBQAAd0MBgABHQQcGwAB3QwEHBwAAxwB1QwcAAMcAR0cAAMcAd0MHAAB1QwCHB0AAdUMAhwdAAHdDAEcAR0eAAIdHgABHQHdDB4AAd0MuwEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Dt.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Dt.c)("kYABAAHeDAHdDAH6CfsHAAHdDAIcAR0B3QwBHRsAAR0BHAEdAQAB3QwbAAEdARwB3QwBAAHeDBsAAfoJAR0CAAHeDBwAAR0CAAHeDBwAAd0MHwAB3gy9BgABHQEcAfoJARwB1QwBHRoAAd0MARwBLQEcAt0MGwAB1QwBLQEdHQABHQEtAR0dAAHdDAEtAd0MHgABLR8AAR0fAAHdDJ0GAAHdDAIcAdUMAd0MHAAB1QwBHAH6CQHeDBwAAR0BHB4AAd0MARwfAAHVDB8AAR0fAAH6Cb0GAAEcAd0MAR0B3QwcAAEdAQAB3QwdAAEdAQAB3gwdAAHdDB8AAd4MHwAB3gwfAAHeDLBeAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Dt.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("AR0HHA8ABRwB3QwDAAEdBxwPAAEdAxwBHQQAAd0MBxwPAAHVDAMcAR0FAAccDwAB+gkDHAHdDAUABxwQAAMcBgAHHBAAAR0CHAYABxwQAALVDAEcBgAHHBAAAd0MAR0BHAYABxwRAAHdDAEdBgABHQYcEgABHQYAAR0FHAEdEgAB3QwGAAHdDAUcAdUMGgAFHAHdDBoABRwbAAUcGwAFHBsABRwbAAEdBBwbAAEdAxwBHRsAAd0MAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAEdAhwdAAEdARwBHR0AAd0MARwBHR4AAR0B3QweAAEdAd4MHgAB3QwB3gwfAAHeDDoAAR0HHBgAAd0MBxwZAAccGQAHHBkABxwZAAccGQAHHBkABxwZAAccGQABHQUcAR0ZAAEdBRwB1QwZAAHdDAUcAd0MGgAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAMcHQADHB0AAdUMARwBHR0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDJsBAAHdDAccGQAHHBkABxwZAAEdBRwBHRkAAR0FHAEdGQAB3QwFHAHdDBoABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAEdARwBHR0AAx0dAAHdDAHVDAHdDB4AAd0M/QIABRwB3QwaAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAMcHQADHB0AAdUMAhwdAAEdAhwdAAHdDAIcHgACHB4AAhweAAHVDAEdHgAB1QwBHR4AAt0M2uMBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Dt.c)("AhwBHQHdDBwAAhwB1QwdAAIcAd0MHQACHB4AAhweAAIdHgAC1QweAAHdDAH6CZ8GAALdDP33AQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Dt.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Dt.c)("gIACAA==")
          }]),
          rockSnowLarge3: nt("rockSnowLarge3", {
            x: 38,
            y: 40,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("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AR0ZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAh0DHBsAAh0DHBsAAt0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MjAEAAd0MChwBHQHVDAwcCAABHQHVDAEdBBwCHQHVDAIdDBwIAAMdAdUMARwEHQHVDALdDAwcCAAD3QwBHQHVDAIdA90MAgAMHAsAAd0MAR0C3QwFAAscAdUMDAAB3QwHAAEdChwBHRQAAdUMChwB3QwUAAHdDAocFgAKHBYACRwBHRYACRwBHRYACRwB3QwWAAHVDAgcFwABHQgcFwAB3QwIHBgACBwYAAccAdUMGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAdUMBBwB1QwaAAEdBBwB1QwaAAHdDAEdAxwB3QwbAAEdAxwcAAHdDAIcAdUMHQABHQEcAR0dAAEdAdUMAd0MHQAB3QwBHQ8AAR0HHAIdDBwKAAHVDAEdBhwCHQwcCgAB3QwBHQYcAt0MDBwLAAHdDAUcAR0CAAwcDAAEHAIdAgAMHAwAAhwBHQHVDAEdAd0MAgABHQscDAAEHQHdDAMAAR0KHAEdDAABHQHVDALdDAQAAd0MChwBHQwAAt0MBwAKHAHdDBUACRwBHRYACRwBHRYACRwB3QwWAAkcFwABHQgcFwABHQgcFwAB3QwIHBgACBwYAAgcGAAHHAEdGAAHHAHVDBgAAR0GHAHdDBgAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAR0EHAEdGgABHQQcAR0aAAHdDAQcAd0MGwABHQMcHAABHQMcHAAB3QwCHAEdHQABHQEcAR0OAAEdBxwCHQwcCgAB3QwHHALdDAwcCwAHHAIADBwLAAccAgAMHAsAAR0FHAEdAgAMHAsAAR0EHAIdAgAB1QwLHAsAAd0MAdUMAR0BHAIdAd0MAgAB1QwKHAHVDAwABB0B3QwDAAHdDAocAR0MAALdDAEdAd0MBQAKHAHdDA4AAd0MBgAKHBYAChwWAAkcAR0WAAEdCBwBHRYAAR0IHAHdDBYAAd0MCBwYAAgcGAAIHBgACBwYAAgcGAABHQccGAABHQYcAR0YAAHdDAYcAdUMGQAGHAHdDBkAAR0FHBoAAR0EHAEdGgAB3QwEHAEdGwAEHAHdDBsAAR0DHBwAAR0DHBwAAd0MAR0BHAHVDB0AAR0BHAHVDB0AAd0MAR0B3QwNAAIdBxwCHQwcCQAB3QwBHQccAt0MDBwKAAHdDAccAgAMHAsABxwCAAEdCxwLAAEdBhwCAAHVDAscCwABHQUcAR0CAAHdDAscCwAB3QwB1QwDHALVDAMAChwBHQwAAh0CHAEdAd0MAwAKHAEdDAAB3QwBHQEcAR0B3QwEAAocAd0MDQAB3QwBHAEdBQAKHA8AARwB3QwFAAEdCBwBHQ8AAdUMBgABHQgcAR0PAAEdBgAB3QwIHAHdDA8AAd0MBwAIHBgACBwYAAHVDAccGAABHQccGAAB3QwHHBkABhwBHRkABhwB1QwZAAYcAd0MGQABHQUcGgAB1QwEHAEdGgAB3QwBHQMcAR0bAAEdAxwB3QwbAAHdDAMcHQABHQEcAR0dAAEdARwBHR0AAd0MAR0B3QweAAHVDB8AAd0MLQACHQgcAR0B1QwMHAgAAd0MAh0HHALdDAwcCQAB3QwBHQccAgAB1QwLHAoAAd0MBxwCAAEdCxwLAAccAgAB3QwKHAEdCwABHQUcAdUMAwAKHAEdCwABHQUcAR0DAAHVDAkcAd0MCwAB3QwB1QwDHAEdAd0MAwAB1QwJHA0AAR0DHAEdBAAB3QwJHA0AAd0MAxwB3QwFAAgcAdUMDgADHAYACBwBHQ4AAdUMARwBHQYAAR0HHAHdDA4AAh0B1QwGAAEdBxwPAAHdDAEdAd0MBgAB3QwHHBAAAd0MCAAHHBkABxwZAAEdBhwZAAEdBRwB1QwZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAR0EHBsAAh0CHAEdGwAB3QwB1QwCHAEdHAAB3QwCHQHdDB0AAh0eAALdDKcBAAHVDA4cAh0LHAHVDAMAAd0MDhwC3QwLHAHdDAQABRwC1QwGHAHVDAIAAdUMChwFAAEdBBwBHQHVDAYcAR0CAAHVDAEdCRwFAAHVDAMcAR0C3QwGHAHdDAIAAd0MAdUMCRwFAAHdDAEdAhwB1QwCAAYcBAAB3QwJHAYAAdUMAR0B1QwB3QwCAAEdBBwBHQUACBwBHQYAAd0MAdUMAR0DAAEdBBwBHQUACBwBHQcAAt0MAwAB3QwBHQMcAd0MBQABHQccAd0MDQABHQMcBgAB1QwGHAEdDgAB3QwBHQEcAR0GAAHdDAYcAdUMDwAC1QwBHQcAAdUMBRwB3QwPAAHdDAEdAd0MBwAB1QwFHBEAAd0MCAAB3QwFHBsAAR0EHBsAAR0DHAEdGwAB3QwBHQIcAR0cAAEdARwBHQHdDBwAAd0MARwB1QweAAEdAd0MHgABHR8AAd0MxwIADxwBHQHVDALdDAEdCBwBHQMADxwBHQHdDAIAAR0IHAHdDAMACRwBHQUcAd0MAwAB3QwIHAQAAR0HHAIdBRwFAAEdBxwEAAEdBxwBHQHdDAQcAR0FAAHVDAccBAAB3QwHHAHdDAEABBwBHQUAAd0MBhwBHQUAAR0GHAIAAxwBHQHdDAYAAR0FHAEdBQABHQYcAgADHAEdBwABHQUcAd0MBQAB3QwBHQUcAgABHAEdARwB3QwHAAHdDAUcBwABHQQcAR0CAAMdCQAEHAEdBwAB3QwEHAHVDAIAAR0B3QwBHQkAAR0DHAEdCAAEHAHdDAIAAd0MAQAB3QwJAAEdAhwBHQHdDAgABBwPAAHdDAEdARwBHQkAAxwBHRAAAh0B3QwJAAHVDAIcAR0QAAHdDAEdCgABHQEcAR0B3QwRAAHdDAoAAd0MAh0eAAEdAd0MHgAB3Qy6AwALHAEdBBwDHQLdDAEdBhwB3QwDAAscAR0DHAIdAt0MAgAB3QwBHQQcAR0EAAscAd0MAxwBHQHdDAUAAR0EHAEdBAAB1QwJHAEdAQACHAEdAd0MBgAB3QwBHQMcAd0MBAABHQkcAR0BAAHVDAEcAR0IAAIdARwBHQUAAd0MCRwB3QwBAAEdAdUMAd0MCAAB3QwC1QwBHQYACRwCAAHdDAEdCgAB3QwBHQHdDAYAAR0IHAMAAd0MCwAB3QwHAAEdCBwXAAHdDAgcGAAHHAEdGAAHHAEdGAAHHAHdDBgABxwZAAHVDAYcGQAB1QwGHBkAAd0MBRwBHRoABRwBHRoABRwB3QwaAAUcGwAB1QwDHAEdGwABHQMcAR0bAAHdDAMcAd0MHAABHQEcAR0dAAMdHQAB3QwBHQHdDB4AAd0MuQEAAdUMDhwCHQHVDAXdDAEAA90MAh0B3QwCAAHdDAscAR0BHAEdAdUMAt0MCQACHQQACxwB1QwBHAEdAd0MCwAC3QwEAAscAd0MARwB3QwSAAscAQABHBMACxwBAAEdEwALHAEAAdUMEwABHQocAQAB3QwTAAEdChwVAAHdDAkcAR0WAAHVDAgcAdUMFgAB1QwIHAHdDBYAAd0MCBwYAAgcGAAIHBgACBwYAAccAR0YAAccAR0YAAccAd0MGAAHHBkABxwZAAccGQABHQUcAR0ZAAEdBRwBHRkAAd0MBRwB3QwaAAUcGwABHQMcAR0bAAEdAxwBHRsAAd0MAxwB3QwcAAIdAdUMHQACHQHVDB0AA90MGAAOHAEdAdUMA90MAh0D3QwFHAHdDAIADRwBHQLdDAMAAt0MAwABHQQcAwANHAEdCgACHQIcAR0DAA0cAd0MCgAB3QwB1QwCHAEdAwABHQscAR0MAAHdDAEcAdUMAd0MAwABHQscAR0NAAHVDAEdBAAB3QwLHAHdDA0AAR0B3QwFAAscDgAB3QwGAAscFQALHBUAAR0KHBUAAR0B1QwJHBUAAd0MAdUMCRwWAAHdDAgcAR0XAAgcAR0XAAgcAd0MFwAIHBgACBwYAAgcGAAIHBgABxwBHRgABxwBHRgABxwB3QwYAAccGQAHHBkABxwZAAEdBRwBHRkAAR0FHAEdGQAB3QwFHAHdDBoAAR0EHBsAAR0DHAHVDBsAAd0MAxwBHRcADRwBHQLVDAYdAd0MAR0GHAIADRwC3QwBHQLdDALVDAEdAd0MAQAB3QwGHAIADRwCAAHdDAIAA90MAwAB1QwFHAIADRwLAAEdBRwCAA0cCwAB3QwFHAIADRwMAAQcAR0CAAHVDAscAR0MAAHVDAMcAR0CAAEdCxwBHQwAAR0DHAHdDAIAAd0MCxwB3QwMAAHdDAEdARwBHQQACxwOAAMdBAABHQocDgAB3QwBHQHdDAQAAR0KHA8AAd0MBQAB3QwB1QwJHBYAAR0JHBYAAd0MCRwXAAgcAdUMFwAIHAEdFwAIHAHdDBcACBwYAAgcGAAIHBgACBwYAAgcGAAHHAEdGAAHHAEdGAAHHAHdDBgABxwZAAccGQABHQYcGQABHQUcAR0ZAAHdDAUcAR0aAAUcAd0MFgANHAIdBhwC3QwB1QwGHAHdDAEADRwB3QwBHQUcAR0CAAHdDAYcAgANHAEAAd0MAR0DHAIdAwAGHAIADRwCAAEdAxwB1QwB3QwDAAYcAgANHAIAAd0MAR0BHAEdAd0MBAAB1QwFHAIADRwDAAEdAdUMAR0FAAEdBRwCAA0cAwAB3QwBHQHdDAUAAd0MBRwCAAHVDAscAR0EAAHdDAcABRwCAAEdCxwBHQwAAR0DHAHVDAIAAd0MCxwB3QwMAAEdAxwBHQMACxwNAAHdDAEdARwB1QwB3QwDAAscDgAB1QwCHQQACxwOAAHdDAHVDAHdDAQACxwPAAHdDAUACxwVAAscFQABHQkcAR0VAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwAJHBcAAdUMCBwXAAEdCBwXAAHdDAgcGAAHHAEdGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBRwBHRoABRwBHRoAAR0EHAHdDBYADRwBAAccAx0GHAEdAQANHAEAAR0GHAPdDAYcAR0BAA0cAQAB1QwBHQQcAR0DAAYcAd0MAQANHAEAAd0MAdUMBBwB1QwDAAYcAgANHAIAAd0MBBwB3QwDAAYcAgANHAMABBwEAAEdBRwCAAEdCxwBHQMAAxwBHQQAAR0FHAIAAR0LHAEdAwADHAEdBAAB3QwFHAIAAd0MCxwB3QwDAAEdARwBHQHdDAUABRwDAAscBAADHQYAAR0DHAEdAwALHAQAAd0MAR0B3QwGAAHVDAMcAR0DAAscBQAB3QwHAAHdDAEdARwBHQHdDAMACxwOAAHVDAIdBAALHA4AAd0MAR0B3QwEAAscDwAB3QwFAAEdCRwB1QwVAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwABHQgcFwABHQccAdUMFwAB3QwHHAEdGAABHQYcAd0MGAACHQUcGQAB3QwBHQUcGgAB3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwXAA0cAQAHHAMdBhwBHQEADBwB1QwBAAEdBhwD3QwGHAHdDAEADBwBHQEAAR0GHAMABhwCAAEdCxwB3QwBAAHdDAUcAR0DAAYcAgABHQscAwAFHAEdAwABHQUcAgAB3QwLHAMABRwB3QwDAAEdBRwDAAscAwAFHAQAAd0MBRwDAAscAwAFHAUABRwDAAscAwABHQIcAh0FAAEdAxwB1QwDAAscAwABHQIcAdUMAR0FAAEdAxwB1QwDAAscAwAB3QwBHQHVDALdDAUAAd0MAR0BHAHVDAHdDAMAChwBHQQAAR0B1QwIAAMdBAAKHAEdBAAC3QwIAAHdDAEdAd0MBAAB1QwJHAHdDA8AAd0MBQABHQkcFgAB3QwJHBcACRwXAAkcFwABHQccAR0XAAHVDAccAdUMFwAB3QwHHAHdDBgABhwBHRkAAx0DHAEdGQADHQMcAd0MGQAD3QwDHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAR0BHB4AAh0YAAEdCxwDHQYcAR0B3QwBAAYcAgAB3QwLHALdDAEdBhwB3QwBAAHdDAYcAwALHAIAAd0MBhwDAAEdBRwDAAscAwAGHAMAAdUMBRwDAAscAwAFHAEdAwAB3QwFHAMAAR0KHAMABRwBHQQABBwBHQMAAR0KHAMABRwB3QwEAAEdAxwBHQMAAd0MChwDAAQcAR0FAAEdAxwB3QwEAAocAwAEHAEdBQAB3QwBHQEcAdUMBQAJHAEdAwABHQIcAR0B3QwGAAMdBQAJHAHVDAMAAR0B1QwBHAHVDAcAAd0MAR0B3QwFAAkcAd0MAwAB3QwBHQEcAd0MCAAB3QwGAAgcAR0FAAHdDAHVDBAACBwB1QwGAAEdEAAIHAHdDAYAAd0MEAAIHBgAAdUMBxwYAAEdBxwYAAHdDAYcAR0ZAAEdBRwB1QwZAAMdAxwB3QwZAAHdDAIdAhwBHRsAAt0MAhwBHR0AAdUMAR0B3QwdAAIdHgAC3QzZAQALHAEAAd0MAR0HHAMABBwEAAEdCRwBHQIAAd0MBxwDAAQcBAABHQkcAR0DAAEdBhwDAAEdAxwEAAHdDAkcAd0MAwABHQQcAR0BHAMAAR0DHAUACRwEAAHdDAQcAR0B3QwDAAIdARwBHQUACRwFAAQcAd0MBAAEHQUACRwFAAQcBQABHQHdDAHVDAHdDAUAAR0IHAUAAxwBHQUAAd0MAQAB3QwGAAEdCBwFAAIcAh0OAAHdDAgcBQACHAHVDAHdDA8ABxwBHQUAAhwB3QwQAAccAdUMBQABHAEdEQAB1QwFHAEdAd0MBQABHAEdEQABHQUcAR0GAAEdAd0MEQAB3QwFHAHdDAYAAR0TAAUcBwAB3QwTAAUcGwAFHBsAAh0CHAEdGwACHQIcAR0bAALdDAIcAd0MHQABHQEcHgAB1QwBHR4AAd0MAdUMHwAB3Qz6AQAB1QwIHAMAAd0MAR0JHAEAAx0FAAEdCBwEAAEdCRwBAAPdDAUAAd0MCBwEAAHdDAHVDAIcAR0B3QwEHAoABxwBHQUAAR0CHAHdDAEABBwKAAccAdUMBQAB3QwCHAIABBwKAAccAd0MBgACHAIABBwKAAccBwACHAIABBwKAAccBwAB1QwBHQIABBwKAAccBwAB1QwBHQIABBwKAAEdBRwBHQcAAt0MAgAEHAoAAR0FHAEdCwABHQMcCgAB3QwCHQMcAd0MCwABHQMcCwAB1QwBHQMcDAAB3QwDHAsAAt0MAhwBHQ0AAxwNAAIcAdUMDQADHA0AARwBHQHdDA0AAxwNAAIdDgADHA0AAR0B3QwOAAMcDQAB3QwPAAMcHQACHAEdHQABHQEcAR0dAALVDAHdDB0AAd0MAR0fAAHdDIgCAA==")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Dt.c)("gHAAARwfAAHVDB8AAR0fAAHdDJ8HAAEcHwABHB8AAdUMHwABHR8AAd0M/wYAARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wYAARwfAAEcHwABHR8AAdUMHwAB3Qz/BgABHR8AAR0fAAHdDL9vAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Dt.c)("mngAAd0M/gcAAh0B3QwdAAHdDAEdHwAB3Qy/BwAB1QwfAAHdDMo3AAMcAd0MHAABHQEcAR0dAAHVDAIdHQAB3QwBHQHdDB4AAd0M/QYAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAABHQEcAR0dAAIdAdUMHQAB3QwBHQHdDB4AAd0MvQYAAR0EHBsAAd0MAxwBHRwAAxwBHRwAAxwB3QwcAAHVDAEcAR0dAAMdHQAB3QwBHQHdDB4AAd0MngYAAxwB1QwcAAEdAhwBHRwAAR0CHAHdDBwAAd0MARwBHR4AAh0eAAEdAd0MHgAB3Qy/BgAB3QwB1QwfAAHdDNgfAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Dt.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("AwABHQUcAR0EAAHdDAIdAdUMAx0EHAoAAd0MBRwB3QwFAALdDAQdBBwLAAHVDAQcCAAE3QwEHAsAAR0DHAHVDAwABBwLAAHdDAQdDAAEHAwAAdUMAh0B3QwMAAQcDAAD3QwNAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwB1QwdAAHVDAEcAd0MHQACHR4AAd0MAR0fAAHdDLYBAAHdDAUcAR0EHBYABRwB1QwEHBYAAR0DHAEdAd0MBBwWAAEdAxwBHQEABBwWAAHdDAMcAd0MAQAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAhwBHQIAAR0DHBcAAR0BHAHVDAIAAR0DHBcAAdUMARwB3QwCAAHdDAMcFwAB3QwBHQQAAxwYAAEdBAADHBgAAd0MBAADHB0AAhwB1QwdAAIcAR0dAAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AAR0fAAEdHwAB3Qz2AQABHQUcAR0EHBUAAd0MBRwB3QwEHBYABRwBAAQcFgAFHAEAAR0DHBYABRwBAAEdAxwWAAUcAQAB3QwDHBYABRwCAAMcFgAFHAIAAxwWAAUcAgACHAEdFgAEHAHVDAIAAhwBHRYABBwBHQIAARwBHQHdDBYABBwB3QwCAAIdFwAEHAMAAR0B3QwXAAQcAwAB3QwYAAEdAxwcAAHVDAMcHAAB3QwDHB0AAxwdAAMcHQADHB0AAR0CHB0AAR0BHAEdHQAB3QwBHAEdHgABHQHdDB4AAR0fAAHdDNsBAAHdDAEdBRwEHQEcFQAB3QwFHATdDBcABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwcAAQcHAAEHBwABBwcAAEdAxwcAAEdAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAR0BHAHVDB0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDHsAAd0MAR0FHAMdAd0MFgAB3QwFHAPdDBgABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsABBwcAAQcHAAEHBwABBwcAAQcHAAB1QwDHBwAAR0DHBwAAd0MAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHQABHQEcAdUMHQAB3QwBHAEdHgAB1QwB3QweAAEdHwAB3QybAQAC3QwFHAHVDAHdDBkABRwB3QwaAAEdAxwB1QwbAAEdAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAR0BHAHVDB0AAR0B1QwB3QwdAAHdDAEdHwAB3Qyu1AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Dt.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Dt.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Dt.c)("gIACAA==")
          }])
        };

        function Mt(tt, rt, Bt) {
          const kt = new Yt.e;
          for (const Nt of Bt) {
            const tt = kt.get(Nt.chunkX, Nt.chunkY, Nt.chunkZ);
            if (!(0, St.D)(tt)) throw new Error(`Duplicate chunk at ${Nt.chunkX}, ${Nt.chunkY}, ${Nt.chunkZ}`);
            kt.set(Nt.chunkX, Nt.chunkY, Nt.chunkZ, Nt.rle)
          }
          return new Lt.d(tt, {
            x: 0,
            y: 0,
            z: 0
          }, rt, kt)
        }
        const it = {
          ruinSnowLarge1: Mt("ruinSnowLarge1", {
            x: 37,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Dt.c)("gBAAAd0M/wcAAR0B3QweAAEdHwAB+gm/BwABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAdUMAd0MHAACHAEdHQAB1QwBHQHdDB0AAh0eAALdDP4GAAMcAR0cAAIcAh0cAAIcAR0B3QwcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0M/wQAASIfAAEiHwABIh8AASIfAAEiHwABIh8ABBwBHRsABBwB3QwbAAMcAR0cAAIcAh0cAAIcAR0B+gkcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0MnwQAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIeAAQcAR0bAAQcAdUMGwAEHAHdDBsAAxwBHRwAAhwCHRwAAhwB1QwB3QwcAAEcAR0B3QwdAAIdHgABHQHdDB4AAd0MvwMAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4ABRwB3QwaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAhwCHRwAAhwBHQHVDBwAAtUMAt0MHAACHR4AAt0M/gIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAyIeAAIiHgACIh4AASIB3QweAAEiHgAFHAEdGgAFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAAEHRwAAR0B1QwBHQHdDBwAA90M/QIAASIfAAIiHgACIh4AAiIeAAMiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAGHBoABhwaAAUcAR0aAAUcAR0aAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAABHAMdHAABHAEdAdUMAd0MHAAB1QwC3QwdAAEdHwAB3QyfAQABIh8AASIfAAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIfAAEiHwABIh8AASIeAAIiHQAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAEHAEdAd0MGgAEHAEdGwADHAEdAd0MGwADHAEdHAABHAHVDAEdAd0MHAABHAIdHQABHQLdDB0AAR0fAAHdDH8AASIfAAIiHgACIh4AAiIeAAIiHgADIh4AAiIeAAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAEHAHVDAH6CRoABBwBHRsAAxwBHQHdDBsAAhwC1QwcAAEcAh0B3QwcAAIdAd0MHQABHQHdDB4AAd0MfwABIh8AAiIeAAIiHgACIh4AAyIdAAHdDAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwB1QwaAAUcAfoJGgAEHAEdGwADHAIdGwADHAEdAfoJGwACHAEdAd0MHAABHAIdHQABHAHVDAHdDB0AAR0B3QweAAEdHwAB3QxfAAIiHgADIh0AAyIdAAMiHQAB3QwCIh4AAd0MAiIeAAIiHgACIh4AAiIeAAIiHgACIh8AASIfAAHdDDwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAFHAHdDBoABBwBHRsABBwBHRsAAxwBHQH6CRsAAxwBHRwAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAHVDAHdDB4AAd0MPwACIh4AAyIdAAMiHQADIh0AAd0MAyIdAAHdDAIiHgACIh4AAd0MASIfAAEiHwABIh8AAd0MfAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAACHAHVDAHdDBwAAhwBHR0AASIBHAHdDB0AASIBHB4AAiIeAAIiHgADIh0AAyIdAAEiAd0MAiIcAALdDAIiHgACIh4AAiIeAAHdDAEiHwABIh8AASIfAAHdDJwBAAYcGgAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAFHAHdDBoABRwbAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAASIBHAHVDAHdDBwAAiIBHR0AAiIB3QwdAAIiHgACIh4AAyIdAAQiHAAEIhwAAt0MAiIeAAIiHgAB3QwBIh8AASIfAAEiHwABIh8AAd0MnAEABhwaAAYcGgAGHBoABhwaAAUcAdUMGgAFHAEdGgAFHAHdDBoABBwBHRsABBwBHRsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAABIgEcAR0dAAIiAR0dAAIiAd0MHQABHAEiHgABHAIiHQABHAIiHQABHQMiHAABHQMiHAAB3QwDIh0AAt0MASIfAAEiHwABIh8AASIfAAIiHgAC3QybAQAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAH6CRwAAhwBHR0AASIBHAHVDB0AAiIB3QwdAAIiHgADIh0AAyIdAAMiHQAEIhwAAd0MAyIdAALdDAEiHwABIh8AASIfAAEiHwACIh4AAiIeAAEiAd0MHgAB3QxcAAYcGgAGHBoABRwBHRoABRwBHRoABRwB+gkaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAAxwB3QwcAAIcAR0dAAIcAR0dAAEiARwB3QwdAAIiHgACIh4AAiIeAAMiHQADIh0AAyIdAAQiHAAC3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AASIB3QweAAHdDDwABhwaAAUcAR0aAAUcAR0aAAUcAd0MGgAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAADHAEdHAADHAHVDBwAAxwB3QwcAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAEiARweAAIiHgACIh4AAiIeAAMiHQADIh0ABCIcAAHdDAMiHQAB3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AAiIeAAEiAd0MGwAFHAEdGgAFHAHVDBoABRwB3QwaAAQcAdUMGwAEHAHVDBsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAADHB0AAxwdAAIcAR0dAAIcAR0dAAEcAR0B+gkdAAEcAR0eAAEcAd0MHgABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQAEIhwABCIdAAMiHgACIh4AAiIfAAEiHwABIh8AAiIeAAEiAd0MHgABIhwABRwBHRoABRwB1QwaAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAADHAHdDBwAAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AARwBHR4AARwBHR4AARwB3QweAAEiHwABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQADIh0AASIBAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAR0cAAMcAd0MHAACHAHVDB0AAhwB1QwdAAIcAd0MHQACHB4AAhweAAEcAR0eAAEcAR0eAAHVDAHdDB4AAR0fAAHdDD8AASIfAAEiHwACIh4AAyIdAAMiHQADIh0AAyIeAAIiHwACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAEHAEdGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAHdDBwAAhwB1QwdAAIcAR0dAAIcAfoJHQABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHR8AAdUMHwAB3Qx/AAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAEHAEdGwAEHAH6CRsAAxwB1QwcAAMcAR0cAAIcAR0B3QwcAAIcAR0dAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0M3wEAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIfAAEiHwACIh4AAiIeAAIiHQADIh0ABBwBHRsAAxwBHQHdDBsAAhwCHRwAAhwB1QwB3QwcAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgADHAEdHAACHAIdHAACHAEdAd0MHAABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDL8DAAEiHwABIh8AASIfAAEiHwABIh8AASIfAAEiHwABIh8AAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AARwBHR4AARwB3QweAAEdHwABHR8AAd0MnwYAAhwB3QwdAAEcAR0eAAEcAR0eAAEdAd0MHgAB1QwfAAHdDN8GAAEcAd0MHgAB1QwfAAEdHwAB+gmfBwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Dt.c)("DgAC3QwJIgLdDBUACd0M0wcAAd0MDyIB3QwQAA8iEQAC3QwLIgLdDBMAC90MoAcABCIPABAiAd0MDwAPIgHdDBAAA90MCSID3QwUAAciAt0MFwAH3QzRBgACIhIAAyIJAAHdDAIiEAADIgHdDAoAAd0MAyILAAUiAd0MDAAB3QwRIgHdDA4AAt0MBiID3QwEIgLdDBEADd0MzQYAAd0MAiITAAIiCQADIhEAAyIJAAHdDAMiDwADIgHdDAoAAd0MBiICAAsiAd0MDAAC3QwBIgPdDAIiB90MAiIC3QwPAAXdDAEiCd0MEwAL3QyuBgACIhUAAiIHAAMiEwADIgcAAd0MAyIRAAMiAd0MCAAB3QwHIgcAByIB3QwKAAHdDAIiBN0MByIF3QwBIgHdDAwAB90MASIL3QwPAA/dDKsGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAHdDAYiCwAGIgHdDAgAAd0MAyIC3QwLIgTdDAEiAd0MCgAC3QwBIgXdDAEiDN0MDQAR3QwVAAXdDI8GAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwCIhUAAiIHAAQiEAAFIgcAAd0MByIJAAMiAt0MAiIB3QwIAALdDAIiA90MCSIH3QwLABPdDBEAC90MjAYAAiIeAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwDIhIABCIHAAHdDAYiCwADIgHdDAIiAd0MCAAB3QwCIgPdDAsiBN0MASIB3QwKABXdDA8ADd0MiwYAAiIeAAIiHgAB3QwCIhcAASIGAAUiEgADIgYAAd0MASID3QwBIg8ABSIHAAXdDAMiCQADIgLdDAEiAt0MCQAG3QwJIgbdDA4AD90MiQYAAiIeAAHdDAIiHgADIhcAASIFAAHdDAQiEwADIgYABN0MAiIPAAIiAt0MASIHAAXdDAIiCwACIgXdDAgABt0MCyIG3QwMABHdDIgGAAIiHgADIh0AAd0MAiIeAAQiFQACIgUAAd0MASIC3QwCIhEAAiIC3QwGAAXdDAIiDQACIgTdDAcABt0MBCIFAAQiBt0MCwAG3QwFAAbdDIcGAAMiHQAB3QwCIh4AAyIdAAHdDAQiFQACIgUAAd0MASIC3QwBIhMAASIC3QwGAATdDAIiDwACIgPdDAcABd0MBCIHAAQiBd0MCAAI3QwHAAXdDIcGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGAABIgUAAd0MBCITAAIiAd0MBgAE3QwCIg8AAiID3QwHAAXdDAMiCQADIgXdDAgAB90MCQAF3QyGBgACIh4AAiIeAAHdDAIiHgADIhgAASIEAAHdDAUiEwADIgUAAd0MAyIB3QwCIg8AAiID3QwGAALdDAEiA90MAiILAAIiBd0MCAAG3QwLAAXdDIUGAAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAEiHwACIh4AAyIdAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAHdDAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MBCIVAAIiBQAB3QwCIgHdDAIiEQACIgLdDAYABd0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAIiHgACIh4AAyIdAAHdDAIiGQABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAIiEQACIgLdDAYABd0MAyILAAMiBN0MBwAH3QwLAAXdDIUGAAIiHgACIh4AAd0MAiIeAAMiGAABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAMiDwADIgLdDAYABt0MAiILAAIiBd0MBwAH3QwLAAXdDIUGAAIiHgAB3QwCIh4AAiIeAAMiGAABIgQAAd0MBSITAAIiAd0MBQAB3QwBIgPdDAIiDwACIgPdDAYABt0MAyIJAAMiBd0MCgAF3QwJAAXdDIcGAAIiHgACIh4AAyIdAAHdDAMiFgACIgUAAd0MBSIRAAIiAt0MBgAB3QwBIgPdDAIiDQACIgTdDAcABt0MDSIG3QwKABPdDIcGAAHdDAIiHgACIh4AAyIXAAEiBQAB3QwCIhUAAyIGAAHdDAUiDwACIgLdDAEiBwAB3QwBIgPdDAMiCQADIgXdDAgAB90MCSIH3QwMABHdDIkGAAMiFwABIgUAAyIXAAEiBQAB3QwDIhUAAiIGAAHdDAIiEwAEIgcAByIMAAIiA90MASIHAAHdDAEiBd0MDCIG3QwIABfdDKcGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAQiDwAGIgcAAd0MCyICAAUiBt0MCAAB3QwBIgndDAIiA90MAiIF3QwKABXdDKkGAAMiEwADIgcABCIRAAQiBwAB3QwEIg8ABCIB3QwIAAoiAwAKIgkAAt0MAiIF3QwKIgTdDAsAAd0MASIF3QwJIgPdDA4AEd0MrAYABiILAAYiCQAB3QwIIgUACCIB3QwKABUiCwAB3QwTIgHdDAwAAt0MASID3QwLIgLdDA8AD90M0AYAESIB3QwOABEiDwAC3QwNIgLdDBEAAd0MCyIB3QwUAAvdDOcGAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Dt.c)("gDAAASIfAAHdDN8HAAEiAd0MHgABIh8AAd0MvwcAAiIeAAEiAd0MHgABIh8AAd0MnwcAAiIeAAIiHgABIgHdDB4AASIfAAHdDIAHAAIiHQACIgHdDB0AAiIeAAEiAd0MHgAB3QyABwACIh0AAyIdAAIiAd0MHQACIh4AASIB3QweAAHdDOAGAAIiAd0MHQACIh0AAyIdAAIiAd0MHQABIgHdDB4AAd0M4QYAASIB3QwdAAIiHgACIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh8AASIeAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh4AAiIdAAMiHQACIgHdDB0AAt0MHgAB3QyABwACIh0AAyIdAAHdDAEiAd0MHQAC3QweAAHdDIAHAAIiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAASIfAAEiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAAiIeAAEiAd0MHAADIh0AA90MHQAC3QweAAHdDOEGAAIiHgACIhwAAyIB3QwcAAPdDB0AAt0MHgAB3QzCBgABIh4AAiIeAAIiHAADIgHdDBwAA90MHQAC3QweAAHdDMEGAAIiHgACIh0AAyIcAAMiAd0MHAAB3QwBIgHdDB0AAt0MHgAB3QzBBgACIh4AAiIdAAIiAd0MHAADIh0AAiIB3QwdAAEiAd0MHgAB3QzBBgACIh0AAiIB3QwdAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzABgACIh4AAiIdAAMiHQACIgHdDB0AASIB3QweAAHdDN8GAAIiAd0MHQACIh4AAiIeAAEiAd0MHgAB3Qz/BgACIh4AAiIeAAEiAd0MHgAB3QyfBwABIh8AAd0M3x8A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("BwACHRYcAR0HAAHdDAEdFRwCHQgAAd0MFRwB1QwB3QwJAAEdExwBHQHdDAoAAdUMAR0B1QwRHAHVDAsAAd0MAx0PHAEdAd0MDAAC3QwBHQHVDA0cAh0PAAHdDAIdCxwBHQHVDAHdDBAAAd0MAdUMChwBHQHVDAHdDBIAAd0MAh0GHAMdAfoJFAADHQHVDAMcAh0B1QwB+gkVAALdDAMdAhwBHQLdDBgAAt0MAx0B3QwcAAHdDAIdHgAC3QyaAQAHIhYADSITAA4iEgAPIhEAAyIB3QwBAAPdDAciEQABIgLdDAUAAd0MByIQAAHdDAkAAd0MBSIZAAciFwAIIgHdDBYACSIWAAoiFAAMIhEADiIB3QwLAAH6CQEdFRwB1QwB3QwIAAHdDAEdExwCHQoAAR0B1QwBHRAcAdUMAR0B3QwKAAHdDAHVDAIdDxwBHQHdDAwAAt0MAh0NHAEdAfoJDwAB+gkCHQkcBB0RAAHdDAIdAdUMBxwCHQHVDAHdDBIAAd0MAx0FHAEdA90MFAAC3QwFHQHVDAEdGQAB3QwEHQHVDAHdDBoABd0MugIABSIaAAciGQAJIhcACiIWAAPdDAciGQAB3QwGIhoAAd0MBSIaAAUiAd0MGQAEIgLdDBoABCIcAAMiAd0MHAAB3QwBIgHdDBMAAh0RHAIdAfoJCgAC3QwCHQ4cAdUMAR0B3QwNAAEdAdUMAh0KHAMdAd0MDgAC3QwC1QwBHQgcAx0B3QwRAALdDAIdBhwBHQHVDALdDBQAAd0MAdUMBRwCHQHdDBcAAd0MAx0BHAHVDAEdAd0MGQABHQHVDAIdAdUMAd0MGgAB+gkC3QwB1QwB3QweAAHdDNYFAALVDAIdCxwCHQ8AA90MAh0IHAMdAd0MEgAB3QwCHQUcBB0B3QwUAAHdDAIdAdUMAhwDHQLdDBYAAd0MBR0C3QwZAALdDAIdAd0MHQAC3Qy4BgAB3QwDHQHVDAMcBB0B3QwUAAH6CQHdDAgdAd0MFwAC3QwDHQPdDBoAAvoJAd0Mi98BAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Dt.c)("Ad0M/wcAAfoJ//cBAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Dt.c)("DQANIgHdDBIAAd0MCyIB3QwUAAsiFQAL3QybBwAB3Qzr9wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Dt.c)("gIACAA==")
          }]),
          ruinSnowLarge2: Mt("ruinSnowLarge2", {
            x: 37,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Dt.c)("gEgAARwfAAHVDB8AAR0fAAHdDJ8HAAIcHgACHB4AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BAACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wMAAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAH6CR4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8DAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDN8DAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8EAAIcHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQABHB8AAR0fAAEdHwAB+gmfBwAB+gn/BwABHAEdAfoJHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDJ8GAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDP8DAAQcHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8CAAQcHAAEHBwABBwcAAQcHAAEHBwAAxwBHRwAAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAEcAdUMHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDL8CAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAMcAR0cAAMcAR0cAAMcAfoJHAADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgABHAHVDB4AARwB1QweAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MPwAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAEcAR0eAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAHVDB8AAR0fAAHdDD8ABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAH6CR0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AAR0fAAEdHwAB3QxfAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgAB1QwB3QweAAEdHwAB3Qz/AQADHAEdHAADHAEdHAACHAEdAd0MHAACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAAhwBHQH6CRwAAhwBHR0AARwB1QwB3QwdAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/AwABHAEdAfoJHQABHAHdDB4AAR0fAAEdHwAB3Qz/FgA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Dt.c)("hBAAAR0fAAHVDB8AAd0MvgcAAR0BHAEdHQAB+gkBHAEdHgABHQHdDB4AAR0fAAH6Cf8GAAHdDIQwAAYiAd0MGQAC3QwEIhwABN0MtwcABiIDAAEiAt0MFAAC3QwHIgHdDBgAAt0MBSIbAAXdDJYHAAMiCQAC3QwSAAUiGwAB3QwKIhYAAt0MCCIYAAjdDPMGAAQiCwACIg8AAd0MBCIKAALdDBAACCIYAALdDAoiFgAC3QwIIhgACN0M0gYAAd0MAyINAAEiAd0MDgAEIgEtCwAB3QwPAAkiFwAC3QwMIhQAAt0MCSIB3QwWAAndDNIGAAMiDgACIg0ABCICAAEtCgABIgHdDA0AAd0MBiIBLQkAAd0MDwAB3QwJIgQAASISAALdDAwiFAAC3QwHIgPdDBYAB90MswYAAiIPAAIiDQADIg4AASIB3QwNAAHdDAUiAS0KAAHdDA8AAd0MBiIaAALdDAwiFAAC3QwJIgHdDBYACd0MsQYAASIRAAEiAd0MDAACIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAEiAd0MEAAC3QwNIhMAAd0MCiIC3QwUAArdDLAGAAHdDAEiEQABIgHdDAwAAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCQACIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QyvBgAB3QwBIhEAASIB3QwMAAIiDwACIg0AAd0MBCIMAAEiAd0MDgAB3QwFIgkAAiIQAALdDA0iAd0MEgAB3QwLIgHdDBQAC90MrwYAAiIRAAEiAd0MCwAB3QwCIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAIiEAAC3QwNIgHdDBIAAd0MCyIB3QwUAAvdDK8GAAIiEQABIgHdDAsAAd0MAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCAADIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QywBgACIg8AAiIJAAHdDAMAAiIPAAIiDQAB3QwEIgsAAiIB3QwOAAHdDAUiBQAGIhAAAt0MDSIB3QwSAAHdDAoiAt0MFAAK3QyxBgACIg8AAiIHAAHdDAMdAgAB3QwCIg4AASIB3QwIAAMdAwAEIgsAAiIJAAH6CQLdDAMAAd0MByIBAAciAd0MEAAC3QwNIhMABN0MByIC3QwXAAfdDLEGAAHdDAIiDgABIgHdDAcAAd0MAhwB3QwDAAIiDQACIgkAAR0BHAQAAd0MAyIJAAQiCQACHQUAAt0MDSIB3QwJAAHdDAHVDAcAAd0MCyIB3QwLAAHdDAgAC90M0QYAAd0MASIB3QwMAAIiCQAB1QwBHQUAAd0MDQACIgkAAR0B3QwRAAMiAd0MCQAB3QwLAAkiAd0MFgAC3QwGIgHdDBkABt0M1AYAAt0MCgACIh0AAyIXAAgiAd0MFwAHIgHdDBgAB90M9gYAAt0MAyIDAAQiFgAC3QwHIgHdDBgABiIB3QwZAAbdDJgHAAgiGAAC3QwFIgHdDBoABd0MsB8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Dt.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("BQABHQccAd0MAfoJAQALHAHdDAkAAd0MBxwDAAHVDAkcAR0LAAccAwABHQkcAdUMCwAHHAMAAd0MCRwB3QwLAAccBAAJHAwABxwEAAgcAR0MAAccBAAIHAHVDAwABxwEAAgcAd0MDAAHHAQAAR0HHA0ABxwEAAHVDAccDQAB1QwGHAQAAd0MBxwNAAEdBRwBHQUABxwNAAHdDAUcAR0FAAccDgAFHAHdDAUABhwBHQ4ABRwGAAHVDAUcAdUMDgAFHAYAAR0EHAEdAd0MDgAFHAYAAd0MAxwCHQ8ABRwHAAIdARwBHQHdDA8ABRwHAAHVDAIdAfoJEAAFHAcAAt0MAR0RAAEdBBwJAAHdDBEAAR0EHBsAAd0MBBwcAAMcAR0cAAMcAR0cAAMcAd0MHAABHQIcHQABHQIcHQAB3QwCHB4AAh0eAAEdAdUMHgAB+gkB3QwaAAHdDAccAfoJAgAJHALVDAH6CQoABxwDAAHVDAgcAR0B3QwLAAccAwACHQccAd0MDAAHHAMAAd0MAR0HHA0ABxwEAAHdDAYcAR0NAAccBQAGHAEdDQAHHAUABhwB3QwNAAccBQAGHA4ABxwFAAEdBRwOAAccBQABHQUcDgAHHAUAAfoJBRwOAAccBgAEHAEdDgAHHAYABBwBHQ4AAR0FHAEdBgAEHAHdDA4AAR0FHAHVDAYAAh0BHAEdDwAB3QwFHAHdDAYAAx0B1QwQAAUcBwAC3QwBHQHdDBAABRwJAAHdDBEABRwbAAUcGwAFHBsABRwbAAUcGwABHQQcGwABHQMcAR0bAAHdDAMcAR0cAAMcAd0MHAADHB0AAdUMAhwdAAEdAhwdAAHdDAEdARweAAHVDAEcGgAB+gkHHAQAAdUMBhwCHQwABxwEAAH6CQYcAR0B3QwMAAccBQABHQUcAfoJDQAHHAUAAdUMBRwOAAccBQAB3QwEHAHVDA4ABxwGAAMcAh0OAAccBgADHAEdAd0MDgAHHAYAAxwB3QwPAAccBgABHQIcEAAHHAYAAx0QAAccBgAB3QwB1QwBHRAAAR0FHAEdBwAB+gkB3QwQAAEdBRwBHRkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAh0CHAEdGwAB+gkBHQIcAd0MHAAB3QwCHB4AAhweAAIcHgACHR4AAh0eAAHdDAH6CRsABxwFAAHdDAHVDAMcAR0B3QwB+gkMAAccBgABHQIcAR0B3QwOAAccBgAB3QwCHAEdDwAHHAcAAhwB3QwPAAEdBRwBHQcAAh0QAAEdBRwB1QwHAAIdEAAB3QwFHAHdDAcAAt0MEQAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAxwdAAMcHQABHQEcAdUMHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MnAEABhwaAAEdBRwaAAEdBRwaAAHdDAUcGwAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAEdARwBHR0AAdUMARwBHR0AAd0MAR0B3QweAAEdHwAB3QyW3AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Dt.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Dt.c)("iQgAAd0MAR0fAAEdHwAB3Qy19wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Dt.c)("gIACAA==")
          }]),
          ruinSnowMedium1: Mt("ruinSnowMedium1", {
            x: 13,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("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")
          }]),
          ruinSnowMedium2: Mt("ruinSnowMedium2", {
            x: 34,
            y: 21,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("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")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("gIACAA==")
          }]),
          ruinSnowSmall1: Mt("ruinSnowSmall1", {
            x: 12,
            y: 7,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("gQgAASIBhgEGAAEiGAAB3gzeBwABjAUBIgEABd0MAQABIgGMBRUAASMJAAEjFQABgQEJAAGBAR8AAYYBHwAB3gz2BgABIgXdDAECAd0MGgAF3QwdAAHfDLsHAAPdDAECAd0MAwIB3QwYAALdDAGMBQHdDAGMBQLdDBwAAdAFugcAAd0MAgIBzgEC3QwEAgHdDBYAAt0MAYwFAt0MAowFAt0MGgABzwUBjAUBzQUBAAHfDBwAAdEFmgcAAd0MAwIC3QwEAgHdDBYAAt0MAQIB3QwBzwEBAgPdDBcAAd8MAgABzwUB0QwBzQUeAAHRBZoHAAHdDAUCAd0MAwIB3QwWAAPdDAKMBQLdDAECAd0MGQAB3wwBzwUBjAUBzQUeAAHRBZsHAAHdDAICAd0MAQIB3QwCAgHdDBgAA90MAYwFAd0MAQIB3QwcAAHOBQIAAd8MtwcAAiIH3QwaAAXdDBwAAd8MuwcAAYwFAQABIgXdDAIAAYwFFQABIwkAASMVAAGBAQkAAYEBFQABhgEfAAHeDIAHAAEiBgACIvWnAQA=")
          }]),
          ruinSnowSmall2: Mt("ruinSnowSmall2", {
            x: 14,
            y: 19,
            z: 14
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("gQgABd0MAx0F3QwYAAHdDAHVDAH6CR4AAd0MuQcAAt0MAx0FHAPdDBUACB0CAAHfDBUAAfoJAt0MAdUMAx0B1QwbAAEdA90MAR0bAAGIAQEAAdEMAd8MAYEBGwABgQEDAAGIARsAAYEBAwABiAEbAAGIAQMAAYEBGwABiAEDAAGBARsAAoEBAQACgQEcAAKIAQGBAbcFAAHdDAEdCRwC3QwUAAHdDAMdBBwCHRcAAx0C1QwEHRcAA90MAR0C1QwBHQLdDJUHAAHdDAEdCRwBHQHdDBQAAR0B1QwHHAEdAfoJFQAB3QwFHQHVDAMdFwAB3QwBHQHVDAQdAdUMAd0MGAAB+gkC3QwDHAHdDAHfDPUGAAHdDAEdCRwBHQHdDBQAAh0HHAIdFQAB3QwCHQHVDAIdAdUMAx0B3QwVAAHfDAHdDAcdAd0MGAAD3QwDHAHdDBsAAd8MAxwB3wwdAAHPAbgGAAEdAdUMCRwB1QwB3QwTAAHdDAHVDAkcAR0VAAHdDAHVDAgdAd0MFgAEHQLVDAMdFwAD3QwEHAHVDAH6CRgAAd8MAQAEHAHdDBsAARwB3gwBHAHeDBwAAhwB3gwBHRwAAR0B3gwBHAHeDBwAAR0BHAHeDAHVDBwAAd0MAd4MAdUMAR0dAAIdAd0MHQABHQHdDB4AAd0M2QQAAh0JHAEdAd0MEwAB3QwBHQkcAR0VAAHdDAQdAdUMBB0B3QwWAALVDAUdAtUMAd8MFgAD3QwFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwACHAHMAQEcHAACHAIdHAACHAIdHAABHAEdAt0MHAACHR4AAR0B+gkeAAHdDJoEAAEdAdUMCRwBHQHdDBMAAd0MAR0JHAEdFQAB3QwFHQHVDAMdAd0MFgAC1QwCHQHVDAQdFwAB+gkC3QwFHAHdDBkAAd8MBRwbAAUcGwAEHAEdGwAEHAHVDBsABBwB3QwbAAEcAR0BHAEdHAABHAMdHAABHQHdDAEdAd0MHAABHQEAAd0MHQAB3Qy6BAABHQHVDAkcAR0B3QwTAAHdDAEdAdUMBxwCHQHfDBQAAd0MAR0B1QwBHQHVDAUdAd0MFQAB3wwB3QwDHQPVDAEdAd0MGAAC3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAABHQEcAh0cAAEdARwBHQHdDBwAAfoJAR0B3QweAAEdHwAB3Qy5BAAB1QwBHQkcAdUMAd0MEwAB+gkBHQHVDAccAtUMFQAB3QwJHQH6CRYAAd0MBx0B3QwYAALdDAHVDAMcAR0B3wwYAAHfDAEAAdUMAxwB3QwbAAHdDAEdARwBHR0AAh0B1QwdAAHdDAHVDAHdDB4AAfoJ2AUAAd0MAdUMCRwBHQHdDBQAAd0MAh0EHAQdFgADHQLVDAQdAd0MFgAB+gkB3QwEHQPdDBkAAt0MAvoJAQAB3wz2BgAC3QwBHQccAh0B3QwVAAcdAdUMAR0B3QwWAAHdDAMdAtUMAh0B+gkYAAHdDAH6CQXdDBwAAd8M+QYAA90MCB0C3QwWAAHdDAIdBd0MGQAC3Qy5lwEA")
          }]),
          ruinSnowSmall3: Mt("ruinSnowSmall3", {
            x: 13,
            y: 14,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("BAAC3Qz7BwAD3QwB1QwDHQLVDBoAAfoJBd0M1gcAAt0MAdUMBR0C1QwBHQHdDBYAAh0B1QwBHQXdDBcAAfoJA90MugcAAt0MAdUMAR0DAgHVDAEdAdUMAh0WAAEdAdUMAwIDHQLdDBYAAt0MAR0BLgHVDAHdDAH6CQHdDBsAAYEBHwABiAEfAAGBAR8AAYYBHgABgQECiAEeAAGIAfoFAAHdDAHVDAMCAdUMAwIB1QwBHQHVDBUAAd0MAwIBHQMCAh0B3QwWAAEdAdUMAR0B3QwBgQEBHQECAt0MFwABiAEBzQEEAAGIARkAAYEBBQABiAEZAAGBAQUAAYgBGQABhgEFAAGGARkAAYgBAYEBAwABgQEBiAEZAAGBAQUAAYgB9wUAAd0MAdUMAQIB1QwDAgEdAQIBHQHVDAEdFQAB1QwBAgEdAwIBHQECAh0B3QwVAAHdDAEdAd0MA+MHAd0MAR0B3QwB+gmXAQABiAEFAAGBAZcGAAHdDAcCAdUMAQICHRUAAR0GAgEdAQIBHQHdDBUAAR0B1QwF4wcB3QwBHQHdDBYAAYEBfwABiAEHAAGBAZYGAAHdDAcCAR0BAgEdAd0MFQABHQYCAdUMAQIBHRYAAR0B1QwC4wcB0QwC4wcB3QwBAgHdDBYAAYgBBwABgQEXAAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGIAQcAAYEBFwABiAEHAAGBAfYFAAHdDAECAR0HAgEdAd0MFQACHQcCAd0MFgAB1QwB3QwF4wcCHZcBAAGIAQcAAYEBlgYAAd0MAdUMBwICHRYAAd0MBwIB3QwB+gkXAAIdA+MHAdUMAR2ZAQABgQEFAAGBAZcGAAHdDAIdAQIBHQECAdUMAgIB3QwXAAH6CQHdDAECAR0BAgEdAQIBHRkAAh0B3QwBHQHdDAHVDAEdGQABiAEFAAGBARkAAYgBBQABgQEZAAGIAQUAAYEBGQABhgECAAGBAQIAAYYBGQACgQEBAAHPAQEAAYEBAYgBGQABgQEFAAGIAfgFAAMdAdUMAR0B1QwBHQHdDBgAAt0MBB0B3QwbAAHdDAMdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGIAQKBAR4AAYgB/QUAAd0MAx0B3QwcAAHVDAH6CQHdDB0AAfoJu58BAA==")
          }]),
          ruinSnowSmall4: Mt("ruinSnowSmall4", {
            x: 11,
            y: 9,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("AwAH3Qz5BwABHAPdDAEdARwC3QwYAAEcAwAB3QwBHRoAARwEAAEdGgABHAQAAd0MGgABHP4GAAUdAxwBHQHdDBYAASID3QwCHQHVDAIdFwABIgMAAd0MAx0B3QwXAAEiBAAD3QwYAAEiBgABHfcGAAEiAdUMBB0CHAEdARwB3QwVAAEiAtUMBx0WAAEiBd0MAR0B1QwB3QwBHRYAASICAAHQBQIAAt0MAQIB3QwdAAEdAYwFAdUMHwAB0wXVBgAB3QwBHQHVDAMdAdUMAhwBHQEcAR0VAAHVDAIdAd0MAtUMAR0B1QwCHQHVDBUAA90MAYwFAt0MAdUMAR0BjAUBHQHdDBcAAc8FAYwFAc0FAd8MAt0MAYwFAd0MGQAB0QUDAAHVDAGMBQHVDB8AAdMF1QYAAd0MBB0B1QwBHQIcAdUMARwBHRUAAd0MAh0B3QwFHQHVDAEdFgAC3QwBzQEC3QwCHQHdDAEdAd0MFwABzwUB0QwBzQUBAALdDAECAd0MGQAB0QUDAAEdAYwFAR0fAAHTBdUGAAHdDAYdBBwB1QwVAAHdDAHVDAEdAd0MBx0VAAHfDALdDAGMBQLdDAHVDAEdAdUMAR0B3QwXAAHPBQGMBQHNBQEABN0MAd8MGAAB0QUEAAEd9wYABB0B1QwBHQQcAdUMFQAB3QwBHQHVDAYdAdUMAR0WAAXdDAQdAd0MGAABzgUBAAHfDATdDB0AAd8M+QYAAR0B1QwIHRYAAt0MBB0B1QwCHQHdDBgAB90MuAcAAdUMAR0C1QwEHQEiFwAI3QwBIhgAAd8MAgAB3wwDAAEcHwABHJkHAAXdDAEiHwABIh8AASK1rwEA")
          }]),
          ruinStoneLarge1: Mt("ruinStoneLarge1", {
            x: 26,
            y: 33,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Dt.c)("gIACAA==")
          }]),
          ruinStoneLarge2: Mt("ruinStoneLarge2", {
            x: 38,
            y: 31,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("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AAEjBgABHQGBAQEAAdwBAQABgQEGAgGBAQESAhgCEgGBAQYAAdwBBwABHQGBAQHcAQEAAYEBBgIBgQEFAAGBAQ8AAR0B3AEBAAGBAQYCAYEBBQABgQEQAAEdAoEBBgIBgQEFAAGBAREAAR0BiAEFEgECAYEBAQABGAISAQABgQETAAHdAQMAAaAIAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQGBAQEAAYgBA4EBAhICGAESAYEBGQABgQEFAAGBARkAAYEBBQABgQEZAAGIAQUAAYEBGQABgQEBAAESAQABEgEAAYcBGQABhwEFAAGHARkAAYEBBQABhwEZAAGIAQUAAYEBGQABhwECEgEAAhIBgQEZAAGBAQEwAgABiAEBAAGBARkAAYEBAogBAwABiAHGAQABAgEAAQIBAAYCAQAKAgIAAQIIAAGzBwuBAQEjAwIBgQECAgEjBIEBAbMHASMGAAEcBQIBgQEFAgEjARwDgQECHAEjAYEBAwABgQEBIwYAAR0FAgGBAQUdASMCgQEBHAOBAQEjAYEBAwABgQEBIwYAAYcBBQIBHAQAAdwBAbMHAYEBAYgBAoEBAYgBAYEBASMCgQEBAAGBAQGHAQEjBgABgQEFAgEdBAAB3AEBHQKIAQGBAQGIAQKBAQEjAYcBAYEBASMCgQEBIwYAA4EBAQABiAECgQEEAAHcAQGIAQaBAQEjA4cBAoEBASMGAAEjBgABHQMAAdwBAYEBBgIBgQEChwEDgQEBIwYAAYEBBwABHQIAAdwBARwGAgWBAQGIAQEjDwABHQEAAdwBAYEBBgICgQECiAECgQEBIxEAAdwBAYEBBgIGgQEBIxEAAR0BgQEDEgEYARIBAgaBAQEjEQAB3gEB3QEFAAOBAQGIAQGABAGIAQGBAQEjEgAB3QEFAAGBAQGIAQKBAQGIBAGIAQGBAQEjEgAB3QEFAAGIAQOBAQEjAoEBASMSAAHdAQOBAQEAAoEBASMFgQEBIxIAAd4BBgABIwGzBwMAAYcBASMZAAEjAYcBAwABhwEBIxkAASMBhwEBgQEBAAKBAQEjGQABIwGBAQGIAQEjAoEBASMZAAEjAoEBAYgBAYcBAYEBASMZAAEjA4EBAYcBAYEBASMZAAEjAYEBAYgBAYcBAogBASMZAAEjAYcBBIEBASMZAAEjAYEBAYgBAQACgQEBIxoAAYEBzAEAEwICAAECCQAUgQEBHAKBAQGIAQGzBwcAAbMHBQIBgQEFAgGBAQGeCAKSCAMAAYEBBAABswcB2wEGAAEcBQIBgQEFHQGBAQYAAYEBBAABhwEB2wEGAAGHAQUCAbMHBAAB3QEBHQYAAYEBBAABHQHbAQYAAYcBBQIBHAQAAd0BAYgBBgABgQEEAAGHAQHbAQYAA4EBAogBAoEBBAAB3QEBgQECiAEEgQEBhwEEAAGBAQHbAQYAASMFAAEjAYEBAwAB3QEBgQEGAgGHAQQAAYEBAdsBDQABIwGBAQIAAd0BAYEBBgIBIwQAAYEBAdsBDgABIwIAAd0BAYEBBgIBgQEEAgGBAQHbAREAAd0BAYEBBgIBgQEEAgGBAQHbAREAAoEBBBIBGAESARgBEgSBAQHbAREAASMBiAEIAAGGAQIAAYgBAdsBEQAB3QEJAAGBAQIAAYEBAdsBEQAB3QEJAAGBAQIAAoEBEQAB3QECgQEBiAEBhwEHgQEBhwEBgQEBHREAAd0BASMB2wELAAEj5gMAAQIBAAECAQAIAgEAAwIDAAUCCAABswcSgQEBHASBAQGzBwHbAQYAAbMHCwIBgQEGAAHkBwQAAbMHAdsBBgABswcLAgGBAQYAAeQHBAABhwEB2wEGAAGHAQUCAYEBBR0BgQEGAAHkBwQAAYcBAdsBBgABgQEFAgGIAQUAAYgBBgABgQEEAAGBAQHbAQYABoEBAR0FAAGIAQEAA4gBAoEBAYcBBAABHAHbAQYAASMLAAEcBgIBhwEEAAGBAQHbAQYAAYEBCwABgQEGAgGHAQQAAYEBAdsBEgABgQEGAgGHAQG9BwMAAYEBAdsBEgABgQEGAgEjBAIBiAEB2wESAAGBAQIYARIBGAQSAYEBAYgBAoEBAdsBEgABhwEIAAH+AwIAAYEBAdsBEgABhwEIAAGGBAIAAeQHAdsBEgABgQEIAAEjAgABgQEB2wESAAKBAQGIAQGBAQGHAQOBAQGIAQGBAQOHAQGBARIAASMHAAHRDAQAASMSAAGBAQwAAYEBxgMAAQICAAkCAQAFAgMAAQIBAAICBwABswcUgQEBiAECgQEBswcB2wEGAAGzBwsCAoEBCgABhwEB2wEGAAEdCwIBHQYAAeQHBAAB5AcB2wEGAAEcBQIBgQEGHQYAAeQHBAAB5AcB2wEGAAGHAQUCAbMHBQABHQYAAYEBBAABgQEB2wEIAAKBAQEAAYEBAYgBBQABiAEBswcBHQEAAogBAoEBBAABgQEB2wEGAAEjCwABHQGzBwECAR0DAgEdBAABgQEB2wESAAGBAQECAbMHAwIBAAGHAQQAAYEBAdsBEQABVAGBAQQCAgABhwEEAAGIAQHbAREAAVQBgQEGAgGHAQQCAYEBAdsBEQABVAGBAQMYAxICGASBAQHbAREAARMBgQEIAAGGAQIAAYEBAdsBEgABgQEIAAGIAQIAAYEBAdsBEgABhwEIAAGBAQIAAYgBAYEBEgAJgQEBiAEBgQEBhwEBiAEBHRIAASMMAAEj5gMAAQICAAUCAQACAgQABAIBAAICAQACAgcAArMHF4EBAdsBBQAB3QEBswcLAgEcAQABgQEEAAG9BwQAAR0B2wEFAAHdAQGHAQsCAYEBCwABhwEB2wEFAAHdAQGHAQsCAYEBCwABHAHbAQgABAIBgQEGHQYAAYEBBAABgQEB2wEIAAGBAQEcAYEBAQABiAEFAAGzBwIAAR0CiAECgQEEAAGBAQHbARIAAh0BAAQCAYEBBAABgQEB2wERAAEzAYEBAbMHAdYDAbMHAgIBAAGBAQQAAYEBAdsBEQABMwGBAQECAbMHAwIBAAGHAQQAAYEBAdsBEQABMwGBAQYCAYcBBAIBgQEB2wERAAEzAYEBA4gBAYEBAgIBIwICAYEBAogBAdsBEQABEwEjAYgBAwABhwECgQEBiAECgQEBAAGBAQHbARIAASMBgQEDAAKBAQGIAQOBAQEAAeQHAdsBEgABIwKBAQEAAYcBBoEBAQABiAEB2wESAAEjAYEBAYcBAoEBAogBAx0CgQEBiAEBgQESAAcjAwABIwIAASMSAAGBAQEAAYEBAQABgQEBAAGBAQMAAYEBAgABgQHHAwAEAgMAAgICAAICAQACAgEAAQIBAAICAQABAggAAbMHE4EBARwDgQEBhwEHAAGHAQsCARwBvQcFAAHkBwIAAdEMAQABhwEHAAEcCwIBgQEGAAHkBwQAAYcBCQAKAgEdBgAB5AcEAAGHAQkABAIBgQEFHQGBAQYAAYEBBAABhwEKAAOBAQGIAQUAAoEBAQACiAEDgQEEAAGBARMAARwBAgGzBwQCAYEBBAABgQETAAGBAQECAbMHAgIBAAECAYEBBAABgQESAAFUAYEBBgIBgQEEAAGBARIAAVQBgQEBAgEAAb0HAwIBHQQCAYgBEgABVAKBAQEdAQACgQEBAAMCA4EBEgABEwEjBQABhwEBgQEBAgKBAQEAAYEBGQAFgQEBAAGBARkAAYEBAYgBAh0BgQEBAAKBARgAAYEBAwADgQEBHRgAASMDAAEjAgABI+YDAAQCAwADAgEAAgICAAYCAgABAggAArMHFYEBAocBBgAB3QEBswcLAgGBAQIcAQABgQEBAAKBAQQAARwGAAHdAQGHAQEACgIBgQEBHAGBAQEdAQADgQEEAAHkBwcAAd4BAQAKAgGBAQIdBYEBBAAB5AcHAAHeAQIACQIBgQEBHQaBAQQAAYEBBwAB3gECAASBAQUdCIEBBAABgQEHAAHeAQsACIEBBAABgQETAAGIAQeBAQQAAYEBEwABiAEHgQEEAAGBARMAAYgBBoEBAR0EAgGIARMAAYEBAogBARwDgQEEAgGIAQGBARMAASMFAAGBAQIAAoEBAQABgQETAAGBAQgAAh0BAAHkBx0AAYEBAQABgQEdAAGHAQGIAQKBARwAASMCAAEjHAABgQECAAGBAcYDAAECAQABAgMAAQIBAAECAQADAgEAAQIBAAUCAQABAgEAAQIHAAGzBxSBAQGIAQKBAQGHAQYAAd0BAbMHCwIBHAYAAeQHBAABHQYAAd0BAYcBCwIBgQEGAAHkBwQAAYcBBgAB3QEBgQEB2wEKAgGBAQYAAeQHBAABgQEGAAHdAQEAAdsBAQAJAgGIAQYAAYEBBAABgQEGAAHdAQEAAdsBAQAHgQEBHAGIAQGBAQUdAoEBBAABgQEGAAHdAQEjAdsBCgAIgQEEAAGBARMAAYgBBoEBAR0EAAGIARQAAYgBBoEBBAABgQEUAAGIAQWBAQEdBAIBiAEUAAKBAQEcAYcBAR0EgQEBAgKBAR0AAR0BAAGBAR0AAR0BAAGIAR0AAYcBAQACgQEcAAGIAQGHAQGIAQEdHAABIwIAASPmAwABAgIAAQIBAAICAQACAgIAAQIBAAMCAQACAgIAAgIIAAGzBxOBAQEAAoEBAocBBwABswcLAgGIAQYAAeQHBAABHQcAAbMHCwIBgQEGAAHkBwQAARwGAAHdAQGHAQEACgIBgQEGAAHkBwQAAYEBBgAB3QEBgQEDAAgCAYEBBgABgQEEAAGBAQsAAoEBAYgBAQADiAECgQEBiAEGgQEEAAEdBwABIwsAB4EBAR0EAAGBAQcAAYEBDAABiAEGgQEEAAGIARUABoEBBAABgQEVAAGIAQWBAQQCAYEBFQABgQEBiAEBgQEBiAEEgQEBAgKBAR0AAR0BAAGBAR0AAYgBAQAB5AcdAAGBAQEAAYEBHQADhwEBgQEcAAEjAgABIxwAAYEBAgABgQHGAwABAgQAAQIBAAECAQADAgMABgIBAAICCAABswcTgQEBiAEDgQEBswcHAAGzBwsCAYEBBgAB5AcEAAGHAQcAAYcBCwIBgQEGAAHkBwQAAeQHBwABHQsCAYEBBgAB5AcEAAHkBwcAAYcBAQAKAgGBAQYAAYEBBAABHQHbAQYAAYEBAgACgQEBiAEBHAGIAQGBAQEcBYEBAR0CAAGBAQGIAQQAAYcBAdsBBgABIwcAASMDAASBAQICAoEBBAABgQEB2wESAAiBAQQAAYEBAdsBEwABiAEGgQEEAAGBAQHbARQABYEBBQIBgQEB2wEUAAKBAQGHAQGBAQEcBoEBAdsBEgABIwkAAR0BAAGHAQHbARwAAYEBAQABgQEB2wEcAAGIAQEAAoEBHAAChwEBgQEBHRwAASMCAAEj5gMAAgIBAAICAQABAgEAAgIDAAICAQACAgIAAQIBAAECAQABAgcAArMHE4EBAYgBARwBgQEBswcHAAGzBwsCAbMHBAABswcBAAHkBwQAAbMHAdsBBgABHAsCAYEBBgAB5AcEAAGHAQHbAQYAAYcBCwIBgQEGAAHkBwQAAR0B2wEGAAEcCwIBgQEGAAGIAQQAAYcBAdsBBgABgQEBAAKBAQOIAQiBAQEdAgABhwEBiAEEAAGHAQHbAQYAASMDAAHRDAMAAYEBAx0BswcDgQECAgKBAQQAAR0B2wEGAAGBAQcAASMDAAeBAQGHAQQAAYgBAdsBEwABiAEFgQEFAgGBAQHbARMABoEBBQIBgQEB2wETAAOBAQEdAYgBAYEBAYcBA4EBAogBAdsBEgABIwkAAYEBAQABhwEB2wESAAGBAQkAAYgBAQAB5AcdAAGIAQEAAYEBHQACgQEBhwEBgQEcAAEjAgABIxwAAYEBAgABgQHGAwABAgEAAwIBAAMCAwACAgEAAQIEAAQCBgABZAEAASMWgQECswcHAAEjAYEBCgIBiAEBnggCkggBzwEBswcBAAGIAQK9BwIAAbMHAQAC3gEEAAEdCwIBgQEEAAEdAQABgQEEAAGBAQLeAQMAAd4BAQABIwsCAYEBBgABgQEEAAGBAQLeAQMAAd4BAWQBIwGHAQoCAYEBBgABiAEEAAEdAt4BAwAB3gEBZAEjCoEBAbMHAoEBAR0CAAKHAQGBAQQAAYcBAd4BBAAC3gEBIwcAArMHAoEBAbMHBgIBhwEEAAGBAQHbAQQAAt4BCAABgQEDHQGzBwsCAYEBAdsBBAAC3gEIAAEjAwAIgQEEAgGIAQHbAQQAAt4BDAAFgQEBAgKBAQQCAYEBBQAC3gEMAAGIAQOBAQGIAQEAB4EBBQAC3gEMAAEjCQABgQEBAAGBAQUAAd4BFwABgQEBAAGHAR0AAYEBAQABhwEBgQEBZBsAAYgBAoEBAR0BZBsAASMCAAEjfgABgQEBAAGBAR0AAR0BgQEBHQGBARwABCMcAAGBAQEAAYgBhgIAAQIBAAQCAQADAgIAAQIBAAECAQACAgIAAwIBAAMCBAABswcLgQEBIwsCBLMHAgAB3QEBAAGHAQuBAQEjAogBA4EBAbMHAYEBAYgBAoEBAYgBA7MHAR0CAAHdAQEcDIEBASMIgQEBiAECgQEBhwEBswcBhwEBswcCAAHdAQEcDIEBASMEgQEBiAEBhwEDgQEBHAKBAQGHAQGBAQGHAQIAAd0BAocBC4EBASMBiAEBgQEEhwEBgQEBHAWBAQIdAgAB3QEBhwECgQEChwEBgQEBhwEDgQEBhwECgQEBIw2BAQKHAQEAAt0BAYcBAYEBAocBAwACgQEEswcBgQELAgOBAQGHAQEAAt0BAYcBAh0BgQEDAAGBAQEcAR0BhwEDgQELAgKBAQGIAQGBAQEAAd0BASMBgQEBHQGIAQKBAQEAAR0BHAKBAQMdBIEBAQIDgQEEAgSBAQEAAd0BASMHgQEBiAECgQEDAAOBAQICA4EBBAIEgQEBAAHdAQEjBYEBAYgBAYEBAYcBAoEBAwABgQEBHQGBAQIAAocBAR0BHAKBAQGIAQOBAQGIAQEAAd0BCyMDAAEjCQABHAEAAoEBAYgBAYEBAQAB3QEBgQEBAAGBAQEAAYEBAQABgQEBAAGBAQEAAYEBAwABgQEJAAGBAQEAAYcBAoEBAYcBGgABgQEBAAOBAQGHARoAAYcBA4EBAYgBAYEBGgABIwEAASMBgQECIxoAAYEBAQABgQEBhwECgQEcAAGBAQOHARwAAYcBAYEBAYcBAYEBGgAGgQEaAAEdBYEBGgACIx4AAYEBiQIAAgIBAAICAQABAgEACwIBAAECAQAFAgQAAbMHFgIDgQEBswcBgQEBswcCAAHdAQHcARQCBYEBAbMHAYEBAbMHAgAB3QEB3AEBABMCBYEBAYcBAYEBAYcBAgAB3QEBABQCCIEBAgAB3QEBABQCCIEBAgAB3QECGAESAxgDEgwCB4EBAYcBAgAB3QEBEwEvARMEAAG9BwHOAQGIAQsCCIEBAgAB3QEBnggCkggGAAGBAQsCCIEBAgAB3QEDEwYABIEBBAIBAAuBAQIAAd0BAZ4IApIIBgABiAEDHQGBAQMCAQAGgQEBLwSBAQIAAd0BAYEBAYgBAYEBAocBAYgBBIEBAwABgQEBHQGBAQIAAYEBAR0EgQEBvQcEgQEaAAEcAQAEgQEaAAGBAQEAA4EBAYgBGgABHAEAA4EBAYcBGgABHASBAQGHARoAAiMEgQEaAAGBAQGHAQKBARwAAYEBAYcBAYEBHQABhwEBgQEeAAGBAR4AAYEBBQABhwEZAAEjqAIABQIBAAECAQAEAgIAAgICAAECBAABAgEAAgIBAAECAwABswcWAgeBAQIAAd0BAbMHFAIIgQECAAHdAQEAFAIIgQECAAHdARUCCIEBAgAB3QEVAgiBAQIAAd0BBBIBGAISAhgMAgiBAQIAAYgBCQABiAELAgiBAQIAAeQHCQABiAELAgiBAQIAAeQHCQABgQEHAgyBAQIAAYcBCQAEgQEEAgyBAQIAAYgBAoEBAR0BAAGIAQGHAQKIAQKBAQMdAoEBAgAMgQECAAEjFQAB3gEBHAGBAQEABIEBAgABgQEVAAHeAQEcAYEBAQAEgQEYAAHeAQGHAQGBAQEAAoEBAYcBAYEBGAAB3gEBHQSBAQGHAQGIARgAAd4BASMFgQEBiAEYAAHeAQEdAQACgQEBiAEaAAHeAQGHAQEAAYEBAYcBGwAB3gEBgQEBiAEBgQEcAAOBAR0AAR0BgQEFAAGIARgAASMfAAGBAYkCAAICAgACAgMAAgIBAAECAQADAgEAAwICAAQCAgABAgIAAbMHFQIIgQECAAGzBxUCCIEBAgABHBUCCIEBAgABiAEVAgiBAQIAAYcBFQIIgQECAAGHAQkSDAIIgQECAAGHAQMTAwADEwGBAQsCCIEBAgABiAEBnggCkggDAAGeCAKSCAGBAQsCCIEBAgABgQEDEwMAAxMBgQEHAgGBAQICCYEBAgABgQEGAAGeCAKSCAGBAQMdBAIMgQECAAGBAQEdAYEBAwABiAEIgQEBAAOBAQEdCoEBAgABIxQAAd0BAYgBAoEBAYAEBIEBFwAB3QEBHQKBAQGIBASBARcAAd0BAR0DgQEBiAECgQEBhwEXAAHdAQGHAQKBAQKIAQKBAQEcFwAB3QEBIwGBAQQjAYEBAYcBFwAB3QEBHQKIAQOBARkAAd0BAYEBAYgBAoEBAYgBGgAB3QECgQEBhwEBgQEcAAKBAQGHARwAA4EBBQABgQEXAAEjqgIABAIBAAMCAwACAgEADQIBAAICAgABswcHgQENAgmBAQMAAbMHAYEBAYcBBIEBDQIJgQEDAAEcAocBBIEBDAIKgQEDAAEcAbMHARwBhwEDgQEMAgqBAQMAAYcBAYgBAbMHAYcBARwCgQEMAgqBAQMAAogBAYcBAYgBAbMHAoEBDAIKgQECAAEjAYcBAYgBA4cBBIEBCgIKgQECAAEjAYEBAYcBA4EBAYcBA4EBCAIMgQECAAEjA4EBAocBBIEBCAIMgQECAAEjAYgBCYEBBwIMgQECAAEjCIEBAQABgQEBhwEBHAKBAQEAARwBiAEBHAuBAQIACCMMAAHdAQGIAQKBAQMAAYgBAoEBAgABgQEBAAGBAQEAAYEBAQABgQENAAHdAQEdAYgBAYEBAwADgQEWAAHdAQOBAQQAAoEBFgAB3QEBHQKBAQQAAoEBFgAB3QEBIwGBAQEjHAAB3QEBHQGBAQGIARwAAd0BAYcBAYEBAogBAYEBGgAB3QEBgQECAAGIAQGBARoAAoEBAYcBBIEBGQABHQOBAQIAA4EBAYcBFgABIx8AAYEBkgIAAwIBAAUCAQABAgIABAICAAMCBAABgQECZAEAAmQCgQEKAguBAQMAAbMHAmQBHwJkAYEBCwILgQEGAANkAYEBDAIKgQEIAAFkAYEBDQIJgQEJAAGBAQ0CCYEBCAABZAGHAQwCCoEBCAABZAGHAQoCDIEBBwACZBeBAQcAAmQXgQEIAAFkAYgBFoEBCQABZAEdAYEBAhwBgQEBhwEBHQ+BAQkAAiMLAAHdAQGIAQKBAQMAAYgBAhIJAAGBAQwAAd0BA4EBBAACgQEWAAHdAQEcAoEBBAABgQEBHBYAAd0BARwCgQEcAAHdAQMjHAAB3QEBHAKBARwAAd0BAoEBAYcBHAAB3QEEgQEbAAeBARkAAoEBAYcBBIEBAYgBAoEBFgABI6wCAAICBAADAgIABQIDAAECAgABAgEAAwIBAAECAwABhwEBswcDAAFkAoEBCgILgQEHAAJkBIEBCAILgQEIAAFkA4EBCQILgQEJABeBAQgAAWQBhwEBAhWBAQgAAWQCiAEVgQEIAAFkF4EBCQAXgQEJAAGHARaBAQkAF4EBCQACgQEBHQGIAQSBAQEcDoEBCQABIwF+ASMJAAKBAQESAxgFEhUAAd0BAYEBBwABHAGBARUAAd0BAYEBHgAB3QEBgQEeAAHdAQEjHgAB3QEBgQEeAAHdAQGBAR4AAd0BAYcBA4EBGwAIgQEYAAEdA4EBAocBBYEBFQABIx8AAYEBjQIAAQIFAAICAQABAgEABQICAAICAgAFAgUAARwBAAGBAQMAF4EBCAABZAGzBxaBAQkAF4EBCAABZBeBAQgAAWQBhwEWgQEJAAEcA4EBAYcBEoEBCQADgQEBiAEQgQEBswcCgQEJAAGIAQOBAQGIAQ+BAQEdAoEBCQACgQEBhwEBgQEBhwEQgQEBMAGBAQkAAYEBAYcBAYgBAYcBAQIBiAECgQEBAg6BAQkAAYEBATABgQEBiAEBAAGIAQKBAQEAAoEBAYgBC4EBCQABIwF+ASMJAAGBAQESARgEEgEYAxIJAAGBAQwAAeQHAgAHnQgWAAHkBx4AAd0BAeQHHgAB3QEB5AceAAHdAQEjHQABVAHdAQGHAR0AAVQB3QEBiAECgQEbAAFUAd0BB4EBFwABVAKBAQGHAQMCAYcBAYEBAYcBAYEBAYgBFAABEwEjAgABuwKxAgACAgEABAIDAAECAQAKAgkAAbMHAoEBAYcBAYgBAYcBBIEBAocBC4EBCQABswcBiAEBgQEBiAEEgQEBhwEBswcBhwEMgQEJAAGzBwKIAQKHAQKBAQKHAQGBAQGHAQGBAQGHAQqBAQkAA4EBAYcBBIEBAYgBAYEBAYcBDIEBCQAChwEBiAEEgQECiAEChwEMgQEJAAGzBwGBAQGHAQWBAQKHAQEdDIEBCQABhwEIgQEChwEBHQeBAQGzBwGBAQGzBwGBAQkABoEBAYcBA4EBAR0BhwEBiAEGgQEBHAOBAQkABoEBAgIBhwEBgQECiAEIgQEBvQcBAAGBAQkAAoEBAYgBAYcBAoEBAh0BhwEBgQEBiAEJgQEBvQcCgQEJAAKBAQIdAYEBAx0MgQEBvQcCgQEJAAIjAwABVgYAAYEBAxIBAAISARgBAAESARgYAAGdCAEAA50IAQACnQg1AAHdAR8AAd0BAeQHHQABMwHdAQHkBx0AATMB3QEBIx0AATMB3QEBhwECgQEbAAEzCIEBFwABMwEdAoEBAwIDgQEBiAEVAAETASMBzAEDAAG7AhoAAYEBmAIAAgIBAAECAQACAgEABQICAAECAQABAgkACIEBArMHAocBAbMHCoEBCQABswcGgQEBhwECswcBHQIACoEBCAABZAKHAQaBAQGHAQGzBwGHAQIACoEBCAAB3QEChwEEgQEBhwEBgQEBAAGBAQFkAgABhwEIgQEBAggAAd0BARwChwEFgQEFAAmBAQECCAAB3QEDhwEFgQEDAAFkAQAKgQEIAAHdAQKHAQaBAQQAAWQHgQEBswcCgQEIAAHdAQGIAQeBAQQAAWQJgQEBiAEIAAHdAQGHAQWBAQGHARCBAQoAAYEBAYgBAoEBAQIRgQEJAAKBAQQdAYEBAx0NgQEJAAEjBgABpAEEAAGBAQEYARIBGAcSCQABgQELAAHdAQHkBwEAA50IAQACnQgXAAHdAQHkBx4AAd0BAeQHHgAB3QEB5AceAAHdAQEjHQABVAHdAQGIAR0AAVQB3QEBgQEBAAGBARsAAVQB3QEBgQEBAAWBARcAAVQCgQEBAAMCA4EBFgABEwEjAQABkggBAAK7Aq8CAAQCAQADAgMAAQICAAUCAQACAgkAAocBBYEBA7MHAgABhwEJgQEBAggAAWQBswcFgQEBhwEBgQEEAAFkAYcBCIEBAQIIAAFkBoEBAYcBAYEBBAABZAmBAQECCAAB3QEBswcGgQEBHQUAAYcBCIEBCQAB3QEDhwEDgQEBiAEBgQEFAAGHAQiBAQkAAd0BAYEBAocBA4EBAYgBAYEBBQABhwEJgQEIAAHdAQEcBYEBAocBBQAKgQEIAAHdAQiBAQUAAR0JgQEKAAeBAQQAAR0JgQEBiAEKAAGBAQGIAQGzBwGBAQGHAQKBAQQAAYEBAYcBCIEBAYgBCgABgQEDswcChwEQgQEJAAEjBbMHByMBgQECEgEYARICGAISCgABIwUAASMBgQEBAAGBAQEAAYEBAd0BAYEBEgABIwUAASMFAAHdAQGBARIABx8FAAHdAQGHAR4AAd0BASMeAAHdAQGBAR4AAd0BAYcBHgAB3QEDgQEcAAGBAQGHAQaBARgAAR0BgQEBhwEDAgGBAQGHAQGIARcAASMBqAEBkggdAAGBAZMCAAICAQABAgEAAwIGAAMCDgABZAGzBweBAQIAAdwBAgABZAWBAQGzBwGBAQICCQACswcGgQED3AECAAFkAYcBBoEBAbMHAR0JAAGzBwaBAQGHAQPcAQIAAWQBhwEFgQEBswcBAgoAAYcBB4EBA9wBAgABhwEIgQEKAAEcAYcBBIEBAYgBAR0D3AECAAGHAQiBAQoAAYcBBoEBAYcBA9wBAgABHQeBAQGIAQoAAYgBBYEBAYgBAYcBA9wBAgABHQGHAQeBAQoABoEBAYcBBNwBAgABgQEBhwEHgQELAAaBAQEAA9wBAgAJgQELAAGBAQKHAQOBAQEAA9wBAgAJgQELAAOBAQGzBwGHAQGBAQEAA9wBAwABhwEHgQELAAGzBwPXAwGzBwEjAQAD3AEDAAGBAQESARgFEgEYCgAB5AcDAAHkBwGBAQcAAYEBHwABhwESAAYfBwABgQEfAAEjHwABgQEfAAGBAR8AAoEBHQAGgQEBiAEZAAGBAQGHAQMCAYEBAYgBGQABIwGeCAG7AgEAAbsCrgIABAICAAECCQADAgIAAgIGAAFkAQABgQEBswcBgQEBswcEgQEBiAEGAASBAQWzBwgAAYEBAbMHBoEBAbMHAdsBBAABZAGHAQSBAQGzBwGBAQoAARwGgQEChwEB2wEFAAaBAQsAAR0CgQEBhwEEgQEBhwEB2wEEAAGHAQeBAQoAAd0BAYcBAoEBAYcBBIEBBQABswcHgQEKAAHdAQiBAQUACIEBAYgBCQAB3QEEgQEBhwECgQEGAAEcAYcBB4EBCQAB3QEBhwEGgQEBZAUAAYEBAYgBBYEBAogBCQAB3QEBhwEGgQEGAAGBAQGHAQeBAQkAAd0BAYEBAYcBBYEBBwAIgQELAAKBAQGHAQOBAQcACIEBCwAFswcBIwcAAYEBBBgBEgIYARIKAAXkBwgAAYEBEgAF5AcIAAGHARQABB8HAAGHAR8AASMfAAGBAR4AAWQCgQEeAAKBAR0ABYEBAYgBGgABHQGBAQGHAQGBAQKIARoAASMfAAGBAYkCAA==")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Dt.c)("gJUBAAGBAR8AAR0fAAEjHwABiAGfAgACAh4AA7MHAYEBHAABHQGzBwGHAR0AAh0BswcdAAGBAQEdAYcBHQABhwEBHR4AAocBHgABhwEBgQEeAAKBAR4AAoEBHgACgQEeAAKIAR4AAYgBHwABgQEfAAGHAR8AAYEBHwABIx8AAYgBHwABhwEBAAJkHAABgQEBAAJkHAADgQEBZBwAA4EBHgACIx8AAYEBnQIAAQIBAAICHAABgQEBswcBgQEBhwEcAAKBAQKHARwAAYEBAocBAR0cAAKBAQGzBx0AA4EBHQABhwECgQEdAAOBAR0AA4EBHQABgQEBiAEBgQEdAAOBAR0AAYEBAocBHQABgQEBhwEBgQEdAAKIAQGBAR0AAYcBAYEBAYgBHQABhwEBgQEBiAEdAAGHAQIjHgAChwEeAAGBAQGIAR4AAYgBAYEBHgACgQEBZBwAAYcBAYgBAoEBHwABI74CAAECHQAEgQEcAAOBAQGHARwAA4EBAYcBHAAEgQEcAAOBAQGzBxwABIEBHAADgQEBiAEcAAOBAQGIARwABIEBHAADgQEBiAEcAASBARwABIEBHAADgQEBhwEcAAGBAQKIAQGHARwAAYcBAYgBAYEBAYcBHAABiAEBgQEBAAEjHwABgQEfAAGHAR8AAYgBHwABgQEcAAGIAQGHAQGIAQGBAd4CAAICHAAEgQEcAASBARwAA4EBAYcBHAAEgQEcAASBARwABIEBHAAEgQEcAAOBAQGIARwABIEBHAADgQEdAASBARwAA4EBAYgBHAAEgQEcAAGBAQKIAQGBARwAARwBiAEeAAGHAQGIAZ4BAAGBAQGIAd4CAAECAQACAhwABIEBHAAEgQEcAAOBAR0AA4EBHQADgQEdAAKBAQGIAR0AA4EBHQAEgQEcAASBARwABIEBHAAEgQEcAAKBAQISHAABgQEBiAEeAAGHAQGIAR4AAYgBAYEBvgEAAYgB4QIAAQIdAAOBAQECHAACgQEBAgEdHAADgQEdAAKBAR4AAoEBHgACgQEeAAOBAR0ABIEBHAADgQEdAASBARwAA4EBAYgBHAACEgEYARIcAAGBAQGIAR4AARwBgQHeAQABiAHfAgABAgEAAgIcAAKBAQECAbMHHAABgQECAh0AAoEBAQIdAAKBAR4AAoEBHgACgQEeAAOBAR0AA4EBHQADgQEBiAEcAASBARwABIEBHAACEgEYARIcAAKBAf4BAAGBAd8CAAECAQACAhwAAYEBAgIBswccAAGBAQECAR0dAAGBAQGzBx4AAQIfAAGBAR8AAoEBHgABgQEBiAEBgQEdAAOBAQGIARwABIEBHAAEgQEcAASBARwAARIBGAISHAADnQjeBAACAh0AAYEBAQIBswcdAAGBAQGzBx4AAQIfAAEdPwABgQEfAAGBAR8AAYEBAYgBHgABiAEDgQEcAAOBAQGIARwAA4EBAYgBHAACEgEYARIcAAGdCN8EAAICHgACAgGzBx0AAQIBswceAAEdXwABgQG/AQABGAIS/QQAAwIdAAICAbMHHQACswe+AgABEv8EAAICHgACswfeDwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("CAACAgIABQIIAAMCCwABZAGzBwEjA7MHAoEBASMBHQYAAWQDgQEBswcMAAEdASMDswcCgQEBIwGzBwYAAWQDgQEBswcMAAEcASMBHQGzBwKIAQGBAQEjCAABiAEEgQELAAHdAQEjAYcBAYgBARwCgQEBIwcAAogBA4EBAYgBCwAB3QEBIwGBAQMcAYEBASMHAAGHAQWBAQsAAd0BASMCgQEBHAGIAQGHAQEjBgABHAaBAQsAAd0BASMCgQEBhwEBHAGHAQEjAWQFAAKHAQSBAQGIAQsAAd0BASMBgQEBhwEBiAEChwEBIwYAAYcBBoEBCwAB3QEBIwSBAQGIAQEjBgABHQaBAQsAAd0BASMFgQEBIwcAAYEBAYgBAYcBAoEBAYgBCwAB3QEBIwEABIEBASMIAAKHAQOBAQwAASMCAAQjCAABhwECEgEYAQACEgoAASMDAAGBAQEAASMIAAGIARAAASMFAAEjCAABiAEVAAIfCAABgQEeAAFkASMeAAFkAYEBHgABZAGHAR4AAWQBgQEfAAKBAR4AAoEBAogB0wIAAQIJAAMCDgAB3AEBAAHcAQEAAYcBAR0IAAFkAYEBArMHDgAB3AEBAALcAQGBAQGHAQcAAWQDgQEBswcNAALcAQEAAdwBCgABswcDgQEOAALcAQEAAdwBAWQJAAKzBwKBAQ4AAtwBAQAB3AEKAAGzBwGBAQGIAQGBAQ4AAtwBAQAB3AEKAAKHAQOBAQGIAQwAAtwBAQAB3AEKAAGHAQGBAQGHAQOBAQwAAtwBAQAC3AEBAAFkBwABhwEFgQEMAALcAQEAAtwBCgAEgQEBiAEMAALcAQEAAtwBCgAEhwEBgQEMAAHcAQIAAtwBCwABhwEDgQEPAALcAQsAAYcBAhIBGAESGgABZAGBAR4AAWQBhwEfAAGHAR8AASMeAAFkAYEBHwABgQEfAAGIAR4AAoEBgAMAAwIaAAJkAQABgQEBswcBgQERAAFkCQACZAKBAR4AAYEBAYcBHAABZAEAAocBHgABgQEBiAEdAAFkAoEBHgABHQGBAQGIAR0AAogBAYEBGwABhwEDgQEdAAFkAocBHgACgQEeAAKBAQESHQABhwEBgQEeAAGBAQGHAR4AAoEBHgACIx4AAocBHgABiAEBhwEeAAKIAbIDAAFkCAABZAQAAYcBGwABZAEAAWQBAAGzBx8AAbMHHwABgQEfAAEcHgABgQEfAAGBAT4AAWQfAAFkQQABhwEfAAGBAR8AAYcBHwABgQEfAAEjHwABhwEfAAGBAaPjAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Dt.c)("gIACAA==")
          }]),
          ruinStoneLarge3: Mt("ruinStoneLarge3", {
            x: 38,
            y: 39,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Dt.c)("gFEAARwfAAEcHwABhwEfAAGHAR8AAYcBHwABhwEfAAGHAb8NAAECHwABhwF/AAHbAR8AAdsBHwAB2wGhBgABAh0AAYcBArMHXQAB2wEfAAHbAR8AAdsBHwAB2wGgBgACAh0AAoEBAhwfAAEcngEAAYgBHwABHB8AARwfAAEcHwABiAEfAAGIAR8AAYgBHwABiAEfAAGIAR8AASP9AwABAgIAAQIcAAOHAQEcHQABHAKHAR0AA4cBHgABhwEfAAGHAR4AAocBHQACgQEBhwEdAAKBAQGIAQGBARwABIEBHAACgQEBiAEBgQEcAAKBAQEfAYEBHAAEgQEcAAKBAQGIAQGBARwAAoEBAYgBARwcAAOBAQEcHAABiAECgQEBIxwAAogBARwdAAGIAQGBAQEcHQADgQEdAAKBAQGIAR0AAYEBAogBHQACiAEBHB0AAYEBAYgBARwdAAIKARwfAAGIAR8AAYEBHwABiAEfAAGIAR4AAYYBAYgBHQABHwKIAR0AAYEBAYgBAeQHHgACAh0AARkBHAGHAR4AARwfAAEcHwABhwEfAAGHAR8AAYcBHwABgQEgAAGIAR8AARwfAAGBAR8AAYEBHwABiAEfAAGIAR8AAYgBHwABgQEfAAEcHwABgQEfAAFtHwABgQEfAAGBAR8AAYgBHwABgQEdAAITARwfAAEKnwEAAYYBHwABgQEfAAGBAR0AAQIfAAEZAocBXgABhwEfAAGHAR8AAYEBQAABiAEfAAGIAR8AARwfAAGBAR8AAYEBAWQeAAGIAR0AAhIBgQEfAAGBAR8AAYEBHwABbR8AAeIHHwABbR8AAYEBHwABgQEfAAEcHQACEwGBAR8AAQq/AQABHx8AAYEBHQABAgGsAR4AARkChwEeAAGHAQHbAR4AAYcBAdsBHgABhwEB2wEeAAGIAQHbAX8AAYgBHwABiAEfAAHiBx8AAeIHIAABZBwAARgBEgGBAQFkHAABgQEBLwEcHQABgQEBAAFtHQABgQEBAAHiBx0AAYEBAQAB4gcdAAGBAQEAAeIHHQABgQEBAAFtHQABgQEBAAGIAR0AAYEBAQABgQEdAAEZARMBgQEfAAEKXQABYx8AAWMfAAFjHwABYyEAAYYBHwABAh0AARkChwFeAAEcAdsBnwEAAYgBHwABgQEfAAGBAR8AAYEBHwABgQEdAAISAYEBHwABgQEfAAGBAR8AAW0fAAHiBx8AAW0fAAGIAR8AAYgBHwABiAEdAAIZAYEBHwABCr8BAAEfHwABgQEfAAECHQABEwGBAQGHAR4AAYcBAdsBHgABgQEB2wEeAAGIAQHbAR4AAYEBAdsBXwABHB8AAYgBHwABiAEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAW0fAAGIAR8AAYgBHwABiAEfAAGBAR0AAhkBgQEfAAEKnwEAAYYBHwABgQEfAAGBAR8AAgIcAAKBAQIcHQAChwEBHB0AA4cBHgABhwEfAAGBAR0AAdsBAQABgQEdAAHbAQEAAYEBAYgBHAACgQECiAEcAAKBAQKIARwAA4EBAYgBHAACgQEBHwGBARwABIEBHAAEgQEcAASBARwABIEBHAABiAECgQEBIxwAA4gBHQADiAEdAAKBAQGIAR0AAoEBAYgBHQABgQEBHAGBAR0AARwBgQEBHB0AAoEBARwdAAIKAYEBHwABgQEfAAGBAR8AAYEBHwABHB4AAYYBARwdAAEfAoEBHQACgQEB5Ac9AAOHAQEcfAAB2wEfAAHbAR8AAdsBIQABiAEfAAEcHwABgQEfAAGBAR8AARwfAAEcHwABHB8AARwfAAEjnQQAAYcBARwBswfdBwABAh8AAYcB/wcAAYcBHwAB3gEfAAHeAZ8HAAECHwABhwEB2wEeAAEcAdsBHgABswcfAAEcHwABhwEfAAGHAR8AAYcBHwABiAEfAAGIAR8AAYEB3wUAAbMHAdsB3icA")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Dt.c)("nXgAAuQHART8BwAB5AcDFB0AARQBAAEUHQAB5Ae+BwAB5AcBFAGzBx8AARoBswceAAEUARoeAAHkB50HAAEUARofAAEaAbMHHwABGgHWAx8AARQfAAHkBx8AAeQH3AYAAeQHARoBswcfAAEaAbMHHgACGh4AAeQHnQcAAeQHAxodAAEaAQABFB0AAeQHvwcAAuQHARTgVwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Dt.c)("gHgAAuQH/gcAAhQB5AceAAEUHwAB5Ae+BwABswcBFAHkBx0AARQfAAEUHwAB5AegBwACFB0AAbMHARQeAAEavwcAAbMHARQB5AcdAAEaHwABFB8AAeQHnwcAAhQB5AceAAEUHwAB5Ae+BwAC5Af+VwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("EgAFAgEAAQIWAAGzBwEcARMBGQUTAYcBAbMHAWQUAAGzBwEcAS8BAAQQAc4BARwXAAGzBwGSCAEABZIIAbMHFwABgQEHAAGHARcAAYEBBwABhwEXAAGHAQcAAYcBFwABgQEHAAGHARcAAYEBBwABgQEXAAGBAQcAAYEBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQcAAYEBHwABgQEeAAEUAYEBHQACGgGzBxwAAhodAAGBAQEaHgABswcfAAHkB5wDAAMCAQACAgEAAgIVAAeHAQEcAYEBAYcBARwVAAGHAQEcAoEBAocBARwBgQEDHBUAC7MHFQADgQECcAHuBwJwAYcBAhwVAAOHAQFvAeUHAe4HAeUHAW8BgQEBhwEBHBUAA4cBAW8B5QcB7gcB5QcBbwOHARUAA4cBAW8B5QcB7gcB5QcBbwGBAQKHARUAA4EBAW8B5QcB7gcB5QcBbwKBAQGHARUAARwCgQEBbwHlBwHuBwHlBwFvA4EBFQABHAKBAQFvAeUHAe4HAeUHAW8DhwEVAAGBAQIfAXAB5QcB7gcB5QcBcAIfAYcBFQADgQEBhgEBcAHuBwFwAYYBA4cBFwACgQEBHwHuBwEfBIEBGAACgQEBhgEFgQEZAASBAQEaAbMHASMaAAKBAQEaAQAB5AcbAAGBAQEaHgABswcfAAHkB5sDAAICAQABAgEAAQIBAAECFwABswcBhwECswcBHAKzBwEcAbMHARwWAAHdAQGHAQcAARwB2wEWAAGzBwcAAbMHAdsBFQAB3QEBhwEHAAGHAQHbARUAAd0BAYcBBwABhwEXAAGHAQHcAQYAAYcBFwABhwEB3AEEAALcAQGHARcAAYcBAdwBBAAC3AEBgQEXAAGBAQLcAQMAAtwBAYcBFwABgQEC3AECAAPcAQGHARcAAYEBAtwBAgAD3AEBhwEXAAGBAQPcAQEAA9wBAYcBGAABFAXcAQEUAYcBGQABFAPcAQEUAVgBgQEaAAEUAdwBARQBUAEUASMaAAFYARQBWAEaHQABUAEUHgAB5AfbAwAC3AEFAALcARcAAdwBBwAB3AEXAAHcAQcAAdwBFwAB3AEHAAHcARcAAdwBHwAB3AEfAAHcAQIAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AFfAAHcAR8AAdwBjOQBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Dt.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Dt.c)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Dt.c)("gIACAA==")
          }]),
          ruinStoneMedium1: Mt("ruinStoneMedium1", {
            x: 11,
            y: 16,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("BAABAgEAAgIBAAECAgABAhcAA7MHAYgBAQACswcBiAECswcBAAGHARUAArMHAYgBAwABiAEBHQGzBwEAAYcBFwABiAEDAAGBAQEAAR0BAAGIARcAAYEBAwABiAEDAAGHARcAAYcBAwABgQEDAAGBARcAAYEBBwABiAEXAAGHAQcAAYgBFwABhwH7BQAFAgEAAQICAAMCFAABiAEEIgGzBwUiArMHEwABhwEBHAMiAbMHAR0BswcDIgGzBxQAAYgBArMHARwCIgKzBwEiARwBIgEcFAABgQECHAGzBwEiARwBswcBHAEiAbMHARwBswcUAAGBAQEiARwCIgGzBwIcASIBswcCHBQAAYEBBSIBHAIiAhwVAAGIAQMAARwCIgGzBwMiHgACIvcFAAciAQICAAICEQABHQwiArMHEQABswcLIgEcAR0TAAEdCiIBHBQACyIBHBQADCIUAAEiARwBIgEECCIYAAEcASICBAQiHAABHAEEASL1BQAJIhYAAbMHBSIDswcEIgGzBxIAAR0FIgOzBwQiAR0SAAGzBwUiArMHARwEIgEdEgABHAUiARwBswcBHAMiAR0TAAIiAQQDIgIcAbMHAyIBHBYAAiIBswcBIgEcBSIZAAciHAABHAEEAiLyBQALIgEAAwIRAAGHAQQiAbMHAYgBA7MHAYEBAyIBiAERAAGHAQQiAbMHAYgBArMHAQABiAEDIgGIAREAAR0EIgGzBwGIAQMAAYgBAyIBiAERAAGBAQUiAYEBAwABgQEDIgGIAREAAYgBAiICBAGzBwGBAQMAAYgBAyIBiAERAAGIAQUAAYEBAwABgQEDIgGBAREAAYEBBQABiAEDAAGBAQMiAYEBFwABiAEDAAGHAQMiAYgBGwABhwECHAEiAYcBGwABiAEDAAGHARsAAYEBAwABhwEbAAGIAQMAAYcBHwABhwHSBAABAgIAAgICAAMiFQABswcDIgGBAQGzBwQAArMHAiIBHREAAR0DIgYAA7MHASIBswcRAAEdAyIBiAEGAAEcAiIBHREAASIBBAGzBwEiAYcBBgABswcBIgEcFgABhwEGAAEcASIBswcWAAGIAQYAAiIBHB0AAiIBHB0AAyIcAAGHAQEiAbMHASIBhwEbAAGHAQMAAYcBOwABgQEjAAGHAdAEAAICAgABAgEAAQICAAMiAQITAAGzBwUiAYgBBAACswcCIgGzBxEAAR0DIgHPAQGIAQQAArMHAiIBHREAAbMHBCIBgQEFAAGzBwIiAbMHEQAEIgEAAYcBBQABHAEiAR0dAAEcASIBHB0AARwCIh0AAyIdAAMiHQABIgHRDAEiHAABhwEDAAGBAbAFAAICAQACAgEAAgIBAAMiBAIQAAEdBiIBswcDAAWzBxAAArMHBiIEAAOzBwEdEQABHQEiAQQBswcBHAYAAbMHARwBswcSAAEiARwKAAEcAR0eAAGzBwEcHgACHB0AASIBHAEiHQADIhwAAYEBAyIBgQEbAAGBAQEAAc8BAQABgQGxBQABAgIAAQICAAICAyIBAgIAAS8RAAKzBwQiAYEBAiIBAAGIAQOzBwGIARIAAbMHAiIBswcBIgEcAwABhwEBAAKzBwGIARIAASIBBAEiBgABhwEDAAGIAR8AAYcBHwABhwEfAAGBAR8AAYEBGwABgQEDAAGBARsAAoEBAQABhwEBgQEbAAKBAQOHAR8AAYcBHgABgQEBiAEeAAGBAdQEAAQCAQABAgIAAbMHFwABiAEEswcCIhkAAYgBAbMHAiIcAAGHAR8AAYcBgwcAAQIfAAEiARzXrwEA")
          }]),
          ruinStoneMedium10: Mt("ruinStoneMedium10", {
            x: 13,
            y: 30,
            z: 28
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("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")
          }]),
          ruinStoneMedium11: Mt("ruinStoneMedium11", {
            x: 11,
            y: 20,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("KQAB3gECAAHeAQMAAd4BATAXAALeAQEAAd4BAwAC3gEBAAHeARQAA94BAQAC3gECAALeAQEAAd4BFAAD3gEBAALeAQIAAt4BAQAB3gEUAAPeAQIAAd4BBQAB3gEVAALeAQIAAd4BBQAB3gGzBgABAgIAAQIBAAECAQABAgEAAwIBAAICAgABAgEAAgIFAAKBAQIcAQABHAEdAhwDHQIcAR0CHAEdARwCHQIcAR0BAAIdBgABgQECAAEdARwBgQEBHAGBAQEdAhwBHQGBAQEcAR0BHAKBAQEdARwBHQGIAQEdARwBHQcAAYEBAxwCgQEBHQEcAQABHAKBAQIdAgABgQEBHQEcAh0BgQEBHAIdCAACgQEBHQIcAYEBAR0DgQEBHAGBAQEcAYEBAxwBgQEBHAGIAQEcAR0BAAHbAQoAAYEBAR0DgQECHQEAAYEBARwBgQEBHAGBAQEAAR0BHAEAARwBgQECAAHbAQkAAYEBARwBiAEBHAHeAQGBAQEcAYEBAR0BgQECHAGBAQIdAYEBAR0BHAEdARwCAAHbAQsAAYEBARwBgQECAAEdAYEBAQABiAEBgQEBiAEBHQGBAQEAAYgBAYEBAYgBAoEBARwB2wEMAAEcBIEBAYgBAoEBARwFgQEBHAGIAQEcAYEBAYgBCwAEiAEBHAiBAQEcA4gBAoEBAYgBCwABiAEBgQEBHAKBAQGIAQiBAQKIAQEcAYEBAogBAYEBCwADgQEBiAEDgQEBiAEDgQEBiAEHgQEBiAECgQEKAAGBAQGIAQaBAQEAAYEBAYgBAoEBAYgBAoEBAYgBA4EBAQABgQEKAAiBAQGIAQEABIEBAYgBBIEBAcwBDAABiAEBgQEBiAECgQEBiAECgQEBAAmBARAAB4EBAQACgQECAAaBAQ8AAYEBAogBAoEBBgADgQEBiAEEgQENAAGIAQEAAYEBAQABgQEGAAGBAQEAAYgBAQABgQEBAAGBAcwDAAECAgABAgwAAgINAAJCAQACQgwAAkIBAAJCCgABQgE/AUIBOwFCAQAC3AECAAEzBgABQgE7AUIBPwFCCwABQgE7AkIBAALcAQEAAVQCMwUAAkIBOwFCCwABQgE7AUIBOwEzAUIC3AECVAIzAVQDAAFCATMBOwFCATsBQgsAAkIDMwFCAdwBAlQCMwJUAQABQgMzAUIB3AEBQg0AAUIDMwFCAlQCMwJUAUIDMwFCAQAC3AEKAAQMAUICMwFCAlQCMwJUAUIBMwEvAUICDALcAQoAAoMBAQACgwEDQgJUAjMBvQcB3AEDQgWDAQoABwwBGgJUATMBvQcBAAHcAQEaBwwKAAaBAQEaAQwCVAIzAQAB3AEBDAEaA4EBA4gBCgAGVAEMARQCVAHNAQEzAVQB3AEBFAEMBFQBAAFUDAAGFAJUAjMCVAYUDwAFVAYfBVQXAAKBARwAAYEBAVQCFAFUAYEBGQABgQEGAAGIAfIDAAEUBAACFAEAARQBAAQUAQACFBoAAtwBBgAB3AENAAHcAQkAAtwBBgAC3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBFAAB3AEJAALcARQAAdwBCQAC3AEyAAGBAUEAAYgBIAABiAEgAAGIASAAAYEBBAACgQEaAAOBAQFUAhQBVAKBAQGIARcAAYgBAwAB0QwBAAHdAQGBAfEDAAEcAQABHAcAARwBAAIcAQACHAEAAhwWAAHRDJYCAAGIASAAAYgBIAABgQEgAAGBASAAAYgBBAACgQEEAAGIARUAAoEBAYgBAVQCFAEAAYgBAYEBAYgBFwABgQEFAAHdAQGBAfUDAAECAgABAgYAAQIVAAFUAgABgwEBvQcDAAGDAQEAAYMBAb0HAYMBAVQB2wERAAGBAQgAARwBAAGBAQEAARwB2wEQAAHdAQGBAQgAAdwBAwABgQEB2wEQAAHdAQEcCAAB3AEDAAGIAQHbARAAAd0BARwIAAHcAQMAARwB2wEQAAHdAQEcCAAB3AEVAAHdAQGIAQgAAdwBAwABiAERAAHdAQGIAQgAAdwBAwABiAEOAAGBAQIAAd0BAYgBCAAB3AEDAAGBAQ4AASMBgQEBAAHdAQGBAQgAAdwBAwABgQEPAAEjAYEBAd0BAYEBCAAB3AEDAAGBARAAASMCgQEIAAHcAQMAAoEBEAABIwGBAQgAAdwBAwABgQEBIxEAASMBgQEEAAKBAQEAAdwBAgABgQEBIxMAASMCgQEBiAEBVAEvARQBVAHcAQKBAQEjFQABIwGIAQUAAd0BAYEBASOfBAAB3AEfAALcAR8AAdwBEAAB3AEOAAHcARAAAdwBDgAB3AEQAALcAQ0AAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEQAB3AEBAAHcAQsAAdwBHwAB3AEfAAHcARkAAoEBBAAB3AEWAAGBAQGIAQFUAc8BARQBVAGIAQGBAR4AAd0BAYEBmwUAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBAYEBHAABgQEBAAIUAVQBiAEBgQEfAAGBAbsHAAKBAR0AAVQCFAFUAoEBHwABgQG7BwACgQEgAAFUj7QBAA==")
          }]),
          ruinStoneMedium2: Mt("ruinStoneMedium2", {
            x: 19,
            y: 15,
            z: 19
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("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")
          }]),
          ruinStoneMedium3: Mt("ruinStoneMedium3", {
            x: 16,
            y: 18,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("JwABZPsHAALeAQMAAmQNAALeAQEAAmQHAAHeAQcAAd4BCwAB3gELAAHeAQcAAd4BHwABZB8AAWQfAAFktwYAAS4BAgMAAgIBAAECBwACAgIAAwIJAAGIAQGzBwEcAbMHAYgBAbMHARwBswcBiAEHAAGIAQGzBwEcAbMHAYgBAbMHARwBswcBiAEBZAUAAd0BAYgBAd4BAgABgQEB3gECZAGIAQcAAYgBAwABiAEB3gEBAAFkAYgBBgAB3QEBgQEDAAGBAQHeAQEAAWQBiAEB2wEGAAGIAQMAAYEBAd4BAQABZAGBAQYAAd0BAYEBAwABgQECAAFkAYEBBwABgQEDAAGHAQMAAYEBBgAB3QEBhgEBhwEBAAGHAQGGAQGBAQEAAYEBAYYBAYEBBQABgQEBhgEBgQEBAAGBAQGGAQGHAQEAAYEBAYYBBgAB3QECgQEDhwECgQECZAKBAQMABoEBA4cBAoEBDwABZJgGAAECAQABAgEAAQIBAAECBwABAgEAAgIBAAECAgABAggACbMHBgABHQmzBwgAAbMHAQADswcBZAOzBwUAA7MHAQADswcBZAGzBwkAAbMHAQABIgEcAbMHAQAEIgMAARwBswcBHAEiAQABswcBHAGzBwEAASIHAAHdAQEAASIBAAEiAhwBAAQiAgAEHAEiAQACHAEiAQABIgcAAd0BAYEBAiICHAIiARwBBAEiBgADIgMcAiIBgQEGAAHdAQGBAQUAAWQRAAGBAakGAAICAQABAgIAAgIGAAMCAQACAgEAAgIHAAEcCLMHAR0FAAmzBwEcCQAIswcEAAmzBwsAAbMHAxwBswcCHAGzBwEiAwAEHAEdAhwCswcLAAGzBwMcAbMHARwDIgMABBwBswcDHAGzBwgAAd0BAQABIgEEAhwCBAEiAhwBIgMAAxwCBAIcASIBHAEiBwAB3QEBgQEBAAHRDBMAAdEMAQABgQGqBgAFAggAAQIDAAUCBwACswcBzwEHswcGAAmzBwgAAbMHAQADswcBZAEcAbMHBwACswcB3AEFswcJAAIiAxwBZAGzBwIcBQABIgEcAbMHAQADHAIiCQACIgMcAQABHAIiBQADHAEAAxwCIggAAYEBASIBHAEiAQQDHAEEAyICAAIcAQQBIgIcAQQCHAEiAYEBBwABgQEXAAGBAacGAAICAQACAgEAAQIJAAECAQAGAggAAYgBASIBZAEiAYgBAbMHARwBswcBiAEBZAYAAYgBAR0BHAGzBwGIAQOzBwGIAQcAAYgBASIBAAEcAYgBAdwBAQABZAGIAQcAAYgBAdwBAQAB3AEBiAEDswcBhwEHAAGIAQEiAhwBgQEB3AECAAGIAQcAAYEBAgAB3AEBiAEBHAIiAYcBBwABgQEBIgIcAYEBAwABgQEHAAGBAQMAAYEBARwCIgGHAQHbAQYAAYYBARwBIgEAAYYBAYEBAQABhwEBhgEBgQEFAAGBAQGGAQGBAQEAAYEBAYYBAiIBBAGGAQcAAYEBAwACgQEDhwECgQEDAAeBAQMAAYEBqAYAAQIBAAECEAAEAgkAAR0BAAEdAwACZAsABbMHCAABHAEAAbMHEQABHQKzBwHcAQgAAbMHAhwRAAEdARwBswcB3AEIAAMcEQADIgHcARsAAYEBASIBBAEiAYEBGwABgQEDAAGBAbwGAAQCGwABHAOzBwEcHQABswcB3AEJAAMcEgABswcB3AEKAAIiEgABswcB2wEdAAEcAQQBHBwAAYEBAgABZAGBAaoGAAECEAADAgoAASIBswcBHRAABbMHCAADswcRAAOzBwkAARwBswcBHBEAAxwdAAMcHAABgQEBHAEEARwBgQEbAAGBAQJkAQABgQEbAALeAR4AAt4BHgAC3gHLBQAEAg8ABQIHAAGIAQOzBwGIAQ4AAWQBiAEDswcBHQcAAYgBASIBswcBHAGHAQ8AAYgBA7MHAYgBBwABgQEBIgEcAQABhwEPAAGBAQMcAYEBBwABgQEDAAGHAQ8AAYEBAxwBhwEbAAGGAQMcAYYBGwABiAEDHAGHARsAAYgBARwBZAEcAYcBGwABiAEBHAEAASIBgQEbAAGBAQEiAQABIgGBARsAAYEBAwABgQEbAAGBAQMAAYEBGwABgQEDAAGHARsAAocBAgABhwEcAAKHAQEAAYEBqAQAAQIBAAECEQACAgoAArMHAR0PAAFkBLMHAR0IAAEiAbMHAR0PAAJkA7MHHQABswcCHB0AAxwcAAGBAQMcAYcBGwABgQEDHAGHARsAAd0BASICHAFkGwAB3QEBHAFkARwdAAEiAQABIhwAAYEBAwABgQFfAAGHAR8AAYcBuwQAAgIBAAECCgABswcBHQ4AAWQBAAEcA7MHARwJAAIcEQABZAEdHgABZAEdHwABswceAAMcHAABhwEDHAGBAQFkGgAB3QEDHAFkHAADIgFkGwABgQEBIgFkASIBgQEbAAGBAQNkAYEBHwAB3gGIBQABAgEAAQIQAAQCCQABswcBHQGzBxAABbMHHAABswcBAAEdHQABHQEAAbMHHQABswcBAAEcHAABhwEDHAGBARsAAYcBAxwBgQEcAAIcASIdAAIiARwdAAMiAWQbAAGBAQEAAc8BAWQBgQEBZB4AAWQB2wGaBQABLwICAQABAggAAhwRAAGIAQGzBwEcAbMHAYgBGwABiAECAAHdAQGIARsAAYEBAgAB3QEBiAEbAAGBAQIAAd0BAYEBAdwBGgACgQEBAAGBAQGGAQHcARoAAocBAoEBAYgBAdwBGgABhwECAAHcAQGIAQHcARoAAYgBAgAB3AEBgQEB3AEaAAGBAQEAAYEBAQABgQEB3AEaAAGIAQOBAQGIAQHcARoAAYEBAwABgQEB2wEaAAGBAQMAAYEBGwAChwEBAAKBARsAAYEBAocBAoEB/gQAAdwBHwAB3AEfAALcAR4AAtwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAaSFAQA=")
          }]),
          ruinStoneMedium4: Mt("ruinStoneMedium4", {
            x: 20,
            y: 15,
            z: 23
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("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")
          }]),
          ruinStoneMedium5: Mt("ruinStoneMedium5", {
            x: 16,
            y: 24,
            z: 18
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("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")
          }]),
          ruinStoneMedium6: Mt("ruinStoneMedium6", {
            x: 21,
            y: 15,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("BwABHIAIAAEcLQABZAsAAWQfAAGWAZ8HAAMCAwACHAMAAQIBAAICAQAFAgsAAYgBAR0BHAEdAYgBA94BAYgBAR0BHAEdAYgBAR0BHAEdAYgBAR0BHAEdAYgBAWQKAAGIAQFkAt4BAYcBA94BAYEBAQAC3gEBiAEB3gECAAGBAQFkAt4BAYgBAZYBCgABgQED3gEBhwED3gEBgQEBAALeAQGIAQHeAQQAAt4BDAABgQED3gEBgQED3gEBhwEBAALeAQGBAQUAAd4BAdsBAYcBCwABhgEBgQEB3gEBgQEBhgEBgQEB3gEBhwEBhgEBgQEB3gEBhwEBhgEBgQEEAAHeAQGHAQGGAQsACoEBAYcBA4EBBQACgQELAAGBAQMAAYEBAwABgQEDAAGBAQcAAYEBiQYAAQIBAAQCAQABHAYABQIBAAECAQABAgkAAR0BAAQdAdsBAwAB7AMMHQoAAR0BZAEdAQABHQHbAQEAAd4BAQAB3QEBHAEAAx0BAAMdAd0BAR0BZAwAAR0BAAEdAdsBAQAB3gEBAAHdAQEdAQADHQEAARwDAAEdAdsBCwABHQEcAQACHQEcAd4BASICHQEAARwBHRMAAYEBATAGHAEAARwBHQEcAR0FAAEcASIBgQELAAGBARIAAR0BgQELAAFkoAYAAQIDAAECARwCAAMCAgACAgEAAgIBAAECCwABHAEdAQABMAHbAQMAAesDCx0BHAsAAR0BAAGzBwEdAdsBAwAB3QEBHQGzBwMdAbMHAx0BswcBAAHbAQsAAd0BAQABswcBHQHbAQMAAd0BAR0BswcDHQGzBwMdAbMHAWQB2wELAAIdAbMHAh0CAAEiAh0BswcDHQGzBwIAAR0CAAHbAQsAAYYBAcwBAb0HAQABHAEAAR0CHAIAAhwBIgEdAgABHAEAASIB2wELAAGBAQYAAdEMDAABgQGqBgABAgEABAIBAAIcAgADAgEABgILAAMdAQABHQQAAWYCHQEvCR0LAAFmAx0B2wEBAAHcAQEAAd0BAR0CAAIdAQAFHQFlCwAB3QEBHAIdAdsBAQAB3AEBAAHdAQEdAQABHAIdAQABHAMdDQAB3QECHQEcAR0BHAHcAQEiAR0BHAEAASIBHQEiAQAEHQEiDAABgQECIgEdAQACHAEiAxwBIgGzBwEdASIBHAEiAQACHAGBAQsAAYEBBAABHQ4AAYEBqwYAAgIBAAECAQADHAcCAgABAgIAAQILAAEaAWQBAAFkARoDAAEaAR0BHAEdAYgBAR0BHAEdARoBAAJkARoLAAEaAwABGgMAARoB3AEBAAHcAQGIAQHcAQEAAewDARoCAAHsAwEaCwABGgMAARoDAAEaAdwBAQAB3AEBhwEB3AEBAAHcAQEaAwABGgsAARoDAAEaAwABGgHcAQEAAdwBAYcBAdwBAQAB3AEBGgMdARoLAAGGAQGBAQGzBwGHAQGGAQGBAQEAAYEBAYYBAYEBAQABgQEBhgEBgQEBAAGBAQGGAQEdARwBIgGGAQsAAYEBAwADhwEIgQEChwEDAAGBAQsAAYEBAwABgQEDAAGBAQMAAYEBAwABhwEDAAGBAYkGAAEcAQABHAIAARwKAAECAQABHAEAARwBAgIcAQABHAgAAd0BCAABZAIAAWQBAAGWAQEAAd0BAQAB3QEBAAHbAQsAAd0BCwABZAMAAd0BAQAB3QEBAAHbAQsAAd0BAwAB2wELAAHdAQEAAd0BAQAB2wELAAHdAQIdASIB2wELAAHdAQIdASIB2wELAAGHAQEdASIBswcBgQELAAGHAQEiAR0BswcBgQELAAGHAQMAAYEBCwABhwEDAAGBAaoGAAEcAQACHAEAAhwBAAEcAQABHAEAAQIDAAEcAQABHAEAAxwKAAHdAQEAAd0BDwAB3QEBAAHbAQsAAd0BAQAB3QEPAAHdAQEAAdsBCwAB3QEBAAHdAQ8AAd0BAQAB2wELAAHdAQEAAd0BDwAB3QEBAAHbAQsAAd0BAR0BAAEcDAABhgEBIgEAARwB2wELAAGHAQMAAYEBCwABhwEBHQEAAb0HAYEBqgYAARwBAAMcAQIDHAEAAxwBAAEcAgABAgIcAQABHAEAARwNAAHbAQsAAd0BAwAB2wEPAAHbAQsAAd0BAwAB2wEPAAHbAQsAAd0BAwAB2wELAAHdAQEcAh0B2wELAAHdAQEcAh0B2wELAAGBAQEcAbMHARwBhwELAAGBAQEcAR0BHAGHAQsAAYcBAwABgQELAAGHAQMAAYEBrAYAAgIBAAECAwABHAIAAhwBAAEcAwABAgEAAQILAAEaAwABGgsAARoB7AMBAAHsAwEaCwABGgMAARoLAAEaAwABGgsAARoDAAEaCwABGgMAARoLAAEaAx0BGgsAARoDHQEaCwABhgECHAEAAYYBCwABhgECHAEAAYYBDwABgQELAAGBAQMAAYEBDwABgQELAAGBAQMAAYEBiwYAAQIBAAECAQABAgIAARwBAAECAgACHAIAAQIBAAECAQABAgsABR0LAAUdCwABZgMdAdsBCwAB3QEDHQHbAQwAARwCHQHbAQsAAd0BARwCHQHbAQwAARwBHQEcAdsBCwAB3QEBHAEAARwB2wEMAAMcAYcBCwABgQEBHAEAARwBgQEPAAGBAQsAAYEBAwABgQGrBgAFAgIAARwFAAIcAQADAgEAAQILAAEcAx0BHAUAAbMHAWQEAAEcAx0BHA0AAbMHAQAB2wEGAAGWAQYAAbMHDwABswcBAAHbAQ0AAbMHDwABswcBAAHbAQ0AAbMHDgABswcBAAEcAdsBDAABHQIcEAABgQELAAGHAQMAAYEBqwYAAwIEAAEcAwABAgEAAhwBAAICAQACAgsABR0BAAHRDAIAAbMHAc8BAbMHAgAB0QwBAAUdDAADHQFkBQABswcFAAHdAQMdDQABHQEvASIB2wEFAAEjBQAB3QECHQ4AAx0B2wEFAAGBAQUAAd0BAx0OAAEcAR0BgQEFAAGGAQUAAYcBAhwBHQGBAQ4AAb0HAYEBBQABhgIFAAGBAQMAAYEBrAYAAQIBAAICAQABHAEAARwBAAECAQABAgIcBAACAgoAAWQBiAEDHQGIAQUAAbMHBQABiAEDHQGIAQoAAZYBAYcBAx0BhwELAAGIAQMdAYEBHAACHQ4AAR0BAAEdAYEBCwABhwEBHQGzBwEdAYEBDQABHAGzBwwAAYYBAwABhgEPAAEjCwABIwMAAYEBDwABgQELAAGHAQMAAYEBDwABgQELAAGBARMAAYEBCwABhwETAAGBAQsAAYcBrwUAAQIBAAMCAQADHAECAgADHAEAAgIBAAICCwAFHQsABR0MAAMdAWQLAAQdHQADHQ0AAx0OAAIdDAABgQEBswcCHAGBAQsAAYEBARwBAAEcAYEBCwABgQETAAGBAW8AAYcBCwABhwETAAGIAQsAAYcBjwUAAQIBAAMCAQABAgIcAwACHAECAQACAgIAAQILAAEcAx0BHAFkCgAEHQEcCwACZAGzBwFkAdsBCwAB3QEBHQGzBwEAAdsBDQABswcBAAHbAQ0AAc8BAQAB2wENAAGzBwEiAdsBDQABswcBIgHbAQwAARwBHQEiAYEBCwABgQECHAEdDAABgQETAAGBAY8BAAGIAZwFAAECAQACAgEAARwBAAMcAQIBHAMAAwIBAAECCwAFHQsABR0LAAFkAR0BAAEdAdsBCwACHQFkAQAB2wELAAFkAR0BAAEdAdsBCwAB3QEBAAEiAR0B2wELAAHbAQEcAQABIgHbAQsAAd0BAQABHQEiAdsBCwABgQEBHAGzBwEiAYEBCwADHAEiAYEBCwABhwETAAGBAW8AAYgBHwABgQGfBQABAgMAAQIEHAQAAQIBAAECDAABiAEDHQGIAQsAAYgBAR0BAAEdAYgBCwABiAEB3AEBAAHcAQGIAQsAAYgBAwABiAELAAGHAQHcAQEAAdwBAYgBCwABhwEDAAGIAQsAAYcBAdwBAQAB3AEBhwEMAAFkAgABgQELAAGGAQGBAQEAAYEBAYYBCwABhgEBhwEBAAGBAQGGAQwAAocBAYEBASMLAAEjA4cBAYEBDwABhwELAAGBAQMAAYEBDwABhwELAAGBARMAAYEBHwABgQHFBQABHAQAAQISAAJkEAABZB8AAZYBsgcAARwBAAEcAgABHPFfAA==")
          }]),
          ruinStoneMedium7: Mt("ruinStoneMedium7", {
            x: 16,
            y: 23,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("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")
          }]),
          ruinStoneMedium8: Mt("ruinStoneMedium8", {
            x: 14,
            y: 18,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("JAACZN4HAAMCHQABIgGBAQEiHwABgQG7BwABAgEAAwIaAAGBAQUiAYEBHAABIgEEASIeAAGWAZsHAAQCAQABAhkAAWQHIhkAAYgBASIBBAEiAgQBgQEbAAGWAQHRDF0AAbMHHwABswcBAAIcHAABswcBAAIcHAABswcBAAKzBxwAAbMHAQACHRwAAbMHAQACHR4AAh38BAACAgEAAwIZAAGHAQUiAYcBGgABBAIiAQQBIhsAAZYBAQAB3gEB1QgeAAHeAQHWCBwAAbMHAQAB3gEdAAGzBwEAAd4BHQABHQEAAhwcAAEdAQACHBwAAR0BAAKzBxwAAR0BAAIdHAABswcBAAIdHgACHfsEAAcCGAABZAciGQABgQEFIgGBARsAAd0BAhwcAAGzBwEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABswcBAAIdHAABHQEAAh0cAAGzBwEAAh0eAAIdHQAEHBwAAxwdAAIcnAQAAQICAAMCGgABhwEFIgGHARoABSIbAAGzBwEAAhwcAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwBzAEBAAEcugQAAQICAAMCGgAGIhoAAYgBAc4BAyIBBBsAAbMHAcwBAgABlgEbAAEdAdsBHgABHQHbAR4AAR0B2wEeAAGzBwEvArMHHAABHQHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwCAAEcugQAAQIBAAECAQABAhsAAYgBBSIbAAECAyIBBBsAAbMHAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHNoEAAICAQABAgEAAQIaAAYiGgABgQEFIhwAAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAEdAd0BArMHHAABHQHdAQKzBxwAAR0B3QECswccAAGzBwHdAQIdHAABHQHdAQIdHAABswcB3QECHR4AAh0dAAQcHgACHL0EAAICGgABZAGBAQUiAYcBGgABBAEiAQQBIgEEGwAB3AEfAAHcAR8AAbMHHwABswcfAAEdAQACHBwAAR0BAAIcHAABHQEAArMHHAABHQEAAh0cAAGzBwEAAh0eAAId/QQABQIZAAciGQABgQEBIgIEASIBBAGIARoAAdwBAQAB0QwBAAGWARsAAdwBHwAB3AEfAAGzBx8AAbMHAQACHBwAAbMHAQACHBwAAbMHAQACswccAAGzBwEAAh0cAAGzBwEAAh0eAAId+wQAAgIBAAMCGgABiAEFIgGIARoAASIBBAMiHAABlgGgBwACAhwAASIBgQEBIgGBAQEiGwABiAEBAAGBAQEAAYEBuZcBAA==")
          }]),
          ruinStoneMedium9: Mt("ruinStoneMedium9", {
            x: 14,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("AgACAh4AA7MHHQABswcBHQGBAR0AARwB4gceAAEdHwACgQEeAAGIAQGBAQGIAR0AAoEBAYgBHQABgQEB4gf+BQACAh0AAbMHARkBEwEAAYEBGwABgQEDAAEcGwABHAMAAYgBGwABiAEDAAGBARsAAR0DAAGBARsAAYEBAhMBAAGBARsAAYEBAcwBHgABiAH/BQACAh0AAbMHARkCEwEAARMBswcZAAGzBwG9BwQAARwZAAGIAQUAAR0ZAAGBAQUAAYgBHwABgQHcBgABAgIAAQIZAAGzBwETARkDEwGBARkAAYEBAgAB0QwCAAGIARkAAeIHBQABgQEfAAGBAfoGAAICAQACAgEAAgIBAAICFAABgQEBGQQTAQACgQEDHAGBARMAARwGAAOBARYAAYEBBgABiAGZBwABzQEKAAECFAABgQECAAETARkGAAGzBxQAAYEBHwABiAEfAAGIAR8AAYEBHwABgQHABgADAh0AAbMHAYEBARMHAAGBARUAAYEBARwIAAEcFQABHAGHAR4AAoEBHgABiAEBgQEfAAGBAcAGAAECBQABAgEAAQIXAAGHAQUAARMBGQGzBxYAAWQBgQEHAAGHARYAAZYBARwfAAGBAf8GAAMCAwADAhcAAYEBARkBEwEAAxMBGQGzBxcAAR0HAAGIARcAAYEBnwcABAICAAMCFwABswcFEwEZARMBswcXAAEdBAAB0QwCAAEcHwABgQGaBwAFAhgAAYcBAgAFEwGHAR4AAaAIARwfAAGBAR8AAYgB9wYAAQICAAICAgACAhcAAYcBAgACEwEZAhMBswccAAGkAQEAAc4BAYEBHwABgQEfAAGBAfcGAAQCAQACAgEAAQIXAAGzBwGHAQOzBwEdAbMHAh0ZAAGBAQMdAocBAR0ZAAGBAQGIAQGBAQLiBwEdARwbAAGBAQGIAQOBAR0AAoEBAYgB+wYAAmQfAAGWAbaXAQA=")
          }]),
          ruinStoneSmall1: Mt("ruinStoneSmall1", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("ghAAAQICAAGzBwEuAR0aAAGHAQMAAYgBHwABiAEfAAGBAR8AAYYBHgAChwEBgQEeAAGHAbsGAAICAbMHAYEBARwCHRkAAocBBQABiAEZAAGHAQUAAYcBHwABhwEfAAGGAR4AAYEBAYgBHwABgQG5BgABswcBzAED6AcBHAGzBxoAAYcB3QcAAR0BHAXoBwEdAQIXAAFkBwABgQF3AAGBAQcAAYcB2AYAARwF6AcBswcBAhYAAWQBiAEDAAHRDAMAAYgBFgABZAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQYAAWQBhwEXAAGBAQcAAYcBtwYAAbMHAR0F6AcBHAGzBxUAAmRIAAFkHwABZBcAAYEBBgABZAGHAR8AAWS4BgACHQPoBwEdAbMHmQEAAYcBBQABgQEBZB4AAWS5BgABAgGzBwEAAR0BHAEdGgABiAECAAHPAQIAAYgBGQABgQEFAAGIARkAAYEBBQABiAEZAAGGAQUAAYYBGQAChwEDAAKBARkAAYcBBQABgQG7BgABswcBAgEdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGHAQGBAdmuAQA=")
          }]),
          ruinStoneSmall2: Mt("ruinStoneSmall2", {
            x: 11,
            y: 8,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("AgACAgGzBwEdAgACAhcAAYgBAbMHAR0DAAGzBwEdAYgBAbMHFgABiAECIgMAARwBIgGIAQGzBxYAAocBBQABIgGBARcAAYYBBwABhgEfAAGBAdYGAAECBgABHQIAAbMHAS4UAAGzBwEcCQABhwEUAAEiAcwBCQABhwEUAAEiCgABgQGUBwABAgEAAR0IAAECFAABHQGzBwkAAYcBFAABswe/BwABswcEAAEd/gcAAbMHAQACHfsHAAMCAc8BAgIBswcZAAGzBwMdAbMHAYgBAmQZAAGzBwEcAiIBiAEdAAEingcAArMHAQACAhkAAbMHAYgBAdEMAgABHQGIAQFkGAABswcBiAEDAAGzBwGBAQFkGQABgQEDAAEiAYcBGgABhgEEAAGHARoAAYcB3wYAArMHAgABswcBAhgAAWQBswcBzQEEAAEiAmQXAAEcBQABswe5BwABAgIAAbMHGgACZAEdBQABswcYAAFkAbMHBQABHBkAASKfBwABswcBAh4AAWQCswceAAGzBwEcurcBAA==")
          }]),
          ruinStoneSmall3: Mt("ruinStoneSmall3", {
            x: 12,
            y: 9,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("BgADAh0AArMHAYgBHQABIgEAAYEBuAcAAQIBAAECAQABAgEdAQABswcYAAGHAQEAArMHAYcBAc0BGgABgQEBAAIiAYgBHQABIgEAAYEBnAcAAQICAAEdAbMHAR0aAAGHAQEcHgABiAEfAAGBAR8AAYYB/wYAAQIBswcCAAGzBxoAAWQBswcfAAEiwAcAAgIEAAECFgACZAKzBwEcBAABhwEBiAEXAAGzBwEiBQABhwG6BwABAgEdAwACAhcAAWQCswcEAAGHAQGzBxcAAWQBIgGzBwUAAbMHGQABIgUAASKYBwABAgHNAQGzBwEdAgABswcXAAJkAYEBARwFAAGzBxgAAYEBBgABIhgAAYgBBgABIhgAAYYBBgABIhgAAocBHwABhwHABgABswcCAAGzBwEdAQIXAAFkAbMHAdEMBQACHRcAASIHAAEiFwABIgcAASKZBwACAgIAAbMHAQIYAAFkArMHARwDAAEcAbMHGAABHAEiBQABswcfAAEimAcAAwIDAAGzBwECGAAChwEBgQEEAAGHARkAAocBBAABiAEfAAGBAR8AAYYB/wYAAS4eAAGIAQGHAV8AAYcB9K4BAA==")
          }]),
          ruinStoneSmall4: Mt("ruinStoneSmall4", {
            x: 9,
            y: 10,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("AgACAh4AASIBHR4AArMHHgABIp4HAAECHwABHQEcHgABIgHRDB4AASKeBwABAgHMAR4AARwBHR8AAbMHRAABZB4AAWQeAAJkuwYAAQIfAAGIAQMAAYgBGwABiAEDAAGIARsAAYEBAwABiAEBZBoAAYEBAwABgQEBZBoAAYYBAYcBAQABgQEBhgEbAAOHAQGBAQGIAR0AAmSgBgABAh8AAR0CZB0AAR0BZB4AASI8AAFkHwACZOAGAAEcAbMHAWQdAAHOAQEiHwABIpwHAAEuAQACAhwAAbMHAh0BHBwAARwBAAGzBx8AASKbzwEA")
          }]),
          ruinStoneSmall5: Mt("ruinStoneSmall5", {
            x: 13,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("JwABZBsAAd4BAwABlgEbAAHeAQYAAWQfAAFkIAABZNcGAAUCAQADAhUAAbMHAYEBAbMHAYEBA7MHAR0DswcVAAGBAQEdAoEBBB0BgQECHBUAAR0BgQEBHQGBAQEdAoEBA4gBARwBZBMAAd0BAYEBAYgBAQADgQEBiAECgQEBiAEBHRQAAd0BAYgBAwABiAEGgQEaAASBAQKIARoAAogBA4EBAYgBGwABgQEBAAGBAQEAAYEB9QUAAgIBAAMCAQAEAhUAAbMHAhUDDwMVAQ8BswcUAAHdAQEdAwABDwMAAc0BAQABHRQAAd0BAYEBBAABFQQAAR0UAAHdAQGBAQUAARUDAAGIARQAAd0BAYgBBgABDwIAAYEBHQACDwGIAR8AAYEBlQYAAQIBAAQCAQACAgEAAQIUAAFkARwCFQMPAhUBDwEVARwVAAGBAQMAARUFAAGBARUAAeIHBAABDwQAAeIHFQABiAEFAAEPAwABiAEcAAEPAgABgQEcAAG9BwEVAQ8BgQEfAAGBAR8AAYEB9QUAAgIBAAICAwABAhcAAR0BDwEVBA8CFQEPAR0VAAEdCQABHRUAAeIHCQAB4gcVAAGBAQkAAR0fAAGBARsABBUBgQEfAAGIAZUGAAcCAQABAhcAAbMHAw8BFQHMAQEPARUBDwEVAbMHFQABgQEBpAEBAAHeAQEAAQkEAAEdFQAB4gcCAAHeAQEAAQkEAAHiBxUAAYEBAgAB3gEBAAEJBAABgQEYAAHeAQEAAQkEAAGBARgAAd4BAQ8CFQEPARUBDwGIAR8AAYEBHwABgQH2BQACAgEAAwIBAAECAQABAhUAAbMHAQ8BFQMPARUBAAEVAQ8BswcVAAEdAQAB3QECAAGgCAQAAYEBFQABgQEBAAHdAQIAAaAIBAABgQEVAAGBAQEAAd0BBwABiAEXAAHdAQcAAYgBFwAB3QEBDwEVBA8BAAGBARkAAdEMAQABzwEDAAGBAZUGAAMCAgAFAhYAAbMHAQ8DFQEPBBUBHBUAAYEBBAABoAgEAAGzBxUAAYEBCQABHRcAAd0BBwABiAEXAAHdAQcAAYEBFwAB3QEBDwIVAg8CAAGIAR8AAYEBHwABgQH1BQABAgIABAICAAECFgABiAEDFQIPARUBAAEVAQ8BHRUAAR0JAAGIARUAAR0JAAGzBx8AAR0YAAHcAQYAAYEBGAAB3AEGAAGIAR8AAYgBlgYAAwIBAAECAwACAhYAAw8BAAEJAwABFQGzBxoAAQkEAAGzBxoAAQkEAAEdHwABHR8AAYEBHwABgQEfAAGBAR8AAYEB9gUAAQIfAAEVBwABFQGzBx8AAR0fAAGIAR8AAYEBHwABgQEfAAGBAb8GAAECHwABgQEfAAGIAR8AAYEBnwcAAQIfAAEdHwABgQG0nwEA")
          }]),
          ruinStoneSmall6: Mt("ruinStoneSmall6", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Dt.c)("JQAB3gEfAAHeAb4HAAECAQABAhwAAWQBswcBhwEBHRwAAZYBAYEBAYgBAYEBHQABgQEB4gcBiAEdAAGBAQHiBwGBAR4AAYgBAYEBHgABgQG9BgABAgMAAQIZAAHdAQGHAQGBAQEAAhQCswceAAGBAQEdHgABgQEBhgEeAAKBARwAARIBGAGBAQGIAR4AAYEBvQYAAgIBAAECGQABgQEBAAEUAhoBFAGBARgAAd4BBgABhwEYAAHeAQYAAYEBHwABgQEcAAEYAhIBgQEeAAHOAQGHAbcGAAICAgABAgEAAQIBAAICFgABswcBhwECAAEaAxQBGgEdFwABhwEB2wEEAAGgCAEAAYcBFwABgQEB2wEGAAGIAR0AAb0HAQABgQEXAAGBAQIAARIBGAESARgBEgGHAdcGAAECAgADAgEAAgIWAAGzBwGIAQEAARoDFAHOAQEUAbMHHAAB2QEBCwHPAQGIARwAAdkBAQsBAAGGARcAAYEBBQABCwEAAYEBFwABiAECAAISAd4EAhIBhwEfAAGHAbYGAAoCFgABswcBhwEDFAEaAxQBswcBZBYAAYcBBQABoAgBAAGBARcAAYcBBwABgQEXAAGBAQcAAYEBFwABgQECAAEYAxIBGAGHAdgGAAcCGQABhwEBGgIUARoBFAGBAR8AAYEBHwABgQEfAAGBARkAAYcBAQABGAESAhgBgQEZAAGHAQIAAdEMAgABgQG6BgACAgEAAQIbAAGHAQGzBwEaARQBGgKzBx4AAYEBAYgBHgABgQEBhgEeAAKBARoAAYcBAhIBGAGBAQGIARoAAYcBAwABgQG9BgACAhwAAWQBswcBhwEBswcBAAFkHQABgQEeAAHiBwGIAR0AAYEBAeIHAYEBHQABgQEBiAEBgQH+BgAC3AEeAALcAR0AA9wBHQAD3AEdAAPcAdmuAQA=")
          }])
        };
        var Wt = Bt(3863);

        function ft(tt, rt, Bt) {
          const kt = new Yt.e;
          for (const Nt of Bt) {
            const tt = kt.get(Nt.chunkX, Nt.chunkY, Nt.chunkZ);
            if (!(0, St.D)(tt)) throw new Error(`Duplicate chunk at ${Nt.chunkX}, ${Nt.chunkY}, ${Nt.chunkZ}`);
            kt.set(Nt.chunkX, Nt.chunkY, Nt.chunkZ, Nt.rle)
          }
          return new Lt.d(tt, {
            x: 0,
            y: 0,
            z: 0
          }, rt, kt)
        }
        const Kt = {
            dungeonDraugrLarge1: ft("dungeonDraugrLarge1", {
              x: 21,
              y: 14,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Dt.c)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Dt.c)("IAAEHBwABxwZAAEdBxwbAAEdHgACHRwAAR0BAAIdHAAEHZwGAAIcHgAGHBoACBwYAAgcGAACfwEfAR0cAAJ/AYEBAR0cAAJ/AYEBAR0cAAJ/AR8dAAMf/QUABRwbAAccGQAIHBgAAxwBHQQcGAADfwEdHAADfwEdHAADfx0AA38dAAIcAR/9BQAGHBoABxwZAAgcGAADHAEdBBwYAAN/AR0cAAN/AR0cAAN/AR0cAAN/HQACHAEf/QUABhwaAAgcGAAIHBgABBwCHQIcGAADfwIAAx0YAAN/AQAEHRgAA38CwgIDHRgAA38FHRkAARwBHx0ABB0cAAHCAgMdHgACHR8AAR0fAAEd3AQABhwaAAgcGAAIHBgACBwYAAJ/AR8DfwEfAR0YAAJ/AYEBA38BgQEBHRgAAn8BgQEDfwGBAQEdGAACfwEfA38BHwEdGAAHHxkAAn8BHwEdHAACfwGBAQEdHAACfwGBAQEdHAABfwG9BwEfAR0cAAMfAR3cBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/GQAHfwEdGAAHfwEdGAACfwEfAxwBHxkAA38BHRwAA38BHRwAAn8BvQcBHRwAAX8CvQcBHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/GQAHfxkAB38BHRgAAX8BvRMFfwEdGAABfwHJEwEfAQACHAEfAR0YAAN/AR0cAAN/AR0cAAN/AR0cAAJ/Ab0HAR0cAAIcAR8BHdwEAAccGQAIHBgACBwYAAccAR0YAAd/GQAHfwEdGAAHfwHCAhgAB38BHRgAAn8BHAMAAR8BHRgAA38dAAN/AR0cAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAHHAEdGAAHfwEdGAAHfwHCAhgAB38BwgIYAAd/GQACfwEcAwABHwEdGAADfx0AA38dAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAIHBgABn8BzgEBHRgAB38BwgIYAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfx0AA38BHRwAA38BHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfwEdHAADfwEdHAADfwEdHgABHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/AR0YAAd/GQACfwEfAQACHAEfGQADfwEdHAADfwEdHAADfwEdHAADfx8AAR/dBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/AR0YAAd/AR0YAAF/Ab0TBX8BwgIYAAF/AckTAR8DHAEfGQADfwHCAhwAA38BHRwAA38dAAN/HwABH90EAAccGQAIHBgACBwYAAgcGAAHfxkAB38ZAAd/AR0YAAd/AcICGAACfwEfAxwBHxkAA38BwgIcAAN/AcICHAADfx0AA38eAAEcAR/dBAAGHBoACBwYAAgcGAAIHBgAAn8BHwN/AR8ZAAJ/AYEBA38BgQEZAAJ/AYEBA38BgQEBHRgAAn8BHwN/AR8BHRgABx8ZAAJ/AR8BHRwAAn8BgQEBHRwAAn8BgQEBHRwAAn8BHx0AAx/dBAAGHBoACBwYAAgcGAAIHBgAA38BAALCAgEdGQADfwEAAR0BwgICHRgAA38FHRgAA38CHRwAARwBHz0AAR0CAAEdHAAEHRwAAR0BwgICHRwABB3cBAAGHBoABxwZAAgcGAAIHBgAA38dAAN/AR0cAAN/AR0cAAN/AR0cAAIcAR/9BQAFHBsABxwZAAgcGAAIHBgAA38BHRwAA38BHRwAA38BwgIcAAN/AcICHAACHAEf/QUAAhweAAYcGgAIHBgACBwYAAJ/AR8BHRwAAn8BgQEBHRwAAX8BvQcBgQEBHRwAAr0HAR8BHRwAAx+dBgAEHBwABxwZAAEcAx0EHBgAAsICAh0cAAEdAcICAh0cAAEdAgABHbxeAA==")
            }]),
            dungeonDraugrMedium1: ft("dungeonDraugrMedium1", {
              x: 27,
              y: 14,
              z: 27
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Dt.c)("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")
            }]),
            dungeonDraugrSmall1: ft("dungeonDraugrSmall1", {
              x: 11,
              y: 7,
              z: 11
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Dt.c)("AgAGHBoAAsICBgABHRYAAh0CwgICAAIdAQABHRUABR0BAAMdFwADHQMAAh0BwgIBHRYAAR0FAAEdAsICAR0dAAMdtwYACRwXAAEfB38BHwEdFQABHQGBAQd/AYEBAR0VAAEdAYEBB38BgQEBHRUAAR0BgQEHfwGBAQEdFQABHQGBAQd/AYEBFgABHQUfAhwCHwEdtgYACRwBHRYACX8BHRUAAR0JfwEdFQABHQG9Bwh/AcICFQABHQG9Bwh/AR0VAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYAChwBHRYACX8BHRUAAcICCX8BHRUAAcICCX8BwgIVAAEdAb0HCH8BwgIVAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYABBwDHwMcAR0WAAl/AR0WAAl/FgABwgIJfxYAAR0JfwHCAhYACX8BHRYAAR8BHAYAAR8BHbUGAAQcAx8EHBYABH8B0QwEfxcACX8XAAl/FwAJfxcACX8XAAEfBwABHLYGAAQcAx8EHBUAAR0JfwEdFQABHQl/AR0WAAl/FwAJfxcACX8XAAEfBgACHLYGAAEdCRwBHRUAAR0BzAEIfwHCAhUAAR0JfwEdFQABHQl/FwAJfwEdFgAJfwEdFgABHAQAAxwBHwEdtgYACRwBHRUAAcICCX8BwgIVAAEdCX8WAAEdCX8XAAh/Ab0HAR0WAAl/AR0WAAEfAwAEHAEfAR22BgAJHBYAAR0BHwd/AR8WAAEdAYEBB38BgQEXAAGBAQd/AYEBFwABgQEHfwGBARYAAR0BgQEHfwGBAQEdFQABHQYfARwCHwEdtwYAAx0DHBgABR0FAAEdFQADHQLCAgIAAh0ZAALCAgIABB0cAAIdAcICAR0WAAEdBQABHQLCAhcAAh0FAAMdtq4BAA==")
            }]),
            dungeonMagmaLarge1: ft("dungeonMagmaLarge1", {
              x: 40,
              y: 23,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Dt.c)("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AdMLAtcDAdMLBdcDAhwFABl/BAAdfwMAHX8CAB9/AQAffwIAHn8CAB5/AgAefwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwYAGn8KABR/xQIAChwG1wMDHATXAwYcAQAJHAHXAwEAAdEDBtMLA9cDBNMLAdcDAQAC1wMLHAHXAxTTCwHXAwocAdcDFNMLAdcDChwB1wMU0wsB1wMLHAbXAwPTCwLXAwHTCwjXAwIcAwAJfwHRDA5/AdEMAn8EABx/BAAcfwQAHn8CAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BgAafwoAB38FAAh/xQIADBwC1wMPHAEAChwB1wMCAAHXAwLTCwzXAw0cAdcDEtMLAdcDCxwB1wMT0wsB1wMLHAHXAxTTCwHXAwscFNcDAhwDABt/BAAcfwQAHH8EAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BQAbfwYAGn8KAAV/CQAGf8UCAB0cAQALHAbXAwUcBdcDDxwB1wMG0wsF1wMF0wsB1wMNHALXAwfTCwPXAwfTCwHXAwwcAdcDEtMLAdcDDRwS1wMDHAMAGn8GABp/BgAafwUAHn8CAB5/AwAdfwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwQAHH8FABt/BgALfwMADH8LAAN/CwAFf8UCAB0cAQANHALXAxwcAtcDAtMLAtcDBRwF1wMQHAHXAwTTCwLXAwMcAtcDA9MLAtcDDhwC1wME0wsG1wME0wsC1wMQHATXAwYcBNcDBRwEAA9/BAAEfwkAEH8CAAV/CAAZfwcAHX8DAB1/AwAdfwMAHX8EABx/BAAcfwQAHH8EABx/BAAcfwUADn8CAAt/BQANfwQACn8GAAp/CAAIfxoAA3/GAgAdHAEALRwC1wMdHATXAwccA9cDEhwF1wMFHATXAyUcBQANfxIADn8SAA9/EQAcfwQAHH8EABx/BAAcfwQAHH8EAA9/AgALfwQAD38DAAp/BQANfwQACn8FAA1/BAAKfwUADH8GAAl/BQAMfwYACX8HAAl/CQAHf+ACAA==")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Dt.c)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Dt.c)("AwAdHAEAnwEcBQAJfwQABBwPAA1/BBwPAA1/BBwPAA1/BBwKfwQAD38DHAp/BAAPfwMcCn8EAA9/AhwBAAp/BQANfwQACn8FAA1/BAAKfwUADX8EAAp/BQANfwQACn8GAAt/BgAJfwYAC38GAAl/BgAKfwcACX8JAAZ/CgAHf+QCABwcAQCfARwGAAF/Ac8BBX8FAAQcDwANfwQcDwANfwQcDwANfwQcCn8FAA1/BBwKfwUADX8EHAp/BQANfwEAAhwBAAp/BQANfwQACn8FAA1/BAAKfwYADH8EAAp/BgALfwUACn8GAAt/BgAJfwcACn8GAAl/CAAIfwcACX8LAAN/DAAEf+YCABwcAgCeARwIAAN/BwAEHBEAC38EHBAADH8EHBAADH8EHAp/BgAMfwQcCn8GAAx/AxwLfwYADH8BAAIcC38HAAt/AwALfwcAC38EAAp/BwALfwQACn8IAAl/BQAKfwgACX8FAAp/CQAHfwcACX8KAAZ/CAAIf4UDABscAgAeHAEAfxwSAAQcEwAHfwIABBwTAAl/BBwSAAp/AxwLfwgACn8DHAt/CAALfwIcC38IAAt/AgALfwgAC38CAAt/CQAKfwIAC38JAAl/AwALfwkACX8DAAt/CgAHfwUACn8LAAN/CQAIfxsAA3+KAwAZHAIAHhwCAH4cLAADfxwACX8XABN/DAAUfwwAFH8MABV/CwAVfwwAFH8MABN/DgAHfwIACX8PAAN/BgAHfxsABH/HAwAdHAIAfhwuAAF/HwAFfxoADn8SAA9/EQAPfxEAD38SAA1/EwANfxQAC38XAAJ/AgADf40EABscAgAeHAIAHhwBAD8cTwAEfxwACX8XAAl/FwAIfxkAB38bAAR/kAUAGhwDAB0cAQAfHAEAHxzAxgEA")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Dt.c)("BRwbAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AA38dAAN/HQADfx0AA38dAAN/HQACfx4AAn8eAAJ/ngMABBwcAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/ngMABBwcAAccGQAHHBkACBwYAAgcGAAIHHgAAX8fAAF/HwACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgABfx8AAX+/AwADHB0ABhwaAAccGQAIHBgACBwYAAgceAABfx8AAX8fAAF/HwABfx8AAX8fAAF/HwABf58EAAEcHwAGHBoABxwZAAgcGAAIHBgACBz4BgAFHBsABxwZAAccGQAIHBgACBz4BgACHB4ABBwcAAYcGgAIHBgACByYBwADHB0ABhwaAAYcGgAHHNnGAQA=")
            }])
          },
          Zt = {
            treeMapleLarge1: {
              schematic: xt.treeMapleLarge1,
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
              schematic: xt.treeMapleLarge2,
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
              schematic: xt.treeSpectralLarge1,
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
              schematic: xt.treeSpectralLarge2,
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
              schematic: xt.treePineLarge1,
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
              schematic: xt.treePineLarge2,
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
              schematic: xt.treeJungleLarge1,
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
              schematic: xt.treeJungleLarge2,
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
              schematic: xt.treePalmLarge1,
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
              schematic: xt.treePalmLarge2,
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
              schematic: Ut.rockSnowLarge1,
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
              schematic: Ut.rockSnowLarge2,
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
              schematic: Ut.rockSnowLarge3,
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
              schematic: Ut.rockJungleLarge1,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 2
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 4,
                localZ: 13,
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 2
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 16,
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 2
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 22,
                localY: 4,
                localZ: 9,
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 2
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge2: {
              schematic: Ut.rockJungleLarge2,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge3: {
              schematic: Ut.rockJungleLarge3,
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
              schematic: Ut.rockJungleLarge4,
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
              schematic: Ut.rockJungleLarge5,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge6: {
              schematic: Ut.rockJungleLarge6,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            ruinSnowSmall1: {
              schematic: it.ruinSnowSmall1,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 6,
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 2
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 2,
                localZ: 6,
                mobTypeDistribution: new Wt.f([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall2: {
              schematic: it.ruinSnowSmall2,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 2
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 9,
                localZ: 8,
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 2
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 2,
                localY: 4,
                localZ: 8,
                mobTypeDistribution: new Wt.f([{
                  value: "Frost Golem",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall3: {
              schematic: it.ruinSnowSmall3,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 10,
                localY: 7,
                localZ: 5,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 2
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 2,
                localZ: 5,
                mobTypeDistribution: new Wt.f([{
                  value: "Frost Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall4: {
              schematic: it.ruinSnowSmall4,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 2
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new Wt.f([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium1: {
              schematic: it.ruinSnowMedium1,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 2
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 4,
                localZ: 21,
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 2
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 6,
                localZ: 8,
                mobTypeDistribution: new Wt.f([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium2: {
              schematic: it.ruinSnowMedium2,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 6,
                localZ: 3,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 6,
                localZ: 13,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 15,
                localY: 2,
                localZ: 8,
                mobTypeDistribution: new Wt.f([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge1: {
              schematic: it.ruinSnowLarge1,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 21,
                localY: 20,
                localZ: 27,
                qualityDistribution: new Wt.f([{
                  value: St.f.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 21,
                localY: 20,
                localZ: 14,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge2: {
              schematic: it.ruinSnowLarge2,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 27,
                localZ: 2,
                qualityDistribution: new Wt.f([{
                  value: St.f.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 16,
                localY: 25,
                localZ: 9,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall1: {
              schematic: it.ruinStoneSmall1,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 0,
                localZ: 4,
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 2
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 6,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall2: {
              schematic: it.ruinStoneSmall2,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 1,
                localZ: 4,
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 6,
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 2
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall3: {
              schematic: it.ruinStoneSmall3,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 0,
                localZ: 4,
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 2
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 1,
                localZ: 4,
                mobTypeDistribution: new Wt.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall4: {
              schematic: it.ruinStoneSmall4,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 0,
                localZ: 1,
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 2
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 1,
                localY: 2,
                localZ: 2,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall5: {
              schematic: it.ruinStoneSmall5,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 7,
                localZ: 7,
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 2
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 6,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 7,
                localZ: 5,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall6: {
              schematic: it.ruinStoneSmall6,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 2
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 8,
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 2
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 7,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium1: {
              schematic: it.ruinStoneMedium1,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 2,
                localZ: 5,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 9,
                localZ: 13,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium2: {
              schematic: it.ruinStoneMedium2,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 16,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 0,
                localZ: 9,
                mobTypeDistribution: new Wt.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 7,
                localZ: 10,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium3: {
              schematic: it.ruinStoneMedium3,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 5,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 6,
                localZ: 25,
                mobTypeDistribution: new Wt.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium4: {
              schematic: it.ruinStoneMedium4,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }])
              }, {
                localX: 3,
                localY: 1,
                localZ: 10,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 6,
                localZ: 19,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium5: {
              schematic: it.ruinStoneMedium5,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 4,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium6: {
              schematic: it.ruinStoneMedium6,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 3,
                localZ: 20,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 12,
                qualityDistribution: new Wt.f([{
                  value: St.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 9,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 16,
                mobTypeDistribution: new Wt.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium7: {
              schematic: it.ruinStoneMedium7,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 18,
                localZ: 9,
                qualityDistribution: new Wt.f([{
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 5,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium8: {
              schematic: it.ruinStoneMedium8,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 6,
                localY: 14,
                localZ: 4,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 2,
                localZ: 2,
                qualityDistribution: new Wt.f([{
                  value: St.f.RARE,
                  weight: 1
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new Wt.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium9: {
              schematic: it.ruinStoneMedium9,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 2,
                localZ: 11,
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 1,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 2,
                localZ: 3,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 2,
                localZ: 9,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium10: {
              schematic: it.ruinStoneMedium10,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 11,
                localZ: 13,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 23,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 19,
                localZ: 23,
                qualityDistribution: new Wt.f([{
                  value: St.f.RARE,
                  weight: 1
                }, {
                  value: St.f.EPIC,
                  weight: 2
                }, {
                  value: St.f.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 15,
                localZ: 23,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 20,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 3,
                localZ: 2,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium11: {
              schematic: it.ruinStoneMedium11,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 11,
                localZ: 14,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 14,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 16,
                localZ: 15,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 1,
                localZ: 14,
                mobTypeDistribution: new Wt.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge1: {
              schematic: it.ruinStoneLarge1,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 2
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 13,
                localZ: 11,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 22,
                localZ: 19,
                qualityDistribution: new Wt.f([{
                  value: St.f.RARE,
                  weight: 1
                }, {
                  value: St.f.EPIC,
                  weight: 2
                }, {
                  value: St.f.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 18,
                qualityDistribution: new Wt.f([{
                  value: St.f.RARE,
                  weight: 1
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 22,
                localZ: 17,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 14,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 16,
                localZ: 14,
                mobTypeDistribution: new Wt.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge2: {
              schematic: it.ruinStoneLarge2,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 2
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 13,
                localZ: 21,
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 2
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 22,
                localZ: 22,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 23,
                localZ: 30,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 20,
                qualityDistribution: new Wt.f([{
                  value: St.f.EPIC,
                  weight: 1
                }, {
                  value: St.f.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 11,
                localZ: 26,
                qualityDistribution: new Wt.f([{
                  value: St.f.RARE,
                  weight: 1
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 25,
                localZ: 26,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 16,
                localZ: 24,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 2,
                localZ: 26,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 7,
                localZ: 8,
                mobTypeDistribution: new Wt.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge3: {
              schematic: it.ruinStoneLarge3,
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
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 24,
                localZ: 31,
                qualityDistribution: new Wt.f([{
                  value: St.f.EPIC,
                  weight: 1
                }, {
                  value: St.f.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 13,
                localZ: 5,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 15,
                localZ: 20,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 1,
                localZ: 22,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 32,
                localY: 2,
                localZ: 23,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 17,
                localY: 2,
                localZ: 13,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 30,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 15,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 25,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 24,
                localZ: 31,
                mobTypeDistribution: new Wt.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            dungeonDraugrSmall1: {
              schematic: Kt.dungeonDraugrSmall1,
              groundingPoints: "centre",
              groundingRadius: 4,
              clearingRadiusSquared: 0,
              undergroundYInterval: {
                Sr: -15,
                kr: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 7,
                localY: 1,
                localZ: 1,
                qualityDistribution: new Wt.f([{
                  value: St.f.COMMON,
                  weight: 1
                }, {
                  value: St.f.UNCOMMON,
                  weight: 2
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new Wt.f([{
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
              schematic: Kt.dungeonDraugrMedium1,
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
                Sr: -40,
                kr: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 1,
                localZ: 8,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 1,
                localZ: 18,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 13,
                localY: 1,
                localZ: 13,
                mobTypeDistribution: new Wt.f([{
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
              schematic: Kt.dungeonDraugrLarge1,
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
                Sr: -60,
                kr: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 1,
                localY: 4,
                localZ: 30,
                qualityDistribution: new Wt.f([{
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }, {
                  value: St.f.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 1,
                qualityDistribution: new Wt.f([{
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }, {
                  value: St.f.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 4,
                localZ: 9,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 38,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 2
                }, {
                  value: St.f.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 10,
                localY: 4,
                localZ: 9,
                mobTypeDistribution: new Wt.f([{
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
                mobTypeDistribution: new Wt.f([{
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
              schematic: Kt.dungeonMagmaLarge1,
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
                Sr: -70,
                kr: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 6,
                localZ: 32,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 33,
                localY: 6,
                localZ: 7,
                qualityDistribution: new Wt.f([{
                  value: St.f.UNCOMMON,
                  weight: 1
                }, {
                  value: St.f.RARE,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 6,
                localZ: 20,
                qualityDistribution: new Wt.f([{
                  value: St.f.EPIC,
                  weight: 2
                }, {
                  value: St.f.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 6,
                localZ: 18,
                qualityDistribution: new Wt.f([{
                  value: St.f.EPIC,
                  weight: 2
                }, {
                  value: St.f.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 12,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new Wt.f([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new Wt.f([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new Wt.f([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new Wt.f([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }]
            }
          },
          Xt = [{
            Et: "ruinStoneSmall1",
            frequency: .15
          }, {
            Et: "ruinStoneSmall2",
            frequency: .15
          }, {
            Et: "ruinStoneSmall3",
            frequency: .15
          }, {
            Et: "ruinStoneSmall4",
            frequency: .15
          }, {
            Et: "ruinStoneMedium1",
            frequency: .15
          }, {
            Et: "ruinStoneSmall5",
            frequency: .15
          }, {
            Et: "ruinStoneSmall6",
            frequency: .15
          }, {
            Et: "ruinStoneMedium2",
            frequency: .15
          }, {
            Et: "ruinStoneMedium3",
            frequency: .15
          }, {
            Et: "ruinStoneMedium4",
            frequency: .15
          }, {
            Et: "ruinStoneMedium5",
            frequency: .15
          }, {
            Et: "ruinStoneMedium6",
            frequency: .15
          }, {
            Et: "ruinStoneMedium7",
            frequency: .15
          }, {
            Et: "ruinStoneMedium8",
            frequency: .15
          }, {
            Et: "ruinStoneMedium9",
            frequency: .15
          }, {
            Et: "ruinStoneMedium10",
            frequency: .15
          }, {
            Et: "ruinStoneMedium11",
            frequency: .15
          }, {
            Et: "ruinStoneLarge1",
            frequency: .15
          }, {
            Et: "ruinStoneLarge2",
            frequency: .15
          }, {
            Et: "ruinStoneLarge3",
            frequency: .15
          }],
          Qt = [{
            Et: "treeMapleLarge1",
            frequency: 1
          }, {
            Et: "treeMapleLarge2",
            frequency: 1.5
          }],
          wt = {
            ruins: [{
              Et: "ruinStoneSmall1",
              frequency: .3
            }, {
              Et: "ruinStoneSmall2",
              frequency: .3
            }, {
              Et: "ruinStoneSmall3",
              frequency: .3
            }, {
              Et: "ruinStoneSmall4",
              frequency: .3
            }, {
              Et: "ruinStoneMedium1",
              frequency: .3
            }, {
              Et: "ruinStoneSmall5",
              frequency: .3
            }, {
              Et: "ruinStoneSmall6",
              frequency: .3
            }, {
              Et: "ruinStoneMedium2",
              frequency: .3
            }, {
              Et: "ruinStoneMedium3",
              frequency: .3
            }, {
              Et: "ruinStoneMedium4",
              frequency: .3
            }, {
              Et: "ruinStoneMedium5",
              frequency: .3
            }, {
              Et: "ruinStoneMedium6",
              frequency: .3
            }, {
              Et: "ruinStoneMedium7",
              frequency: .3
            }, {
              Et: "ruinStoneMedium8",
              frequency: .3
            }, {
              Et: "ruinStoneMedium9",
              frequency: .3
            }, {
              Et: "ruinStoneMedium10",
              frequency: .3
            }, {
              Et: "ruinStoneMedium11",
              frequency: .3
            }, {
              Et: "ruinStoneLarge1",
              frequency: .3
            }, {
              Et: "ruinStoneLarge2",
              frequency: .3
            }, {
              Et: "ruinStoneLarge3",
              frequency: .3
            }],
            trees: [{
              Et: "treeMapleLarge1",
              frequency: 2
            }, {
              Et: "treeMapleLarge2",
              frequency: 3
            }]
          },
          ht = {
            ruins: wt.ruins,
            trees: [{
              Et: "treePineLarge1",
              frequency: 5
            }, {
              Et: "treePineLarge2",
              frequency: 5
            }]
          },
          Ot = [{
            Et: "dungeonDraugrSmall1",
            frequency: 45
          }, {
            Et: "dungeonDraugrMedium1",
            frequency: 10
          }, {
            Et: "dungeonDraugrLarge1",
            frequency: 10
          }, {
            Et: "dungeonMagmaLarge1",
            frequency: 25
          }],
          jt = Xt.map((tt => {
            let {
              Et: rt
            } = tt;
            return rt
          }));

        function Pt(tt) {
          for (var rt = arguments.length, Bt = new Array(rt > 1 ? rt - 1 : 0), kt = 1; kt < rt; kt++) Bt[kt - 1] = arguments[kt];
          return ct(tt, Bt.flat().map((tt => {
            let {
              Et: rt,
              frequency: Bt
            } = tt;
            return {
              prefab: rt,
              frequency: Bt
            }
          })))
        }

        function ct(tt, rt) {
          let Bt = 0;
          for (const kt of rt) Bt += kt.frequency;
          if (Bt > 100) throw new Error(`Total frequency of prefabs exceeds 100: ${Bt}`);
          return {
            density: tt,
            frequencyParams: {
              noPrefabFrequency: 100 - Bt,
              prefabFrequencies: rt
            }
          }
        }
        class bt {
          constructor(tt, rt, Bt, kt, St) {
            let {
              oreGenerator: Nt
            } = St, Lt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
            this.minDistanceFromOrigin = 0, this.offsettedHeight = -5, this.topsoilBlockType = void 0, this.lowsoilBlockType = void 0, this.topwaterBlockType = void 0, this.blockMetadata = void 0, this.vx = void 0, this.treeMinDist = 5, this.hasScatteredLakes = !1, this._heightmapSimplex = void 0, this.worldGenerator = void 0, this.oreGenerator = void 0, this.floraGenerator = void 0, this.maxCactusHeight = 4, this.grassChance = .0225, this.tallGrassChance = .0025, this.cornChance = 0, this.spectralGrassChance = 0, this.pineGrassChance = 0, this.pineFernChance = 0, this.jungleTallGrassChance = 0, this.catnipChance = 0, this.autumnFernChance = 0, this.maxFloraHeight = this.maxCactusHeight, this.flowerPatchDistApart = 35, this.defaultFlowerInsidePatchSpawnChance = .5, this.defaultFlowerPatchRadius = 3, this.poppyChance = 100, this.daisyChance = 100, this.pinkTulipChance = 100, this.cactusChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.bluebellChance = 0, this.alliumChance = 0, this.fallenMapleLeavesChance = 0, this.fallenCherryLeavesChance = 0, this.melonChance = 0, this.watermelonChance = 0, this.pumpkinChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cottonChance = 0, this.chiliPepperChance = 0, this.lavaChiliPepperChance = 0, this.shadowRoseChance = 0, this.fallenPineConeChance = 0, this.mapleTreeChance = 1, this.pineTreeChance = 0, this.plumTreeChance = 0, this.cedarTreeChance = 0, this.aspenTreeChance = 0, this.jungleTreeChance = 0, this.palmTreeChance = 0, this.autumnMapleTreeChance = 0, this.pearTreeChance = 0, this.cherryTreeChance = 0, this.spectralTreeChance = 0, this.mangoTreeChance = 0, this.autumnAspenTreeChance = 0, this.deadTreeChance = 0, this.fallenLogChance = 0, this.waterKept = 1, this.strataDepth = 0, this.maxSurfacePrefabRelief = null, this.key = "base", this.seed = void 0, this.tags = [], this.totalTreeChance = void 0, this.treeChances = void 0, this.prefabDataPerType = void 0, this.vx = tt, this.blockMetadata = rt, this.seed = kt, this.topsoilBlockType = rt["Grass Block"].id, this.lowsoilBlockType = rt.Dirt.id, this.topwaterBlockType = rt.Water.id, this.worldGenerator = Bt, this.oreGenerator = Nt;
            const Yt = Math.ceil(Bt.prefabSize / 2),
              Dt = {
                [gt.q.SURFACE]: Lt,
                [gt.q.UNDERGROUND]: Pt(gt.m.MEDIUM, Ot)
              };
            this.prefabDataPerType = Object.fromEntries(Object.values(gt.q).filter((tt => Number.isInteger(tt))).map((tt => Number(tt))).map((tt => {
              const rt = Dt[tt];
              if (!rt || 0 === rt.frequencyParams.prefabFrequencies.length) return [tt, null];
              const {
                density: kt,
                frequencyParams: St
              } = rt;
              return [tt, {
                density: kt,
                distribution: new Wt.f([...St.noPrefabFrequency > 0 ? [{
                  weight: St.noPrefabFrequency,
                  value: null
                }] : [], ...St.prefabFrequencies.map((tt => {
                  let {
                    prefab: rt,
                    frequency: kt
                  } = tt;
                  const St = "string" === typeof rt ? {
                      ...Zt[rt],
                      name: rt
                    } : rt,
                    Nt = St.name;
                  if ("string" !== typeof rt && Object.hasOwn(Zt, Nt)) throw new Error(`Prefab definition "${Nt}" has a built-in prefab's name`);
                  const gt = Math.floor(Math.sqrt(St.clearingRadiusSquared));
                  if (gt > Yt) throw new Error(`Prefab ${Nt} has clearing radius ${gt} which is greater than the world generator's prefab radius ${Yt}`);
                  if (St.groundingRadius > Bt.maxPrefabGroundingRadius) throw new Error(`Prefab ${Nt} has grounding radius ${St.groundingRadius} which is greater than the world generator's max prefab grounding radius of ${Bt.maxPrefabGroundingRadius}`);
                  if ("centre" !== St.groundingPoints && 0 === St.groundingPoints.length) throw new Error(`Prefab ${Nt} has no grounding points`);
                  const Lt = St.schematic.dimensions;
                  if (Lt.x > Bt.prefabSize || Lt.y > Bt.prefabSize || Lt.z > Bt.prefabSize) throw new Error(`Prefab ${Nt} has dimensions ${JSON.stringify(Lt)} which are too large for the world generator's prefab size of ${Bt.prefabSize}`);
                  return {
                    weight: kt,
                    value: {
                      ...St,
                      dimensionX: Lt.x,
                      dimensionY: Lt.y,
                      dimensionZ: Lt.z
                    }
                  }
                }))])
              }]
            })))
          }
          init() {
            this.floraGenerator = new Nt.d(this.blockMetadata, this.vx, `${this.seed}flora`, this.grassChance, this.tallGrassChance, this.cornChance, this.spectralGrassChance, this.pineGrassChance, this.pineFernChance, this.jungleTallGrassChance, this.catnipChance, this.autumnFernChance, {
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
              treeType: St.t.Maple,
              chance: this.mapleTreeChance
            }, {
              treeType: St.t.Pine,
              chance: this.pineTreeChance
            }, {
              treeType: St.t.Plum,
              chance: this.plumTreeChance
            }, {
              treeType: St.t.Cedar,
              chance: this.cedarTreeChance
            }, {
              treeType: St.t.Aspen,
              chance: this.aspenTreeChance
            }, {
              treeType: St.t.Jungle,
              chance: this.jungleTreeChance
            }, {
              treeType: St.t.Palm,
              chance: this.palmTreeChance
            }, {
              treeType: St.t.AutumnMaple,
              chance: this.autumnMapleTreeChance
            }, {
              treeType: St.t.Pear,
              chance: this.pearTreeChance
            }, {
              treeType: St.t.Cherry,
              chance: this.cherryTreeChance
            }, {
              treeType: St.t.Spectral,
              chance: this.spectralTreeChance
            }, {
              treeType: St.t.Mango,
              chance: this.mangoTreeChance
            }, {
              treeType: St.t.AutumnAspen,
              chance: this.autumnAspenTreeChance
            }, {
              treeType: St.t.Dead,
              chance: this.deadTreeChance
            }, {
              treeType: St.t.FallenLog,
              chance: this.fallenLogChance
            }], this.totalTreeChance = 0;
            for (const {
                chance: tt
              }
              of this.treeChances) this.totalTreeChance += tt
          }
          xzId(tt, rt) {
            return `${tt}|${rt}`
          }
          getHeightmapVal(tt, rt) {
            return this.offsettedHeight + this._heightmapSimplex.getOctaves(tt, rt)
          }
          carveGround(tt, rt, Bt) {
            return null
          }
          getTopsoilBlock(tt, rt, Bt) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(tt, rt, Bt, kt) {
            return this.lowsoilBlockType
          }
          getStrataBlock(tt, rt, Bt, kt) {
            return 0
          }
          getDryBedBlock(tt, rt, Bt) {
            return this.getTopsoilBlock(tt, rt, Bt)
          }
          getTotalTreeChance() {
            return this.totalTreeChance
          }
          hasPrefabs(tt, rt) {
            const Bt = this.prefabDataPerType[tt];
            return null !== Bt && Bt.density === rt
          }
          canPlaceSurfacePrefab(tt, rt) {
            return !0
          }
          allowsPrefab(tt, rt, Bt, kt, St) {
            return !0
          }
          getRandomPrefab(tt, rt, Bt) {
            const kt = this.prefabDataPerType[rt];
            return null === kt || kt.density !== Bt ? null : kt.distribution.sample(tt)
          }
        }
        class mt extends bt {
          constructor(tt, rt, Bt, St, Nt) {
            super(tt, rt, Bt, `${St}Desert`, Nt, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null), this.key = "desert", this.grassChance = 0, this.tallGrassChance = 0, this.cactusChance = 6e-4, this.flowerPatchDistApart = 200, this.chiliPepperChance = 30, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.treeMinDist = null, this.topsoilBlockType = rt.Sand.id, this.lowsoilBlockType = rt.Sand.id, this._heightmapSimplex = new kt.h([{
              amplitude: 2,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${St}DesertBiomeHeightMap`)
          }
        }
        class yt extends mt {
          constructor() {
            super(...arguments), this.key = "manyCactusDesert", this.cactusChance = .05
          }
        }
        class Ft extends mt {
          constructor(tt, rt, Bt, Nt, Lt) {
            super(tt, rt, Bt, Nt, Lt, Pt(gt.m.VERY_HIGH, [{
              Et: "treePalmLarge1",
              frequency: 45
            }, {
              Et: "treePalmLarge2",
              frequency: 45
            }])), this.key = "oasis", this.hasScatteredLakes = !0, this.maxPrefabDistFromLakeEdge = 18, this.tags.push(St.d.OASIS), this._heightmapSimplex = new kt.h([{
              amplitude: 1,
              frequency: 1 / 90
            }, {
              amplitude: .5,
              frequency: 1 / 35
            }], `${Nt}OasisBiomeHeightMap`)
          }
          canPlaceSurfacePrefab(tt, rt) {
            return !(this.worldGenerator.getDistToLakeEdge(tt, rt, this.maxPrefabDistFromLakeEdge) > this.maxPrefabDistFromLakeEdge)
          }
        }
        class pt extends mt {
          constructor(tt, rt, Bt, kt, St) {
            super(tt, rt, Bt, `${kt}RedDesert`, St), this.key = "redDesert", this.chiliPepperChance = 30, this.lavaChiliPepperChance = 30, this.topsoilBlockType = rt["Red Sand"].id, this.lowsoilBlockType = rt["Red Sand"].id
          }
        }
        class st extends bt {
          constructor(tt, rt, Bt, Nt, Lt) {
            super(tt, rt, Bt, `${Nt}Plains`, Lt, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Pt(gt.m.MEDIUM, Xt, Qt)), this.key = "plains", this.grassChance = .162, this.tallGrassChance = .016, this.flowerPatchDistApart = 20, this.forgetMeNotChance = 100, this.whiteTulipChance = 100, this.orangeTulipChance = 100, this.redTulipChance = 100, this.dandelionChance = 100, this.alliumChance = 100, this.watermelonChance = 20, this.cottonChance = 30, this.tags.push(St.d.PLAINS), this.topsoilBlockType = rt["Grass Block"].id, this.lowsoilBlockType = rt.Dirt.id, this.treeMinDist = 75, this._heightmapSimplex = new kt.h([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${Nt}PlainsBiomeHeightMap`)
          }
        }
        class Ct extends st {
          constructor() {
            super(...arguments), this.key = "tallGrassPlains", this.grassChance = .06, this.tallGrassChance = .12
          }
        }
        class Vt extends st {
          constructor(tt, rt, Bt, kt, St) {
            super(tt, rt, Bt, kt, St, Pt(gt.m.MEDIUM, [{
              Et: "treeMapleLarge1",
              frequency: 6
            }, {
              Et: "treeMapleLarge2",
              frequency: 9
            }])), this.key = "meadowPlains", this.grassChance = .12, this.tallGrassChance = .24, this.cornChance = 25e-5, this.flowerPatchDistApart = 5
          }
        }
        class Tt extends st {
          constructor(tt, rt, Bt, kt, St) {
            super(tt, rt, Bt, kt, St, Pt(gt.m.MEDIUM, Qt)), this.key = "snowyPlains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 9e-4, this.tallGrassChance = 1e-4, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 10, this.cottonChance = 0, this.topsoilBlockType = rt.Snow.id, this.topwaterBlockType = rt.Ice.id
          }
        }
        class ut extends bt {
          constructor(tt, rt, Bt, St, Nt) {
            super(tt, rt, Bt, `${St}Forest`, Nt, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Pt(gt.m.MEDIUM, wt.ruins, wt.trees)), this.key = "forest", this.mapleTreeChance = 15, this.aspenTreeChance = 1, this.flowerPatchDistApart = 28, this.redMushroomChance = 8, this.brownMushroomChance = 8, this.fatRedMushroomChance = 8, this.fatBrownMushroomChance = 8, this.melonChance = 30, this.topsoilBlockType = rt["Grass Block"].id, this.lowsoilBlockType = rt.Dirt.id, this.treeMinDist = 6, this._heightmapSimplex = new kt.h([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${St}ForestBiomeHeightMap`)
          }
        }
        class Jt extends ut {
          constructor() {
            super(...arguments), this.key = "plumForest", this.pumpkinChance = 30, this.melonChance = 0, this.aspenTreeChance = 0, this.plumTreeChance = 1
          }
        }
        class At extends ut {
          constructor() {
            super(...arguments), this.key = "pearForest", this.melonChance = 30, this.aspenTreeChance = 0, this.pearTreeChance = 1
          }
        }
        class qt extends ut {
          constructor(tt, rt, Bt, kt, Nt) {
            super(tt, rt, Bt, kt, Nt, Pt(gt.m.MEDIUM, wt.ruins)), this.key = "autumnForest", this.flowerPatchDistApart = 13, this.fallenMapleLeavesChance = 800, this.pumpkinChance = 30, this.melonChance = 0, this.autumnFernChance = .01, this.autumnMapleTreeChance = 15, this.autumnAspenTreeChance = 1, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.tags.push(St.d.AUTUMN)
          }
        }
        class zt extends ut {
          constructor(tt, rt, Bt, kt, St) {
            super(tt, rt, Bt, kt, St, Pt(gt.m.HIGH, [{
              Et: "treeJungleLarge1",
              frequency: 20
            }, {
              Et: "treeJungleLarge2",
              frequency: 20
            }, {
              Et: "rockJungleLarge1",
              frequency: 8
            }, {
              Et: "rockJungleLarge2",
              frequency: 8
            }, {
              Et: "rockJungleLarge3",
              frequency: 8
            }, {
              Et: "rockJungleLarge4",
              frequency: 8
            }, {
              Et: "rockJungleLarge5",
              frequency: 8
            }, {
              Et: "rockJungleLarge6",
              frequency: 8
            }])), this.key = "jungleForest", this.minDistanceFromOrigin = 200, this.grassChance = .01, this.tallGrassChance = .02, this.jungleTallGrassChance = .04, this.catnipChance = .02, this.flowerPatchDistApart = 12, this.melonChance = 0, this.fatRedMushroomChance = 12, this.fatBrownMushroomChance = 12, this.aspenTreeChance = 0, this.mapleTreeChance = 0, this.jungleTreeChance = 10, this.palmTreeChance = 2, this.mangoTreeChance = 2, this.topsoilBlockType = rt["Jungle Grass Block"].id
          }
        }
        class lt extends ut {
          constructor(tt, rt, Bt, kt, St) {
            super(tt, rt, Bt, kt, St, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Pt(gt.m.MEDIUM, ht.ruins, ht.trees)), this.key = "pineForest", this.minDistanceFromOrigin = 200, this.grassChance = 0, this.tallGrassChance = 0, this.pineGrassChance = .02, this.pineFernChance = .01, this.flowerPatchDistApart = 15, this.melonChance = 0, this.fallenPineConeChance = 250, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.pineTreeChance = 15, this.cedarTreeChance = 1, this.cranberryChance = 1, this.topsoilBlockType = rt["Pine Grass Block"].id
          }
        }
        class ot extends lt {
          constructor(tt, rt, Bt, kt, St) {
            super(tt, rt, Bt, kt, St), this.key = "snowyPineForest", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cranberryChance = 10, this.fallenPineConeChance = 5, this.pineGrassChance = .004, this.pineFernChance = .001, this.topsoilBlockType = rt.Snow.id, this.topwaterBlockType = rt.Ice.id
          }
        }
        class et extends ut {
          constructor(tt, rt, Bt, kt, St) {
            super(tt, rt, Bt, `${kt}Blue`, St), this.key = "bluebellForest", this.bluebellChance = 10, this.melonChance = 0, this.flowerPatchDistApart = 12, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class Ht extends ut {
          constructor(tt, rt, Bt, kt, St) {
            super(tt, rt, Bt, kt, St, Pt(gt.m.MEDIUM, wt.trees)), this.key = "cherryForest", this.mapleTreeChance = 1, this.aspenTreeChance = 1, this.cherryTreeChance = 15, this.flowerPatchDistApart = 12, this.defaultFlowerInsidePatchSpawnChance = .4, this.defaultFlowerPatchRadius = 10, this.fallenCherryLeavesChance = 500, this.melonChance = 0, this.poppyChance = 0, this.daisyChance = 50, this.pinkTulipChance = 150, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class vt extends bt {
          constructor(tt, rt, Bt, St, Nt) {
            super(tt, rt, Bt, `${St}RollingHills`, Nt), this.key = "rollingHills", this.riceChance = 30, this.topsoilBlockType = rt["Grass Block"].id, this.treeMinDist = 25, this.offsettedHeight = 20, this._heightmapSimplex = new kt.h([{
              amplitude: 20,
              frequency: .005
            }, {
              amplitude: 4,
              frequency: 1 / 70
            }], `${St}RollingHillsBiomeHeightMap`)
          }
        }
        class It extends bt {
          constructor(tt, rt, Bt, St, Nt) {
            super(tt, rt, Bt, `${St}SnowyMountains`, Nt), this.key = "snowyMountains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.ridgedNoiseAmplitude = void 0, this.ridgedNoiseOctave1 = void 0, this.ridgedNoiseOctave2 = void 0, this.nonRidgedNoise = void 0, this.treeMinDist = 50, this.offsettedHeight = 0, this.ridgedNoiseOctave1 = new kt.h([{
              amplitude: 80,
              frequency: .005
            }], `${St}SnowyMountainsBiomeRidgedNoise`), this.ridgedNoiseOctave2 = new kt.h([{
              amplitude: 20,
              frequency: 1 / 120
            }], `${St}SnowyMountainsBiomeRidgedNoiseOctave2`), this.nonRidgedNoise = new kt.h([{
              amplitude: 8,
              frequency: 1 / 120
            }], `${St}SnowyMountainsBiomeNonRidgedNoise`), this.ridgedNoiseAmplitude = (0, kt.C)(this.ridgedNoiseOctave1) + (0, kt.C)(this.ridgedNoiseOctave2)
          }
          getHeightmapVal(tt, rt) {
            const Bt = this.ridgedNoiseAmplitude - Math.abs(this.ridgedNoiseOctave1.getOctaves(tt, rt)) - Math.abs(this.ridgedNoiseOctave2.getOctaves(tt, rt));
            return this.offsettedHeight + Bt + this.nonRidgedNoise.getOctaves(tt, rt)
          }
          getTopsoilBlock(tt, rt, Bt) {
            return rt > 80 ? this.blockMetadata.Snow.id : rt > 60 ? this.blockMetadata.Stone.id : this.blockMetadata["Grass Block"].id
          }
          getLowsoilBlockType(tt, rt, Bt, kt) {
            return rt > 85 && rt >= kt - 2 ? this.blockMetadata.Snow.id : rt > 57 ? this.blockMetadata.Stone.id : rt > 53 ? this.blockMetadata["Rocky Dirt"].id : this.blockMetadata.Dirt.id
          }
        }
        class Gt extends st {
          constructor(tt, rt, Bt, St, Nt) {
            super(tt, rt, Bt, St, Nt, Pt(gt.m.HIGH, [{
              Et: "treeSpectralLarge1",
              frequency: 4
            }, {
              Et: "treeSpectralLarge2",
              frequency: 4
            }, {
              Et: "rockSnowLarge1",
              frequency: 18
            }, {
              Et: "rockSnowLarge2",
              frequency: 18
            }, {
              Et: "rockSnowLarge3",
              frequency: 18
            }, {
              Et: "ruinSnowSmall1",
              frequency: 4
            }, {
              Et: "ruinSnowSmall2",
              frequency: 4
            }, {
              Et: "ruinSnowSmall3",
              frequency: 4
            }, {
              Et: "ruinSnowSmall4",
              frequency: 4
            }, {
              Et: "ruinSnowMedium1",
              frequency: 4
            }, {
              Et: "ruinSnowMedium2",
              frequency: 4
            }, {
              Et: "ruinSnowLarge1",
              frequency: 3
            }, {
              Et: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsPlains", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .02, this.spectralTreeChance = 1, this.shadowRoseChance = 8, this.topsoilBlockType = rt["Packed Snow"].id, this.lowsoilBlockType = rt.Snow.id, this.topwaterBlockType = rt.Ice.id, this._heightmapSimplex = new kt.h([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${St}FrozenBadlandsPlainsHeightMap`)
          }
        }
        class Rt extends ut {
          constructor(tt, rt, Bt, St, Nt) {
            super(tt, rt, Bt, St, Nt, Pt(gt.m.HIGH, [{
              Et: "treeSpectralLarge1",
              frequency: 8
            }, {
              Et: "treeSpectralLarge2",
              frequency: 8
            }, {
              Et: "rockSnowLarge1",
              frequency: 4
            }, {
              Et: "rockSnowLarge2",
              frequency: 4
            }, {
              Et: "rockSnowLarge3",
              frequency: 4
            }, {
              Et: "ruinSnowSmall1",
              frequency: 6
            }, {
              Et: "ruinSnowSmall2",
              frequency: 6
            }, {
              Et: "ruinSnowSmall3",
              frequency: 6
            }, {
              Et: "ruinSnowSmall4",
              frequency: 6
            }, {
              Et: "ruinSnowMedium1",
              frequency: 4
            }, {
              Et: "ruinSnowMedium2",
              frequency: 4
            }, {
              Et: "ruinSnowLarge1",
              frequency: 3
            }, {
              Et: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsForest", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.melonChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.brownMushroomChance = 0, this.fatBrownMushroomChance = 0, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .08, this.spectralTreeChance = 8, this.shadowRoseChance = 8, this.topsoilBlockType = rt["Packed Snow"].id, this.lowsoilBlockType = rt.Snow.id, this.topwaterBlockType = rt.Ice.id, this.treeMinDist = 7, this._heightmapSimplex = new kt.h([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${St}FrozenBadlandsForestHeightMap`)
          }
        }
        class Et extends bt {
          constructor(tt, rt, Bt, Nt, gt, Lt) {
            super(tt, rt, Bt, `${Nt}Custom_${Lt.br}_${Lt.mr}`, gt), this.key = "custom", this.grassChance = 0, this.tallGrassChance = 0, this.mapleTreeChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.flowerPatchDistApart = null, this.treeMinDist = null, this.topsoilBlockType = (0, St.z)(Lt.br, rt), this.lowsoilBlockType = (0, St.z)(Lt.mr, rt), this._heightmapSimplex = new kt.h([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${Nt}CustomBiomeHeightMap`)
          }
        }
      },
      66101: (tt, rt, Bt) => {
        Bt.d(rt, {
          b: () => dt,
          f: () => it,
          j: () => Mt,
          k: () => nt
        });
        var kt = Bt(66034),
          St = Bt(65999),
          Nt = Bt(65981),
          gt = Bt(467),
          Lt = Bt(66041),
          Yt = Bt(3863),
          Dt = Bt(66097);
        class dt {
          constructor(tt, rt, Bt, St, gt, Yt) {
            this.biomePointGen = void 0, this.biomeOffsetSimplex = void 0, this.biomeOffsetBound = void 0, this.veryHighSurfacePrefabCells = new WeakMap, this.baseBiome = void 0, this.biomesTotalFrequency = void 0, this.Pr = void 0, this.anyStrata = void 0, this.biomeFrequencies = void 0, this.seed = void 0, this.blockMetadata = void 0, this.vx = void 0, this.mostRecentlyAccessedPtForBiome = [0, 0], this.mostRecentlyAccessedBiome = void 0, this.biomesByPoint = new Map, this.mostRecentlyAccessedModifierPt = [0, 0], this.mostRecentlyAccessedModifier = void 0, this.lastBiomeOffsetAtX = NaN, this.lastBiomeOffsetAtZ = NaN, this.lastBiomeOffsets = [0, 0], this.lastScatteredLakeCellX = NaN, this.lastScatteredLakeCellZ = NaN, this.lastScatteredLakeCellResult = !1, this.seed = Bt, this.blockMetadata = gt, this.vx = St, this.biomePointGen = new Lt.c("biome", 150, !1, !0, Bt, 3, St), this.biomeOffsetSimplex = new Nt.h([{
              amplitude: 1,
              frequency: .2
            }, {
              amplitude: 5,
              frequency: 1 / 70
            }], `${Bt}BiomeOffsetSimplex`), this.biomeOffsetBound = Math.ceil((0, Nt.C)(this.biomeOffsetSimplex)), this.baseBiome = new kt.e(St, gt, tt, Bt, {
              oreGenerator: rt
            }), this.baseBiome.init(), this.Pr = Yt, this.anyStrata = Yt.some((tt => {
              let {
                biome: rt
              } = tt;
              return rt.strataDepth > 0
            })), this.biomesTotalFrequency = 0, this.biomeFrequencies = new Array(this.Pr.length);
            for (let kt = 0; kt < this.Pr.length; kt++) {
              const tt = this.Pr[kt],
                {
                  biome: rt,
                  frequency: Bt,
                  altBiome: St
                } = tt;
              if (this.biomeFrequencies[kt] = Bt, null !== St) {
                if (St.init(), St.minDistanceFromOrigin > 0) throw new Error(`Alt Biomes cannot have non-zero minDistanceFromOrigin: biomeId = ${kt}`);
                let tt = !1;
                for (let rt = 0; rt < this.Pr.length; rt++)
                  if (this.Pr[rt].biome === St) {
                    tt = !0;
                    break
                  } if (!tt) throw new Error(`Alt Biome not found in list of biomes: biomeId = ${kt}`)
              } else if (rt.minDistanceFromOrigin > 0) throw new Error(`Biome has non-zero minDistanceFromOrigin, but no altBiome: biomeId = ${kt}`);
              this.biomesTotalFrequency += Bt, rt.init()
            }
          }
          generate(tt, rt) {
            const [Bt, kt] = this.getBiomeOffsets(tt, rt), St = this.biomePointGen.getKClosestPointsWithWeights(tt + Bt, rt + kt, 60), Nt = [];
            for (let gt = 0; gt < St.length; gt++) {
              const tt = St[gt],
                {
                  biome: rt,
                  biomeId: Bt
                } = this.getBiomeForBiomePoint(tt.pt),
                kt = {
                  weight: tt.weight,
                  biome: rt,
                  biomeId: Bt,
                  biomeModifiers: null
                };
              0 === gt && (kt.biomeModifiers = this.getBiomeModifiersForBiomePoint(tt.pt)), Nt.push(kt)
            }
            return Nt
          }
          getBiome(tt, rt) {
            const [Bt, kt] = this.getBiomeOffsets(tt, rt), St = this.biomePointGen.getClosestPoint(tt + Bt, rt + kt);
            return this.getBiomeForBiomePoint(St)
          }
          regionMayHaveScatteredLakes(tt, rt) {
            const Bt = this.biomePointGen.gridSize;
            if (tt >= this.lastScatteredLakeCellX * Bt + this.biomeOffsetBound && tt < (this.lastScatteredLakeCellX + 1) * Bt - this.biomeOffsetBound && rt >= this.lastScatteredLakeCellZ * Bt + this.biomeOffsetBound && rt < (this.lastScatteredLakeCellZ + 1) * Bt - this.biomeOffsetBound) return this.lastScatteredLakeCellResult;
            const [kt, St] = this.getBiomeOffsets(tt, rt), Nt = tt + kt, gt = rt + St, Lt = this.biomePointGen.getCellCoordFromGlobalCoord(Nt, gt), Yt = Lt[0], Dt = Lt[1];
            if (Yt === this.lastScatteredLakeCellX && Dt === this.lastScatteredLakeCellZ) return this.lastScatteredLakeCellResult;
            let dt = !1;
            for (const xt of this.biomePointGen.getPointsAroundPoint(Nt, gt))
              if (this.getBiomeForBiomePoint(xt).biome.hasScatteredLakes) {
                dt = !0;
                break
              } return this.lastScatteredLakeCellX = Yt, this.lastScatteredLakeCellZ = Dt, this.lastScatteredLakeCellResult = dt, dt
          }
          regionMayHaveVeryHighSurfacePrefabs(tt, rt, Bt, kt) {
            const Nt = this.biomePointGen.gridSize,
              gt = Math.floor((tt - this.biomeOffsetBound) / Nt),
              Lt = Math.floor((rt - this.biomeOffsetBound) / Nt),
              Yt = Math.floor((Bt + this.biomeOffsetBound) / Nt),
              Dt = Math.floor((kt + this.biomeOffsetBound) / Nt);
            for (let dt = gt; dt <= Yt; dt++)
              for (let tt = Lt; tt <= Dt; tt++) {
                const rt = this.biomePointGen.getPointsAroundPoint(dt * Nt, tt * Nt);
                let Bt = this.veryHighSurfacePrefabCells.get(rt);
                if (void 0 === Bt) {
                  Bt = !1;
                  for (const tt of rt)
                    if (this.getBiomeForBiomePoint(tt).biome.hasPrefabs(St.q.SURFACE, St.m.VERY_HIGH)) {
                      Bt = !0;
                      break
                    } this.veryHighSurfacePrefabCells.set(rt, Bt)
                }
                if (Bt) return !0
              }
            return !1
          }
          getBiomeOffsets(tt, rt) {
            if (tt === this.lastBiomeOffsetAtX && rt === this.lastBiomeOffsetAtZ) return this.lastBiomeOffsets;
            const Bt = Math.floor(this.biomeOffsetSimplex.getOctaves(tt, rt)),
              kt = Math.floor(this.biomeOffsetSimplex.getOctaves(tt + 500, rt + 860));
            return this.lastBiomeOffsetAtX = tt, this.lastBiomeOffsetAtZ = rt, this.lastBiomeOffsets[0] = Bt, this.lastBiomeOffsets[1] = kt, this.lastBiomeOffsets
          }
          getBiomeForBiomePoint(tt) {
            if (this.mostRecentlyAccessedBiome && tt[0] === this.mostRecentlyAccessedPtForBiome[0] && tt[1] === this.mostRecentlyAccessedPtForBiome[1]) return this.mostRecentlyAccessedBiome;
            const rt = (0, Dt.f)(tt[0], tt[1]);
            let Bt = this.biomesByPoint.get(rt);
            return void 0 === Bt && (Bt = this.pickBiomeForBiomePoint(tt), this.biomesByPoint.size >= 1024 && this.biomesByPoint.clear(), this.biomesByPoint.set(rt, Bt)), this.mostRecentlyAccessedBiome = Bt, this.mostRecentlyAccessedPtForBiome[0] = tt[0], this.mostRecentlyAccessedPtForBiome[1] = tt[1], Bt
          }
          pickBiomeForBiomePoint(tt) {
            const rt = Math.max(Math.abs(tt[0]), Math.abs(tt[1])),
              Bt = new Yt.g(`${tt[0]}|${tt[1]}|${this.seed}`);
            let kt = Ut(this.biomeFrequencies, this.biomesTotalFrequency, Bt),
              St = this.Pr[kt].biome;
            if (rt < St.minDistanceFromOrigin) {
              St = this.Pr[kt].altBiome;
              for (let tt = 0; tt < this.Pr.length; tt++)
                if (this.Pr[tt].biome === St) {
                  kt = tt;
                  break
                }
            }
            return {
              biome: St,
              biomeId: kt
            }
          }
          getBiomeModifiersForBiomePoint(tt) {
            if (this.mostRecentlyAccessedModifier && tt[0] === this.mostRecentlyAccessedModifierPt[0] && tt[1] === this.mostRecentlyAccessedModifierPt[1]) return this.mostRecentlyAccessedModifier;
            const {
              biomeId: rt
            } = this.getBiomeForBiomePoint(tt), {
              yr: Bt,
              stoneFrequencies: kt,
              stonesTotalFrequency: St
            } = this.Pr[rt], Nt = {
              stoneTypeId: Bt[Ut(kt, St, new Yt.g(`${tt[0]}|${tt[1]}|${this.seed}Modifiers`))].stoneId
            };
            return this.mostRecentlyAccessedModifier = Nt, this.mostRecentlyAccessedModifierPt[0] = tt[0], this.mostRecentlyAccessedModifierPt[1] = tt[1], Nt
          }
          getBiomeInfoForChunkFill(tt, rt, Bt) {
            const kt = {
              biomeIds: new Nt.e(this.vx, [tt, rt]),
              stoneTypeIds: new Nt.e(this.vx, [tt, rt])
            };
            for (let St = tt; St < tt + this.vx; St++)
              for (let tt = rt; tt < rt + this.vx; tt++) kt.biomeIds.set(St, tt, Bt.biomeId(St, tt)), kt.stoneTypeIds.set(St, tt, Bt.stoneTypeId(St, tt));
            return kt
          }
          getBiomeFromId(tt) {
            return this.Pr[tt].biome
          }
        }

        function xt(tt) {
          let rt = 0;
          const Bt = [];
          for (const kt of tt) rt += kt.frequency, Bt.push(kt.frequency);
          return {
            yr: tt,
            stoneFrequencies: Bt,
            stonesTotalFrequency: rt
          }
        }

        function nt(tt) {
          return xt(function(tt) {
            return [{
              stoneId: tt.Stone.id,
              frequency: 100
            }, {
              stoneId: tt.Andesite.id,
              frequency: 4
            }, {
              stoneId: tt.Diorite.id,
              frequency: 2
            }, {
              stoneId: tt.Granite.id,
              frequency: 1
            }]
          }(tt))
        }

        function Ut(tt, rt, Bt) {
          const kt = Bt.next() * rt;
          let St = 0,
            Nt = 0;
          for (; St <= kt;) St += tt[Nt], Nt++;
          return Nt - 1
        }

        function Mt(tt) {
          let {
            vx: rt,
            blockMetadata: Bt,
            worldGenerator: St,
            seed: Nt,
            biomeOpts: gt
          } = tt;
          const Lt = new kt.m(rt, Bt, St, Nt, gt),
            Yt = new kt.y(rt, Bt, St, Nt, gt),
            Dt = new kt.D(rt, Bt, St, Nt, gt),
            dt = new kt.P(rt, Bt, St, Nt, gt),
            xt = new kt.K(rt, Bt, St, Nt, gt),
            Ut = new kt.o(rt, Bt, St, Nt, gt),
            Mt = new kt.O(rt, Bt, St, Nt, gt),
            it = new kt.G(rt, Bt, St, Nt, gt),
            Wt = new kt.J(rt, Bt, St, Nt, gt),
            ft = new kt.X(rt, Bt, St, Nt, gt),
            Kt = new kt.u(rt, Bt, St, Nt, gt),
            Zt = new kt.b(rt, Bt, St, Nt, gt),
            Xt = new kt.T(rt, Bt, St, Nt, gt),
            Qt = new kt.W(rt, Bt, St, Nt, gt),
            wt = new kt.h(rt, Bt, St, Nt, gt),
            ht = new kt.k(rt, Bt, St, Nt, gt),
            Ot = new kt._(rt, Bt, St, Nt, gt),
            jt = new kt.cb(rt, Bt, St, Nt, gt),
            Pt = new kt.A(rt, Bt, St, Nt, gt),
            ct = new kt.t(rt, Bt, St, Nt, gt),
            bt = new kt.p(rt, Bt, St, Nt, gt),
            mt = nt(Bt);
          return [{
            biome: Kt,
            frequency: 2,
            altBiome: Ut
          }, {
            biome: Lt,
            frequency: 23,
            altBiome: null
          }, {
            biome: Dt,
            frequency: 8,
            altBiome: null
          }, {
            biome: ct,
            frequency: 2,
            altBiome: xt
          }, {
            biome: Yt,
            frequency: 1,
            altBiome: null
          }, {
            biome: dt,
            frequency: 4,
            altBiome: null
          }, {
            biome: Kt,
            frequency: 6,
            altBiome: Ut
          }, {
            biome: xt,
            frequency: 62,
            altBiome: null
          }, {
            biome: ct,
            frequency: 2,
            altBiome: xt
          }, {
            biome: Pt,
            frequency: 4,
            altBiome: null
          }, {
            biome: jt,
            frequency: 2,
            altBiome: null
          }, {
            biome: Ot,
            frequency: 4,
            altBiome: null
          }, {
            biome: Ut,
            frequency: 16,
            altBiome: null
          }, {
            biome: ht,
            frequency: 4,
            altBiome: null
          }, {
            biome: it,
            frequency: 6,
            altBiome: null
          }, {
            biome: Zt,
            frequency: 6,
            altBiome: null
          }, {
            biome: Mt,
            frequency: 24,
            altBiome: null
          }, {
            biome: bt,
            frequency: 2,
            altBiome: Ut
          }, {
            biome: ht,
            frequency: 2,
            altBiome: null
          }, {
            biome: Kt,
            frequency: 4,
            altBiome: Ut
          }, {
            biome: Wt,
            frequency: 12,
            altBiome: Ut
          }, {
            biome: bt,
            frequency: 2,
            altBiome: Ut
          }, {
            biome: ft,
            frequency: 2,
            altBiome: Ut
          }, {
            biome: Xt,
            frequency: 32,
            altBiome: null
          }, {
            biome: Qt,
            frequency: 16,
            altBiome: null
          }, {
            biome: wt,
            frequency: 4,
            altBiome: null
          }].map((tt => ({
            ...tt,
            ...mt
          })))
        }

        function it(tt, rt) {
          let {
            vx: Bt,
            blockMetadata: St,
            worldGenerator: Nt,
            seed: Lt,
            biomeOpts: Yt
          } = rt;
          if (0 === tt.length) throw new Error("buildCustomBiomes requires at least one custom biome");
          return tt.map((tt => {
            const rt = new kt.l(Bt, St, Nt, Lt, Yt, tt),
              Dt = tt.yr.map((tt => ({
                stoneId: (0, gt.z)(tt.blockName, St),
                frequency: tt.frequency
              })));
            return {
              biome: rt,
              frequency: tt.frequency,
              altBiome: null,
              ...xt(Dt)
            }
          }))
        }
      },
      66004: (tt, rt, Bt) => {
        Bt.d(rt, {
          b: () => ft
        });
        var kt = Bt(65999),
          St = Bt(65981),
          Nt = Bt(2188),
          gt = Bt.n(Nt),
          Lt = Bt(467),
          Yt = Bt(65945),
          Dt = Bt.n(Yt),
          dt = Bt(43326),
          xt = Bt(66009),
          nt = Bt(66017),
          Ut = Bt(66026);

        function Mt(tt, rt, Bt) {
          const kt = new nt.e;
          for (const St of Bt) {
            const tt = kt.get(St.chunkX, St.chunkY, St.chunkZ);
            if (!(0, Lt.D)(tt)) throw new Error(`Duplicate chunk at ${St.chunkX}, ${St.chunkY}, ${St.chunkZ}`);
            kt.set(St.chunkX, St.chunkY, St.chunkZ, St.rle)
          }
          return new xt.d(tt, {
            x: 0,
            y: 0,
            z: 0
          }, rt, kt)
        }
        const it = {
            platformStone: Mt("platformStone", {
              x: 41,
              y: 14,
              z: 41
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Ut.c)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Ut.c)("gBgABIEBAYgBGwAEgQEBHRsABIEBAYgBGwABiAEEgQEcAAEdAx/7BgAEAgKBARoABAIBgQEBiAEaAAQCAoEBGgAEBAKBARwAApYBAh/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR0AAZYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHwABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHAAB1QgCAAEfHAAB1gjdBgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAApYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBHRoABQQBgQEfAAEf+gYABQIBgQEaAAUCAYEBGgAFAgGIARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAHVCAEfHgAB1gjbBgAFAgGBARoABQIBiAEaAAUCAYEBGgAFBAGBAR4AAZYBAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgKBARkABQICgQEZAAUCAYEBAR0ZAAUEAYEBAYgBHQADgQEdAAMfHQADHB0AAxwdAAEcAh0dAAId2gUABQICgQEZAAUCAoEBGQAFAgKBARkABB8BAgKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHQEcHgACHboFAAUcBIEBFwAFHAOBAQEfFwAFHAKBAQEfGAAFHAKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHAIdHQACHboFAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAGHAEiGQAGHJoHAAkcFwAHHAEiGAAGHAEiGQAGHJoHAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAHHBkABhyaBwAJHBcACBwYAAYcASIZAAYcmgcACRwXAAgcGAAGHAEiGQADHAIiARyaBwAFHASBARcABRwDgQEBHxcABRwCgQEBHxgAASIBHAIiARwCgQEdAAKBAQGIAR0AAx8dAAMcHQABHQIcHQACHQEcHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAQfAQICgQEdAAOBAR0AAx8dAAMcHQABHQIcHgABHAEdHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAUEAoEBHQADgQEdAAMfHQADHB0AAh0BHB4AAh35BQAFAgEdGgAFAgGIARoABQIBgQEaAAUEAYEBHgAB1QgBHx4AAdYI2wYABQIBiAEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBARoAApYBAwABHfoGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBGgAB1QgBlgEDAAEfGgAB1gjfBgA=")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Ut.c)("AwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwCIgEcAR8GBAMAAR8BlgEHAAGWAQ4AAZYB5wYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBCwQBHwYcAiIBHAEfBgQDAAEfAdUIAZYBBQABlgECAAGWAQ0AAZYBBwAB1gjeBgABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwBIgIcAR8GBAMAAR0BlgECAAGWAQYAAZYB9AYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYgBCwQBHwkcAR8GBA0AAZYBAdUICwABlgETAAHWCNQGAAKBAQsCCRwHAgMAAoEBCwIJHAcCAwACgQELAgkcBwIDAAEdAYgBCgQBAgEcASIHHAECBgQGAAKWAQMAAZYBAQAB1QgDgQEHAAOBAQHVCAGWARAAAdYIAx8HAAMfAdYIEgADHAcAAxwTAAMdBwADHBUAAR0HAAMcHQABHAIdHQACHaoFAA2BAQccCIEBBAAHgQEBiAEFgQEHHAiBAQQABoEBAYgBAR0FgQEHHAiBAQQAAR0BiAELgQECIgUcCIEBBwABHQYfA4EBBwADgQEFHw4AAx8HAAMfEwADHAcAAxwTAAEdAhwHAAMcEwABHQEcAR0HAAIcAR0UAAIdBwABHQEcAR0dAAIdtAUAA4EBBxwDgQETAAOBAQccAoEBAYgBEwADgQECIgIcAiIBHAKBAQEdEwADgQEHAAKBAQGIARMAAYgBAoEBBwADgQETAAMfBwADHxMAAxwHAAMcEwADHAcAAxwTAAIdARwHAAMdFAACHQcAAR3XBQABgQEHHAGBARcAAYEBBBwBIgIcAYEBFwABHwcAAR+3BwABgQEHHAGBARcAAR8HAAEfx78BAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Ut.c)("BQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAA5YBAR/6BgAEAgKBARoABAIBgQEBiAEaAAQCAYEBAR0aAAQEAoEBGwABlgEB1QgBlgECHxwAAdYI3QYABYEBGwAFgQEbAAOBAQGIAQEdGwAEgQEBiAEbAAUf+9YBAA==")
            }]),
            smp2SpawnHub: Mt("smp2SpawnHub", {
              x: 64,
              y: 24,
              z: 64
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Ut.c)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Ut.c)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Ut.c)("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AgEAGwQBHwMCDgABlwGxBwABBB8CAQAXBAgCCQABlgEOAASBAQGIAQMcGAABiAECgQEBiAEBHRsABR+bAwAFHxsAAYEBAQABgQEBAAGBARsAAYgBAQABgQEBAAGBAQGIAQEdAYgBGAABHQQAAYEBGgABHQGIAQKBAQEAA4EBGwABgQEfAAWBAYACAAEEHwIBABcECAICAAGWAQUAAZYBAwABlwEKAAGWAQWBAQMcGAAFgQEDHBgAAR8DgQEBHxwAAxwdAAMcHQACHAEdHQACHB4AAhwBHR0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARsAAYEBARwBgQEBHASBARgAAYEBBBwBgQECHBgAAYgBA4EBARwDgQEbAAGBAQQcGwAFgQGAAgACBB4CAgAWBAgCGAAFgQEDHBgABYEBAxwYAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGwAIgQEYAAiBARgACIEBGwAFgQEbAAWBAYACAAIEHgICABYECAIWAAGWAQEABYEBAxwYAAGIAQSBAQMcGAABHwOBAQEfHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHgACHB0AAR0CHB0AAxwdAAMcHQADHBwAAR8DHAEfGwABiAEBHAGBAQEcAYEBGwABgQEBHAGBAQEcBIEBGAABgQEEHAGBAQIcGAAEgQEBHAOBARsAAYEBBBwbAAGIAQSBAYACAAMEDAIGBAsCAwAMBAYAAwQIAhgAAYgBA4EBAYgBAxwYAAEdAYgBA4EBGwAFH5sDAAUfGwABHQEAAYEBAQABgQEbAAGIAQEAAYEBAQAEgQEYAAGBAQQAAYEBGgAEgQEBAAKBAQGIARsAAYgBHwABHQGIAQOBAYACAAcEBQIKBAoCBwAFBAoACgTABwAgBOAHAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Ut.c)("HwIBBB4CAQQBAAQcFQAFHAIAAxwXAAEdAhz8AwAFgQEcAAEcAYEBARwcAAEdA4EBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAUcAgADHBcAAxz8AwAFgQEcAAEcAYEBARwcAAGIAQOBAQEdHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAQcAR0CAAEdAhwXAAIcAR38AwAFgQEbAAWBARsABIEBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEBgIMHwEdAwIBHQIfBQIBBAEAAh0CHBUAAYgBA4EBAR0bAASBAQGIARsABR+bAwAFHxsABYEBGwAFgQEcAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAASBAQGIAYICAB8CAQQGAgEfDAQCAgQEBQIBBBoABIEBAYgBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxwAARwBgQEBHB0AARwBgQEBHB0AARwBgQEBHBwABYEBGwAEgQEBiAEbAAOBAQGIAQEdggIAHwIBBAYCAR8MBAICBAQFAgEEGgAFgQEbAAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHBwAAR8DHAEfGwAFgQEbAAWBARwAARwBgQEBHBwABYEBwgIAHgICBAMCBB8MBAICBAQEAgGBARsAAYgBBIEBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAEdAhweAAIcHQABHQIcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8cAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAAGIAQSBAcICAB4CAgQDAgEfDwQCAgQEBAIBgQENAAGWAQ0AAR0BiAEDgQEbAAGIAQOBAQGIARsABR+bAwAFHxsABIEBAR0bAAWBARsAAYgBBIEBGwABHQGIAQOBAcICAB4CAgQDAgEfDwQCAgkEHQABlgGkBwAeAgIEAwIBHw8EAgIJBMIHAB4CAgQDAgEfDwQCAgkECwABmwG2BwAeAgIEAwIBHw8EAgIJBAwAAZsBBAABlgGwBwAeAgIEAwIBHw8EAgIJBAkAAZYBuAcAHwIBBAMCAR8PBAICCgQHAAGWARYAAZYBogcAHwIBBAMCAR8PBAICCgQdAAGWAaMHAB8CAQQDAgEfDwQCAgoEwQcAHwIBBAMCAR0PBAICCgQPAAIwsAcAHwIBBAMCAR8PBAICCgQPAAIwsAcAHwIBBAMCAR0OBAMCCgQbAAGdAaUHAB4CAgQVAgkEGwABnQEBAAGdAaQHAB4CAgQUAgoEwgcAHgICBAQCCAQGAgwEwgcAHQIDBAMCAR0ZBA4AARkGEwEZGAABGQYAARkYAAEZBgABGRcAAdUQARkGAAEZAdMQFgAB4RACNAQAAjQB3xAYAAY0jgYAHQIDBAMCAR8IBAYCCwQOAAETBgABEwGWAVYAAZ0RCAABmxEWAAGpEQI3BAACNwGnERgABjeOBgAcAgQEAwIBHwgEBgIKBA8AARMGAAETVwAB1RAIAAHTEBYAAeEQAjQEAAI0Ad8QGAAGNI4GABsCBQQIAgQEBgIJBAUAAxwBHQGIAQOBAQMAARMGAAETEAABiAEDgQEBiAEbAAUfIgABnREIAAGbERYAAakRAjcEAAI3AacRGAAGN7ECAAUfGwABgQEBAAGBAQEAAR0YAASBAQEAAYEBAQABgQEaAAGBAQQAAYEBGAABiAEBHQGIAQEABIEBHAABiAEbAAOBAQGIAQEdmwIAGwIFBAgCEwQFAAMcBYEBAwABGQYTARkNAAMcBYEBAwABGQYAARkQAAEfA4EBAR8DAAEZBgABGREAAxwDAAHVEAEZBgABGQHTEBAAAxwDAAHhEAI0BAACNAHfEBAAAxwFAAY0EgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8bAAGBAQEcAYEBARwBgQEYAASBAQEcAYEBARwBgQEYAAIcAYEBBBwBgQEYAAOBAQEcBIEBGAAEHAGBARsABIEBAYgBmwIAGwIFBAgCEwQFAAMcBYEBBAABlgELAAGWAQcAAxwFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGAAIgQEYAAiBARgACIEBGAAFgQEbAAWBAZsCABoCBgQIAhIEBgADHASBAQGIAREAAZYBBgADHAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAhwBHR0AAhweAAIcAR0dAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARgABIEBARwBgQEBHAGBARgAAhwBgQEEHAGBARgAA4EBARwDgQEBiAEYAAQcAYEBGwAFgQGbAgAYAggECAIQBAgAAxwBiAECgQEBiAEBHRsABIEBAYgBGwAFH5sDAAUfGwABgQEBAAGBAQEAAYEBGAAEgQEBAAGBAQEAAYEBGgABgQEEAAGIARgAAR0BiAEBgQEBAAKBAQGIAQEdHAABgQEbAAWBAZsCAAoCBAQGAhYEBAAGBAgAAZwBCAABlgG6BwAgBBsAAZwBxAcA")
            }])
          },
          Wt = [];
        class ft {
          constructor(tt, rt) {
            this.vx = rt, this.chunkToFixedPointPrefabs = void 0;
            const Bt = {},
              kt = rt + Zt;
            for (const {
                Et: St,
                x: Nt,
                y: gt,
                z: Lt
              }
              of tt) {
              const tt = it[St];
              if (void 0 === tt) throw new Error(`Fixed-point prefab "${St}" has not been inlined into the build using the BloxdSchematicInliner tool.`);
              const {
                dimensions: Yt
              } = tt, Dt = Yt.x, dt = Yt.y, xt = Yt.z, nt = Nt - (Dt >> 1), Ut = Lt - (xt >> 1), Mt = nt + Dt - 1, Wt = Ut + xt - 1, ft = {
                schematic: tt,
                bottomLeftX: nt,
                bottomLeftZ: Ut,
                floorY: gt,
                ceilingY: gt + dt - 1,
                topRightX: Mt,
                topRightZ: Wt
              }, Kt = nt - kt, Zt = Mt + kt, Xt = Ut - kt, Qt = Wt + kt, wt = Math.floor(Kt / rt) * rt, ht = Math.floor(Xt / rt) * rt;
              for (let kt = wt; kt <= Zt; kt += rt)
                for (let tt = ht; tt <= Qt; tt += rt) {
                  const rt = this.getKeyForChunk(kt, tt);
                  Bt[rt] ??= [], Bt[rt].push(ft)
                }
            }
            this.chunkToFixedPointPrefabs = Bt
          }
          fixedPointPrefabsForChunk(tt, rt) {
            var Bt;
            return null !== (Bt = this.chunkToFixedPointPrefabs[this.getKeyForChunk(tt, rt)]) && void 0 !== Bt ? Bt : Wt
          }
          getFixedPointPrefabInfoForChunk(tt, rt) {
            const Bt = this.getKeyForChunk(tt, rt),
              Nt = this.chunkToFixedPointPrefabs[Bt];
            if (void 0 === Nt) return {
              decodedFixedPointPrefabsForChunk: [],
              nearestFixedPrefabInfoForChunk: null
            };
            const gt = [];
            for (const kt of Nt) {
              const {
                schematic: tt,
                bottomLeftX: rt,
                bottomLeftZ: Bt,
                floorY: St,
                ceilingY: Nt,
                topRightX: Lt,
                topRightZ: Yt
              } = kt, Dt = this.getDecodedPrefabSchematic(tt);
              gt.push({
                decodedPrefabSchematic: Dt,
                bottomLeftX: rt,
                bottomLeftZ: Bt,
                floorY: St,
                ceilingY: Nt,
                topRightX: Lt,
                topRightZ: Yt
              })
            }
            const Lt = new Kt(Nt);
            return {
              decodedFixedPointPrefabsForChunk: gt,
              nearestFixedPrefabInfoForChunk: St.q.create(this.vx, [tt, rt], kt.i.NumFields, Lt)
            }
          }
          static smoothHeightmapForFixedPointPrefab(tt, rt, Bt, St) {
            if (null === St) return null;
            const Nt = St.getOrGenerate(tt, rt, kt.i.DistanceToNearestFixedPrefab);
            if (Nt > Zt) return null;
            let gt = Nt / Zt;
            gt *= gt;
            const Lt = St.getOrGenerate(tt, rt, kt.i.HeightOfNearestFixedPrefab);
            return Math.floor(Bt * gt + (1 - gt) * Lt)
          }
          static isNearFixedPointPrefab(tt, rt, Bt) {
            if (null === Bt) return !1;
            return Bt.getOrGenerate(tt, rt, kt.i.DistanceToNearestFixedPrefab) <= Zt
          }
          static isWithinFixedPointPrefab(tt, rt, Bt) {
            if (null === Bt) return !1;
            return 0 === Bt.getOrGenerate(tt, rt, kt.i.DistanceToNearestFixedPrefab)
          }
          static getBlockFromFixedPointPrefab(tt, rt, Bt, kt) {
            const {
              bottomLeftX: St,
              bottomLeftZ: Nt,
              floorY: gt,
              ceilingY: Lt,
              topRightX: Yt,
              topRightZ: Dt
            } = kt;
            if (tt < St || Yt < tt || rt < gt || Lt < rt || Bt < Nt || Dt < Bt) return 0;
            const dt = tt - St,
              xt = rt - gt,
              nt = Bt - Nt;
            return kt.decodedPrefabSchematic.get(dt, xt, nt)
          }
          getKeyForChunk(tt, rt) {
            return `${tt}|${rt}`
          }
          getDecodedPrefabSchematic(tt) {
            const rt = tt.name,
              Bt = ft.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.get(rt);
            if (!(0, Lt.D)(Bt)) return Bt;
            const {
              dimensions: kt
            } = tt, St = Dt()(new Uint16Array(kt.x * kt.y * kt.z), [kt.x, kt.y, kt.z]);
            for (let Nt = 0; Nt < kt.x; Nt += Lt.w)
              for (let rt = 0; rt < kt.y; rt += Lt.w)
                for (let Bt = 0; Bt < kt.z; Bt += Lt.w) {
                  const gt = Dt()(new Uint16Array(Lt.w * Lt.w * Lt.w), [Lt.w, Lt.w, Lt.w]),
                    Yt = tt.getRLEChunk((0, Lt.M)(Nt), (0, Lt.M)(rt), (0, Lt.M)(Bt));
                  dt.decode(Yt, gt.data);
                  const xt = Math.min(Lt.w, kt.x - Nt),
                    nt = Math.min(Lt.w, kt.y - rt),
                    Ut = Math.min(Lt.w, kt.z - Bt);
                  for (let tt = 0; tt < xt; tt++)
                    for (let kt = 0; kt < nt; kt++)
                      for (let Lt = 0; Lt < Ut; Lt++) {
                        const Yt = gt.get(tt, kt, Lt),
                          Dt = Nt + tt,
                          dt = rt + kt,
                          xt = Bt + Lt;
                        St.set(Dt, dt, xt, Yt)
                      }
                }
            return ft.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.set(rt, St), St
          }
        }
        ft.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE = new(gt())({
          max: 100,
          ttl: 6e4,
          updateAgeOnGet: !0
        });
        class Kt {
          constructor(tt) {
            this.fixedPointPrefabsForChunk = tt
          }
          generateAndSet(tt, rt, Bt) {
            let St = Zt + 1,
              Nt = 0;
            for (const kt of this.fixedPointPrefabsForChunk) {
              const {
                bottomLeftX: Bt,
                bottomLeftZ: gt,
                topRightX: Lt,
                topRightZ: Yt
              } = kt, Dt = Math.max(Bt - tt, 0, tt - Lt) + Math.max(gt - rt, 0, rt - Yt);
              Dt < St && (St = Dt, Nt = kt.floorY)
            }
            Bt.set(tt, rt, kt.i.DistanceToNearestFixedPrefab, St), Bt.set(tt, rt, kt.i.HeightOfNearestFixedPrefab, Nt)
          }
        }
        const Zt = 12
      },
      66039: (tt, rt, Bt) => {
        Bt.d(rt, {
          d: () => gt
        });
        var kt = Bt(65981),
          St = Bt(66041),
          Nt = Bt(3863);
        class gt {
          constructor(tt, rt, Bt, kt, gt, Lt, Yt, Dt, dt, xt, nt, Ut, Mt, it) {
            let {
              cactusChance: Wt,
              maxCactusHeight: ft
            } = Mt;
            this.columnRandom = new Nt.g(""), this.flowerPatchRandom = new Nt.g(""), this.cactusRandom = new Nt.g(""), this.blockMetadata = void 0, this.seed = void 0, this.grassChance = void 0, this.tallGrassChance = void 0, this.cornChance = void 0, this.spectralGrassChance = void 0, this.pineGrassChance = void 0, this.pineFernChance = void 0, this.jungleTallGrassChance = void 0, this.catnipChance = void 0, this.autumnFernChance = void 0, this.cactusChance = void 0, this.maxCactusHeight = void 0, this.doFlowerGen = void 0, this.flowerInfos = void 0, this.totalFlowerPatchChance = void 0, this.flowerPatchPointGen = void 0, this.vx = void 0, this.maxPatchRadius = void 0, this.grassId = void 0, this.tallGrassId = void 0, this.tallGrassTopId = void 0, this.cornSeedsId = void 0, this.cornPlantId = void 0, this.spectralGrassId = void 0, this.pineGrassId = void 0, this.pineFernId = void 0, this.jungleTallGrassId = void 0, this.jungleTallGrassTopId = void 0, this.catnipId = void 0, this.autumnFernId = void 0, this.cactusId = void 0, this.fatCactusId = void 0, this.blockMetadata = tt, this.seed = Bt, this.grassChance = kt, this.tallGrassChance = gt, this.cornChance = Lt, this.spectralGrassChance = Yt, this.pineGrassChance = Dt, this.pineFernChance = dt, this.jungleTallGrassChance = xt, this.catnipChance = nt, this.autumnFernChance = Ut, this.cactusChance = Wt, this.maxCactusHeight = ft, this.vx = rt, this.flowerInfos = [{
              flower: "Dandelion",
              patchChance: it.dandelionChance,
              insidePatchSpawnChance: it.defaultFlowerInsidePatchSpawnChance,
              patchRadius: it.defaultFlowerPatchRadius
            }, {
              flower: "Poppy",
              patchChance: it.poppyChance,
              insidePatchSpawnChance: it.defaultFlowerInsidePatchSpawnChance,
              patchRadius: it.defaultFlowerPatchRadius
            }, {
              flower: "Forget-me-not",
              patchChance: it.forgetMeNotChance,
              insidePatchSpawnChance: it.defaultFlowerInsidePatchSpawnChance,
              patchRadius: it.defaultFlowerPatchRadius
            }, {
              flower: "Red Tulip",
              patchChance: it.redTulipChance,
              insidePatchSpawnChance: it.defaultFlowerInsidePatchSpawnChance,
              patchRadius: it.defaultFlowerPatchRadius
            }, {
              flower: "Pink Tulip",
              patchChance: it.pinkTulipChance,
              insidePatchSpawnChance: it.defaultFlowerInsidePatchSpawnChance,
              patchRadius: it.defaultFlowerPatchRadius
            }, {
              flower: "White Tulip",
              patchChance: it.whiteTulipChance,
              insidePatchSpawnChance: it.defaultFlowerInsidePatchSpawnChance,
              patchRadius: it.defaultFlowerPatchRadius
            }, {
              flower: "Orange Tulip",
              patchChance: it.orangeTulipChance,
              insidePatchSpawnChance: it.defaultFlowerInsidePatchSpawnChance,
              patchRadius: it.defaultFlowerPatchRadius
            }, {
              flower: "Daisy",
              patchChance: it.daisyChance,
              insidePatchSpawnChance: it.defaultFlowerInsidePatchSpawnChance,
              patchRadius: it.defaultFlowerPatchRadius
            }, {
              flower: "Allium",
              patchChance: it.alliumChance,
              insidePatchSpawnChance: it.defaultFlowerInsidePatchSpawnChance,
              patchRadius: it.defaultFlowerPatchRadius
            }, {
              flower: "Shadow Rose",
              patchChance: it.shadowRoseChance,
              insidePatchSpawnChance: it.defaultFlowerInsidePatchSpawnChance,
              patchRadius: it.defaultFlowerPatchRadius
            }, {
              flower: "Bluebell",
              patchChance: it.bluebellChance,
              insidePatchSpawnChance: .85,
              patchRadius: 8
            }, {
              flower: "Fallen Maple Leaves",
              patchChance: it.fallenMapleLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fallen Cherry Leaves",
              patchChance: it.fallenCherryLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Melon",
              patchChance: it.melonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Watermelon",
              patchChance: it.watermelonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Pumpkin",
              patchChance: it.pumpkinChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Rice|FreshlyGrown",
              patchChance: it.riceChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cranberries_stage2",
              patchChance: it.cranberryChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Red Mushroom",
              patchChance: it.redMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Brown Mushroom",
              patchChance: it.brownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Red Mushroom",
              patchChance: it.fatRedMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Brown Mushroom",
              patchChance: it.fatBrownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cotton_stage3",
              patchChance: it.cottonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 3
            }, {
              flower: "Chili Pepper Plant|FreshlyGrown",
              patchChance: it.chiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Chili Pepper Plant|Lava|FreshlyGrown",
              patchChance: it.lavaChiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Fallen Pine Cone",
              patchChance: it.fallenPineConeChance,
              insidePatchSpawnChance: .4,
              patchRadius: 3
            }], this.maxPatchRadius = 0;
            for (const {
                patchRadius: St
              }
              of this.flowerInfos) this.maxPatchRadius = Math.max(this.maxPatchRadius, St);
            this.totalFlowerPatchChance = 0;
            for (const {
                patchChance: St
              }
              of this.flowerInfos) this.totalFlowerPatchChance += St;
            this.doFlowerGen = null !== it.flowerPatchDistApart, this.doFlowerGen && (this.flowerPatchPointGen = new St.c("flwrPtch", it.flowerPatchDistApart, !1, !0, Bt, 4, rt)), this.grassId = tt.Grass.id, this.tallGrassId = tt["Tall Grass"].id, this.tallGrassTopId = tt["Tall Grass|Top"].id, this.cornSeedsId = tt["Corn Seeds|FreshlyGrown"].id, this.cornPlantId = tt["Corn Plant|FreshlyGrown"].id, this.spectralGrassId = tt["Spectral Grass"].id, this.pineGrassId = tt["Pine Grass"].id, this.pineFernId = tt["Pine Fern"].id, this.jungleTallGrassId = tt["Jungle Tall Grass"].id, this.jungleTallGrassTopId = tt["Jungle Tall Grass|Top"].id, this.catnipId = tt.Catnip.id, this.autumnFernId = tt["Autumn Fern"].id, this.cactusId = tt.Cactus.id, this.fatCactusId = tt["Fat Cactus"].id
          }
          addBiomeFloraToColumn(tt, rt, Bt, St, Nt, gt, Lt) {
            if (Lt + 3 >= Nt && Lt + 1 < Nt + this.vx) {
              const Yt = this.columnRandom;
              Yt.reseed(`${St}${gt}${this.seed}flora`);
              const Dt = Yt.next();
              if (Dt < this.grassChance) {
                const kt = Lt + 1 - Nt;
                0 <= kt && kt < this.vx && tt.set(St - rt, kt, gt - Bt, this.grassId)
              } else {
                if (Dt < this.grassChance + this.tallGrassChance) {
                  {
                    const kt = Lt + 1 - Nt;
                    0 <= kt && kt < this.vx && tt.set(St - rt, kt, gt - Bt, this.tallGrassId)
                  } {
                    const kt = Lt + 2 - Nt;
                    0 <= kt && kt < this.vx && tt.set(St - rt, kt, gt - Bt, this.tallGrassTopId)
                  }
                  return
                }
                if (Dt < this.grassChance + this.tallGrassChance + this.cornChance) {
                  {
                    const kt = Lt + 1 - Nt;
                    0 <= kt && kt < this.vx && tt.set(St - rt, kt, gt - Bt, this.cornSeedsId)
                  } {
                    const kt = Lt + 2 - Nt;
                    0 <= kt && kt < this.vx && tt.set(St - rt, kt, gt - Bt, this.cornPlantId)
                  } {
                    const kt = Lt + 3 - Nt;
                    0 <= kt && kt < this.vx && tt.set(St - rt, kt, gt - Bt, this.cornPlantId)
                  }
                  return
                }
                if (Dt < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance) {
                  const kt = Lt + 1 - Nt;
                  0 <= kt && kt < this.vx && tt.set(St - rt, kt, gt - Bt, this.spectralGrassId)
                } else if (Dt < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance) {
                  const kt = Lt + 1 - Nt;
                  0 <= kt && kt < this.vx && tt.set(St - rt, kt, gt - Bt, this.pineGrassId)
                } else if (Dt < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance) {
                  const kt = Lt + 1 - Nt;
                  0 <= kt && kt < this.vx && tt.set(St - rt, kt, gt - Bt, this.pineFernId)
                } else {
                  if (Dt < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance) {
                    {
                      const kt = Lt + 1 - Nt;
                      0 <= kt && kt < this.vx && tt.set(St - rt, kt, gt - Bt, this.jungleTallGrassId)
                    } {
                      const kt = Lt + 2 - Nt;
                      0 <= kt && kt < this.vx && tt.set(St - rt, kt, gt - Bt, this.jungleTallGrassTopId)
                    }
                    return
                  }
                  if (Dt < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance) {
                    const kt = Lt + 1 - Nt;
                    0 <= kt && kt < this.vx && tt.set(St - rt, kt, gt - Bt, this.catnipId)
                  } else if (Dt < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance + this.autumnFernChance) {
                    const kt = Lt + 1 - Nt;
                    0 <= kt && kt < this.vx && tt.set(St - rt, kt, gt - Bt, this.autumnFernId)
                  }
                }
              }
              if (this.doFlowerGen && this.totalFlowerPatchChance > 0 && Lt + 1 >= Nt) {
                const Dt = this.flowerPatchPointGen.getClosestPoint(St, gt),
                  dt = (0, kt.E)(Dt, St, gt);
                if (dt < this.maxPatchRadius) {
                  const kt = this.flowerPatchRandom;
                  kt.reseed(`${Dt[0]}${Dt[1]}${this.seed}flowerpatch`);
                  const xt = Math.floor(kt.next() * this.totalFlowerPatchChance);
                  let nt = 0,
                    Ut = 0;
                  for (; nt <= xt;) nt += this.flowerInfos[Ut].patchChance, Ut++;
                  const Mt = this.flowerInfos[Ut - 1];
                  if (dt < Mt.patchRadius && Yt.next() < Mt.insidePatchSpawnChance) {
                    const kt = Mt.flower;
                    tt.set(St - rt, Lt + 1 - Nt, gt - Bt, this.blockMetadata[kt].id)
                  }
                }
              }
            }
            if (0 !== this.cactusChance) {
              const kt = this.cactusRandom;
              kt.reseed(`${St}${gt}${this.seed}cactus`);
              const Yt = kt.next();
              if (Yt < this.cactusChance) {
                const Dt = Math.floor(kt.next() * (this.maxCactusHeight - 1)) + 1,
                  dt = Math.min(Lt + Dt + 1, Nt + this.vx),
                  xt = Yt < this.cactusChance * (2 / 3);
                for (let kt = Math.max(Lt + 1, Nt); kt < dt; kt++) tt.set(St - rt, kt - Nt, gt - Bt, xt ? this.fatCactusId : this.cactusId)
              }
            }
          }
        }
      },
      65972: (tt, rt, Bt) => {
        Bt.d(rt, {
          d: () => Dt,
          h: () => Yt,
          k: () => Lt
        });
        var kt = Bt(65981),
          St = Bt(65999),
          Nt = Bt(65986),
          gt = Bt(66004);

        function Lt(tt) {
          return new kt.h([{
            amplitude: 11,
            frequency: 1 / 4e3
          }, {
            amplitude: 4,
            frequency: .001
          }], `${tt}GlobalHeightmapOffset`)
        }
        class Yt {
          constructor(tt) {
            this.globalHeightmap = tt
          }
          getNoWaterHeightmapVal(tt, rt, Bt) {
            const kt = tt,
              St = rt;
            let Nt = 0;
            for (const {
                biome: Lt,
                weight: Yt
              }
              of Bt) Nt += Lt.getHeightmapVal(kt, St) * Yt;
            const gt = this.globalHeightmap.getOctaves(kt, St);
            return Math.floor(Nt) + Math.floor(gt)
          }
        }
        class Dt {
          constructor(tt, rt, Bt, kt, St) {
            this.closestBiomesForChunk = tt, this.nearestFixedPrefabInfoForChunk = rt, this.noWaterHeightmapGenerator = Bt, this.heightmapPerturb = kt, this.waterBodyGenerator = St
          }
          generateAndSet(tt, rt, Bt) {
            const kt = this.closestBiomesForChunk.getOrGenerate(tt, rt),
              St = Math.floor(this.heightmapPerturb.getOctaves(tt, rt)),
              gt = Math.floor(this.heightmapPerturb.getOctaves(tt + 200, rt + 778)),
              Lt = this.waterBodyGenerator.columnMayHaveScatteredLakes(kt, tt, rt),
              Yt = this.getWithWaterHeightmapVal(tt + St, rt + gt, kt, Lt);
            let {
              groundHeight: Dt,
              waterHeight: dt,
              cavesAllowedBelowY: xt,
              isLake: nt
            } = Yt;
            const Ut = kt[0].biome.carveGround(tt, rt, Dt);
            null !== Ut && (Dt = Ut, dt = Nt.j, xt = Ut - Nt.c, nt = 0), this.setHeightmapValuesWithFixedPrefabSmoothing(tt, rt, St, gt, Bt, Dt, dt, xt, nt)
          }
          getWithWaterHeightmapVal(tt, rt, Bt, kt) {
            const St = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(tt, rt, Bt),
              {
                distFromWater: gt,
                waterRadius: Lt,
                waterHeight: Yt,
                waterbedHeight: Dt,
                isLake: dt,
                needOutsideWaterDist: xt
              } = this.waterBodyGenerator.getInfoNeededForWaterGen(tt, rt, kt);
            let nt = 0,
              Ut = Nt.j,
              Mt = Nt.h,
              it = 0;
            const Wt = Lt + xt;
            if (gt <= Wt) {
              const tt = Lt + 4,
                rt = Yt + 2;
              if (gt <= Lt) {
                let tt = gt / Lt;
                dt ? (tt *= tt * tt, nt = Math.floor(Dt + (Yt - Dt) * tt - 2)) : (tt *= tt, nt = Math.floor(Dt + (Yt - Dt) * tt)), Ut = Yt, it = dt ? 1 : 0;
                const rt = Bt[0].biome.waterKept;
                rt < 1 && (Ut = Dt + Math.floor((Yt - Dt) * rt), nt >= Ut && (Ut = Nt.j, it = Nt.f))
              } else if (gt <= tt) {
                const Bt = (gt - Lt) / (tt - Lt);
                nt = Yt + Math.ceil((rt - Yt) * Bt)
              } else {
                const Bt = (gt - tt) / (Wt - tt);
                nt = rt + Math.ceil((St - rt) * Bt)
              }
              Mt = nt - Nt.c
            } else nt = St;
            return {
              groundHeight: nt,
              waterHeight: Ut,
              cavesAllowedBelowY: Mt,
              isLake: it
            }
          }
          setHeightmapValuesWithFixedPrefabSmoothing(tt, rt, Bt, kt, Lt, Yt, Dt, dt, xt) {
            const nt = gt.b.smoothHeightmapForFixedPointPrefab(Math.round(tt + Bt / 4), Math.round(rt + kt / 4), Yt, this.nearestFixedPrefabInfoForChunk);
            null !== nt && Dt > (Yt = nt) && (Dt = Nt.j, xt = 0), Lt.set(tt, rt, St.h.GroundHeight, Yt), Lt.set(tt, rt, St.h.WaterHeight, Dt), Lt.set(tt, rt, St.h.CavesAllowedBelowY, dt), Lt.set(tt, rt, St.h.IsLake, xt), this.shouldCurtailCave(tt, rt, null !== nt) && Lt.set(tt, rt, St.h.CavesAllowedBelowY, Yt - Nt.c)
          }
          shouldCurtailCave(tt, rt, Bt) {
            if (Bt) return !0;
            const kt = Math.max(Math.abs(tt), Math.abs(rt));
            if (kt < 50) return !0;
            const St = Math.min(Math.abs((tt - 300) % 1e3), 1e3 - Math.abs((tt - 300) % 1e3)),
              Nt = Math.min(Math.abs((rt - 300) % 1e3), 1e3 - Math.abs((rt - 300) % 1e3));
            return kt > 1e4 && Math.max(St, Nt) < 50
          }
        }
      },
      66041: (tt, rt, Bt) => {
        Bt.d(rt, {
          c: () => dt
        });
        var kt = Bt(65981),
          St = Bt(66049),
          Nt = Bt.n(St),
          gt = Bt(3863),
          Lt = Bt(66097),
          Yt = Bt(65992);
        const Dt = new Lt.e("point cells", 500, 6e4);
        class dt {
          constructor(tt, rt, Bt, kt, St, Nt, gt) {
            let Lt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              dt = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              xt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : void 0;
            if (this.name = tt, this.seed = St, this.minDist = void 0, this.variableDensitySettings = void 0, this.gridSize = void 0, this.cachedCells = Dt.partition(), this._tempCellCoord = [0, 0], this.useIsPoint = void 0, this.useKthClosestPoint = void 0, this.useJitteredGrid = void 0, this.customCellGap = void 0, this.mostRecentlyAccessedCell = null, this.backend = (0, Yt.X)(), console.assert(Number.isInteger(rt)), this.minDist = rt, this.variableDensitySettings = Lt, this.customCellGap = xt, this.useJitteredGrid = dt, this.gridSize = Math.floor(Math.sqrt(Nt * Math.pow(rt, 2))), dt) {
              const tt = this.gridSize % rt;
              0 !== tt && (this.gridSize += rt - tt)
            } else {
              const tt = this.gridSize % gt;
              0 !== tt && (this.gridSize += gt - tt)
            }
            this.useIsPoint = Bt, this.useKthClosestPoint = kt
          }
          assertReachableFromChunkCentre(tt, rt) {
            const Bt = tt / 2 + rt - 1;
            if (this.gridSize < Bt) throw new Error(`PointsGenerator "${this.name}" has gridSize=${this.gridSize} but needs >= ${Bt} (chunkSize=${tt}, halfBox=${rt}). Points near chunk edges would be missed.`)
          }
          isPoint(tt, rt) {
            const Bt = this.getCellCoordFromGlobalCoord(tt, rt),
              {
                pointsSet: kt
              } = this.getCell(Bt[0], Bt[1]);
            return !!kt.has((0, Lt.f)(tt, rt))
          }
          getClosestPoint(tt, rt) {
            const Bt = this.getCellCoordFromGlobalCoord(tt, rt),
              St = this.getCell(Bt[0], Bt[1]),
              Nt = this._getPointsSurroundingCell(Bt, St);
            let gt = [0, 0],
              Lt = 1e4;
            for (const Yt of Nt) {
              const Bt = (0, kt.J)(Yt, tt, rt);
              Bt < Lt && (gt = Yt, Lt = Bt)
            }
            return gt
          }
          getKClosestPointsWithWeights(tt, rt, Bt) {
            const kt = this.getCellCoordFromGlobalCoord(tt, rt),
              St = this.getCell(kt[0], kt[1]);
            return this._getPointsSurroundingCell(kt, St), this._getClosestPointsForGeneratedCell(St, tt, rt, Bt)
          }
          getPointsAroundPoint(tt, rt) {
            const Bt = this.getCellCoordFromGlobalCoord(tt, rt),
              kt = this.getCell(Bt[0], Bt[1]);
            return this._getPointsSurroundingCell(Bt, kt)
          }
          _getPointsSurroundingCell(tt, rt) {
            if (!rt.surroundingPoints) {
              const Nt = [...rt.points];
              for (let rt = tt[0] - 1; rt <= tt[0] + 1; rt++)
                for (let gt = tt[1] - 1; gt <= tt[1] + 1; gt++) kt = rt, St = gt, ((Bt = tt)[0] !== kt || Bt[1] !== St) && Nt.push(...this.getCell(rt, gt).points);
              rt.surroundingPoints = Nt
            }
            var Bt, kt, St;
            return rt.surroundingPoints
          }
          _getClosestPointsForGeneratedCell(tt, rt, Bt, St) {
            let Nt = [0, 0],
              gt = 1e5;
            for (const Dt of tt.surroundingPoints) {
              const tt = (0, kt.J)(Dt, rt, Bt);
              tt < gt && (Nt = Dt, gt = tt)
            }
            const Lt = [{
              pt: Nt,
              distDiffFromFirstPt: 0,
              weight: 0
            }];
            let Yt = St;
            for (let Dt = 0; Dt < tt.surroundingPoints.length; Dt++) {
              const dt = tt.surroundingPoints[Dt];
              if (dt[0] === Nt[0] && dt[1] === Nt[1]) continue;
              const xt = (0, kt.J)(dt, rt, Bt) - gt;
              xt < St && (Lt.push({
                pt: dt,
                distDiffFromFirstPt: xt,
                weight: 0
              }), Yt += St - xt)
            }
            for (const kt of Lt) kt.weight = (St - kt.distDiffFromFirstPt) / Yt;
            return Lt
          }
          getCellCoordFromGlobalCoord(tt, rt) {
            return this._tempCellCoord[0] = Math.floor(tt / this.gridSize), this._tempCellCoord[1] = Math.floor(rt / this.gridSize), this._tempCellCoord
          }
          getCell(tt, rt) {
            if (this.mostRecentlyAccessedCell && this.mostRecentlyAccessedCell.coord[0] === tt && this.mostRecentlyAccessedCell.coord[1] === rt) return this.mostRecentlyAccessedCell;
            const Bt = this.cachedCells.get(tt, rt);
            if (Bt) return this.mostRecentlyAccessedCell = Bt, Bt;
            const {
              points: kt,
              pointsSet: St
            } = this.generateRandomPointsForCell(tt, rt), Nt = {
              coord: [tt, rt],
              points: kt,
              pointsSet: St,
              surroundingPoints: null
            };
            return this.cachedCells.set(tt, rt, Nt), this.mostRecentlyAccessedCell = Nt, Nt
          }
          generateRandomPointsForCell(tt, rt) {
            const Bt = tt * this.gridSize,
              kt = rt * this.gridSize;
            let St;
            const Yt = this.useJitteredGrid ? null : this.poissonCell(tt, rt, Bt, kt),
              Dt = null === Yt ? null : this.backendPoints(Yt, Bt, kt);
            if (null !== Dt) {
              St = [];
              for (let tt = 0; tt + 1 < Dt.length; tt += 2) St.push([Dt[tt], Dt[tt + 1]])
            } else if (null !== Yt) {
              const tt = new gt.g(Yt.seed),
                rt = () => tt.next();
              let Lt;
              const {
                shapeSize: Dt,
                variable: dt
              } = Yt;
              Lt = null === dt ? new(Nt())({
                shape: [Dt, Dt],
                minDistance: this.minDist,
                maxDistance: this.minDist,
                tries: 40
              }, rt) : new(Nt())({
                shape: [Dt, Dt],
                minDistance: dt.min,
                maxDistance: dt.max,
                tries: 10,
                distanceFunction: tt => dt.ud(tt[0], tt[1])
              }, rt);
              St = Lt.fill().map((tt => [Math.floor(Bt + tt[0]), Math.floor(kt + tt[1])]))
            } else {
              const Nt = new gt.g(`${tt}${rt}${this.seed}jitter`);
              St = [];
              const Lt = Bt + this.gridSize,
                Yt = kt + this.gridSize;
              for (let tt = Bt; tt < Lt; tt += this.minDist)
                for (let rt = kt; rt < Yt; rt += this.minDist) {
                  const Bt = tt + Math.floor(Nt.next() * this.minDist),
                    kt = rt + Math.floor(Nt.next() * this.minDist);
                  St.push([Bt, kt])
                }
            }
            let dt;
            if (this.useIsPoint) {
              dt = new Set;
              for (const tt of St) dt.add((0, Lt.f)(tt[0], tt[1]))
            }
            return {
              pointsSet: dt,
              points: this.useKthClosestPoint ? St : null
            }
          }
          poissonCell(tt, rt, Bt, kt) {
            const St = `${tt}${rt}${this.seed}pts`,
              Nt = this.gridSize - (this.customCellGap || this.minDist);
            if (null === this.variableDensitySettings) return {
              seed: St,
              shapeSize: Nt,
              variable: null
            };
            const {
              func: gt,
              min: Lt,
              max: Yt
            } = this.variableDensitySettings, Dt = Yt - Lt;
            return {
              seed: St,
              shapeSize: Nt,
              variable: {
                min: Lt,
                max: Yt,
                ud: (tt, rt) => (gt([tt + Bt, rt + kt]) - Lt) / Dt
              }
            }
          }
          backendPoints(tt, rt, Bt) {
            let {
              seed: kt,
              shapeSize: St,
              variable: Nt
            } = tt;
            const gt = this.backend;
            return null === gt ? null : null === Nt ? gt.poissonCell(kt, rt, Bt, St, this.minDist) : gt.poissonCellVariable(kt, rt, Bt, St, Nt.min, Nt.max, Nt.ud)
          }
        }
      },
      66107: (tt, rt, Bt) => {
        Bt.r(rt), Bt.d(rt, {
          WorldGenerator: () => Uk
        });
        var kt = Bt(65981),
          St = Bt(66041),
          Nt = Bt(65999),
          gt = Bt(65986),
          Lt = Bt(43326),
          Yt = Bt(467),
          Dt = Bt(3863);
        class dt {
          constructor(tt, rt, Bt, kt) {
            this.vx = tt, this.pointsGenerator = rt, this.seed = kt, this.tempChunkCoord = [0, 0], this.chunkSearchRadius = void 0, this.chunkSearchRadius = Math.floor(.5 * Bt / this.vx) + 1
          }
          getChunkCoordFromGlobalCoord(tt, rt) {
            return this.tempChunkCoord[0] = Math.floor(tt / this.vx), this.tempChunkCoord[1] = Math.floor(rt / this.vx), this.tempChunkCoord
          }
          getSurroundingFeatures(tt, rt) {
            const Bt = this.getChunkCoordFromGlobalCoord(tt, rt),
              kt = [];
            for (let St = Bt[0] - this.chunkSearchRadius; St <= Bt[0] + this.chunkSearchRadius; St++)
              for (let tt = Bt[1] - this.chunkSearchRadius; tt <= Bt[1] + this.chunkSearchRadius; tt++) this.pointsGenerator.isPoint(St, tt) && kt.push(this.getRandomPointInChunk(St, tt));
            return kt
          }
          getRandomPointInChunk(tt, rt) {
            const Bt = tt * this.vx,
              kt = rt * this.vx,
              St = new Dt.g(`${tt}|${rt}|${this.seed}`);
            return [Bt + Math.floor(St.next() * this.vx), kt + Math.floor(St.next() * this.vx)]
          }
        }
        var xt = Bt(66097),
          nt = Bt(65992);
        class Ut {
          constructor(tt, rt, Bt, kt) {
            this.numCaveTypes = tt, this.caveTypeToBlockIds = rt, this.caveTypePrioritization = Bt, this.vx = kt
          }
        }
        class Mt extends Ut {
          constructor(tt, rt, Bt, kt, St) {
            super(tt, rt, Bt, kt), this.data = St
          }
          getOrGenerate(tt, rt, Bt, kt) {
            return this.data.getOrGenerate(tt, rt, Bt, kt)
          }
          viewJustInnerChunk() {
            return new it(this.numCaveTypes, this.caveTypeToBlockIds, this.caveTypePrioritization, this.vx, this.data.viewJustInnerChunk())
          }
        }
        class it extends Ut {
          constructor(tt, rt, Bt, kt, St) {
            super(tt, rt, Bt, kt), this.data = St
          }
          getOrGenerate(tt, rt, Bt, kt) {
            return this.data.get(tt, rt, Bt, kt)
          }
          int16DataAt(tt, rt) {
            var Bt, kt, St;
            return null !== (Bt = null === (kt = (St = this.data).int16DataAt) || void 0 === kt ? void 0 : kt.call(St, tt, rt)) && void 0 !== Bt ? Bt : null
          }
        }

        function Wt(tt) {
          const rt = tt.high - tt.low;
          return {
            low: tt.low,
            high: tt.high,
            midpoint: (tt.low + tt.high) / 2,
            width: rt,
            halfWidth: rt / 2
          }
        }
        const ft = new Float64Array(2 * Yt.w * Yt.w);
        class Kt {
          constructor(tt, rt, Bt, kt) {
            this.vx = rt, this.caveMetadataForChunkCache = void 0, this.native = void 0, this.caveMetadataForChunkCache = new ht(tt, rt, Bt, kt), this.native = rt === Yt.w && 16 === this.caveMetadataForChunkCache.numCaveTypes ? (0, nt.O)(tt) : null
          }
          get nativeCaves() {
            return this.native
          }
          static isInCave(tt, rt, Bt, kt) {
            for (let St = 0; St < kt.numCaveTypes; St++) {
              const gt = kt.getOrGenerate(tt, Bt, St, Nt.d.FloorY),
                Lt = kt.getOrGenerate(tt, Bt, St, Nt.d.CeilingY);
              if (gt <= rt && rt <= Lt) return !0
            }
            return !1
          }
          static addCavesToChunk(tt, rt, Bt, kt, St, Lt) {
            const Yt = new Dt.g(`caveBlocks${rt}|${Bt}|${kt}`);
            for (let Dt = rt; Dt < rt + Lt.vx; Dt++)
              for (let dt = kt; dt < kt + Lt.vx; dt++) {
                const xt = St.get(Dt, dt, Nt.h.GroundHeight);
                for (const St of Lt.caveTypePrioritization) {
                  const nt = Lt.getOrGenerate(Dt, dt, St, Nt.d.FloorY);
                  if (nt === gt.i) continue;
                  const Ut = Lt.getOrGenerate(Dt, dt, St, Nt.d.CeilingY),
                    Mt = Math.min(Ut + 1, Bt + Lt.vx, xt + 1),
                    it = Lt.caveTypeToBlockIds[St];
                  for (let St = Math.max(nt, Bt); St < Mt; St++) {
                    const Nt = "number" === typeof it ? it : it.sample(Yt);
                    tt.set(Dt - rt, St - Bt, dt - kt, Nt)
                  }
                }
              }
          }
          getCaveHeightmapVals(tt, rt, Bt) {
            const St = null === this.native ? null : Kt.nativeChunk(this.native, tt, rt, Bt);
            if (null !== St) return this.getCaveHeightmapValsFromInner(tt, rt, Bt, St);
            const gt = new Xt(this.caveMetadataForChunkCache, Bt, this.vx),
              {
                numCaveTypes: Lt,
                caveTypeToBlockId: Yt,
                caveTypePrioritization: Dt
              } = this.caveMetadataForChunkCache,
              dt = kt.d.create(this.vx, [tt, rt], Lt, Nt.d.NumFields, gt);
            return new Mt(Lt, Yt, Dt, this.vx, dt)
          }
          getCaveHeightmapValsFromInner(tt, rt, Bt, St) {
            const gt = new Xt(this.caveMetadataForChunkCache, Bt, this.vx),
              {
                numCaveTypes: Lt,
                caveTypeToBlockId: Yt,
                caveTypePrioritization: Dt
              } = this.caveMetadataForChunkCache,
              dt = null === this.native ? gt : new Zt(this.native, Bt, gt),
              xt = kt.d.fromInner(St, this.vx, [tt, rt], Lt, Nt.d.NumFields, dt);
            return new Mt(Lt, Yt, Dt, this.vx, xt)
          }
          static nativeChunk(tt, rt, Bt, kt) {
            const St = ft,
              gt = Yt.w * Yt.w;
            let Lt = 0;
            for (let Dt = rt; Dt < rt + Yt.w; Dt++)
              for (let tt = Bt; tt < Bt + Yt.w; tt++) St[Lt] = kt.getOrGenerate(Dt, tt, Nt.h.GroundHeight), St[gt + Lt] = kt.getOrGenerate(Dt, tt, Nt.h.CavesAllowedBelowY), Lt++;
            return tt.chunk(rt, Bt, St)
          }
        }
        class Zt {
          constructor(tt, rt, Bt) {
            this.native = tt, this.heightmapVals = rt, this.js = Bt
          }
          generateAndSet(tt, rt, Bt) {
            const kt = this.heightmapVals.getOrGenerate(tt, rt, Nt.h.GroundHeight),
              St = this.heightmapVals.getOrGenerate(tt, rt, Nt.h.CavesAllowedBelowY),
              gt = this.native.column(tt, rt, kt, St);
            if (null !== gt)
              for (let Lt = 0; Lt < 16; Lt++) Bt.set(tt, rt, Lt, Nt.d.FloorY, gt[2 * Lt]), Bt.set(tt, rt, Lt, Nt.d.CeilingY, gt[2 * Lt + 1]);
            else this.js.generateAndSet(tt, rt, Bt)
          }
        }
        class Xt {
          constructor(tt, rt, Bt) {
            if (this.caveMetadataForChunkCache = tt, this.heightmapVals = rt, this.caveGeneratorsPerChunk = [], Bt !== Yt.w) throw new Error(`Cave generation is not supported for chunk sizes other than ${Yt.w}`)
          }
          generateAndSet(tt, rt, Bt) {
            const kt = (0, Yt.M)(tt),
              St = (0, Yt.M)(rt);
            this.getOrCreateCaveGeneratorForChunk(kt, St).generateAndSet(tt, rt, Bt)
          }
          getOrCreateCaveGeneratorForChunk(tt, rt) {
            return void 0 === this.caveGeneratorsPerChunk[tt] && (this.caveGeneratorsPerChunk[tt] = []), void 0 === this.caveGeneratorsPerChunk[tt][rt] && (this.caveGeneratorsPerChunk[tt][rt] = this.caveMetadataForChunkCache.getOrCreateCaveGeneratorForChunk(tt, rt, this.heightmapVals)), this.caveGeneratorsPerChunk[tt][rt]
          }
        }
        class Qt {
          constructor(tt, rt, Bt, kt, St, Nt) {
            this.heightmapVals = tt, this.spaghettiCaveMetadataForChunk = rt, this.pitCaveMetadataForChunk = Bt, this.ravineCaveMetadataForChunk = kt, this.sphereCaveMetadataForChunk = St, this.numCaveTypes = Nt
          }
          generateAndSet(tt, rt, Bt) {
            this.setDefaultCaves(tt, rt, Bt), this.generateAndSetSpaghettiCaves(tt, rt, Bt), this.generateAndSetPitCaves(tt, rt, Bt), this.generateAndSetRavineCaves(tt, rt, Bt), this.generateAndSetSphereCaves(tt, rt, Bt), this.removeCavesNearWater(tt, rt, Bt)
          }
          setDefaultCaves(tt, rt, Bt) {
            for (let kt = 0; kt < this.numCaveTypes; kt++) Bt.set(tt, rt, kt, Nt.d.FloorY, gt.i), Bt.set(tt, rt, kt, Nt.d.CeilingY, gt.i)
          }
          generateAndSetSpaghettiCaves(tt, rt, Bt) {
            for (const kt of this.spaghettiCaveMetadataForChunk) {
              const St = kt.caveEdgeNoiseGenerator.getOctaves(tt, rt);
              if (St >= Qt.SPAGHETTI_CAVE_EDGE_CUTOFF) continue;
              const Lt = kt.caveHeightNoiseGenerator.getOctaves(tt, rt);
              if (Lt === gt.b) continue;
              if (!(kt.caveHeightThreshold.low < Lt && Lt < kt.caveHeightThreshold.high)) continue;
              let Yt;
              {
                let tt = 1 - Math.abs(Lt - kt.caveHeightThreshold.midpoint) / kt.caveHeightThreshold.halfWidth;
                tt = Math.min(kt.caveHeightPercentageUpperBound, tt), Yt = kt.caveHeightMax * tt
              }
              St > 0 && (Yt *= (Qt.SPAGHETTI_CAVE_EDGE_CUTOFF - St) / Qt.SPAGHETTI_CAVE_EDGE_CUTOFF);
              const Dt = kt.caveXZPerturbNoiseGenerator.getOctaves(tt, rt),
                dt = kt.caveXZPerturbNoiseGenerator.getOctaves(tt + 980, rt - 370),
                xt = kt.caveYPerturbNoiseGenerator.getOctaves(tt + Dt, rt + dt),
                nt = Math.floor(kt.caveCentreY + xt - Yt);
              let Ut = Math.floor(kt.caveCentreY + xt + Yt);
              Ut + 1 === this.heightmapVals.getOrGenerate(tt, rt, Nt.h.GroundHeight) && Ut++, Bt.set(tt, rt, kt.caveType, Nt.d.FloorY, nt), Bt.set(tt, rt, kt.caveType, Nt.d.CeilingY, Ut)
            }
          }
          generateAndSetPitCaves(tt, rt, Bt) {
            for (const kt of this.pitCaveMetadataForChunk) {
              const St = kt.pitMinX,
                gt = kt.pitMaxX,
                Lt = kt.pitMinZ,
                Yt = kt.pitMaxZ;
              if (tt < kt.reachMinX || tt > kt.reachMaxX || rt < kt.reachMinZ || rt > kt.reachMaxZ) continue;
              const Dt = tt + kt.pitXZPerturbNoiseGenerator.getOctaves(tt, rt),
                dt = rt + kt.pitXZPerturbNoiseGenerator.getOctaves(tt + 430, rt - 330);
              if (Dt < St || Dt > gt || dt < Lt || dt > Yt) continue;
              const xt = null === kt.pitHeightPerturbNoiseGenerator,
                nt = kt.pitFloorYPerturbNoiseGenerator.getOctaves(tt, rt),
                Ut = xt ? 0 : kt.pitHeightPerturbNoiseGenerator.getOctaves(tt, rt);
              let Mt = kt.pitFloorY + nt,
                it = kt.pitFloorY + kt.pitHeight + Ut;
              const Wt = 4,
                ft = Math.min(Dt - St, gt - Dt),
                Kt = Math.min(dt - Lt, Yt - dt),
                Zt = Math.min(ft, Kt);
              if (Zt < Wt) {
                const Bt = 1 - Zt / Wt;
                Mt += (5 + kt.pitMidpointYPerturbNoiseGenerator.getOctaves(tt, rt)) * Bt, xt || (it -= (it - Mt) * Bt)
              }
              Mt = Math.floor(Mt), it = Math.floor(it), (xt || it + 1 === this.heightmapVals.getOrGenerate(tt, rt, Nt.h.GroundHeight)) && it++;
              let Xt = kt.caveType;
              null !== kt.wallType && (ft <= .9 || Kt <= .9) ? Xt = kt.wallType : kt.pitCeilingThickness > 0 && (it -= kt.pitCeilingThickness, Bt.set(tt, rt, kt.ceilingType, Nt.d.FloorY, it), Bt.set(tt, rt, kt.ceilingType, Nt.d.CeilingY, it + kt.pitCeilingThickness)), Bt.set(tt, rt, Xt, Nt.d.FloorY, Mt), Bt.set(tt, rt, Xt, Nt.d.CeilingY, it)
            }
          }
          generateAndSetRavineCaves(tt, rt, Bt) {
            for (const St of this.ravineCaveMetadataForChunk) {
              const gt = St.ravineCentre,
                Lt = St.ravineWidth,
                Yt = St.ravineLength,
                Dt = tt - gt[0],
                dt = rt - gt[1];
              if (Dt * Dt + dt * dt > St.reachDistanceSquared) continue;
              if (Math.abs(Dt * St.axisNormalX + dt * St.axisNormalZ) > St.reachFromAxis) continue;
              const xt = tt + St.ravineXZPerturbNoiseGenerator.getOctaves(tt, rt),
                nt = rt + St.ravineXZPerturbNoiseGenerator.getOctaves(tt + 430, rt - 330),
                Ut = (0, kt.J)(gt, xt, nt);
              if (Ut > Yt) continue;
              const Mt = [xt, nt],
                it = gt,
                Wt = [gt[0] + St.ravineDirection[0], gt[1] + St.ravineDirection[1]],
                ft = (0, kt.y)(Mt, it, Wt),
                Kt = Lt * (1 - Ut / Yt);
              if (ft > Kt) continue;
              const Zt = St.ravineYPerturbNoiseGenerator.getOctaves(tt, rt);
              let Xt = St.ravineFloorY + Zt,
                Qt = St.ravineFloorY + St.ravineHeight + Zt;
              const wt = 3,
                ht = Kt - ft;
              if (ht < wt) {
                const tt = 1 - ht / wt;
                Xt += St.ravineHeight * tt
              }
              Xt = Math.floor(Xt), Qt = Math.floor(Qt), Qt + 1 === this.heightmapVals.getOrGenerate(tt, rt, Nt.h.GroundHeight) && Qt++, Bt.set(tt, rt, St.caveType, Nt.d.FloorY, Xt), Bt.set(tt, rt, St.caveType, Nt.d.CeilingY, Qt)
            }
          }
          generateAndSetSphereCaves(tt, rt, Bt) {
            for (const kt of this.sphereCaveMetadataForChunk) {
              const St = tt - kt.sphereCentreX,
                gt = rt - kt.sphereCentreZ;
              if (St * St + gt * gt > kt.reachDistanceSquared) continue;
              const Lt = tt + kt.sphereXZPerturbNoiseGenerator.getOctaves(tt, rt),
                Yt = rt + kt.sphereXZPerturbNoiseGenerator.getOctaves(tt + 430, rt - 330),
                Dt = kt.sphereCentreX - Lt,
                dt = kt.sphereCentreZ - Yt,
                xt = Dt * Dt + dt * dt;
              if (xt > kt.sphereRadiusSquared) continue;
              const nt = Math.sqrt(kt.sphereRadiusSquared - xt),
                Ut = Math.floor(kt.sphereCentreY - nt);
              let Mt = Math.floor(kt.sphereCentreY + nt);
              Mt + 1 === this.heightmapVals.getOrGenerate(tt, rt, Nt.h.GroundHeight) && Mt++, Bt.set(tt, rt, kt.caveType, Nt.d.FloorY, Ut), Bt.set(tt, rt, kt.caveType, Nt.d.CeilingY, Mt)
            }
          }
          removeCavesNearWater(tt, rt, Bt) {
            const kt = this.heightmapVals.getOrGenerate(tt, rt, Nt.h.CavesAllowedBelowY);
            if (kt !== gt.h)
              for (let St = 0; St < this.numCaveTypes; St++) {
                if (Bt.get(tt, rt, St, Nt.d.CeilingY) <= kt) continue;
                Bt.get(tt, rt, St, Nt.d.FloorY) <= kt ? Bt.set(tt, rt, St, Nt.d.CeilingY, kt) : (Bt.set(tt, rt, St, Nt.d.FloorY, gt.i), Bt.set(tt, rt, St, Nt.d.CeilingY, gt.i))
              }
          }
        }
        Qt.SPAGHETTI_CAVE_EDGE_CUTOFF = .08;
        const wt = new xt.e("cave chunk metadata", 100, 6e4);
        class ht {
          constructor(tt, rt, Bt, Nt) {
            this.seed = tt, this.spaghettiCaveMetadata = void 0, this.pitCaveMetadata = void 0, this.ravineCaveMetadata = void 0, this.sphereCaveMetadata = void 0, this.numCaveTypes = void 0, this.caveTypeToBlockId = void 0, this.caveTypePrioritization = void 0, this.perChunkCache = wt.partition();
            let gt = 0;
            const Lt = [],
              xt = [];
            {
              const {
                spaghettiCaveMetadata: rt,
                nextCaveType: Bt
              } = function(tt, rt) {
                const Bt = {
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
                  St = [...[{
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
                  }].map((tt => ({
                    ...Bt,
                    ...tt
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
                  Nt = [];
                for (let gt = 0; gt < St.length; gt++) {
                  const Bt = St[gt];
                  let Lt = 0;
                  for (const tt of Bt.caveYPerturbNoiseParams) Lt += tt.amplitude;
                  for (let St = 0; St < Bt.count; St++) Nt.push({
                    caveType: rt++,
                    caveEdgeNoiseGenerator: new kt.h(Bt.caveEdgeNoiseParams, `${tt}CaveCutoff${gt}${St}`),
                    caveHeightNoiseGenerator: new kt.j(Bt.caveHeightNoiseParams, Bt.caveHeightNoiseThresholdParams, `${tt}Cave${gt}${St}`),
                    caveHeightThreshold: Wt(Bt.caveHeightNoiseThresholdParams),
                    caveHeightMax: Bt.caveHeightMax,
                    caveHeightPercentageUpperBound: Bt.caveHeightPercentageUpperBound,
                    caveXZPerturbNoiseGenerator: new kt.h(Bt.caveXZPerturbNoiseParams, `${tt}CaveHeightPerturb${gt}${St}`),
                    caveYPerturbNoiseGenerator: new kt.h(Bt.caveYPerturbNoiseParams, `${tt}CaveHeightNoise${gt}${St}`),
                    caveCentreY: Bt.caveCentreYMin + Lt
                  })
                }
                return {
                  spaghettiCaveMetadata: Nt,
                  nextCaveType: rt
                }
              }(tt, gt);
              this.spaghettiCaveMetadata = rt, gt = Bt
            } {
              const {
                pitCaveMetadata: nt,
                nextCaveType: Ut
              } = function(tt, rt, Bt, Nt, gt, Lt, xt) {
                const nt = [{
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
                    fillBlockId: (0, Yt.z)(Nt, Bt),
                    wallBlockIds: new Dt.f([{
                      value: Bt.Stone.id,
                      weight: 3
                    }, {
                      value: Bt["Compressed Messy Stone"].id,
                      weight: 5
                    }, {
                      value: Bt.Magma.id,
                      weight: 1
                    }]),
                    ceilingParams: {
                      blockIds: 0,
                      minThickness: 2,
                      maxThickness: 5
                    },
                    numChunksBetweenPits: 2
                  }],
                  Ut = [];
                for (const Yt of nt) {
                  let Bt = 0;
                  for (const tt of Yt.pitXZPerturbNoiseParams) Bt += tt.amplitude;
                  for (let Nt = 0; Nt < Yt.count; Nt++) {
                    const Nt = Ut.length,
                      nt = new kt.h(Yt.pitXZPerturbNoiseParams, `${tt}DistPitPerturb${Nt}`),
                      Mt = `${tt}PitGen${Nt}`,
                      it = new St.c("cavePit", Yt.numChunksBetweenPits, !0, !1, Mt, 100, rt),
                      Wt = new dt(rt, it, Yt.pitMaxWidth + 2 * Bt, Mt);
                    console.assert(Wt.chunkSearchRadius <= Yt.numChunksBetweenPits / 2, `Cannot have overlapping cave features (pits), ${Wt.chunkSearchRadius} ${Yt.numChunksBetweenPits/2}`);
                    const ft = new Dt.h(Yt.pitMinWidth, Yt.pitMaxWidth),
                      Kt = new Dt.h(Yt.pitMinFloorY, Yt.pitMaxFloorY),
                      Zt = new Dt.h(Yt.pitMinHeight, Yt.pitMaxHeight),
                      Xt = new kt.h(Yt.pitFloorYPerturbNoiseParams, `${tt}yPitPerturb${Nt}`);
                    let Qt = null;
                    null !== Yt.pitHeightPerturbNoiseParams && (Qt = new kt.h(Yt.pitHeightPerturbNoiseParams, `${tt}heightPitPerturb${Nt}`));
                    const wt = new kt.h(Yt.pitMidpointNoiseParams, `${tt}edgesPitPerturb${Nt}`),
                      ht = gt++;
                    Lt[ht] = Yt.fillBlockId;
                    let Ot = null;
                    null !== Yt.wallBlockIds && (Ot = gt++, Lt[Ot] = Yt.wallBlockIds);
                    let jt = null,
                      Pt = null;
                    null !== Yt.ceilingParams && (jt = gt++, Pt = new Dt.h(Yt.ceilingParams.minThickness, Yt.ceilingParams.maxThickness), Lt[jt] = Yt.ceilingParams.blockIds), void 0 !== Yt.priority && (xt[ht] = Yt.priority, null !== Ot && (xt[Ot] = Yt.priority), null !== jt && (xt[jt] = Yt.priority)), Ut.push({
                      caveType: ht,
                      wallType: Ot,
                      ceilingType: jt,
                      pitCeilingThicknessDistribution: Pt,
                      pitPointGenerator: Wt,
                      pitXZPerturbNoiseGenerator: nt,
                      pitWidthDistribution: ft,
                      pitLengthDistribution: ft,
                      pitFloorYDistribution: Kt,
                      pitHeightDistribution: Zt,
                      pitFloorYPerturbNoiseGenerator: Xt,
                      pitHeightPerturbNoiseGenerator: Qt,
                      pitMidpointYPerturbNoiseGenerator: wt
                    })
                  }
                }
                return {
                  pitCaveMetadata: Ut,
                  nextCaveType: gt
                }
              }(tt, rt, Bt, Nt, gt, Lt, xt);
              this.pitCaveMetadata = nt, gt = Ut
            } {
              const {
                ravineCaveMetadata: Bt,
                nextCaveType: Nt
              } = function(tt, rt, Bt) {
                const Nt = {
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
                  gt = [];
                for (let Lt = 0; Lt < Nt.count; Lt++) {
                  const Yt = Nt,
                    xt = new kt.h(Yt.ravineXZPerturbNoiseParams, `${tt}DistRavPerturb${Lt}`);
                  let nt = 0;
                  for (const tt of Yt.ravineXZPerturbNoiseParams) nt += tt.amplitude;
                  const Ut = new kt.h(Yt.ravineYPerturbNoiseParams, `${tt}yRavinePerturb${Lt}`),
                    Mt = `${tt}RavineGen${Lt}`,
                    it = new St.c("caveRav", Yt.numChunksBetweenRavines, !0, !1, Mt, 100, rt),
                    Wt = new dt(rt, it, Math.max(Yt.ravineMaxLength, Yt.ravineMaxWidth) + 2 * nt, Mt);
                  console.assert(Wt.chunkSearchRadius <= Yt.numChunksBetweenRavines / 2, `Cannot have overlapping cave features (ravines), ${Wt.chunkSearchRadius} ${Yt.numChunksBetweenRavines/2}`);
                  const ft = new Dt.h(Yt.ravineMinWidth, Yt.ravineMaxWidth),
                    Kt = new Dt.h(Yt.ravineMinLength, Yt.ravineMaxLength),
                    Zt = new Dt.h(Yt.ravineMinFloorY, Yt.ravineMaxFloorY, !0),
                    Xt = new Dt.h(Yt.ravineMinHeight, Yt.ravineMaxHeight),
                    Qt = new Dt.i(-1, 1);
                  gt.push({
                    caveType: Bt++,
                    ravinePointGenerator: Wt,
                    ravineXZPerturbNoiseGenerator: xt,
                    ravineYPerturbNoiseGenerator: Ut,
                    ravineWidthDistribution: ft,
                    ravineLengthDistribution: Kt,
                    ravineFloorYDistribution: Zt,
                    ravineHeightDistribution: Xt,
                    ravineXZDirectionDistribution: Qt
                  })
                }
                return {
                  ravineCaveMetadata: gt,
                  nextCaveType: Bt
                }
              }(tt, rt, gt);
              this.ravineCaveMetadata = Bt, gt = Nt
            } {
              const {
                sphereCaveMetadata: Bt,
                nextCaveType: Nt
              } = function(tt, rt, Bt) {
                const Nt = {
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
                  gt = [];
                for (let Lt = 0; Lt < Nt.count; Lt++) {
                  const Yt = Nt,
                    xt = new kt.h(Yt.sphereXZPerturbNoiseParams, `${tt}DistSpherePerturb${Lt}`);
                  let nt = 0;
                  for (const tt of Yt.sphereXZPerturbNoiseParams) nt += tt.amplitude;
                  const Ut = `${tt}SphereGen${Lt}`,
                    Mt = new St.c("caveSph", Yt.numChunksBetweenSpheres, !0, !1, Ut, 100, rt),
                    it = new dt(rt, Mt, 2 * (Yt.sphereMaxRadius + nt), Ut);
                  console.assert(it.chunkSearchRadius <= Yt.numChunksBetweenSpheres / 2, `Cannot have overlapping cave features (spheres), ${it.chunkSearchRadius} ${Yt.numChunksBetweenSpheres/2}`);
                  const Wt = new Dt.h(Yt.sphereMinRadius, Yt.sphereMaxRadius, !0),
                    ft = new Dt.h(Yt.sphereMinCentreY, Yt.sphereMaxCentreY);
                  gt.push({
                    caveType: Bt,
                    spherePointGenerator: it,
                    sphereXZPerturbNoiseGenerator: xt,
                    sphereRadiusDistribution: Wt,
                    sphereCentreYDistribution: ft
                  })
                }
                return {
                  sphereCaveMetadata: gt,
                  nextCaveType: Bt
                }
              }(tt, rt, gt);
              this.sphereCaveMetadata = Bt, gt = Nt
            }
            this.numCaveTypes = gt;
            for (let kt = 0; kt < this.numCaveTypes; kt++) void 0 === Lt[kt] && (Lt[kt] = 0), void 0 === xt[kt] && (xt[kt] = 0);
            this.caveTypeToBlockId = Lt, this.caveTypePrioritization = xt.map(((tt, rt) => ({
              caveType: rt,
              priority: tt
            }))).sort(((tt, rt) => tt.priority - rt.priority)).map((tt => {
              let {
                caveType: rt
              } = tt;
              return rt
            }))
          }
          getOrCreateCaveGeneratorForChunk(tt, rt, Bt) {
            const kt = this.getOrBuildCaveMetadataForChunk(tt, rt);
            return new Qt(Bt, kt.spaghettiCaveMetadataForChunk, kt.pitCaveMetadataForChunk, kt.ravineCaveMetadataForChunk, kt.sphereCaveMetadataForChunk, this.numCaveTypes)
          }
          getOrBuildCaveMetadataForChunk(tt, rt) {
            const Bt = this.perChunkCache.get(tt, rt);
            if (!(0, Yt.D)(Bt)) return Bt;
            const kt = [(0, Yt.v)(tt), (0, Yt.v)(rt)],
              St = {
                spaghettiCaveMetadataForChunk: this.spaghettiCaveMetadata,
                pitCaveMetadataForChunk: this.buildPitCaveMetadataForChunk(kt),
                ravineCaveMetadataForChunk: this.buildRavineCaveMetadataForChunk(kt),
                sphereCaveMetadataForChunk: this.buildSphereCaveMetadataForChunk(kt)
              };
            return this.perChunkCache.set(tt, rt, St), St
          }
          buildPitCaveMetadataForChunk(tt) {
            const rt = [];
            for (let St = 0; St < this.pitCaveMetadata.length; St++) {
              const Nt = this.pitCaveMetadata[St],
                gt = Nt.pitPointGenerator.getSurroundingFeatures(tt[0], tt[1]);
              for (const tt of gt) {
                var Bt, kt;
                const gt = tt[0],
                  Lt = tt[1],
                  Yt = new Dt.g(`pit${gt}|${Lt}|${St}${this.seed}`),
                  dt = Nt.pitWidthDistribution.sample(Yt) >> 1,
                  xt = Nt.pitLengthDistribution.sample(Yt) >> 1,
                  nt = gt - dt,
                  Ut = gt + dt,
                  Mt = Lt - xt,
                  it = Lt + xt,
                  Wt = Nt.pitXZPerturbNoiseGenerator.maxMagnitude(),
                  ft = Nt.pitFloorYDistribution.sample(Yt),
                  Kt = Nt.pitHeightDistribution.sample(Yt),
                  Zt = null !== (Bt = null === (kt = Nt.pitCeilingThicknessDistribution) || void 0 === kt ? void 0 : kt.sample(Yt)) && void 0 !== Bt ? Bt : 0;
                rt.push({
                  caveType: Nt.caveType,
                  wallType: Nt.wallType,
                  ceilingType: Nt.ceilingType,
                  pitCeilingThickness: Zt,
                  pitMinX: nt,
                  pitMaxX: Ut,
                  pitMinZ: Mt,
                  pitMaxZ: it,
                  reachMinX: nt - Wt,
                  reachMaxX: Ut + Wt,
                  reachMinZ: Mt - Wt,
                  reachMaxZ: it + Wt,
                  pitFloorY: ft,
                  pitHeight: Kt,
                  pitXZPerturbNoiseGenerator: Nt.pitXZPerturbNoiseGenerator,
                  pitFloorYPerturbNoiseGenerator: Nt.pitFloorYPerturbNoiseGenerator,
                  pitHeightPerturbNoiseGenerator: Nt.pitHeightPerturbNoiseGenerator,
                  pitMidpointYPerturbNoiseGenerator: Nt.pitMidpointYPerturbNoiseGenerator
                })
              }
            }
            return rt
          }
          buildRavineCaveMetadataForChunk(tt) {
            const rt = [];
            for (let Bt = 0; Bt < this.ravineCaveMetadata.length; Bt++) {
              const St = this.ravineCaveMetadata[Bt],
                Nt = St.ravinePointGenerator.getSurroundingFeatures(tt[0], tt[1]);
              for (const tt of Nt) {
                const Nt = tt[0],
                  gt = tt[1],
                  Lt = new Dt.g(`rav${Nt}|${gt}|${Bt}${this.seed}`),
                  Yt = St.ravineWidthDistribution.sample(Lt),
                  dt = St.ravineLengthDistribution.sample(Lt),
                  xt = St.ravineFloorYDistribution.sample(Lt),
                  nt = St.ravineHeightDistribution.sample(Lt),
                  Ut = [St.ravineXZDirectionDistribution.sample(Lt), St.ravineXZDirectionDistribution.sample(Lt)];
                (0, kt.H)(Ut);
                const Mt = Math.SQRT2 * St.ravineXZPerturbNoiseGenerator.maxMagnitude(),
                  it = dt + Mt,
                  Wt = Math.hypot(Ut[0], Ut[1]);
                rt.push({
                  caveType: St.caveType,
                  ravineCentre: tt,
                  ravineWidth: Yt,
                  ravineLength: dt,
                  ravineFloorY: xt,
                  ravineHeight: nt,
                  ravineDirection: Ut,
                  reachDistanceSquared: it * it,
                  axisNormalX: -Ut[1] / Wt,
                  axisNormalZ: Ut[0] / Wt,
                  reachFromAxis: Math.max(Yt, 0) + Mt,
                  ravineXZPerturbNoiseGenerator: St.ravineXZPerturbNoiseGenerator,
                  ravineYPerturbNoiseGenerator: St.ravineYPerturbNoiseGenerator
                })
              }
            }
            return rt
          }
          buildSphereCaveMetadataForChunk(tt) {
            const rt = [];
            for (let Bt = 0; Bt < this.sphereCaveMetadata.length; Bt++) {
              const kt = this.sphereCaveMetadata[Bt],
                St = kt.spherePointGenerator.getSurroundingFeatures(tt[0], tt[1]);
              for (const tt of St) {
                const St = tt[0],
                  Nt = tt[1],
                  gt = new Dt.g(`sph${St}|${Nt}|${Bt}${this.seed}`),
                  Lt = kt.sphereRadiusDistribution.sample(gt),
                  Yt = Lt * Lt,
                  dt = kt.sphereCentreYDistribution.sample(gt),
                  xt = Lt + Math.SQRT2 * kt.sphereXZPerturbNoiseGenerator.maxMagnitude();
                rt.push({
                  caveType: kt.caveType,
                  sphereRadiusSquared: Yt,
                  sphereCentreX: St,
                  sphereCentreY: dt,
                  sphereCentreZ: Nt,
                  reachDistanceSquared: xt * xt,
                  sphereXZPerturbNoiseGenerator: kt.sphereXZPerturbNoiseGenerator
                })
              }
            }
            return rt
          }
        }
        var Ot = Bt(452),
          jt = Bt(66017);
        class Pt {
          constructor(tt) {
            this.suffixMapping = void 0, this.suffixMapping = Object.fromEntries(Object.entries(tt).map((tt => {
              let [rt, Bt] = tt;
              const kt = Bt.name;
              return void 0 !== ct[kt] ? [rt, kt] : [rt, kt.split(" ").at(-1)]
            })))
          }
          getPossibleEnchantmentsForItem(tt) {
            var rt;
            return null !== (rt = ct[this.suffixMapping[tt]]) && void 0 !== rt ? rt : []
          }
          chooseRandomEnchantmentAttributes(tt, rt, Bt, kt) {
            const St = [...Bt],
              Nt = {
                enchantments: {},
                enchantmentTier: rt,
                id: kt
              },
              gt = bt[rt];
            for (let Yt = 0; Yt < gt; Yt++) {
              var Lt;
              if (0 === St.length) {
                console.warn("Ran out of enchantments to choose from");
                break
              }
              const {
                enchantments: rt
              } = Nt, Bt = St[Math.floor(tt.next() * St.length)];
              rt[Bt] = (null !== (Lt = rt[Bt]) && void 0 !== Lt ? Lt : 0) + 1, rt[Bt] >= mt && St.splice(St.indexOf(Bt), 1)
            }
            return Nt
          }
        }
        const ct = {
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
          bt = {
            "Tier 1": 1,
            "Tier 2": 2,
            "Tier 3": 3,
            "Tier 4": 4,
            "Tier 5": 5
          },
          mt = 3;
        const yt = [0, 90, 180, 270],
          Ft = /^(meta\|rot\d)\|([lrud]+)$/,
          pt = "nesw",
          st = /^meta\|([nesw]*)\|?(Stacked)?$/,
          Ct = ["nx", "px", "ny", "py", "nz", "pz"],
          Vt = [
            [-1, 0, 0],
            [1, 0, 0],
            [0, -1, 0],
            [0, 1, 0],
            [0, 0, -1],
            [0, 0, 1]
          ],
          Tt = /^meta\|conn\|([a-z_]+)$/;

        function ut(tt, rt, Bt) {
          const kt = new Set(tt.split("_").map((tt => {
            const [kt, St, Nt] = Vt[Ct.indexOf(tt)];
            let [gt, Lt] = [kt, Nt];
            Bt && ([gt, Lt] = [Lt, gt]);
            for (let Bt = 0; Bt < rt; Bt++)[gt, Lt] = [-Lt, gt];
            return Vt.findIndex((tt => tt[0] === gt && tt[1] === St && tt[2] === Lt))
          })));
          return Ct.filter(((tt, rt) => kt.has(rt))).join("_")
        }
        const Jt = /^(meta\|rot\d(?:\|Up|\|Down)?)\|conn\|([a-z_]+)$/,
          At = /(?:^| )Glass Pane$/,
          qt = /^Patterned .+ Glass Pane$/,
          zt = /^meta\|([xz])(?:\|([a-z_]+))?$/,
          lt = /^meta\|arms\|([a-z_]+)(?:\|([xz]))?$/,
          ot = {
            x: "ny_py_nz_pz",
            z: "nx_px_ny_py"
          };

        function et(tt) {
          const rt = tt.split("_").filter((tt => !tt.endsWith("y")));
          return 2 !== rt.length ? void 0 : rt[0][0] === rt[1][0] ? "z" : "x"
        }
        const Ht = function(tt) {
          const rt = new WeakMap;
          return (Bt, kt) => {
            let St = rt.get(Bt);
            return void 0 === St && (St = tt(Bt, kt), rt.set(Bt, St)), St
          }
        }((tt => new vt(tt)));
        class vt {
          constructor(tt) {
            this.blockMetadata = tt, this.blockIdMappings = new Map, this.maxBlockId = void 0;
            const rt = new Set(Object.keys(tt).map((rt => tt[rt].id)));
            rt.add(0), this.maxBlockId = Math.max(...rt)
          }
          static
          for (tt) {
            return Ht(tt)
          }
          getBlockIdMapping(tt, rt) {
            const Bt = this.getBlockIdMappingKey(tt, rt);
            let kt = this.blockIdMappings.get(Bt);
            return void 0 === kt && yt.includes(tt) && (kt = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, tt, rt), this.blockIdMappings.set(Bt, kt)), kt
          }
          turnBlockId(tt, rt, Bt) {
            return this.mapBlockId(this.blockMetadata[tt], rt, this.getRotationMapping(rt, Bt), Bt)
          }
          getBlockIdMappingKey(tt, rt) {
            return `r${tt}|m${Number(rt)}`
          }
          createBlockIdMapping(tt, rt, Bt, kt) {
            const St = new Uint16Array(rt + 1),
              Nt = this.getRotationMapping(Bt, kt);
            for (const gt in tt) {
              const rt = tt[gt];
              St[rt.id] = this.mapBlockId(rt, Bt, Nt, kt)
            }
            return St
          }
          getRotationMapping(tt, rt) {
            const Bt = Math.round(tt / 90),
              kt = new Uint8Array(4);
            for (let St = 0; St < 4; St++) kt[St] = (4 + St - Bt) % 4;
            if (rt) {
              let tt = kt[0];
              kt[0] = kt[1], kt[1] = tt, tt = kt[2], kt[2] = kt[3], kt[3] = tt
            }
            return kt
          }
          mapBlockId(tt, rt, Bt, kt) {
            var St, Nt, gt, Lt;
            const {
              blockMetadata: Yt
            } = this, Dt = Math.round(rt / 90), {
              id: dt,
              meta: xt
            } = tt, {
              rot: nt,
              rootName: Ut,
              metaStr: Mt
            } = xt;
            let it;
            const [, Wt, ft] = null !== (St = st.exec(Mt)) && void 0 !== St ? St : [], Kt = !0 === (null === (Nt = Yt[Ut]) || void 0 === Nt ? void 0 : Nt.connectedTexture) ? null === (gt = Tt.exec(Mt)) || void 0 === gt ? void 0 : gt[1] : void 0, Zt = !0 === (null === (Lt = Yt[Ut]) || void 0 === Lt ? void 0 : Lt.connectedTexture) ? Jt.exec(Mt) : null;
            if (null !== Zt) {
              var Xt, Qt, wt;
              const [, tt, St] = Zt, Nt = `${Ut}|${tt}`, gt = Yt[Ut], Lt = null !== (Xt = Yt[Nt]) && void 0 !== Xt ? Xt : gt.rootMetaDesc === Nt ? gt : void 0, xt = void 0 === Lt ? void 0 : Yt[this.mapBlockId(Lt, rt, Bt, kt)], nt = null === xt || void 0 === xt ? void 0 : xt.name;
              it = null !== (Qt = null === (wt = Yt[`${void 0===nt||nt.includes("|meta|")?nt:`${nt}|meta|rot1`}|conn|${ut(St,Dt,kt)}`]) || void 0 === wt ? void 0 : wt.id) && void 0 !== Qt ? Qt : dt
            } else if (At.test(Ut)) {
              var ht, Ot;
              it = null !== (ht = null === (Ot = Yt[function(tt, rt, Bt, kt) {
                var St, Nt;
                const gt = tt => (Number(kt) + Bt) % 2 === 0 ? tt : "x" === tt ? "z" : "x",
                  [, Lt, Yt] = null !== (St = lt.exec(rt)) && void 0 !== St ? St : [];
                if (void 0 !== Lt) {
                  const rt = ut(Lt, Bt, kt),
                    St = null !== Yt && void 0 !== Yt ? Yt : et(Lt),
                    Nt = St && gt(St);
                  return `${tt}|meta|arms|${rt}${Nt===et(rt)?"":`|${Nt}`}`
                }
                const [, Dt = "z", dt] = null !== (Nt = zt.exec(rt)) && void 0 !== Nt ? Nt : [], xt = gt(Dt);
                if (qt.test(tt)) return "z" === xt ? tt : `${tt}|meta|x`;
                const nt = null !== dt && void 0 !== dt ? dt : ot[Dt],
                  Ut = "none" === nt ? "" : ut(nt, Bt, kt);
                return "z" === xt && Ut === ot.z ? tt : `${tt}|meta|${xt}|${""===Ut?"none":Ut}`
              }(Ut, Mt, Dt, kt)]) || void 0 === Ot ? void 0 : Ot.id) && void 0 !== ht ? ht : dt
            } else if (void 0 !== Kt) {
              var jt, Pt;
              it = null !== (jt = null === (Pt = Yt[`${Ut}|meta|conn|${ut(Kt,Dt,kt)}`]) || void 0 === Pt ? void 0 : Pt.id) && void 0 !== jt ? jt : dt
            } else if (void 0 !== Wt) {
              var ct, bt;
              it = null !== (ct = null === (bt = Yt[`${Ut}|meta|${[pt.split("").filter(((tt,rt)=>Wt.split("").some((tt=>{const Bt=pt.indexOf(tt);return((kt?3-Bt:Bt)+Dt)%4===rt})))).join(""),ft].filter(Boolean).join("|")}`]) || void 0 === bt ? void 0 : bt.id) && void 0 !== ct ? ct : dt
            } else if (null === nt) it = dt;
            else {
              var mt, yt, Ct;
              const tt = Bt[nt - 1] + 1;
              let rt = Mt.replace(`rot${nt}`, `rot${tt}`);
              kt && xt.stairsCorner && (rt = rt.replace(/(Left|Right)$/, (tt => "Left" === tt ? "Right" : "Left"))), kt && "Chest" === Ut && (rt = rt.replace(/\|(left|right)$/, ((tt, rt) => "left" === rt ? "|right" : "|left"))), kt && "door" === (null === (mt = Yt[Ut]) || void 0 === mt ? void 0 : mt.model) && (rt = rt.endsWith("|right") ? rt.slice(0, -6) : `${rt}|right`);
              const St = Ft.exec(rt);
              if (kt && null !== St) {
                const tt = "lrud".split("").filter((tt => St[2].includes("l" === tt ? "r" : "r" === tt ? "l" : tt)));
                rt = `${St[1]}|${tt.join("")}`
              }
              const Nt = `${Ut}|${rt}`;
              if (it = null !== (yt = null === (Ct = Yt[Nt]) || void 0 === Ct ? void 0 : Ct.id) && void 0 !== yt ? yt : null, null === it) {
                const tt = Yt[Ut];
                it = tt.rootMetaDesc === Nt ? tt.id : dt
              }
            }
            return it
          }
        }
        var It = Bt(65945),
          Gt = Bt.n(It);
        let Rt = (tt, rt, Bt) => {
            let kt = (2 << Math.log(tt.length - 1) / Math.LN2) - 1,
              St = -~(1.6 * kt * rt / tt.length);
            return function() {
              let Nt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rt,
                gt = "";
              for (;;) {
                let rt = Bt(St),
                  Lt = 0 | St;
                for (; Lt--;)
                  if (gt += tt[rt[Lt] & kt] || "", gt.length === Nt) return gt
              }
            }
          },
          Et = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";
        var tr = Bt(66004),
          rr = Bt(66034),
          Br = Bt(66101),
          kr = Bt(65972);
        let Sr = null;
        class Nr {
          constructor(tt, rt, Bt, Nt, gt, Lt, Yt, Dt) {
            this.biomeSelector = tt, this.noWaterHeightmapGenerator = rt, this.hydrology = Bt, this.lakeRadiusNoiseModifier = Nt, this.seed = gt, this.needOutsideWaterDist = Yt, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, this.pointGenerator = void 0, this.lakes = void 0, this.lakeRadiusNoiseAmplitude = void 0, Sr || (Sr = new xt.e("scattered lakes", Dt ? 4e3 : 500, 6e4)), this.lakes = Sr.partition(), this.pointGenerator = new St.c("oasisLake", this.distApart, !1, !0, `${gt}oasisLake`, 6, Lt), this.lakeRadiusNoiseAmplitude = (0, kt.C)(Nt)
          }
          getWaterGenInfo(tt, rt, Bt) {
            const St = this.maxRadius + Bt,
              Nt = St * St;
            let gt, Lt = null,
              Yt = 0,
              Dt = 0,
              dt = 1e4;
            for (const xt of this.pointGenerator.getPointsAroundPoint(tt, rt)) {
              if ((0, kt.L)(xt, tt, rt) > Nt) continue;
              const Bt = this.getLakeAtOrigin(xt);
              if (null === Bt) continue;
              void 0 === gt && (gt = this.lakeRadiusNoiseModifier.getOctaves(tt, rt) + this.lakeRadiusNoiseAmplitude);
              const St = (0, kt.J)(Bt.origin, tt, rt),
                nt = gt * (Bt.radius / this.maxRadius),
                Ut = Bt.radius - nt,
                Mt = St - Ut;
              Mt >= dt || (dt = Mt, Lt = Bt, Yt = St, Dt = Ut)
            }
            return null === Lt ? null : {
              distFromWater: Yt,
              waterRadius: Dt,
              waterHeight: Lt.waterHeight,
              waterbedHeight: Lt.bedHeight,
              isLake: !0,
              needOutsideWaterDist: this.needOutsideWaterDist
            }
          }
          getLakeAtOrigin(tt) {
            const rt = this.lakes.get(tt[0], tt[1]);
            if (!(0, Yt.D)(rt)) return rt.lake;
            const Bt = this.buildLake(tt);
            return this.lakes.set(tt[0], tt[1], {
              lake: Bt
            }), Bt
          }
          buildLake(tt) {
            const rt = this.biomeSelector.generate(tt[0], tt[1]);
            if (!rt[0].biome.hasScatteredLakes) return null;
            const {
              minRadius: Bt,
              maxRadius: kt,
              minGapFromHydrologyWater: St
            } = this, Nt = new Dt.g(`${tt[0]}|${tt[1]}${this.seed}oasisLake`), gt = this.hydrology.getHydrologyWaterGenInfo(tt[0], tt[1]), Lt = Math.floor(gt.distFromWater - gt.waterRadius - St);
            if (Lt < Bt) return null;
            const Yt = Math.min(Bt + Math.floor(Nt.next() * (kt - Bt + 1)), Lt),
              dt = Math.floor(this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(tt[0], tt[1], rt) - 7);
            return {
              origin: [tt[0], tt[1]],
              radius: Yt,
              waterHeight: dt,
              bedHeight: Math.floor(dt - (4 + .35 * Yt))
            }
          }
        }
        class gr {
          constructor() {
            this.hasLake = !1, this.lakeCreationHasBeenAttempted = !1, this.lakeWaterHeight = 0, this.lakeRadius = 0, this.lakeBedHeight = 0
          }
        }
        let Lr = null;
        class Yr {
          constructor(tt, rt, Bt, St, Nt, gt, Lt, Yt) {
            this.biomeSelector = tt, this.noWaterHeightmapGenerator = rt, this.needOutsideWaterBodyDist = gt, this.gr = Yt, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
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
            }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, Lr || (Lr = new xt.e("water cells", Lt ? 800 : 60, 6e4)), this.waterBodyInfos = Lr.partition();
            const Dt = Math.max(this.lakeSettings.maxRadius, this.maxRiverSettings.width / 2 + this.widthOffset) + gt + Nt;
            this.cellCenterMaxOffset = this.gridSize / 2 - Dt, this.seed = Bt, this.lakeRadiusNoiseModifier = new kt.h([{
              amplitude: 10,
              frequency: 1 / 55
            }, {
              amplitude: 4,
              frequency: .04
            }], `${Bt}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, kt.C)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new Nr(tt, rt, this, this.lakeRadiusNoiseModifier, Bt, St, gt, Lt)
          }
          getInfoNeededForWaterGen(tt, rt) {
            let Bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (!this.gr) return dr(this.needOutsideWaterBodyDist);
            const kt = this.getHydrologyWaterGenInfo(tt, rt);
            if (!Bt) return kt;
            const St = this.scatteredLakes.getWaterGenInfo(tt, rt, this.needOutsideWaterBodyDist);
            return null === St || Dr(kt) <= Dr(St) ? kt : St
          }
          columnMayHaveScatteredLakes(tt, rt, Bt) {
            for (const {
                biome: kt
              }
              of tt)
              if (kt.hasScatteredLakes) return !0;
            return this.biomeSelector.regionMayHaveScatteredLakes(rt, Bt)
          }
          getDistToScatteredLakeEdge(tt, rt, Bt) {
            const kt = this.scatteredLakes.getWaterGenInfo(tt, rt, Bt);
            return null === kt ? 1e4 : Dr(kt)
          }
          getHydrologyWaterGenInfo(tt, rt) {
            const Bt = [tt, rt],
              St = this.getWaterInfo(tt, rt, !0);
            let Nt = 1e4,
              gt = 0,
              Lt = 0,
              Yt = 0,
              Dt = 0,
              dt = 0,
              xt = 0;
            if (St.downhill) {
              const {
                ud: tt,
                fracAlong: rt,
                lineSegmentLength: nt
              } = (0, kt.B)(Bt, St.origin, St.downhill.origin);
              gt = Math.floor(tt);
              let Ut = St.incomingFlux;
              if (Ut += rt * St.selfFlux, Yt = Math.min(1, Ut / this.maxRiverSettings.atFlux), Lt = Math.max(1, Math.ceil(Yt * this.maxRiverSettings.width)), Nt = gt - Lt / 2, dt = St.originNoWaterHeight + -3, St.downhill.lakeInfo.hasLake) {
                xt = St.downhill.lakeInfo.lakeWaterHeight;
                const tt = nt - St.downhill.lakeInfo.lakeRadius,
                  Bt = nt * rt;
                Dt = Math.min(1, Bt / tt)
              } else xt = St.downhill.originNoWaterHeight + -3, Dt = rt
            }
            for (const nt of St.uphills) {
              const {
                ud: tt,
                fracAlong: rt,
                lineSegmentLength: Ut
              } = (0, kt.B)(Bt, nt.origin, St.origin), Mt = Math.floor(tt);
              let it = nt.incomingFlux;
              it += rt * nt.selfFlux;
              const Wt = Math.min(1, it / this.maxRiverSettings.atFlux),
                ft = Math.max(1, Math.ceil(Wt * this.maxRiverSettings.width)),
                Kt = Mt - ft / 2;
              if (Kt < Nt)
                if (Nt = Kt, gt = Mt, Yt = Wt, Lt = ft, dt = nt.originNoWaterHeight + -3, St.lakeInfo.hasLake) {
                  xt = St.lakeInfo.lakeWaterHeight;
                  const tt = Ut - St.lakeInfo.lakeRadius,
                    Bt = Ut * rt;
                  Dt = Math.min(1, Bt / tt)
                } else xt = St.originNoWaterHeight + -3, Dt = rt
            }
            if (1e4 !== Nt) {
              let Bt = 1e4,
                nt = 0;
              if (St.lakeInfo.hasLake) {
                const Nt = St.lakeInfo;
                let gt = this.lakeRadiusNoiseModifier.getOctaves(tt, rt);
                gt += this.lakeRadiusNoiseAmplitude;
                gt *= Nt.lakeRadius / this.lakeSettings.maxRadius, nt = Nt.lakeRadius - gt, Bt = (0, kt.J)(St.origin, tt, rt) - nt
              }
              const Ut = Math.floor(xt + (dt - xt) * (1 - Dt)),
                Mt = Ut - (Math.ceil(10 * Yt) + 2);
              if (Nt < Bt) {
                return {
                  distFromWater: gt,
                  waterRadius: (Lt + this.widthOffset) / 2,
                  waterHeight: Ut,
                  waterbedHeight: Mt,
                  isLake: !1,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              } {
                const Bt = (0, kt.J)(St.origin, tt, rt),
                  Nt = St.lakeInfo;
                return {
                  distFromWater: Bt,
                  waterRadius: nt,
                  waterHeight: Nt.lakeWaterHeight,
                  waterbedHeight: Nt.lakeBedHeight,
                  isLake: !0,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              }
            }
            return dr(this.needOutsideWaterBodyDist)
          }
          getWaterInfo(tt, rt, Bt) {
            const kt = Math.floor(tt / this.gridSize),
              St = Math.floor(rt / this.gridSize),
              Nt = this.getCellInfo(kt, St);
            if (Nt.uphills || this.fillInUphillInfo(kt, St, Nt), Nt.downhill || Nt.lakeInfo.lakeCreationHasBeenAttempted || (this.fillInLakeInfo(Nt), Nt.lakeInfo.lakeCreationHasBeenAttempted = !0), Bt && Nt.downhill) {
              const tt = this.getWaterInfo(Nt.downhill.origin[0], Nt.downhill.origin[1], !1);
              Nt.downhill.lakeInfo = tt.lakeInfo
            }
            return Nt
          }
          getCellInfo(tt, rt) {
            if (tt === this.lastReadInfo.cellX && rt === this.lastReadInfo.cellZ) return this.lastReadInfo.info;
            const Bt = this.waterBodyInfos.get(tt, rt);
            if (!(0, Yt.D)(Bt)) return this.lastReadInfo.cellX = tt, this.lastReadInfo.cellZ = rt, this.lastReadInfo.info = Bt, Bt;
            const kt = this.getCellOrigin(tt, rt),
              St = this.biomeSelector.generate(kt[0], kt[1]),
              Nt = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(kt[0], kt[1], St),
              gt = {
                origin: kt,
                originNoWaterHeight: Nt,
                downhill: this.getDownhillFromCell(tt, rt, Nt),
                uphills: null,
                incomingFlux: null,
                selfFlux: this.getRainfall(kt[0], kt[1]),
                lakeInfo: new gr
              };
            return this.lastReadInfo.cellX = tt, this.lastReadInfo.cellZ = rt, this.lastReadInfo.info = gt, this.waterBodyInfos.set(tt, rt, gt), gt
          }
          fillInUphillInfo(tt, rt, Bt) {
            const kt = this.getUphillsFromCell(tt, rt);
            let St = 0;
            for (const {
                incomingFlux: Nt,
                selfFlux: gt
              }
              of kt) St += Nt + gt;
            Bt.uphills = kt, Bt.incomingFlux = St
          }
          getUphillsFromCell(tt, rt) {
            const Bt = [];
            for (let Nt = -1; Nt <= 1; Nt++)
              for (let gt = -1; gt <= 1; gt++) {
                var kt, St;
                const Lt = tt + Nt,
                  Yt = rt + gt,
                  Dt = Math.abs(Nt) + Math.abs(gt);
                if (2 === Dt || 0 === Dt) continue;
                const dt = this.getCellInfo(Lt, Yt);
                (null === (kt = dt.downhill) || void 0 === kt ? void 0 : kt.cell[0]) === tt && (null === (St = dt.downhill) || void 0 === St ? void 0 : St.cell[1]) === rt && (dt.uphills || this.fillInUphillInfo(Lt, Yt, dt), Bt.push({
                  incomingFlux: dt.incomingFlux,
                  selfFlux: dt.selfFlux,
                  origin: dt.origin,
                  originNoWaterHeight: dt.originNoWaterHeight
                }))
              }
            return Bt
          }
          getDownhillFromCell(tt, rt, Bt) {
            const kt = {
              cell: [0, 0],
              origin: null,
              originNoWaterHeight: 0,
              lakeInfo: new gr
            };
            let St = -1;
            for (let Nt = -1; Nt <= 1; Nt++)
              for (let gt = -1; gt <= 1; gt++) {
                const Lt = tt + Nt,
                  Yt = rt + gt,
                  Dt = Math.abs(Nt) + Math.abs(gt);
                if (2 === Dt || 0 === Dt) continue;
                const dt = this.getCellOrigin(Lt, Yt),
                  xt = this.biomeSelector.generate(dt[0], dt[1]),
                  nt = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(dt[0], dt[1], xt),
                  Ut = Bt - nt;
                Ut > 0 && Ut > St && (St = Ut, kt.cell[0] = Lt, kt.cell[1] = Yt, kt.origin = dt, kt.originNoWaterHeight = nt)
              }
            return -1 !== St ? kt : null
          }
          getCellOrigin(tt, rt) {
            const Bt = tt * this.gridSize + this.gridSize / 2,
              kt = rt * this.gridSize + this.gridSize / 2,
              St = new Dt.g(`${tt}${rt}${this.seed}riverCell`);
            return [Bt + Math.floor(St.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset), kt + Math.floor(St.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset)]
          }
          fillInLakeInfo(tt) {
            const rt = tt.lakeInfo,
              Bt = tt.incomingFlux + tt.selfFlux;
            if (Bt < this.lakeSettings.noLakeFluxCutoff) return;
            rt.hasLake = !0;
            const kt = Bt / this.lakeSettings.maxRadiusAtFlux,
              St = this.lakeSettings.minRadius + Math.ceil(kt * (this.lakeSettings.maxRadius - this.lakeSettings.minRadius));
            rt.lakeRadius = St, rt.lakeWaterHeight = Math.floor(tt.originNoWaterHeight - 7);
            const Nt = 4 + .35 * St;
            rt.lakeBedHeight = Math.floor(rt.lakeWaterHeight - Nt)
          }
          getRainfall(tt, rt) {
            return 100
          }
        }

        function Dr(tt) {
          let {
            distFromWater: rt,
            waterRadius: Bt
          } = tt;
          return rt - Bt
        }

        function dr(tt) {
          return {
            distFromWater: 1e4,
            waterRadius: 0,
            waterHeight: 0,
            waterbedHeight: 0,
            isLake: !1,
            needOutsideWaterDist: tt
          }
        }

        function xr(tt) {
          return "number" === typeof tt ? tt : null
        }

        function nr(tt) {
          for (const rt in tt)
            if (null === xr(tt[rt])) return null;
          return tt
        }

        function Ur(tt) {
          if (!(tt instanceof kt.h) || tt.getOctaves !== kt.h.prototype.getOctaves) return null;
          const rt = [],
            Bt = [],
            St = [],
            Nt = tt.customOctaves;
          for (let kt = 0; kt < Nt.length; kt++) {
            const gt = xr(Nt[kt].amplitude),
              Lt = xr(Nt[kt].frequency);
            if (null === gt || null === Lt) return null;
            rt.push(`${tt.seed}${kt}`), Bt.push(gt), St.push(Lt)
          }
          return {
            seeds: rt,
            amplitudes: Bt,
            frequencies: St
          }
        }

        function Mr(tt) {
          if (tt.constructor !== St.c || tt.useJitteredGrid || null !== tt.variableDensitySettings || !tt.useKthClosestPoint || "string" !== typeof tt.seed) return null;
          const rt = xr(tt.gridSize - (tt.customCellGap || tt.minDist)),
            Bt = xr(tt.gridSize),
            kt = xr(tt.minDist);
          return null === rt || null === Bt || null === kt ? null : {
            seed: tt.seed,
            gridSize: Bt,
            minDistance: kt,
            shapeSize: rt
          }
        }

        function ir(tt) {
          if (tt.carveGround !== rr.e.prototype.carveGround) return null;
          let rt = null;
          if (tt.getHeightmapVal === rr.e.prototype.getHeightmapVal) {
            const Bt = Ur(tt._heightmapSimplex);
            rt = null === Bt ? null : {
              kind: "octaves",
              octaves: Bt
            }
          } else if (tt instanceof rr.W && tt.getHeightmapVal === rr.W.prototype.getHeightmapVal) {
            const Bt = xr(tt.ridgedNoiseAmplitude),
              kt = Ur(tt.ridgedNoiseOctave1),
              St = Ur(tt.ridgedNoiseOctave2),
              Nt = Ur(tt.nonRidgedNoise);
            null !== Bt && null !== kt && null !== St && null !== Nt && (rt = {
              kind: "snowyMountains",
              ridgedAmplitude: Bt,
              ridged1: kt,
              ridged2: St,
              nonRidged: Nt
            })
          }
          const Bt = xr(tt.offsettedHeight),
            kt = xr(tt.minDistanceFromOrigin),
            St = xr(tt.waterKept);
          return null === rt || null === Bt || null === kt || null === St ? null : {
            height: rt,
            offsettedHeight: Bt,
            hasScatteredLakes: Boolean(tt.hasScatteredLakes),
            minDistanceFromOrigin: kt,
            waterKept: St
          }
        }

        function Wr(tt) {
          const {
            biomeSelector: rt,
            noWaterHeightmapGenerator: Bt,
            waterBodyGenerator: kt
          } = tt;
          if (32 !== tt.vx || rt.constructor !== Br.b || 32 !== rt.vx || Bt.getNoWaterHeightmapVal !== kr.h.prototype.getNoWaterHeightmapVal || "string" !== typeof rt.seed) return null;
          const St = [],
            Nt = [],
            gt = [],
            Lt = rt.Pr;
          for (let Wt = 0; Wt < Lt.length; Wt++) {
            const {
              biome: tt,
              altBiome: Bt,
              yr: kt,
              stoneFrequencies: Yt
            } = Lt[Wt];
            let Dt = St.indexOf(tt);
            if (-1 === Dt) {
              const rt = ir(tt);
              if (null === rt) return null;
              Dt = St.length, St.push(tt), Nt.push(rt)
            }
            let dt = -1;
            if (null !== Bt && (dt = Lt.findIndex((tt => tt.biome === Bt)), -1 === dt)) return null;
            const xt = xr(rt.biomeFrequencies[Wt]),
              nt = xr(Lt[Wt].stonesTotalFrequency),
              Ut = kt.map((tt => {
                let {
                  stoneId: rt
                } = tt;
                return xr(rt)
              })),
              Mt = Yt.map(xr);
            if (null === xt || null === nt || Ut.length !== Mt.length || [...Ut, ...Mt].some((tt => null === tt))) return null;
            gt.push({
              biome: Dt,
              frequency: xt,
              altEntry: dt,
              stoneIds: Ut,
              stoneFrequencies: Mt,
              stonesTotalFrequency: nt
            })
          }
          const Yt = Mr(rt.biomePointGen),
            Dt = Ur(rt.biomeOffsetSimplex),
            dt = Ur(Bt.globalHeightmap),
            xt = Ur(tt.heightmapPerturb),
            nt = function(tt) {
              const rt = Ur(tt.lakeRadiusNoiseModifier),
                Bt = nr({
                  gridSize: tt.gridSize,
                  cellCenterMaxOffset: tt.cellCenterMaxOffset,
                  riverMaxWidth: tt.maxRiverSettings.width,
                  riverMaxWidthAtFlux: tt.maxRiverSettings.atFlux,
                  lakeMinRadius: tt.lakeSettings.minRadius,
                  lakeMaxRadius: tt.lakeSettings.maxRadius,
                  lakeMaxRadiusAtFlux: tt.lakeSettings.maxRadiusAtFlux,
                  noLakeFluxCutoff: tt.lakeSettings.noLakeFluxCutoff,
                  widthOffset: tt.widthOffset,
                  needOutsideWaterDist: tt.needOutsideWaterBodyDist,
                  lakeRadiusNoiseAmplitude: tt.lakeRadiusNoiseAmplitude
                });
              if (tt.constructor !== Yr || null === rt || "string" !== typeof tt.seed || null === Bt) return null;
              const {
                lakeRadiusNoiseAmplitude: kt,
                ...St
              } = Bt;
              return {
                seed: tt.seed,
                ...St,
                lakeRadiusNoise: rt,
                lakeRadiusNoiseAmplitude: kt
              }
            }(kt),
            Ut = function(tt) {
              const rt = Mr(tt.pointGenerator),
                Bt = Ur(tt.lakeRadiusNoiseModifier),
                kt = nr({
                  minRadius: tt.minRadius,
                  maxRadius: tt.maxRadius,
                  minGapFromHydrologyWater: tt.minGapFromHydrologyWater,
                  needOutsideWaterDist: tt.needOutsideWaterDist,
                  lakeRadiusNoiseAmplitude: tt.lakeRadiusNoiseAmplitude
                });
              if (tt.constructor !== Nr || null === rt || null === Bt || "string" !== typeof tt.seed || null === kt) return null;
              const {
                lakeRadiusNoiseAmplitude: St,
                ...Nt
              } = kt;
              return {
                seed: tt.seed,
                points: rt,
                ...Nt,
                lakeRadiusNoise: Bt,
                lakeRadiusNoiseAmplitude: St
              }
            }(kt.scatteredLakes),
            Mt = xr(rt.biomesTotalFrequency),
            it = xr(rt.biomeOffsetBound);
          return null === Yt || null === Dt || null === dt || null === xt || null === nt || null === Ut || null === Mt || null === it ? null : {
            seed: rt.seed,
            Pr: Nt,
            entries: gt,
            biomesTotalFrequency: Mt,
            biomePoints: Yt,
            biomeOffset: Dt,
            biomeOffsetBound: it,
            globalOffset: dt,
            perturb: xt,
            gr: Boolean(kt.gr),
            water: nt,
            scatteredLakes: Ut
          }
        }
        const fr = [0, -1, 0],
          Kr = [0, 1, 0],
          Zr = [-1, 0, 0],
          Xr = [1, 0, 0],
          Qr = [0, 0, -1],
          wr = [0, 0, 1];

        function hr(tt, rt) {
          const {
            Wr: Bt,
            wr: kt,
            shallowClusterY: St,
            deepClusterY: Nt
          } = tt;
          if (void 0 === kt || void 0 === St || void 0 === Nt) return Bt;
          return Bt + (kt - Bt) * Math.max(0, Math.min(1, (St - rt) / (St - Nt)))
        }

        function Or(tt, rt, Bt) {
          const kt = [];
          return Bt.Ur && kt.push({
            offset: fr,
            Id: tt[rt].id
          }), Bt.Mr && kt.push({
            offset: Zr,
            Id: tt[`${rt}|meta|rot2|side`].id
          }, {
            offset: Xr,
            Id: tt[`${rt}|meta|rot4|side`].id
          }, {
            offset: Qr,
            Id: tt[`${rt}|meta|rot1|side`].id
          }, {
            offset: wr,
            Id: tt[`${rt}|meta|rot3|side`].id
          }), Bt.ir && kt.push({
            offset: Kr,
            Id: tt[`${rt}|meta|rot1|top`].id
          }), kt
        }

        function jr(tt, rt) {
          return null === rt ? function(tt) {
            return [{
              seedPrefix: "crystal",
              anchorOptions: Or(tt, "Crystal", {
                Ur: !0,
                Mr: !0,
                ir: !0
              }),
              clusterBoxSize: 4,
              Kr: .8,
              Zr: 0,
              Wr: .12,
              wr: .25,
              shallowClusterY: -20,
              deepClusterY: -85
            }, {
              seedPrefix: "mushroom",
              anchorOptions: Or(tt, "Glowing Mushroom", {
                Ur: !0,
                Mr: !0,
                ir: !1
              }),
              clusterBoxSize: 4,
              Kr: .7,
              Zr: 2,
              Wr: .58
            }]
          }(tt) : rt.map((rt => function(tt, rt) {
            const Bt = rt.Xr;
            return {
              seedPrefix: rt.blockName,
              anchorOptions: Or(tt, rt.blockName, {
                Ur: rt.Ur,
                Mr: rt.Mr,
                ir: rt.ir
              }),
              clusterBoxSize: 4,
              Kr: rt.Kr,
              Zr: rt.Zr,
              Wr: rt.Wr,
              wr: null === Bt || void 0 === Bt ? void 0 : Bt.wr,
              shallowClusterY: null === Bt || void 0 === Bt ? void 0 : Bt.hr,
              deepClusterY: null === Bt || void 0 === Bt ? void 0 : Bt.jr
            }
          }(tt, rt)))
        }

        function Pr(tt, rt, Bt, kt, St) {
          for (let Lt = 0; Lt < Bt.numCaveTypes; Lt++) {
            if (kt && 0 !== Bt.caveTypeToBlockIds[Lt]) continue;
            const Yt = Bt.getOrGenerate(tt, rt, Lt, Nt.d.FloorY);
            if (Yt === gt.i) continue;
            br(St, Yt, Bt.getOrGenerate(tt, rt, Lt, Nt.d.CeilingY))
          }
        }

        function cr(tt, rt, Bt, kt) {
          const St = [];
          return Pr(tt, rt, Bt, kt, St), St
        }

        function br(tt, rt, Bt) {
          let kt = 0;
          for (; kt < tt.length;) {
            const St = tt[kt];
            if (rt > St.ceilingY) break;
            Bt < St.floorY ? kt++ : (rt = Math.min(St.floorY, rt), Bt = Math.max(St.ceilingY, Bt), tt.splice(kt, 1))
          }
          tt.splice(kt, 0, {
            floorY: rt,
            ceilingY: Bt
          })
        }
        class mr {
          constructor(tt) {
            this.caveHeightmapVals = tt
          }
          generate(tt, rt) {
            return cr(tt, rt, this.caveHeightmapVals, !1)
          }
        }
        class yr {
          constructor(tt, rt, Bt, kt) {
            this.caveHeightmapVals = tt, this.heightmapVals = rt, this.surfaceMargin = Bt, this.minCaveHeight = kt
          }
          generate(tt, rt) {
            const Bt = cr(tt, rt, this.caveHeightmapVals, !0);
            if (0 === Bt.length) return Bt;
            const kt = this.heightmapVals.getOrGenerate(tt, rt, Nt.h.GroundHeight) - this.surfaceMargin,
              {
                minCaveHeight: St
              } = this,
              gt = [];
            for (const Nt of Bt) {
              const tt = Math.min(Nt.ceilingY, kt);
              tt - Nt.floorY + 1 < St || gt.push(tt === Nt.ceilingY ? Nt : {
                floorY: Nt.floorY,
                ceilingY: tt
              })
            }
            return gt
          }
        }
        class Fr {
          constructor(tt, rt, Bt, St) {
            this.heightmapVals = tt, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new kt.n(new mr(rt)), this.decoratableCavesCache = new kt.n(new yr(rt, tt, Bt, St))
          }
          getAllCaves(tt, rt) {
            return this.allCavesCache.getOrGenerate(tt, rt)
          }
          getGroundHeight(tt, rt) {
            return this.heightmapVals.getOrGenerate(tt, rt, Nt.h.GroundHeight)
          }
          getDecoratableCaves(tt, rt) {
            return this.decoratableCavesCache.getOrGenerate(tt, rt)
          }
        }

        function pr(tt, rt, Bt, kt) {
          if (rt > kt.getGroundHeight(tt, Bt)) return !1;
          const St = kt.getAllCaves(tt, Bt);
          for (const Nt of St)
            if (rt >= Nt.floorY && rt <= Nt.ceilingY) return !1;
          return !0
        }

        function ar(tt, rt, Bt, kt, St, Nt) {
          let gt = null;
          const Lt = [];
          for (const Yt of kt) {
            pr(tt + Yt.offset[0], rt + Yt.offset[1], Bt + Yt.offset[2], Nt) && (Yt.offset === fr ? gt = Yt : Lt.push(Yt))
          }
          return null !== gt ? gt : 0 === Lt.length ? null : Lt[Math.floor(St * Lt.length)]
        }
        class sr {
          constructor(tt, rt, Bt) {
            let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            this.vx = rt, this.seed = Bt, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
            const Nt = jr(tt, kt);
            let gt = 0,
              Lt = 0;
            for (const St of Nt) {
              var Yt;
              if (!Number.isInteger(St.clusterBoxSize) || St.clusterBoxSize < 2 || St.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${St.seedPrefix}" has invalid clusterBoxSize (${St.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs at least one cell per axis).`);
              const tt = St.clusterBoxSize >> 1;
              tt > gt && (gt = tt), Lt += Math.max(St.Wr, null !== (Yt = St.wr) && void 0 !== Yt ? Yt : St.Wr)
            }
            if (Lt > 1) throw new Error(`Cave decoration cluster chances sum to ${Lt} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
            this.pointsGen = new St.c("caveDeco", 10, !1, !0, Bt, 4, rt, null, !0), this.pointsGen.assertReachableFromChunkCentre(rt, gt), this.configs = Nt, this.maxHalfBox = gt
          }
          getDecorationsForChunkColumn(tt, rt, Bt, kt) {
            const St = [],
              Nt = this.vx,
              gt = tt + Nt,
              Lt = rt + Nt,
              Yt = new Fr(Bt, kt, 4, 3),
              Dt = tt + (Nt >> 1),
              dt = rt + (Nt >> 1),
              xt = this.pointsGen.getPointsAroundPoint(Dt, dt),
              nt = this.maxHalfBox;
            for (const Ut of xt) {
              const Bt = Ut[0],
                kt = Ut[1];
              Bt + nt <= tt || Bt - nt >= gt || kt + nt <= rt || kt - nt >= Lt || this.collectClusterPlacements(Bt, kt, tt, gt, rt, Lt, Yt, St)
            }
            return St
          }
          static addCaveDecorationsToChunk(tt, rt, Bt, kt, St, Nt) {
            const gt = Bt + St;
            for (const Lt of Nt) Lt.y >= Bt && Lt.y < gt && tt.set(Lt.x - rt, Lt.y - Bt, Lt.z - kt, Lt.Id)
          }
          collectClusterPlacements(tt, rt, Bt, kt, St, Nt, gt, Lt) {
            const Yt = gt.getDecoratableCaves(tt, rt);
            if (0 === Yt.length) return;
            const dt = new Dt.g(`${this.seed}|${tt}|${rt}|cluster`),
              xt = dt.next(),
              nt = dt.next(),
              Ut = dt.next(),
              Mt = Yt[Math.floor(xt * Yt.length)],
              it = Mt.floorY + Math.floor(nt * (Mt.ceilingY - Mt.floorY + 1));
            let Wt = 0,
              ft = null;
            for (const Dt of this.configs)
              if (Wt += hr(Dt, it), Ut < Wt) {
                ft = Dt;
                break
              } if (null === ft) return;
            const Kt = [];
            if (this.scatterClusterCells(tt, it, rt, ft, gt, dt, Kt), !(Kt.length < ft.Zr))
              for (const Dt of Kt) Dt.x >= Bt && Dt.x < kt && Dt.z >= St && Dt.z < Nt && Lt.push(Dt)
          }
          scatterClusterCells(tt, rt, Bt, kt, St, Nt, gt) {
            const {
              clusterBoxSize: Lt,
              Kr: Yt,
              anchorOptions: Dt
            } = kt, dt = Lt >> 1, xt = tt - dt, nt = rt - dt, Ut = Bt - dt;
            for (let Mt = 0; Mt < dt; Mt++)
              for (let tt = 0; tt < dt; tt++)
                for (let rt = 0; rt < dt; rt++) {
                  const Bt = Nt.next(),
                    kt = Nt.next(),
                    Lt = Nt.next();
                  if (Bt >= Yt) continue;
                  const dt = Math.floor(8 * kt),
                    it = xt + 2 * Mt + (1 & dt),
                    Wt = nt + 2 * tt + (dt >> 1 & 1),
                    ft = Ut + 2 * rt + (dt >> 2 & 1);
                  if (!Cr(it, Wt, ft, St)) continue;
                  const Kt = ar(it, Wt, ft, Dt, Lt, St);
                  null !== Kt && gt.push({
                    x: it,
                    y: Wt,
                    z: ft,
                    Id: Kt.Id
                  })
                }
          }
        }

        function Cr(tt, rt, Bt, kt) {
          const St = kt.getDecoratableCaves(tt, Bt);
          for (const Nt of St)
            if (rt >= Nt.floorY && rt <= Nt.ceilingY) return !0;
          return !1
        }
        var Vr = Bt(66039);
        const Tr = [{
          blockName: "Moonstone Ore",
          radius: 2,
          sr: 40,
          kr: -85,
          Sr: -85,
          Cr: .5
        }, {
          blockName: "Diamond Ore",
          radius: 2,
          sr: 13,
          kr: -100,
          Sr: -85,
          Cr: .28
        }, {
          blockName: "Gold Ore",
          radius: 2,
          sr: 10,
          kr: -100,
          Sr: -75,
          Cr: .4
        }, {
          blockName: "Iron Ore",
          radius: 2,
          sr: 5,
          kr: -80,
          Sr: 15,
          Cr: .5
        }, {
          blockName: "Coal Ore",
          radius: 3,
          sr: 4,
          kr: -60,
          Sr: 40,
          Cr: .5
        }];
        class ur {
          constructor(tt, rt, Bt, kt) {
            this.seed = rt, this.vx = Bt, this.pr = void 0, this.pr = kt.map((kt => {
              const Nt = new St.c("ore", kt.sr, !1, !0, `${rt}${kt.blockName}`, 20, Bt, null, !0);
              return Nt.assertReachableFromChunkCentre(Bt, kt.radius), {
                Id: (0, Yt.z)(kt.blockName, tt),
                radius: kt.radius,
                sr: kt.sr,
                kr: kt.kr,
                Sr: kt.Sr,
                Cr: kt.Cr,
                pointGenerator: Nt
              }
            }))
          }
          getOreBlocksForChunk(tt, rt) {
            const Bt = [],
              St = new Dt.g(`${tt}${rt}${this.seed}oreExists`);
            for (const Nt of this.pr) {
              const gt = Nt.pointGenerator.getPointsAroundPoint(tt + this.vx / 2, rt + this.vx / 2),
                Lt = tt + this.vx + Nt.radius,
                Yt = tt - Nt.radius - 1,
                dt = rt + this.vx + Nt.radius,
                xt = rt - Nt.radius - 1;
              for (const nt of gt) {
                if (nt[0] >= Lt || nt[0] <= Yt || nt[1] >= dt || nt[1] <= xt) continue;
                const gt = new Dt.g(`${nt[0]}${nt[1]}${this.seed}ore`),
                  Ut = Math.floor(gt.next() * (Nt.Sr + 1 - Nt.kr)) + Nt.kr,
                  Mt = Math.max(tt, nt[0] - Nt.radius),
                  it = Math.min(tt + this.vx - 1, nt[0] + Nt.radius),
                  Wt = Math.max(rt, nt[1] - Nt.radius),
                  ft = Math.min(rt + this.vx - 1, nt[1] + Nt.radius);
                for (let tt = Mt; tt <= it; tt++)
                  for (let rt = Wt; rt <= ft; rt++) {
                    (0, kt.E)(nt, tt, rt) > Nt.radius || (St.next() >= Nt.Cr || Bt.push(tt, Ut, rt, Nt.Id))
                  }
              }
            }
            return new Int32Array(Bt)
          }
          addOresToChunk(tt, rt, Bt, kt, St, gt, Lt) {
            const Yt = Bt + this.vx,
              Dt = Lt.length;
            for (let dt = 0; dt < Dt; dt += 4) {
              const Dt = Lt[dt + 1];
              if (Dt < Bt || Dt >= Yt) continue;
              const xt = Lt[dt],
                nt = Lt[dt + 2];
              if (Dt < gt.get(xt, nt, Nt.h.GroundHeight) - St) {
                const St = Lt[dt + 3];
                tt.set(xt - rt, Dt - Bt, nt - kt, St)
              }
            }
          }
        }
        class Jr {
          constructor() {
            this.blocks = [], this.startY = 0
          }
          set(tt, rt, Bt, kt) {
            return this.blocks.push(tt, this.startY + rt, Bt, kt), kt
          }
        }
        class Ar {
          constructor(tt, rt, Bt, kt) {
            this.vx = tt, this.biomeSelector = rt, this.seed = Bt, this.random = new Dt.g(""), this.lilyPadId = void 0, this.lilyPadId = kt["Lily Pad"].id
          }
          getInfoForChunkColumn(tt, rt, Bt, kt, St, Lt) {
            const Yt = [],
              Dt = [],
              dt = [],
              xt = new Jr;
            let nt = 1 / 0,
              Ut = -1 / 0,
              Mt = !1;
            for (let it = tt; it < tt + this.vx; it++)
              for (let Wt = rt; Wt < rt + this.vx; Wt++) {
                const ft = this.biomeSelector.getBiomeFromId(St.biomeIds.get(it, Wt)),
                  Zt = Bt.getOrGenerate(it, Wt, Nt.h.GroundHeight),
                  Xt = Bt.getOrGenerate(it, Wt, Nt.h.WaterHeight);
                nt = Math.min(nt, Zt), Ut = Math.max(Ut, Zt);
                const Qt = it - tt,
                  wt = Wt - rt;
                if (Xt !== gt.j) {
                  Mt = !0, Zt < Xt && Yt.push(Qt, wt, Zt + 1, Xt, ft.topwaterBlockType), ft.hasScatteredLakes && 1 === Bt.getOrGenerate(it, Wt, Nt.h.IsLake) && (this.random.reseed(`${it}|${Wt}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(it, Wt, Bt) && dt.push(Qt, Xt + 1, wt, this.lilyPadId));
                  continue
                }
                let ht = ft.floraGenerator;
                if (ft.hasScatteredLakes && this.isBesideLake(it, Wt, Bt) && (this.random.reseed(`${it}|${Wt}|${this.seed}oasisShore`), this.random.next() < .85 && (Dt.push(Qt, Zt, wt), ht = this.biomeSelector.baseBiome.floraGenerator)), !Kt.isInCave(it, Zt, Wt, kt) && !tr.b.isWithinFixedPointPrefab(it, Wt, Lt))
                  for (let Bt = Zt + 1; Bt <= Zt + ft.maxFloraHeight; Bt += this.vx) xt.startY = Bt, ht.addBiomeFloraToColumn(xt, tt, rt, it, Bt, Wt, Zt)
              }
            return {
              minTerrainHeight: nt,
              maxTerrainHeight: Ut,
              hasWater: Mt,
              water: new Int32Array(Yt),
              banks: new Int32Array(Dt),
              flora: new Int32Array(xt.blocks),
              lilyPads: new Int32Array(dt)
            }
          }
          isInsideWater(tt, rt, Bt) {
            return Bt.getOrGenerate(tt + 1, rt, Nt.h.WaterHeight) !== gt.j && Bt.getOrGenerate(tt - 1, rt, Nt.h.WaterHeight) !== gt.j && Bt.getOrGenerate(tt, rt + 1, Nt.h.WaterHeight) !== gt.j && Bt.getOrGenerate(tt, rt - 1, Nt.h.WaterHeight) !== gt.j
          }
          isBesideLake(tt, rt, Bt) {
            return this.isLakeWater(tt + 1, rt, Bt) || this.isLakeWater(tt - 1, rt, Bt) || this.isLakeWater(tt, rt + 1, Bt) || this.isLakeWater(tt, rt - 1, Bt)
          }
          isLakeWater(tt, rt, Bt) {
            return Bt.getOrGenerate(tt, rt, Nt.h.WaterHeight) !== gt.j && 1 === Bt.getOrGenerate(tt, rt, Nt.h.IsLake)
          }
        }
        const qr = ["getPointsAroundPoint", "_getPointsSurroundingCell", "getCell", "getCellCoordFromGlobalCoord", "generateRandomPointsForCell", "getClosestPoint"];

        function zr(tt, rt, Bt) {
          return "object" === typeof tt && null !== tt && tt.constructor === rt && Bt.every((Bt => tt[Bt] === rt.prototype[Bt]))
        }

        function lr(tt) {
          return 0 | tt
        }

        function or(tt) {
          const rt = [];
          for (const Bt of tt) {
            const tt = xr(Bt);
            if (null === tt) return null;
            rt.push(tt)
          }
          return rt
        }

        function er(tt) {
          if (!zr(tt, St.c, qr)) return null;
          const rt = tt,
            Bt = xr(rt.gridSize),
            kt = xr(rt.minDist);
          return rt.useJitteredGrid && rt.useKthClosestPoint && "string" === typeof rt.seed && null !== Bt && null !== kt ? {
            seed: rt.seed,
            gridSize: Bt,
            minDistance: kt
          } : null
        }

        function Hr(tt) {
          const rt = [];
          for (const xt of tt.anchorOptions) {
            const tt = or([xt.offset[0], xt.offset[1], xt.offset[2], xt.Id]);
            if (null === tt) return null;
            const [Bt, kt, St, Nt] = tt;
            rt.push({
              offset: [Bt, kt, St],
              Id: Nt,
              below: xt.offset === fr
            })
          }
          const Bt = or([tt.clusterBoxSize, tt.Kr, tt.Zr, tt.Wr]);
          if (null === Bt) return null;
          const [kt, St, Nt, gt] = Bt, {
            wr: Lt,
            shallowClusterY: Yt,
            deepClusterY: Dt
          } = tt;
          let dt = null;
          if (void 0 !== Lt && void 0 !== Yt && void 0 !== Dt) {
            const tt = or([Lt, Yt, Dt]);
            if (null === tt) return null;
            dt = [tt[0], tt[1], tt[2]]
          }
          return {
            anchors: rt,
            clusterBoxSize: kt,
            Kr: St,
            Zr: Nt,
            Wr: gt,
            ramp: dt
          }
        }

        function vr(tt) {
          if (!zr(tt, Vr.d, ["addBiomeFloraToColumn"])) return null;
          const rt = tt,
            Bt = or([rt.grassChance, rt.tallGrassChance, rt.cornChance, rt.spectralGrassChance, rt.pineGrassChance, rt.pineFernChance, rt.jungleTallGrassChance, rt.catnipChance, rt.autumnFernChance]),
            kt = or([rt.cactusChance, rt.maxCactusHeight]),
            Nt = function(tt) {
              const rt = xr(tt.totalFlowerPatchChance);
              if (null === rt) return;
              if (!tt.doFlowerGen || !(rt > 0)) return null;
              const Bt = tt.flowerPatchPointGen,
                kt = zr(Bt, St.c, qr) ? Mr(Bt) : null,
                Nt = xr(tt.maxPatchRadius);
              if (null === kt || null === Nt || !Array.isArray(tt.flowerInfos)) return;
              const gt = [];
              for (const St of tt.flowerInfos) {
                var Lt, Yt;
                const rt = or([null === St || void 0 === St ? void 0 : St.patchChance, null === St || void 0 === St ? void 0 : St.insidePatchSpawnChance, null === St || void 0 === St ? void 0 : St.patchRadius]),
                  Bt = xr(null === (Lt = tt.blockMetadata) || void 0 === Lt || null === (Yt = Lt[null === St || void 0 === St ? void 0 : St.flower]) || void 0 === Yt ? void 0 : Yt.id);
                if (null === rt || null === Bt) return;
                const [kt, Nt, Dt] = rt;
                gt.push({
                  patchChance: kt,
                  insidePatchSpawnChance: Nt,
                  patchRadius: Dt,
                  Id: lr(Bt)
                })
              }
              return {
                points: kt,
                flowers: gt,
                maxPatchRadius: Nt,
                totalPatchChance: rt
              }
            }(rt);
          if (32 !== rt.vx || "string" !== typeof rt.seed || null === Bt || null === kt || void 0 === Nt) return null;
          const gt = [rt.grassId, rt.tallGrassId, rt.tallGrassTopId, rt.cornSeedsId, rt.cornPlantId, rt.spectralGrassId, rt.pineGrassId, rt.pineFernId, rt.jungleTallGrassId, rt.jungleTallGrassTopId, rt.catnipId, rt.autumnFernId, rt.cactusId, rt.fatCactusId].map(lr);
          return {
            seed: rt.seed,
            chances: Bt,
            ids: gt,
            cactusChance: kt[0],
            maxCactusHeight: kt[1],
            flowers: Nt
          }
        }

        function Ir(tt) {
          const {
            biomeSelector: rt,
            surfaceGenerator: Bt,
            caveDecorationGenerator: kt,
            chunkFiller: St
          } = tt, Nt = St.oreGenerator;
          if (32 !== tt.vx || !zr(rt, Br.b, ["getBiomeFromId"]) || !zr(Bt, Ar, ["getInfoForChunkColumn", "isInsideWater", "isBesideLake", "isLakeWater"]) || 32 !== Bt.vx || Bt.biomeSelector !== rt || "string" !== typeof Bt.seed || Nt.seed !== Bt.seed || kt.seed !== Bt.seed) return null;
          const gt = function(tt) {
              if (!zr(tt, ur, ["getOreBlocksForChunk"]) || 32 !== tt.vx) return null;
              const rt = [];
              for (const Bt of tt.pr) {
                const tt = er(Bt.pointGenerator),
                  kt = or([Bt.radius, Bt.kr, Bt.Sr, Bt.Cr]);
                if (null === tt || null === kt) return null;
                const [St, Nt, gt, Lt] = kt;
                rt.push({
                  Id: lr(Bt.Id),
                  radius: St,
                  kr: Nt,
                  Sr: gt,
                  Cr: Lt,
                  points: tt
                })
              }
              return rt
            }(Nt),
            Lt = function(tt, rt) {
              if (!zr(tt, sr, ["getDecorationsForChunkColumn", "collectClusterPlacements", "scatterClusterCells"]) || 32 !== tt.vx) return null;
              const Bt = er(tt.pointsGen),
                kt = xr(tt.maxHalfBox),
                {
                  numCaveTypes: St,
                  caveTypeToBlockId: Nt
                } = rt.caveMetadataForChunkCache;
              if (null === Bt || null === kt || 16 !== St) return null;
              const gt = [];
              for (const Yt of tt.configs) {
                const tt = Hr(Yt);
                if (null === tt) return null;
                gt.push(tt)
              }
              const Lt = [];
              for (let Yt = 0; Yt < 16; Yt++) Lt.push(0 === Nt[Yt]);
              return {
                points: Bt,
                configs: gt,
                maxHalfBox: kt,
                air: Lt
              }
            }(kt, tt.caveGenerator);
          if (null === gt || null === Lt) return null;
          const Yt = [],
            Dt = [],
            dt = tt => {
              let rt = Yt.indexOf(tt);
              if (-1 === rt) {
                const Bt = vr(tt);
                if (null === Bt) return -1;
                rt = Yt.length, Yt.push(tt), Dt.push(Bt)
              }
              return rt
            },
            xt = [];
          for (const {
              biome: Ut
            }
            of rt.Pr) {
            const tt = dt(Ut.floraGenerator),
              rt = xr(Ut.maxFloraHeight);
            if (Ut.oreGenerator !== Nt || -1 === tt || null === rt) return null;
            xt.push({
              topwaterBlock: lr(Ut.topwaterBlockType),
              hasScatteredLakes: Boolean(Ut.hasScatteredLakes),
              maxFloraHeight: rt,
              flora: tt
            })
          }
          const nt = dt(rt.baseBiome.floraGenerator);
          return -1 === nt ? null : {
            seed: Bt.seed,
            pr: gt,
            dr: Lt,
            floras: Dt,
            Pr: xt,
            baseFlora: nt,
            lilyPadId: lr(Bt.lilyPadId)
          }
        }
        const Gr = [0, 90, 180, 270];

        function Rr(tt) {
          var rt;
          return null === tt ? null : null !== (rt = xr(tt)) && void 0 !== rt ? rt : void 0
        }

        function Er(tt) {
          if (!zr(tt, Dt.f, ["sample"])) return null;
          const rt = tt.distribution;
          if (!Array.isArray(rt) || 0 === rt.length) return null;
          const Bt = [],
            kt = [];
          for (const St of rt) {
            const tt = xr(St.cumulativeProbability);
            if (null === tt) return null;
            Bt.push(tt), kt.push(St.value)
          }
          return {
            spec: {
              cumulative: Bt
            },
            values: kt
          }
        }

        function tB(tt, rt) {
          if (!Array.isArray(tt)) return null;
          const Bt = [];
          for (const kt of tt) {
            const tt = xr(kt.localX),
              St = xr(kt.localY),
              Nt = xr(kt.localZ),
              gt = Er(kt[rt]);
            if (null === tt || null === St || null === Nt || null === gt) return null;
            Bt.push({
              local: [tt, St, Nt],
              ud: gt.spec
            })
          }
          return Bt
        }

        function rB(tt, rt) {
          if (null === tt) return null;
          if ("object" !== typeof tt || void 0 === tt) return;
          const {
            density: Bt,
            distribution: kt
          } = tt, St = xr(Bt), Nt = Er(kt);
          if (null === St || null === Nt) return;
          const gt = [];
          for (const Lt of Nt.values) {
            const tt = null === Lt ? -1 : rt(Lt);
            if (-2 === tt) return;
            gt.push(tt)
          }
          return {
            density: St,
            ud: Nt.spec,
            prefabs: gt
          }
        }

        function BB(tt) {
          var rt, Bt, kt;
          const {
            biomeSelector: gt,
            treeGenerator: Lt,
            prefabGenerator: Dt
          } = tt, dt = Dt, xt = Lt;
          if (32 !== tt.vx || 32 !== dt.vx || !zr(tt, Uk, ["getDistToLakeEdge"]) || !zr(tt.waterBodyGenerator, Yr, ["getDistToScatteredLakeEdge"]) || !zr(Dt, VB, ["getPrefabsForChunk", "prefabRandomAt", "getPrefabGroundingInfo", "getSurfaceGroundingInfoFromGroundingPoints", "getCaveGroundingInfoFromGroundingPoints", "prefabAtPoint"]) || !zr(gt, Br.b, ["getBiome", "regionMayHaveVeryHighSurfacePrefabs", "getBiomeForBiomePoint", "getBiomeOffsets", "getBiomeFromId"]) || "string" !== typeof dt.seed) return null;
          const Ut = dt.seed,
            Mt = xr(dt.prefabRadius),
            it = Er(DB),
            Wt = Er(dB);
          if (null === Mt || null === it || null === Wt || !it.values.every((tt => Gr.includes(tt))) || !Wt.values.every((tt => "boolean" === typeof tt))) return null;
          const ft = [],
            Kt = dt.prefabCentrePointGeneratorPerDensityPerType;
          for (const St in Kt) {
            const tt = Kt[St];
            for (const rt in tt) {
              const Bt = tt[rt];
              if (null === Bt) continue;
              const kt = er(Bt);
              if (null === kt) return null;
              ft.push({
                prefabType: Number(St),
                density: Number(rt),
                points: kt
              })
            }
          }
          const Zt = [],
            Xt = [],
            Qt = tt => {
              let rt = Zt.indexOf(tt);
              if (-1 === rt) {
                const Bt = "object" === typeof tt && null !== tt ? function(tt) {
                  const rt = [xr(tt.dimensionX), xr(tt.dimensionY), xr(tt.dimensionZ)],
                    Bt = xr(tt.groundingRadius),
                    kt = xr(tt.yOffset),
                    St = xr(tt.clearingRadiusSquared);
                  if (rt.includes(null) || null === Bt || null === kt || null === St) return null;
                  const Nt = "centre" === tt.groundingPoints,
                    gt = [];
                  if (!Nt) {
                    if (!Array.isArray(tt.groundingPoints)) return null;
                    for (const rt of tt.groundingPoints) {
                      const tt = xr(rt.localX),
                        Bt = xr(rt.localZ);
                      if (null === tt || null === Bt) return null;
                      gt.push([tt, Bt])
                    }
                  }
                  const Lt = tt.undergroundYInterval;
                  let Yt = null;
                  if (null !== Lt) {
                    if ("object" !== typeof Lt || void 0 === Lt) return null;
                    const {
                      kr: tt,
                      Sr: rt
                    } = Lt, Bt = xr(tt), kt = xr(rt);
                    if (null === Bt || null === kt) return null;
                    Yt = [Bt, kt]
                  }
                  const Dt = tB(tt.chestLocations, "qualityDistribution"),
                    dt = tB(tt.spawnerBlockLocations, "mobTypeDistribution");
                  return null === Dt || null === dt ? null : {
                    dims: rt,
                    centreGrounding: Nt,
                    groundingPoints: gt,
                    groundingRadius: Bt,
                    underground: Yt,
                    yOffset: kt,
                    transformations: Boolean(tt.transformationsEnabled),
                    clearingRadiusSq: St,
                    chests: Dt,
                    spawners: dt
                  }
                }(tt) : null;
                if (null === Bt) return -2;
                rt = Zt.length, Zt.push(tt), Xt.push(Bt)
              }
              return rt
            };
          let wt = !0;
          const ht = zr(Lt, vB, ["getTreesForChunk", "getRandTreeInfo"]) && xt.seed === Ut ? function(tt) {
              const rt = tt.variableDensitySettings;
              if (!zr(tt, St.c, [...qr, "isPoint", "poissonCell", "backendPoints"]) || tt.useJitteredGrid || !tt.useIsPoint || null === rt || "string" !== typeof tt.seed) return null;
              const Bt = xr(tt.gridSize),
                kt = xr(tt.minDist),
                Nt = xr(tt.gridSize - (tt.customCellGap || tt.minDist)),
                gt = xr(rt.min),
                Lt = xr(rt.max);
              return null === Bt || null === kt || null === Nt || null === gt || null === Lt ? null : {
                cells: {
                  seed: tt.seed,
                  gridSize: Bt,
                  minDistance: kt,
                  shapeSize: Nt
                },
                min: gt,
                max: Lt
              }
            }(xt.treePointGen) : null,
            Ot = xr(xt.maxTreeRadius);
          null !== ht && null !== Ot && ht.max > ht.min || (wt = !1);
          const jt = null !== (rt = null === ht || void 0 === ht ? void 0 : ht.max) && void 0 !== rt ? rt : 0,
            Pt = function(tt) {
              const rt = xr(tt.minTreeHeight),
                Bt = xr(tt.maxTreeHeight);
              if (null === rt || null === Bt || "object" !== typeof tt.treeInfos || null === tt.treeInfos) return null;
              const kt = {};
              for (const St of Object.keys(tt.treeInfos)) {
                const Nt = tt.treeInfos[St],
                  gt = Number(St);
                if (void 0 === Nt || !Number.isInteger(gt) || gt < 0 || gt > 255) return null;
                const Lt = void 0 === Nt.minHeight || null === Nt.minHeight ? rt : xr(Nt.minHeight),
                  Yt = void 0 === Nt.maxHeight || null === Nt.maxHeight ? Bt : xr(Nt.maxHeight),
                  Dt = xr(Nt.vineProbability);
                if (null === Lt || null === Yt || null === Dt) return null;
                kt[gt] = {
                  minHeight: Lt,
                  maxHeight: Yt,
                  vineProbability: Dt
                }
              }
              return kt
            }(xt);
          null === Pt && (wt = !1);
          const ct = [];
          for (const {
              biome: St
            }
            of gt.Pr) {
            if (St.getRandomPrefab !== rr.e.prototype.getRandomPrefab || St.hasPrefabs !== rr.e.prototype.hasPrefabs || St.allowsPrefab !== rr.e.prototype.allowsPrefab) return null;
            let rt = null;
            if (St.canPlaceSurfacePrefab !== rr.e.prototype.canPlaceSurfacePrefab) {
              const Bt = St;
              if (rt = xr(Bt.maxPrefabDistFromLakeEdge), !(St instanceof rr.D) || St.canPlaceSurfacePrefab !== rr.D.prototype.canPlaceSurfacePrefab || Bt.worldGenerator !== tt || null === rt) return null
            }
            const Bt = St.prefabDataPerType,
              kt = rB(Bt[Nt.q.SURFACE], Qt),
              gt = rB(Bt[Nt.q.UNDERGROUND], Qt),
              Lt = Rr(St.maxSurfacePrefabRelief);
            if (void 0 === kt || void 0 === gt || void 0 === Lt) return null;
            const Yt = Rr(St.treeMinDist),
              Dt = [];
            let dt = 0;
            if (void 0 !== Yt && St.getTotalTreeChance === rr.e.prototype.getTotalTreeChance && Array.isArray(St.treeChances)) {
              const tt = xr(St.getTotalTreeChance());
              dt = null !== tt && void 0 !== tt ? tt : 0;
              for (const rt of St.treeChances) {
                const tt = xr(rt.treeType),
                  Bt = xr(rt.chance);
                if (null === tt || null === Bt || null !== Pt && void 0 === Pt[tt]) {
                  wt = !1;
                  break
                }
                Dt.push([tt, Bt])
              }
              null === Yt || null !== tt && Number.isFinite(tt) && tt > 0 || (wt = !1)
            } else wt = !1;
            ct.push({
              tables: [kt, gt],
              lakeEdgeMax: rt,
              maxRelief: Lt,
              treeMinDist: null !== Yt && void 0 !== Yt ? Yt : null,
              densityDist: (null !== Yt && void 0 !== Yt ? Yt : 0) || jt,
              treeChances: Dt,
              totalTreeChance: dt
            })
          }
          return {
            spec: {
              seed: Ut,
              prefabRadius: Mt,
              Qp: ft,
              rotation: it.spec,
              mirror: Wt.spec,
              rotationValues: it.values,
              mirrorValues: Wt.values,
              prefabs: Xt,
              Pr: ct,
              treePoints: null !== (Bt = null === ht || void 0 === ht ? void 0 : ht.cells) && void 0 !== Bt ? Bt : {
                seed: Ut,
                gridSize: 128,
                minDistance: 6,
                shapeSize: 126
              },
              treeMin: null !== (kt = null === ht || void 0 === ht ? void 0 : ht.min) && void 0 !== kt ? kt : 0,
              treeMax: jt,
              maxTreeRadius: null !== Ot && void 0 !== Ot ? Ot : 0,
              treeInfos: kB(Pt),
              fallenLogType: Yt.t.FallenLog
            },
            live: {
              prefabs: Zt,
              rotationValues: it.values,
              mirrorValues: Wt.values
            },
            stages: nt.y | (wt ? nt.A : 0)
          }
        }

        function kB(tt) {
          const rt = [];
          if (null === tt) return rt;
          const Bt = Math.max(-1, ...Object.keys(tt).map(Number));
          for (let St = 0; St <= Bt; St++) {
            var kt;
            rt.push(null !== (kt = tt[St]) && void 0 !== kt ? kt : {
              minHeight: 0,
              maxHeight: 0,
              vineProbability: 0
            })
          }
          return rt
        }

        function SB(tt) {
          return JSON.stringify(tt).slice(1, -1)
        }

        function NB(tt) {
          if (!zr(tt, Dt.h, ["sample"])) return null;
          const rt = tt.uniformRealDistribution;
          if (!zr(rt, Dt.i, ["sample"])) return null;
          const {
            multiplier: Bt,
            offset: kt
          } = rt, St = xr(Bt), Nt = xr(kt);
          return null !== St && null !== Nt && Number.isFinite(St) && Number.isFinite(Nt) ? {
            multiplier: St,
            offset: Nt
          } : null
        }

        function gB(tt, rt) {
          if ("object" !== typeof tt || null === tt) return null;
          const {
            name: Bt,
            amountDistribution: kt,
            attributesDistribution: St
          } = tt;
          if ("string" !== typeof Bt) return null;
          const Nt = null === kt ? null : NB(kt);
          if (null !== kt && null === Nt) return null;
          let gt = null;
          if (null !== St) {
            if (!zr(St, iB, ["sample"])) return null;
            const tt = St.mobType;
            if ("string" !== typeof tt) return null;
            gt = SB(tt)
          }
          const Lt = rt.getPossibleEnchantmentsForItem(Bt);
          return Array.isArray(Lt) && new Set(Lt).size === Lt.length && Lt.every((tt => "string" === typeof tt && ! function(tt) {
            return /^(0|[1-9][0-9]*)$/.test(tt) && Number(tt) < 2 ** 32 - 1
          }(tt))) ? {
            name: SB(Bt),
            amount: Nt,
            mob: gt,
            perks: Lt.map(SB)
          } : null
        }

        function LB(tt, rt) {
          if (!zr(tt, WB, ["sample", "getEnchantmentAttributesForItem"])) return null;
          const {
            itemCategoryDistributions: Bt,
            shouldEnchantDistribution: kt,
            enchantmentTier: St
          } = tt;
          if (!Array.isArray(Bt) || !zr(kt, Dt.b, ["sample"]) || "string" !== typeof St) return null;
          const Nt = xr(kt.probability),
            gt = Object.hasOwn(bt, St) ? xr(bt[St]) : null;
          if (null === Nt || null === gt) return null;
          const Lt = [];
          for (const Yt of Bt) {
            const tt = NB(Yt.numItemsDistribution),
              Bt = Er(Yt.itemDistribution);
            if (null === tt || null === Bt) return null;
            const kt = [];
            for (const St of Bt.values) {
              const tt = gB(St, rt);
              if (null === tt) return null;
              kt.push(tt)
            }
            Lt.push({
              numItems: tt,
              ud: Bt.spec,
              items: kt
            })
          }
          return {
            categories: Lt,
            enchantProbability: Nt,
            tier: SB(St),
            enchantments: gt
          }
        }

        function YB() {
          const tt = UB();
          if (void 0 === tt || !zr(tt, Pt, ["getPossibleEnchantmentsForItem", "chooseRandomEnchantmentAttributes"]) || 3 !== mt || ! function() {
              let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Rt;
              const rt = [],
                Bt = Uint8Array.from({
                  length: 34
                }, ((tt, rt) => 7 * rt + 3)),
                kt = tt(Et, 21, (tt => (rt.push(tt), Bt.slice(0, tt))))();
              let St = "";
              for (let Nt = 33; Nt >= 13; Nt--) St += Et[63 & Bt[Nt]];
              return 1 === rt.length && 34 === rt[0] && kt === St
            }()) return null;
          const rt = [];
          for (const kt of [Yt.f.COMMON, Yt.f.UNCOMMON, Yt.f.RARE, Yt.f.EPIC, Yt.f.LEGENDARY]) {
            if (kt !== rt.length) return null;
            const Bt = LB(aB[kt], tt);
            if (null === Bt) return null;
            rt.push(Bt)
          }
          const Bt = Er(MB);
          return null !== Bt && Bt.values.every((tt => "string" === typeof tt)) ? {
            slots: Yt.i,
            qualities: rt,
            adjectives: Bt.spec,
            adjectiveNames: Bt.values.map(SB),
            alphabet: Et
          } : null
        }
        const DB = new Dt.f([{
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
          dB = new Dt.f([{
            value: !1,
            weight: 1
          }, {
            value: !0,
            weight: 1
          }]);
        let xB, nB = function(tt) {
          return tt[tt.GUARANTEED_AIR = -1] = "GUARANTEED_AIR", tt
        }({});

        function UB() {
          return xB
        }
        const MB = new Dt.f(["Powerful", "Legendary", "Majestic", "Fearless", "Celestial", "Mythic", "Epic", "Ethereal", "Omniscient", "Omnipotent", "Arcane", "Enigmatic", "Formidable", "Indomitable", "Luminous", "Ferocious", "Astral", "Unyielding", "Celestine", "Ascendant", "Otherworldly", "Runic", "Fabled", "Primordial", "Cosmic", "Enkindled"].map((tt => ({
          value: tt,
          weight: 1
        }))));
        class iB {
          constructor(tt) {
            this.mobType = tt
          }
          sample(tt) {
            const rt = `${MB.sample(tt)} ${this.mobType}`;
            return {
              customDisplayName: rt,
              customAttributes: {
                mobSettings: {
                  name: rt
                }
              }
            }
          }
        }
        class WB {
          constructor(tt) {
            this.itemCategoryDistributions = void 0, this.shouldEnchantDistribution = void 0, this.enchantmentTier = void 0;
            const rt = [];
            for (const kt of tt.itemCategories) {
              const tt = new Dt.h(kt.minItems, kt.maxItems + 1),
                St = [];
              for (const rt of kt.items) {
                var Bt;
                const tt = rt.amount ? new Dt.h(rt.amount.min, rt.amount.max + 1) : null,
                  kt = null !== (Bt = rt.itemAttributesDistribution) && void 0 !== Bt ? Bt : null;
                St.push({
                  weight: rt.frequency,
                  value: {
                    name: rt.name,
                    amountDistribution: tt,
                    attributesDistribution: kt
                  }
                })
              }
              const Nt = new Dt.f(St);
              rt.push({
                numItemsDistribution: tt,
                itemDistribution: Nt
              })
            }
            this.itemCategoryDistributions = rt, this.shouldEnchantDistribution = new Dt.b(tt.enchantmentProbability), this.enchantmentTier = tt.enchantmentTier
          }
          sample(tt, rt) {
            const Bt = Array(Yt.i).fill(null);
            let kt = 0;
            for (const Yt of this.itemCategoryDistributions) {
              const Dt = Yt.numItemsDistribution.sample(tt);
              for (let nt = 0; nt < Dt; nt++, kt++) {
                var St, Nt, gt, Lt, dt, xt;
                const Dt = Yt.itemDistribution.sample(tt),
                  nt = Dt.name,
                  Ut = null !== (St = null === (Nt = Dt.amountDistribution) || void 0 === Nt ? void 0 : Nt.sample(tt)) && void 0 !== St ? St : null,
                  Mt = null !== (gt = null === (Lt = Dt.attributesDistribution) || void 0 === Lt ? void 0 : Lt.sample(tt)) && void 0 !== gt ? gt : {},
                  it = null !== (dt = this.getEnchantmentAttributesForItem(tt, rt, nt)) && void 0 !== dt ? dt : {};
                Bt[kt] = {
                  name: nt,
                  amount: Ut,
                  attributes: {
                    ...Mt,
                    customAttributes: {
                      ...null !== (xt = Mt.customAttributes) && void 0 !== xt ? xt : {},
                      ...it
                    }
                  }
                }
              }
            }
            return (0, Dt.k)(Bt, tt), Bt
          }
          getEnchantmentAttributesForItem(tt, rt, Bt) {
            if (!this.shouldEnchantDistribution.sample(tt)) return null;
            const kt = xB.getPossibleEnchantmentsForItem(Bt);
            return 0 === kt.length ? null : xB.chooseRandomEnchantmentAttributes(tt, this.enchantmentTier, kt, rt())
          }
        }

        function fB(tt, rt) {
          let Bt = 0;
          for (const Nt of tt) Bt += Nt.frequency;
          const kt = rt / Bt,
            St = [];
          for (const Nt of tt) St.push({
            ...Nt,
            frequency: Nt.frequency * kt
          });
          return St
        }
        var KB = function(tt) {
          return tt.WOOD = "Wood", tt.STONE = "Stone", tt.IRON = "Iron", tt.GOLD = "Gold", tt.DIAMOND = "Diamond", tt
        }(KB || {});
        const ZB = {
            name: "Coal",
            frequency: 1,
            amount: {
              min: 5,
              max: 15
            }
          },
          XB = {
            name: "Iron Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          QB = {
            name: "Gold Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          wB = {
            name: "Diamond",
            frequency: 1,
            amount: {
              min: 2,
              max: 4
            }
          },
          hB = {
            name: "Spirit Saddle",
            frequency: .5,
            amount: null
          };

        function OB(tt) {
          return fB([{
            name: "Aura XP Potion",
            frequency: 4,
            amount: null
          }, {
            name: "Aura XP Potion II",
            frequency: 1,
            amount: null
          }], tt)
        }

        function jB(tt) {
          return fB([...fB([{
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
          }], 4), ...fB([{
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
          }], 2), ...fB([{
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
          }], 1), ...fB([{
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
          }], 2)], tt)
        }

        function PB(tt) {
          const rt = {
              min: 2,
              max: 4
            },
            Bt = [{
              name: "Carrot",
              frequency: 1,
              amount: rt
            }, {
              name: "Raw Potato",
              frequency: 1,
              amount: rt
            }, {
              name: "Beetroot",
              frequency: 1,
              amount: rt
            }];
          return fB([...fB([{
            name: "Apple",
            frequency: 1,
            amount: rt
          }, {
            name: "Bowl of Rice",
            frequency: 1,
            amount: null
          }, {
            name: "Bread",
            frequency: 1,
            amount: rt
          }, {
            name: "Cherry",
            frequency: 1,
            amount: rt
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
            amount: rt
          }, {
            name: "Plum",
            frequency: 1,
            amount: rt
          }, {
            name: "Pumpkin Pie",
            frequency: 1,
            amount: rt
          }], 2), ...fB(Bt, 1)], tt)
        }

        function cB(tt) {
          return fB([{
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
          }], tt)
        }

        function bB(tt) {
          const rt = [
              ["White Concrete", "Orange Concrete", "Magenta Concrete", "Light Blue Concrete", "Yellow Concrete", "Lime Concrete", "Pink Concrete", "Gray Concrete", "Light Gray Concrete", "Cyan Concrete", "Purple Concrete", "Blue Concrete", "Brown Concrete", "Green Concrete", "Red Concrete", "Black Concrete"],
              ["Green Glass", "White Glass", "Light Gray Glass", "Gray Glass", "Black Glass", "Brown Glass", "Red Glass", "Orange Glass", "Yellow Glass", "Lime Glass", "Cyan Glass", "Light Blue Glass", "Blue Glass", "Purple Glass", "Magenta Glass", "Pink Glass"],
              ["Patterned Green Glass", "Patterned White Glass", "Patterned Light Gray Glass", "Patterned Gray Glass", "Patterned Black Glass", "Patterned Brown Glass", "Patterned Red Glass", "Patterned Orange Glass", "Patterned Yellow Glass", "Patterned Lime Glass", "Patterned Cyan Glass", "Patterned Light Blue Glass", "Patterned Blue Glass", "Patterned Purple Glass", "Patterned Magenta Glass", "Patterned Pink Glass"],
              ["White Baked Clay", "Orange Baked Clay", "Magenta Baked Clay", "Light Blue Baked Clay", "Yellow Baked Clay", "Lime Baked Clay", "Pink Baked Clay", "Gray Baked Clay", "Light Gray Baked Clay", "Cyan Baked Clay", "Purple Baked Clay", "Blue Baked Clay", "Brown Baked Clay", "Green Baked Clay", "Red Baked Clay", "Black Baked Clay"],
              ["White Ceramic", "Orange Ceramic", "Magenta Ceramic", "Light Blue Ceramic", "Yellow Ceramic", "Lime Ceramic", "Pink Ceramic", "Gray Ceramic", "Light Gray Ceramic", "Cyan Ceramic", "Purple Ceramic", "Blue Ceramic", "Brown Ceramic", "Green Ceramic", "Red Ceramic", "Black Ceramic"],
              ["Stone Bricks", "Engraved Stone", "Mossy Stone Bricks", "Cracked Stone Bricks", "Mossy Messy Stone", "Compressed Messy Stone", "Extra Compressed Messy Stone", "Smooth Sandstone", "Engraved Sandstone", "Marked Sandstone", "Sandstone Bricks", "Smooth Red Sandstone", "Engraved Red Sandstone", "Marked Red Sandstone", "Red Sandstone Bricks", "Engraved Diorite", "Diorite Bricks", "Engraved Andesite", "Andesite Bricks", "Engraved Granite", "Granite Bricks", "Ice Bricks", "Dark Red Stone", "Dark Red Brick"],
              ["White Chalk", "Orange Chalk", "Magenta Chalk", "Light Blue Chalk", "Yellow Chalk", "Lime Chalk", "Pink Chalk", "Gray Chalk", "Light Gray Chalk", "Cyan Chalk", "Purple Chalk", "Blue Chalk", "Brown Chalk", "Green Chalk", "Red Chalk", "Black Chalk"]
            ],
            Bt = [];
          for (const Nt of rt) {
            const tt = [];
            for (const rt of Nt) tt.push({
              name: rt,
              frequency: 1,
              amount: {
                min: 10,
                max: 25
              }
            });
            Bt.push(...fB(tt, 1))
          }
          const kt = ["Super Compressed Messy Stone", "Hyper Compressed Messy Stone", "Ultra Compressed Messy Stone"],
            St = [];
          for (const Nt of kt) St.push({
            name: Nt,
            frequency: 1,
            amount: {
              min: 1,
              max: 1
            }
          });
          return [...fB(Bt, .999 * tt), ...fB(St, .001 * tt)]
        }

        function mB(tt, rt) {
          return fB([{
            name: `${tt} Pickaxe`,
            frequency: 1,
            amount: null
          }, {
            name: `${tt} Axe`,
            frequency: .9,
            amount: null
          }, {
            name: `${tt} Spade`,
            frequency: .7,
            amount: null
          }, {
            name: `${tt} Hoe`,
            frequency: .2,
            amount: null
          }], rt)
        }

        function yB(tt, rt) {
          if (rt < 0 || rt > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${rt}`);
          const Bt = [{
              name: "Arrow",
              frequency: 1 - rt,
              amount: {
                min: 15,
                max: 25
              }
            }],
            kt = ["Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Instant Damage"],
            St = [];
          for (const Nt of kt) St.push({
            name: Nt,
            frequency: 1,
            amount: {
              min: 10,
              max: 15
            }
          });
          return Bt.push(...fB(St, rt)), fB(Bt, tt)
        }

        function FB(tt, rt) {
          return fB([{
            name: `${tt} Sword`,
            frequency: .75,
            amount: null
          }, {
            name: `${tt} Bow`,
            frequency: .6,
            amount: null
          }, {
            name: `${tt} Crossbow`,
            frequency: .15,
            amount: null
          }, ...yB(1, {
            [KB.WOOD]: .05,
            [KB.STONE]: .1,
            [KB.IRON]: .3,
            [KB.GOLD]: .5,
            [KB.DIAMOND]: .7
          } [tt])], rt)
        }

        function pB(tt, rt) {
          if (tt === KB.STONE) throw new Error(`${tt} armour is not supported`);
          const Bt = [{
              name: `${tt} Helmet`,
              frequency: 1,
              amount: null
            }, {
              name: `${tt} Chestplate`,
              frequency: 1,
              amount: null
            }, {
              name: `${tt} Gauntlets`,
              frequency: 1,
              amount: null
            }, {
              name: `${tt} Leggings`,
              frequency: 1,
              amount: null
            }, {
              name: `${tt} Boots`,
              frequency: 1,
              amount: null
            }],
            kt = [...FB(tt, 1), ...fB(Bt, 1.5)];
          return fB(kt, rt)
        }
        const aB = {
          [Yt.f.COMMON]: new WB({
            enchantmentTier: "Tier 1",
            enchantmentProbability: 1,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: OB(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: jB(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: PB(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: cB(1)
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...mB(KB.WOOD, 1), ...mB(KB.STONE, 1), ...pB(KB.WOOD, 1), ...FB(KB.STONE, 1)]
            }, {
              minItems: 1,
              maxItems: 2,
              items: [ZB]
            }]
          }),
          [Yt.f.UNCOMMON]: new WB({
            enchantmentTier: "Tier 2",
            enchantmentProbability: .9,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: OB(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: jB(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: PB(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...cB(2), ...bB(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...mB(KB.STONE, 1), ...mB(KB.IRON, 1), ...FB(KB.STONE, 1), ...pB(KB.IRON, 1)]
            }, {
              minItems: 2,
              maxItems: 3,
              items: [ZB, XB]
            }]
          }),
          [Yt.f.RARE]: new WB({
            enchantmentTier: "Tier 3",
            enchantmentProbability: .75,
            itemCategories: [{
              minItems: 2,
              maxItems: 3,
              items: OB(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: jB(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: PB(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...bB(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...mB(KB.IRON, 1), ...mB(KB.GOLD, 1), ...pB(KB.IRON, 1), ...pB(KB.GOLD, 1)]
            }, {
              minItems: 2,
              maxItems: 4,
              items: [ZB, XB, QB, hB]
            }]
          }),
          [Yt.f.EPIC]: new WB({
            enchantmentTier: "Tier 4",
            enchantmentProbability: .6,
            itemCategories: [{
              minItems: 3,
              maxItems: 4,
              items: OB(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: jB(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: PB(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...bB(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...mB(KB.GOLD, 1), ...mB(KB.DIAMOND, 1), ...pB(KB.GOLD, 1), ...pB(KB.DIAMOND, 1), ...fB([{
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
              items: [QB, wB, hB]
            }]
          }),
          [Yt.f.LEGENDARY]: new WB({
            enchantmentTier: "Tier 5",
            enchantmentProbability: .5,
            itemCategories: [{
              minItems: 4,
              maxItems: 5,
              items: OB(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...bB(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...mB(KB.DIAMOND, 1), ...pB(KB.DIAMOND, 2), ...fB([{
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
              items: [QB, wB, {
                name: "Moonstone",
                frequency: 1,
                amount: {
                  min: 2,
                  max: 4
                }
              }, hB]
            }, {
              minItems: 1,
              maxItems: 1,
              items: (sB = 1, fB([{
                name: "Caught Mob Spirit_Golem Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new iB("Spirit Golem")
              }, {
                name: "Caught Mob Spirit_Wolf Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new iB("Spirit Wolf")
              }, {
                name: "Caught Mob Spirit_Bear Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new iB("Spirit Bear")
              }, {
                name: "Caught Mob Spirit_Stag Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new iB("Spirit Stag")
              }, {
                name: "Caught Mob Spirit_Gorilla Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new iB("Spirit Gorilla")
              }], sB))
            }, {
              minItems: 2,
              maxItems: 3,
              items: function(tt) {
                return fB([{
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
                }], tt)
              }(1)
            }]
          })
        };
        var sB;
        class CB {
          constructor(tt, rt, Bt, kt, St, Nt, gt) {
            this.lootChestBlockId = tt, this.seed = rt, this.x = Bt, this.y = kt, this.z = St, this.chestQuality = Nt, this.nativeLoot = gt, this.lootChestInventoryDistribution = void 0, this.lootChestInventoryDistribution = aB[Nt]
          }
          getBlockId() {
            return this.lootChestBlockId
          }
          generate() {
            var tt, rt;
            return {
              data: {
                persisted: {
                  chestStr: null !== (tt = null === (rt = this.nativeLoot) || void 0 === rt ? void 0 : rt.chest(this.x, this.y, this.z, this.chestQuality)) && void 0 !== tt ? tt : this.jsChestStr(),
                  lootQuality: this.chestQuality
                }
              },
              persisted: !0
            }
          }
          jsChestStr() {
            const tt = `${this.seed}|${this.x}|${this.y}|${this.z}`,
              rt = new Dt.g(`${tt}|lootChestIds`),
              Bt = Rt(Et, 21, (tt => Uint8Array.from({
                length: tt
              }, (() => Math.floor(256 * rt.next()))))),
              kt = this.lootChestInventoryDistribution.sample(new Dt.g(`${tt}|lootChest`), Bt);
            return (0, Yt.y)(kt)
          }
        }
        class VB {
          constructor(tt) {
            this.seed = void 0, this.vx = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.nativeLoot = void 0, this.prefabCentrePointGeneratorPerDensityPerType = void 0;
            const {
              seed: rt,
              vx: Bt,
              blockMetadata: kt,
              itemMetadata: gt,
              prefabSize: Lt,
              typeSettings: Yt
            } = tt;
            VB.BLOCK_ID_MAPPINGS || (VB.BLOCK_ID_MAPPINGS = new vt(kt)), xB || (xB = new Pt(gt)), this.seed = rt, this.vx = Bt, this.nativeLoot = nt.r ? (0, nt.R)((() => function(tt) {
              const rt = YB();
              return null === rt ? null : {
                seed: tt,
                ...rt
              }
            }(rt))) : null, this.invisibleSolidBlockId = kt["Invisible Solid"].id, this.emptySpawnerBlockId = kt["Empty Spawner Block"].id, this.chestToLootChestBlockId = new Ot.c({
              [kt.Chest.id]: kt["Loot Chest"].id,
              [kt["Chest|meta|rot2"].id]: kt["Loot Chest|meta|rot2"].id,
              [kt["Chest|meta|rot3"].id]: kt["Loot Chest|meta|rot3"].id,
              [kt["Chest|meta|rot4"].id]: kt["Loot Chest|meta|rot4"].id
            }, "number");
            const Dt = {};
            for (const St of Nt.s) Dt[St] = kt[`${St} Spawner Block`].id;
            this.mobTypeToSpawnerBlockId = Dt, this.defaultSpawnerBlockId = this.mobTypeToSpawnerBlockId[VB.DEFAULT_MOB_TYPE], this.prefabRadius = Math.ceil(Lt / 2);
            const dt = {};
            for (const Nt in Yt) {
              const tt = Number(Nt);
              dt[tt] = {};
              const {
                densitySettings: kt
              } = Yt[tt];
              for (const Nt in kt) {
                const gt = Number(Nt),
                  Lt = kt[gt];
                let Yt = null;
                if (null !== Lt) {
                  const kt = Math.ceil(400 / Lt.minDistanceBetweenPrefabs);
                  Yt = new St.c(`prefab|${tt}|${gt}`, Lt.minDistanceBetweenPrefabs, !1, !0, rt, kt, Bt, null, !0)
                }
                dt[tt][gt] = Yt
              }
            }
            this.prefabCentrePointGeneratorPerDensityPerType = dt
          }
          static isWithinPrefabClearing(tt, rt, Bt) {
            for (const kt of Bt) {
              if ((tt - kt.centreX) ** 2 + (rt - kt.centreZ) ** 2 < kt.prefab.clearingRadiusSquared) return !0
            }
            return !1
          }
          prefabRandomAt(tt, rt) {
            return new Dt.g(`${tt}|${rt}|${this.seed}|prefabGenerator`)
          }
          getLootPrefabCentres(tt, rt, Bt, kt, St) {
            const Nt = [];
            for (const gt in this.prefabCentrePointGeneratorPerDensityPerType) {
              const Lt = Number(gt),
                Yt = this.prefabCentrePointGeneratorPerDensityPerType[Lt];
              for (const gt in Yt) {
                const Dt = Number(gt),
                  dt = Yt[Dt];
                if (null === dt) continue;
                const xt = dt.gridSize;
                for (let gt = Math.floor(tt / xt); gt <= Math.floor((Bt - 1) / xt); gt++)
                  for (let Yt = Math.floor(rt / xt); Yt <= Math.floor((kt - 1) / xt); Yt++)
                    for (const [xt, nt] of dt.getCell(gt, Yt).points) {
                      if (xt < tt || xt >= Bt || nt < rt || nt >= kt) continue;
                      const gt = St.generate(xt, nt)[0].biome.getRandomPrefab(this.prefabRandomAt(xt, nt), Lt, Dt);
                      null !== gt && gt.chestLocations.length > 0 && Nt.push({
                        x: xt,
                        z: nt,
                        prefab: gt
                      })
                    }
              }
            }
            return Nt
          }
          getPrefabsForChunk(tt, rt, Bt, kt, St, gt, Lt) {
            const Yt = [],
              Dt = this.vx >> 1,
              dt = tt - this.prefabRadius,
              xt = tt + this.vx + this.prefabRadius,
              nt = rt - this.prefabRadius,
              Ut = rt + this.vx + this.prefabRadius;
            for (const Mt in this.prefabCentrePointGeneratorPerDensityPerType) {
              const it = Number(Mt),
                Wt = this.prefabCentrePointGeneratorPerDensityPerType[it];
              for (const Mt in Wt) {
                const ft = Number(Mt),
                  Kt = Wt[ft];
                if (null === Kt) continue;
                if (it === Nt.q.SURFACE && ft === Nt.m.VERY_HIGH && !Lt.regionMayHaveVeryHighSurfacePrefabs(dt, nt, xt, Ut)) continue;
                const Zt = Kt.getPointsAroundPoint(tt + Dt, rt + Dt);
                for (const tt of Zt) {
                  const rt = tt[0],
                    Lt = tt[1];
                  if (rt < dt || rt >= xt || Lt < nt || Lt >= Ut) continue;
                  const Dt = kt.biome(rt, Lt),
                    Mt = this.prefabRandomAt(rt, Lt),
                    Wt = Dt.getRandomPrefab(Mt, it, ft);
                  if (null === Wt) continue;
                  if (it === Nt.q.SURFACE && !Dt.canPlaceSurfacePrefab(rt, Lt)) continue;
                  const Kt = Wt.transformationsEnabled ? DB.sample(Mt) : 0,
                    Zt = !!Wt.transformationsEnabled && dB.sample(Mt),
                    Xt = JB(Wt, rt, Lt, Kt, Zt),
                    {
                      anchorY: Qt,
                      isOnSolidGround: wt
                    } = this.getPrefabGroundingInfo(Xt, Mt, Bt, St, gt);
                  if (!wt) continue;
                  if (it === Nt.q.SURFACE && null !== Dt.maxSurfacePrefabRelief) {
                    const tt = Xt.shouldSwapXZ ? Wt.dimensionZ : Wt.dimensionX,
                      kt = Xt.shouldSwapXZ ? Wt.dimensionX : Wt.dimensionZ;
                    if (VB.footprintRelief(rt, Lt, tt, kt, Bt) > Dt.maxSurfacePrefabRelief) continue
                  }
                  const ht = Math.ceil(Math.sqrt(Wt.dimensionX * Wt.dimensionX + Wt.dimensionZ * Wt.dimensionZ) / 2);
                  if (!Dt.allowsPrefab(rt, Lt, ht, Qt, Qt + Wt.dimensionY - 1)) continue;
                  const Ot = [];
                  for (const tt of Wt.chestLocations) Ot.push(tt.qualityDistribution.sample(Mt));
                  const jt = [];
                  for (const tt of Wt.spawnerBlockLocations) jt.push(tt.mobTypeDistribution.sample(Mt));
                  Yt.push(this.prefabAtPoint(Xt, Kt, Zt, Qt, Ot, jt))
                }
              }
            }
            return Yt
          }
          prefabAtPoint(tt, rt, Bt, kt, St, Nt) {
            const gt = tt.prefab,
              Lt = new jt.e;
            for (let dt = 0; dt < gt.chestLocations.length; dt++) {
              const rt = gt.chestLocations[dt],
                Bt = qB(tt, rt.localX, rt.localZ),
                Nt = zB(tt, rt.localX, rt.localZ),
                Yt = kt + rt.localY;
              Lt.set(Bt, Yt, Nt, St[dt])
            }
            const Yt = new jt.e;
            for (let dt = 0; dt < gt.spawnerBlockLocations.length; dt++) {
              const rt = gt.spawnerBlockLocations[dt],
                Bt = qB(tt, rt.localX, rt.localZ),
                St = zB(tt, rt.localX, rt.localZ),
                Lt = kt + rt.localY,
                Dt = this.mobTypeToSpawnerBlockId[Nt[dt]];
              Yt.set(Bt, Lt, St, Dt)
            }
            let Dt = null;
            return (0 !== rt || Bt) && (Dt = VB.BLOCK_ID_MAPPINGS.getBlockIdMapping(rt, Bt)), {
              ...tt,
              anchorY: kt,
              chestLocationToQuality: Lt,
              spawnerBlockLocationToBlockId: Yt,
              blockIdMapping: Dt,
              decodedPrefabSchematic: this.getDecodedPrefabSchematic(gt),
              worldBox: AB(tt, kt)
            }
          }
          static footprintRelief(tt, rt, Bt, kt, St) {
            let gt = 1 / 0,
              Lt = -1 / 0;
            const Yt = Bt >> 1,
              Dt = kt >> 1;
            for (let dt = -Yt; dt <= Yt; dt += Math.max(1, Yt))
              for (let Bt = -Dt; Bt <= Dt; Bt += Math.max(1, Dt)) {
                const kt = St.getOrGenerate(tt + dt, rt + Bt, Nt.h.GroundHeight);
                gt = Math.min(gt, kt), Lt = Math.max(Lt, kt)
              }
            return Lt - gt
          }
          getPrefabGroundingInfo(tt, rt, Bt, kt, St) {
            const Nt = tt.prefab,
              gt = tt.centreX,
              Lt = tt.centreZ,
              Yt = [];
            if ("centre" === Nt.groundingPoints) Yt.push([gt, Lt]);
            else
              for (const xt of Nt.groundingPoints) {
                const rt = qB(tt, xt.localX, xt.localZ),
                  Bt = zB(tt, xt.localX, xt.localZ);
                Yt.push([rt, Bt])
              }
            let Dt;
            const dt = Nt.undergroundYInterval;
            if (null !== dt) {
              const {
                kr: tt,
                Sr: Bt
              } = dt;
              Dt = this.getCaveGroundingInfoFromGroundingPoints(Yt, Nt.groundingRadius, rt, tt, Bt, kt)
            } else Dt = this.getSurfaceGroundingInfoFromGroundingPoints(Yt, Nt.groundingRadius, Bt, kt, St);
            return Dt.anchorY += Nt.yOffset, Dt
          }
          getSurfaceGroundingInfoFromGroundingPoints(tt, rt, Bt, kt, St) {
            let Lt = 1e4;
            for (const Yt of tt) {
              const tt = Yt[0],
                Dt = Yt[1];
              for (let Yt = tt - rt; Yt < tt + rt; Yt++)
                for (let tt = Dt - rt; tt < Dt + rt; tt++) {
                  if (Bt.getOrGenerate(Yt, tt, Nt.h.WaterHeight) !== gt.j) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  const rt = Bt.getOrGenerate(Yt, tt, Nt.h.GroundHeight);
                  if (Kt.isInCave(Yt, rt, tt, kt)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  if (tr.b.isNearFixedPointPrefab(Yt, tt, St)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  Lt = Math.min(Lt, rt)
                }
            }
            return {
              anchorY: Lt,
              isOnSolidGround: !0
            }
          }
          getCaveGroundingInfoFromGroundingPoints(tt, rt, Bt, kt, St, Nt) {
            const gt = [];
            for (const Yt of tt) {
              const tt = Yt[0],
                Bt = Yt[1];
              for (let kt = tt - rt; kt < tt + rt; kt++)
                for (let tt = Bt - rt; tt < Bt + rt; tt++) Pr(kt, tt, Nt, !1, gt)
            }

            function Lt(tt, rt) {
              return Math.floor(Bt.next() * (rt - tt + 1)) + tt
            }
            if (0 === gt.length) return {
              anchorY: Lt(kt, St),
              isOnSolidGround: !0
            };
            if (function(tt, rt, Bt) {
                for (let kt = 0; kt < tt.length; kt++) {
                  const St = tt[kt];
                  (St.floorY < rt || St.floorY > Bt) && (tt.splice(kt, 1), kt--)
                }
              }(gt, kt, St), 0 === gt.length) return {
              anchorY: -1e4,
              isOnSolidGround: !1
            };
            return {
              anchorY: gt[Lt(0, gt.length - 1)].floorY,
              isOnSolidGround: !0
            }
          }
          getBlockFromPrefabAtPoint(tt, rt, Bt, kt, St) {
            var Nt, gt;
            let Lt = this.getPrefabBlock(tt, rt, Bt, kt);
            if (0 === Lt) return Lt;
            var Yt;
            if (Lt === this.emptySpawnerBlockId && (Lt = null !== (Yt = kt.spawnerBlockLocationToBlockId.get(tt, rt, Bt)) && void 0 !== Yt ? Yt : this.defaultSpawnerBlockId), Lt < 0) return Lt;
            if (Lt = null !== (Nt = null === (gt = kt.blockIdMapping) || void 0 === gt ? void 0 : gt[Lt]) && void 0 !== Nt ? Nt : Lt, void 0 !== this.chestToLootChestBlockId.reverseGet(Lt)) {
              var Dt;
              const Nt = null !== (Dt = kt.chestLocationToQuality.get(tt, rt, Bt)) && void 0 !== Dt ? Dt : VB.DEFAULT_CHEST_QUALITY,
                gt = new CB(Lt, this.seed, tt, rt, Bt, Nt, this.nativeLoot);
              St.set(tt, rt, Bt, gt)
            }
            return Lt
          }
          getPrefabBlock(tt, rt, Bt, kt) {
            const St = kt.prefab,
              Nt = rt - kt.anchorY;
            if (Nt < 0 || Nt >= St.dimensionY) return 0;
            const gt = function(tt, rt, Bt) {
                if (tt.shouldSwapXZ) return uB(tt, Bt);
                return TB(tt, rt)
              }(kt, tt, Bt),
              Lt = function(tt, rt, Bt) {
                if (tt.shouldSwapXZ) return TB(tt, rt);
                return uB(tt, Bt)
              }(kt, tt, Bt);
            return gt < 0 || gt >= St.dimensionX || Lt < 0 || Lt >= St.dimensionZ ? 0 : kt.decodedPrefabSchematic.get(gt, Nt, Lt)
          }
          getDecodedPrefabSchematic(tt) {
            const rt = VB.DECODED_PREFAB_SCHEMATIC_CACHE.get(tt.schematic);
            if (void 0 !== rt) return rt;
            const {
              dimensionX: Bt,
              dimensionY: kt,
              dimensionZ: St
            } = tt, Nt = Gt()(new Int32Array(Bt * kt * St), [Bt, kt, St]), gt = new jt.e;
            for (const Lt of tt.chestLocations) gt.set(Lt.localX, Lt.localY, Lt.localZ, !0);
            const Dt = new jt.e;
            for (const Lt of tt.spawnerBlockLocations) Dt.set(Lt.localX, Lt.localY, Lt.localZ, !0);
            for (let dt = 0; dt < Bt; dt += Yt.w)
              for (let rt = 0; rt < kt; rt += Yt.w)
                for (let xt = 0; xt < St; xt += Yt.w) {
                  const nt = Gt()(new Uint16Array(Yt.w * Yt.w * Yt.w), [Yt.w, Yt.w, Yt.w]),
                    Ut = tt.schematic.getRLEChunk((0, Yt.M)(dt), (0, Yt.M)(rt), (0, Yt.M)(xt));
                  Lt.decode(Ut, nt.data);
                  const Mt = Math.min(Yt.w, Bt - dt),
                    it = Math.min(Yt.w, kt - rt),
                    Wt = Math.min(Yt.w, St - xt);
                  for (let Bt = 0; Bt < Mt; Bt++)
                    for (let kt = 0; kt < it; kt++)
                      for (let St = 0; St < Wt; St++) {
                        let Lt = nt.get(Bt, kt, St);
                        const Yt = dt + Bt,
                          Ut = rt + kt,
                          Mt = xt + St;
                        if (this.invisibleSolidBlockId === Lt) Lt = nB.GUARANTEED_AIR;
                        else if (this.emptySpawnerBlockId === Lt) Dt.get(Yt, Ut, Mt) || console.error(`Empty spawner block found in prefab ${tt.schematic.name} at (${Yt}, ${Ut}, ${Mt}) with no mob type specified. Defaulting to "${VB.DEFAULT_MOB_TYPE}" mob type.`);
                        else {
                          const rt = this.chestToLootChestBlockId.get(Lt);
                          void 0 !== rt && (gt.get(Yt, Ut, Mt) || console.error(`Chest found in prefab ${tt.schematic.name} at (${Yt}, ${Ut}, ${Mt}) with no quality specified. Defaulting to "${VB.DEFAULT_CHEST_QUALITY}" quality.`), Lt = rt)
                        }
                        Nt.set(Yt, Ut, Mt, Lt)
                      }
                }
            return VB.DECODED_PREFAB_SCHEMATIC_CACHE.set(tt.schematic, Nt), Nt
          }
        }

        function TB(tt, rt) {
          let Bt = rt - tt.anchorX;
          return null !== tt.xRotationOffset && (Bt = tt.xRotationOffset - Bt), Bt
        }

        function uB(tt, rt) {
          let Bt = rt - tt.anchorZ;
          return null !== tt.zRotationOffset && (Bt = tt.zRotationOffset - Bt), Bt
        }

        function JB(tt, rt, Bt, kt, St) {
          let Nt = null,
            gt = null,
            Lt = St;
          switch (kt) {
            case 0:
              break;
            case 90:
              Nt = tt.dimensionX - 1, Lt = !Lt;
              break;
            case 180:
              Nt = tt.dimensionX - 1, gt = tt.dimensionZ - 1;
              break;
            case 270:
              gt = tt.dimensionZ - 1, Lt = !Lt;
              break;
            default:
              console.error(`Invalid prefab rotation: ${kt}`)
          }
          return {
            centreX: rt,
            centreZ: Bt,
            anchorX: rt - (tt.dimensionX >> 1),
            anchorZ: Bt - (tt.dimensionZ >> 1),
            prefab: tt,
            xRotationOffset: Nt,
            zRotationOffset: gt,
            shouldSwapXZ: Lt
          }
        }

        function AB(tt, rt) {
          const {
            prefab: Bt
          } = tt, kt = Bt.dimensionX - 1, St = Bt.dimensionZ - 1, Nt = qB(tt, 0, 0), gt = qB(tt, kt, St), Lt = zB(tt, 0, 0), Yt = zB(tt, kt, St);
          return {
            minX: Math.min(Nt, gt),
            maxX: Math.max(Nt, gt),
            kr: rt,
            Sr: rt + Bt.dimensionY - 1,
            minZ: Math.min(Lt, Yt),
            maxZ: Math.max(Lt, Yt)
          }
        }

        function qB(tt, rt, Bt) {
          return function(tt, rt) {
            null !== tt.xRotationOffset && (rt = tt.xRotationOffset - rt);
            return rt + tt.anchorX
          }(tt, tt.shouldSwapXZ ? Bt : rt)
        }

        function zB(tt, rt, Bt) {
          return function(tt, rt) {
            null !== tt.zRotationOffset && (rt = tt.zRotationOffset - rt);
            return rt + tt.anchorZ
          }(tt, tt.shouldSwapXZ ? rt : Bt)
        }
        VB.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, VB.BLOCK_ID_MAPPINGS = void 0, VB.DEFAULT_MOB_TYPE = "Draugr Zombie", VB.DEFAULT_CHEST_QUALITY = Yt.f.COMMON;
        var lB = function(tt) {
            return tt[tt.STANDARD = 0] = "STANDARD", tt[tt.FRILLED = 1] = "FRILLED", tt[tt.TALL = 2] = "TALL", tt[tt.FLAT = 3] = "FLAT", tt[tt.DROOPY = 4] = "DROOPY", tt
          }(lB || {}),
          oB = function(tt) {
            return tt[tt.TOP = 0] = "TOP", tt[tt.UPPER_MIDDLE = 1] = "UPPER_MIDDLE", tt[tt.MIDDLE = 2] = "MIDDLE", tt[tt.LOWER_MIDDLE = 3] = "LOWER_MIDDLE", tt[tt.BOTTOM = 4] = "BOTTOM", tt
          }(oB || {}),
          eB = function(tt) {
            return tt[tt.CIRCLE = 0] = "CIRCLE", tt[tt.DIAMOND = 1] = "DIAMOND", tt
          }(eB || {}),
          HB = function(tt) {
            return tt[tt.ALWAYS = 0] = "ALWAYS", tt[tt.SOMETIMES = 1] = "SOMETIMES", tt[tt.NEVER = 2] = "NEVER", tt
          }(HB || {});
        class vB {
          static initCanopyGenerationSchemaByShape(tt, rt, Bt, kt) {
            return this.initCanopyGenerationSchemaByFunction(Bt, ((Bt, St) => {
              const Nt = kt === eB.CIRCLE ? Math.sqrt(Bt * Bt + St * St) : Math.max(Math.abs(Bt - St), Math.abs(Bt + St));
              return Nt < tt ? HB.ALWAYS : Nt < rt ? HB.SOMETIMES : HB.NEVER
            }))
          }
          static initCanopyGenerationSchemaByFunction(tt, rt) {
            const Bt = new kt.e(2 * tt + 1, [-tt, -tt]);
            for (let kt = -tt; kt <= tt; kt++)
              for (let St = -tt; St <= tt; St++) {
                const tt = rt(kt, St);
                Bt.set(kt, St, tt)
              }
            return Bt
          }
          constructor(tt, rt, Bt, kt, Nt) {
            this.vx = Bt, this.seed = kt, this.blockMetadata = Nt, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
            const gt = 1 / 30;
            if (this.treeInfos = {
                [Yt.t.Maple]: {
                  trunkBlockId: Nt["Maple Log"].id,
                  trunkBaseId: Nt["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: Nt["Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Nt["Fruity Maple Leaves"].id,
                  canopyType: lB.STANDARD,
                  vineProbability: gt
                },
                [Yt.t.Pine]: {
                  trunkBlockId: Nt["Pine Log"].id,
                  trunkBaseId: Nt["Pine Log|TreeBase|Pine"].id,
                  canopyLeavesId: Nt["Pine Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Nt["Pine Cone Leaves"].id,
                  canopyType: lB.FRILLED,
                  vineProbability: 0,
                  minHeight: 5,
                  maxHeight: 7
                },
                [Yt.t.Plum]: {
                  trunkBlockId: Nt["Plum Log"].id,
                  trunkBaseId: Nt["Plum Log|TreeBase|Plum"].id,
                  canopyLeavesId: Nt["Plum Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Nt["Fruity Plum Leaves"].id,
                  canopyType: lB.STANDARD,
                  vineProbability: gt
                },
                [Yt.t.Cedar]: {
                  trunkBlockId: Nt["Cedar Log"].id,
                  trunkBaseId: Nt["Cedar Log|TreeBase|Cedar"].id,
                  canopyLeavesId: Nt["Cedar Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: lB.STANDARD,
                  vineProbability: gt
                },
                [Yt.t.Aspen]: {
                  trunkBlockId: Nt["Aspen Log"].id,
                  trunkBaseId: Nt["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: Nt["Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: lB.FRILLED,
                  vineProbability: gt,
                  minHeight: 5,
                  maxHeight: 6
                },
                [Yt.t.Jungle]: {
                  trunkBlockId: Nt["Jungle Log"].id,
                  trunkBaseId: Nt["Jungle Log|TreeBase|Jungle"].id,
                  canopyLeavesId: Nt["Jungle Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: lB.FLAT,
                  vineProbability: .5,
                  minHeight: 2,
                  maxHeight: 7
                },
                [Yt.t.Palm]: {
                  trunkBlockId: Nt["Palm Log"].id,
                  trunkBaseId: Nt["Palm Log|TreeBase|Palm"].id,
                  canopyLeavesId: Nt["Palm Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Nt["Fruity Palm Leaves"].id,
                  canopyType: lB.DROOPY,
                  vineProbability: 1 / 3,
                  minHeight: 4,
                  maxHeight: 6
                },
                [Yt.t.AutumnMaple]: {
                  trunkBlockId: Nt["Maple Log"].id,
                  trunkBaseId: Nt["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: Nt["Autumn Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: lB.STANDARD,
                  vineProbability: gt
                },
                [Yt.t.Pear]: {
                  trunkBlockId: Nt["Pear Log"].id,
                  trunkBaseId: Nt["Pear Log|TreeBase|Pear"].id,
                  canopyLeavesId: Nt["Pear Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Nt["Fruity Pear Leaves"].id,
                  canopyType: lB.TALL,
                  vineProbability: gt,
                  minHeight: 3,
                  maxHeight: 5
                },
                [Yt.t.Cherry]: {
                  trunkBlockId: Nt["Cherry Log"].id,
                  trunkBaseId: Nt["Cherry Log|TreeBase|Cherry"].id,
                  canopyLeavesId: Nt["Cherry Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Nt["Fruity Cherry Leaves"].id,
                  canopyType: lB.DROOPY,
                  vineProbability: 0,
                  minHeight: 4,
                  maxHeight: 6
                },
                [Yt.t.Spectral]: {
                  trunkBlockId: Nt["Spectral Log"].id,
                  trunkBaseId: Nt["Spectral Log|TreeBase|Spectral"].id,
                  canopyLeavesId: Nt["Spectral Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: lB.STANDARD,
                  vineProbability: 0
                },
                [Yt.t.Mango]: {
                  trunkBlockId: Nt["Mango Log"].id,
                  trunkBaseId: Nt["Mango Log|TreeBase|Mango"].id,
                  canopyLeavesId: Nt["Mango Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Nt["Fruity Mango Leaves"].id,
                  canopyType: lB.TALL,
                  vineProbability: .2,
                  minHeight: 3,
                  maxHeight: 6
                },
                [Yt.t.AutumnAspen]: {
                  trunkBlockId: Nt["Aspen Log"].id,
                  trunkBaseId: Nt["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: Nt["Autumn Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: lB.FRILLED,
                  vineProbability: gt,
                  minHeight: 5,
                  maxHeight: 6
                },
                [Yt.t.Dead]: {
                  trunkBlockId: Nt["Barkless Maple Log"].id,
                  trunkBaseId: Nt["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: lB.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 7
                },
                [Yt.t.FallenLog]: {
                  trunkBlockId: Nt["Barkless Maple Log"].id,
                  trunkBaseId: Nt["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: lB.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 6
                }
              }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((tt => Nt[tt].id)), this.maxTreeRadius = tt.maxTreeRadius, this.vx <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk size");
            if (this.vx <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
            this.canopyInfos = {
              [lB.STANDARD]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [oB.TOP]: vB.initCanopyGenerationSchemaByShape(.2, 1.1, 2, eB.CIRCLE),
                  [oB.UPPER_MIDDLE]: null,
                  [oB.MIDDLE]: vB.initCanopyGenerationSchemaByShape(1.2, 1.7, 2, eB.CIRCLE),
                  [oB.LOWER_MIDDLE]: null,
                  [oB.BOTTOM]: vB.initCanopyGenerationSchemaByShape(2.8, 3, 2, eB.CIRCLE)
                }
              },
              [lB.FRILLED]: {
                canopyBottomOffset: -3,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [oB.TOP]: vB.initCanopyGenerationSchemaByShape(.1, .1, 2, eB.CIRCLE),
                  [oB.UPPER_MIDDLE]: vB.initCanopyGenerationSchemaByShape(2, 2, 2, eB.DIAMOND),
                  [oB.MIDDLE]: null,
                  [oB.LOWER_MIDDLE]: vB.initCanopyGenerationSchemaByShape(3, 3, 2, eB.DIAMOND),
                  [oB.BOTTOM]: vB.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, eB.CIRCLE)
                }
              },
              [lB.TALL]: {
                canopyBottomOffset: -1,
                canopyTopOffset: 2,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [oB.TOP]: vB.initCanopyGenerationSchemaByShape(.8, 2, 2, eB.DIAMOND),
                  [oB.UPPER_MIDDLE]: vB.initCanopyGenerationSchemaByShape(1.7, 1.7, 2, eB.CIRCLE),
                  [oB.MIDDLE]: null,
                  [oB.LOWER_MIDDLE]: vB.initCanopyGenerationSchemaByShape(1.7, 2.2, 2, eB.CIRCLE),
                  [oB.BOTTOM]: vB.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, eB.CIRCLE)
                }
              },
              [lB.FLAT]: {
                canopyBottomOffset: 0,
                canopyTopOffset: 1,
                radius: 3,
                canopyLevelToGenerationSchema: {
                  [oB.TOP]: vB.initCanopyGenerationSchemaByShape(2.2, 2.5, 3, eB.CIRCLE),
                  [oB.UPPER_MIDDLE]: vB.initCanopyGenerationSchemaByFunction(3, ((tt, rt) => {
                    if (Math.sqrt(tt * tt + rt * rt) > 3.2) return HB.NEVER;
                    const Bt = Math.abs(tt),
                      kt = Math.abs(rt);
                    return 1 === Bt && 3 === kt || 3 === Bt && 1 === kt ? HB.SOMETIMES : HB.ALWAYS
                  })),
                  [oB.MIDDLE]: null,
                  [oB.LOWER_MIDDLE]: null,
                  [oB.BOTTOM]: null
                }
              },
              [lB.DROOPY]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [oB.TOP]: vB.initCanopyGenerationSchemaByShape(2, 2, 2, eB.CIRCLE),
                  [oB.UPPER_MIDDLE]: vB.initCanopyGenerationSchemaByShape(2.2, 2.8, 2, eB.CIRCLE),
                  [oB.MIDDLE]: null,
                  [oB.LOWER_MIDDLE]: vB.initCanopyGenerationSchemaByFunction(2, ((tt, rt) => 2 === Math.abs(tt) && 2 === Math.abs(rt) ? HB.SOMETIMES : HB.ALWAYS)),
                  [oB.BOTTOM]: vB.initCanopyGenerationSchemaByFunction(2, ((tt, rt) => {
                    const Bt = Math.abs(tt),
                      kt = Math.abs(rt);
                    return 2 === Bt && 2 === kt || 0 === Bt && 1 === kt || 1 === Bt && 0 === kt ? HB.ALWAYS : HB.NEVER
                  }))
                }
              }
            };
            for (const St in this.canopyInfos) {
              const tt = this.canopyInfos[St];
              if (tt.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${tt.radius} for canopy type "${St}" is larger than tree radius ${this.maxTreeRadius}`)
            }
            let Lt = 1e5,
              Dt = 0;
            for (const St of tt.biomeSelector.Pr) St.biome.treeMinDist && (Lt = Math.min(Lt, St.biome.treeMinDist), Dt = Math.max(Dt, St.biome.treeMinDist));
            this.treePointGen = new St.c("tree", 6, !0, !1, kt, 300, Bt, {
              func: tt => rt.getBiome(tt[0], tt[1]).biome.treeMinDist || Dt,
              min: Lt,
              max: Dt
            }, !1, 2)
          }
          getTreesForChunk(tt, rt, Bt, kt, St, Lt, dt) {
            const xt = [];
            for (let nt = tt - this.maxTreeRadius; nt < tt + this.vx + this.maxTreeRadius; nt++)
              for (let tt = rt - this.maxTreeRadius; tt < rt + this.vx + this.maxTreeRadius; tt++) {
                if (!this.treePointGen.isPoint(nt, tt)) continue;
                const rt = kt.biome(nt, tt);
                if (null !== rt.treeMinDist) {
                  if (rt.getTotalTreeChance() <= 0 && console.error("Biome", rt, "has 0 total tree chance"), Bt.getOrGenerate(nt, tt, Nt.h.WaterHeight) !== gt.j) continue;
                  const kt = Bt.getOrGenerate(nt, tt, Nt.h.GroundHeight);
                  if (Kt.isInCave(nt, kt, tt, St)) continue;
                  if (VB.isWithinPrefabClearing(nt, tt, Lt)) continue;
                  if (tr.b.isNearFixedPointPrefab(nt, tt, dt)) continue;
                  const Ut = new Dt.g(`${nt}${tt}${this.seed}treeHeight`),
                    Mt = vB.getTreeTypeFromBiome(rt, Ut);
                  let {
                    height: it,
                    vineDir: Wt
                  } = this.getRandTreeInfo(Ut, Mt);
                  if (Mt === Yt.t.FallenLog) {
                    Wt = Ut.next() < .5 ? 0 : 1;
                    for (let rt = -1; rt < it - 1; rt++) {
                      if (Bt.getOrGenerate(0 === Wt ? nt + rt : nt, 0 === Wt ? tt : tt + rt, Nt.h.GroundHeight) !== kt) {
                        it = 1;
                        break
                      }
                    }
                  }
                  xt.push({
                    treeX: nt,
                    treeZ: tt,
                    trunkBase: kt + 1,
                    height: it,
                    vineDir: Wt,
                    treeType: Mt
                  })
                }
              }
            return xt
          }
          getRandTreeInfo(tt, rt) {
            var Bt, kt;
            const St = this.treeInfos[rt],
              Nt = null !== (Bt = St.minHeight) && void 0 !== Bt ? Bt : this.minTreeHeight,
              gt = null !== (kt = St.maxHeight) && void 0 !== kt ? kt : this.maxTreeHeight;
            return {
              height: Math.floor(tt.next() * (gt - Nt)) + Nt,
              vineDir: tt.next() < St.vineProbability ? Math.floor(4 * tt.next()) : -1
            }
          }
          static getTreeTypeFromBiome(tt, rt) {
            const Bt = Math.floor(rt.next() * tt.getTotalTreeChance());
            let kt = 0,
              St = 0;
            for (; kt <= Bt;) kt += tt.treeChances[St].chance, St++;
            return tt.treeChances[St - 1].treeType
          }
          addTreesToChunk(tt, rt, Bt, kt, St) {
            for (const Nt of St) {
              const St = new Dt.g(`${Nt.treeX}|${Nt.treeZ}|${Nt.trunkBase}|tree`);
              if (Nt.treeType === Yt.t.Dead || Nt.treeType === Yt.t.FallenLog) {
                this.addDeadTreeToChunk(tt, rt, Bt, kt, Nt, St);
                continue
              }
              const gt = this.addTreeCanopyToChunk(tt, rt, Bt, kt, Nt, St);
              this.addTreeTrunkToChunk(tt, rt, Bt, kt, Nt, gt)
            }
          }
          addDeadTreeToChunk(tt, rt, Bt, kt, St, Nt) {
            const gt = this.deadWoodIds[Math.floor(Nt.next() * this.deadWoodIds.length)],
              {
                treeX: Lt,
                treeZ: Dt,
                trunkBase: dt,
                height: xt
              } = St,
              nt = (St, Nt, Lt) => {
                St >= rt && St < rt + this.vx && Nt >= Bt && Nt < Bt + this.vx && Lt >= kt && Lt < kt + this.vx && tt.set(St - rt, Nt - Bt, Lt - kt, gt)
              };
            if (St.treeType === Yt.t.FallenLog) {
              if (xt <= 1) return void nt(Lt, dt, Dt);
              for (let tt = -1; tt < xt - 1; tt++) nt(0 === St.vineDir ? Lt + tt : Lt, dt, 0 === St.vineDir ? Dt : Dt + tt);
              return
            }
            for (let Yt = dt; Yt < dt + xt; Yt++) nt(Lt, Yt, Dt);
            const Ut = xt <= 3 ? 1 : 1 + Math.floor(3 * Nt.next()),
              Mt = dt + (xt >> 1);
            for (let Yt = 0; Yt < Ut; Yt++) {
              const tt = Mt + Math.floor(Nt.next() * (dt + xt - Mt)),
                rt = Math.floor(4 * Nt.next()),
                Bt = 0 === rt ? 1 : 1 === rt ? -1 : 0,
                kt = 2 === rt ? 1 : 3 === rt ? -1 : 0;
              nt(Lt + Bt, tt, Dt + kt), Nt.next() < .5 && nt(Lt + 2 * Bt, tt + (Nt.next() < .6 ? 1 : 0), Dt + 2 * kt)
            }
            Nt.next() < .35 && nt(Lt, dt + xt, Dt)
          }
          addTreeCanopyToChunk(tt, rt, Bt, kt, St, Nt) {
            const gt = St.treeX,
              Lt = St.treeZ,
              Yt = St.trunkBase,
              Dt = Yt + St.height - 1,
              dt = this.treeInfos[St.treeType],
              xt = this.canopyInfos[dt.canopyType],
              nt = Yt + St.height + xt.canopyBottomOffset,
              Ut = Yt + St.height + xt.canopyTopOffset,
              Mt = Math.max(nt, Bt),
              it = Math.min(Ut, Bt + this.vx - 1);
            if (it < Mt) return nt;
            const Wt = Math.max(gt - xt.radius, rt),
              ft = Math.min(gt + xt.radius, rt + this.vx - 1);
            if (Wt > ft) return nt;
            const Kt = Math.max(Lt - xt.radius, kt),
              Zt = Math.min(Lt + xt.radius, kt + this.vx - 1);
            if (Kt > Zt) return nt;
            const Xt = dt.canopyLeavesId,
              Qt = dt.canopyLeavesWithDropId;
            return dt.canopyType === lB.FRILLED ? this.addFrilledCanopyToChunk(tt, rt, Bt, kt, gt, Lt, Wt, ft, Kt, Zt, Dt, Xt, Qt, Mt, it, Ut, xt.canopyLevelToGenerationSchema, Nt) : dt.canopyType === lB.TALL || dt.canopyType === lB.DROOPY ? this.addTallOrDroopyCanopyToChunk(tt, rt, Bt, kt, gt, Lt, Wt, ft, Kt, Zt, Dt, Xt, Qt, Mt, it, Ut, xt.canopyLevelToGenerationSchema, Nt) : dt.canopyType === lB.FLAT ? this.addFlatCanopyToChunk(tt, rt, Bt, kt, gt, Lt, Wt, ft, Kt, Zt, Dt, Xt, Qt, Mt, it, Ut, xt.canopyLevelToGenerationSchema, Nt) : this.addStandardCanopyToChunk(tt, rt, Bt, kt, gt, Lt, Wt, ft, Kt, Zt, Dt, Xt, Qt, Mt, it, Ut, xt.canopyLevelToGenerationSchema, Nt), nt
          }
          addStandardCanopyToChunk(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt, xt, nt, Ut, Mt, it, Wt, ft) {
            for (let Kt = gt; Kt <= Lt; Kt++) {
              const gt = Kt - St;
              for (let St = Ut; St <= Mt; St++) {
                let Lt;
                Lt = St === it ? oB.TOP : St === it - 1 ? oB.MIDDLE : oB.BOTTOM;
                const Ut = Wt[Lt];
                for (let Mt = Yt; Mt <= Dt; Mt++) {
                  const Lt = Mt - Nt;
                  this.applyCanopyGenerationSchema(tt, rt, Bt, kt, Kt, St, Mt, dt, xt, nt, gt, Lt, Ut, ft)
                }
              }
            }
          }
          addFrilledCanopyToChunk(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt, xt, nt, Ut, Mt, it, Wt, ft) {
            const Kt = ft.next() < .7;
            for (let Zt = gt; Zt <= Lt; Zt++) {
              const gt = Zt - St;
              for (let St = Ut; St <= Mt; St++) {
                const Lt = it - St;
                let Ut;
                if (0 === Lt) Ut = oB.TOP;
                else if (2 === Lt) {
                  if (!Kt) continue;
                  Ut = oB.LOWER_MIDDLE
                } else Ut = 4 === Lt ? oB.BOTTOM : oB.UPPER_MIDDLE;
                const Mt = Wt[Ut];
                for (let it = Yt; it <= Dt; it++) {
                  const Lt = it - Nt;
                  this.applyCanopyGenerationSchema(tt, rt, Bt, kt, Zt, St, it, dt, xt, nt, gt, Lt, Mt, ft)
                }
              }
            }
          }
          addTallOrDroopyCanopyToChunk(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt, xt, nt, Ut, Mt, it, Wt, ft) {
            for (let Kt = gt; Kt <= Lt; Kt++) {
              const gt = Kt - St;
              for (let St = Ut; St <= Mt; St++) {
                let Lt;
                Lt = St === it ? oB.TOP : St === it - 1 ? oB.UPPER_MIDDLE : St === it - 2 ? oB.LOWER_MIDDLE : oB.BOTTOM;
                const Ut = Wt[Lt];
                for (let Mt = Yt; Mt <= Dt; Mt++) {
                  const Lt = Mt - Nt;
                  this.applyCanopyGenerationSchema(tt, rt, Bt, kt, Kt, St, Mt, dt, xt, nt, gt, Lt, Ut, ft)
                }
              }
            }
          }
          addFlatCanopyToChunk(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt, xt, nt, Ut, Mt, it, Wt, ft) {
            for (let Kt = gt; Kt <= Lt; Kt++) {
              const gt = Kt - St;
              for (let St = Ut; St <= Mt; St++) {
                let Lt;
                St === it ? Lt = oB.TOP : St === it - 1 && (Lt = oB.UPPER_MIDDLE);
                const Ut = Wt[Lt];
                for (let Mt = Yt; Mt <= Dt; Mt++) {
                  const Lt = Mt - Nt;
                  this.applyCanopyGenerationSchema(tt, rt, Bt, kt, Kt, St, Mt, dt, xt, nt, gt, Lt, Ut, ft)
                }
              }
            }
          }
          applyCanopyGenerationSchema(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt, xt, nt, Ut) {
            if (Nt <= Lt && 0 === dt && 0 === xt) return;
            let Mt;
            const it = nt.get(dt, xt);
            if (it === HB.ALWAYS) Mt = Yt;
            else {
              if (it === HB.NEVER) return;
              if (it !== HB.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${it}`);
              if (!(Ut.next() < .8)) return;
              Mt = Yt
            }
            null !== Dt && Ut.next() < 1 / 15 && (Mt = Dt), tt.set(St - rt, Nt - Bt, gt - kt, Mt)
          }
          addTreeTrunkToChunk(tt, rt, Bt, kt, St, Nt) {
            const gt = rt + this.vx,
              Lt = Bt + this.vx,
              Yt = kt + this.vx,
              Dt = St.treeX,
              dt = St.trunkBase,
              xt = St.treeZ,
              nt = this.treeInfos[St.treeType],
              Ut = rt <= Dt && Dt < gt && kt <= xt && xt < Yt,
              Mt = Bt <= dt && dt < Lt,
              it = Math.max(dt + 1, Bt),
              Wt = Math.min(dt + St.height, Lt) - 1;
            if (Nt = Math.min(Nt, Lt), Ut) {
              Mt && tt.set(Dt - rt, dt - Bt, xt - kt, nt.trunkBaseId);
              for (let St = it; St <= Wt; St++) tt.set(Dt - rt, St - Bt, xt - kt, nt.trunkBlockId)
            }
            const ft = St.vineDir;
            if (-1 === ft) return;
            let Kt, Zt = 0,
              Xt = 0;
            0 === ft ? (Zt = -1, Kt = this.blockMetadata["Vines|meta|rot4"].id) : 1 === ft ? (Xt = 1, Kt = this.blockMetadata.Vines.id) : 2 === ft ? (Zt = 1, Kt = this.blockMetadata["Vines|meta|rot2"].id) : 3 === ft && (Xt = -1, Kt = this.blockMetadata["Vines|meta|rot3"].id);
            const Qt = Dt + Zt,
              wt = xt + Xt;
            if (!(Qt < rt || Qt >= gt || wt < kt || wt >= Yt)) {
              Mt && tt.set(Qt - rt, dt - Bt, wt - kt, Kt);
              for (let St = it; St < Nt; St++) tt.set(Qt - rt, St - Bt, wt - kt, Kt)
            }
          }
          getAllBlocksForTree(tt) {
            const rt = this.vx >> 1,
              Bt = tt.treeX - rt,
              kt = tt.trunkBase,
              St = tt.treeZ - rt,
              Nt = [],
              gt = new IB(Nt, Bt, kt, St);
            return this.addTreesToChunk(gt, Bt, kt, St, [tt]), Nt
          }
        }
        class IB {
          constructor(tt, rt, Bt, kt) {
            this.treeBlocks = tt, this.startX = rt, this.startY = Bt, this.startZ = kt
          }
          set(tt, rt, Bt, kt) {
            this.treeBlocks.push({
              x: tt + this.startX,
              y: rt + this.startY,
              z: Bt + this.startZ,
              id: kt
            })
          }
        }
        class GB {
          constructor(tt, rt, Bt, kt, Nt, gt, Lt, Yt) {
            this.prefabGenerator = kt, this.seed = void 0, this.vx = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.nativeFill = null, this.bedrockId = void 0, this.spanWaterId = void 0, this.stillWaterId = void 0, this.sandId = void 0, this.clayId = void 0, this.chalkId = void 0, this.grassBlockId = void 0, this.dirtId = void 0, this.seed = Lt, this.vx = tt, this.biomeSelector = rt, this.treeGenerator = Bt, this.blockMetadata = Nt, this.oreGenerator = gt, this.bedrockId = Nt.Bedrock.id, this.stillWaterId = Nt.Water.id, this.spanWaterId = Yt ? Nt["River Water"].id : this.stillWaterId, this.sandId = Nt.Sand.id, this.clayId = Nt.Clay.id, this.chalkId = Nt.Chalk.id, this.grassBlockId = Nt["Grass Block"].id, this.dirtId = Nt.Dirt.id, this.riverbedFeatureGenerator = new St.c("clay", 50, !1, !0, Lt, 4, tt, null, !0)
          }
          fillChunk(tt, rt, Bt, St, Lt, Yt, dt, xt, nt, Ut, Mt, it, Wt) {
            if (Bt + this.vx <= gt.m.bedrockLevel) return {
              specialBlocks: []
            };
            const ft = new jt.e,
              Kt = Wt.minTerrainHeight,
              Zt = Wt.maxTerrainHeight,
              Xt = Wt.hasWater,
              Qt = this.nativeFill;
            null !== Qt && Qt.base(tt, rt, Bt, St, Lt, Ut, xt, nt, it, Wt) || this.fillBaseJs(tt, rt, Bt, St, Lt, xt, nt, Ut, it, Wt);
            for (const kt of dt) {
              const Nt = kt.worldBox,
                gt = Math.min(rt + this.vx - 1, Nt.maxX),
                Lt = Math.min(Bt + this.vx - 1, Nt.Sr),
                Yt = Math.min(St + this.vx - 1, Nt.maxZ);
              for (let Dt = Math.max(rt, Nt.minX); Dt <= gt; Dt++)
                for (let gt = Math.max(Bt, Nt.kr); gt <= Lt; gt++)
                  for (let Lt = Math.max(St, Nt.minZ); Lt <= Yt; Lt++) {
                    const Nt = this.prefabGenerator.getBlockFromPrefabAtPoint(Dt, gt, Lt, kt, ft);
                    0 !== Nt && tt.set(Dt - rt, gt - Bt, Lt - St, Nt === nB.GUARANTEED_AIR ? 0 : Nt)
                  }
            }
            Zt + this.treeGenerator.maxTreeHeight >= Bt && this.treeGenerator.addTreesToChunk(tt, rt, Bt, St, Yt);
            const wt = Wt.water;
            for (let kt = 0; kt < wt.length; kt += 5) {
              const rt = wt[kt],
                St = wt[kt + 1],
                Nt = wt[kt + 2] - Bt,
                gt = wt[kt + 3] - Bt;
              for (let Bt = Math.max(Nt, 0); Bt < Math.min(gt, this.vx); Bt++) tt.set(rt, Bt, St, this.spanWaterId);
              if (gt >= 0 && gt < this.vx) {
                const Bt = wt[kt + 4];
                tt.set(rt, gt, St, Bt === this.stillWaterId ? this.spanWaterId : Bt)
              }
            }
            let ht, Ot, Pt;
            if (this.addSurfaceBlocks(tt, Bt, Wt.lilyPads), Xt && Zt >= Bt && Kt < Bt + this.vx)
              for (let jt = rt; jt < rt + this.vx; jt++)
                for (let Yt = St; Yt < St + this.vx; Yt++) {
                  const dt = Lt.get(jt, Yt, Nt.h.WaterHeight),
                    xt = Lt.get(jt, Yt, Nt.h.GroundHeight);
                  if (dt !== gt.j && xt >= Bt && xt < Bt + this.vx)
                    if (dt === xt) tt.set(jt - rt, xt - Bt, Yt - St, this.sandId);
                    else {
                      const Nt = this.riverbedFeatureGenerator.getClosestPoint(jt, Yt);
                      if ((0, kt.L)(Nt, jt, Yt) < 100) ht === Nt[0] && Ot === Nt[1] || (ht = Nt[0], Ot = Nt[1], Pt = new Dt.g(`${this.seed}${ht}${Ot}`).next() < .3 ? this.chalkId : this.clayId), tt.set(jt - rt, xt - Bt, Yt - St, Pt), xt - 1 >= Bt && tt.set(jt - rt, xt - 1 - Bt, Yt - St, Pt), xt - 2 >= Bt && tt.set(jt - rt, xt - 2 - Bt, Yt - St, Pt);
                      else {
                        const kt = Ut.biomeIds.get(jt, Yt),
                          Nt = this.biomeSelector.getBiomeFromId(kt);
                        tt.set(jt - rt, xt - Bt, Yt - St, Nt.getLowsoilBlockType(jt, xt, Yt, xt))
                      }
                    }
                }
            for (const kt of Mt)
              for (let Nt = rt; Nt < rt + this.vx; Nt++)
                for (let gt = Bt; gt < Bt + this.vx; gt++)
                  for (let Lt = St; Lt < St + this.vx; Lt++) {
                    const Yt = tr.b.getBlockFromFixedPointPrefab(Nt, gt, Lt, kt);
                    0 !== Yt && tt.set(Nt - rt, gt - Bt, Lt - St, Yt)
                  }
            const ct = [];
            for (const kt of ft) {
              const Nt = kt.val;
              if (tt.get(kt.x - rt, kt.y - Bt, kt.z - St) !== Nt.getBlockId()) continue;
              const gt = Nt.generate(),
                Lt = [kt.x, kt.y, kt.z];
              ct.push({
                pos: Lt,
                ...gt
              })
            }
            return {
              specialBlocks: ct
            }
          }
          fillBaseJs(tt, rt, Bt, kt, St, Lt, Yt, Dt, dt, xt) {
            const nt = xt.minTerrainHeight,
              Ut = xt.maxTerrainHeight;
            if (Ut >= Bt && nt < Bt + this.vx)
              for (let it = rt; it < rt + this.vx; it++)
                for (let Lt = kt; Lt < kt + this.vx; Lt++) {
                  const Yt = Dt.biomeIds.get(it, Lt),
                    dt = this.biomeSelector.getBiomeFromId(Yt),
                    xt = St.get(it, Lt, Nt.h.GroundHeight);
                  if (xt >= Bt && xt < Bt + this.vx) {
                    const Yt = St.get(it, Lt, Nt.h.IsLake) === gt.f ? dt.getDryBedBlock(it, xt, Lt) : dt.getTopsoilBlock(it, xt, Lt);
                    tt.set(it - rt, xt - Bt, Lt - kt, Yt)
                  }
                }
            if (Ut + 1 >= Bt && nt - 4 < Bt + this.vx)
              for (let gt = rt; gt < rt + this.vx; gt++)
                for (let Lt = kt; Lt < kt + this.vx; Lt++) {
                  const Yt = Dt.biomeIds.get(gt, Lt),
                    dt = this.biomeSelector.getBiomeFromId(Yt),
                    xt = St.get(gt, Lt, Nt.h.GroundHeight),
                    nt = Math.min(xt, Bt + this.vx);
                  for (let St = Math.max(xt - 4, Bt); St < nt; St++) tt.set(gt - rt, St - Bt, Lt - kt, dt.getLowsoilBlockType(gt, St, Lt, xt))
                }
            const Mt = xt.banks;
            for (let Nt = 0; Nt < Mt.length; Nt += 3) {
              const rt = Mt[Nt],
                kt = Mt[Nt + 1] - Bt,
                St = Mt[Nt + 2];
              for (let Bt = Math.max(kt - 4, 0); Bt < Math.min(kt, this.vx); Bt++) tt.set(rt, Bt, St, this.dirtId);
              kt >= 0 && kt < this.vx && tt.set(rt, kt, St, this.grassBlockId)
            }
            if (Ut - 4 >= Bt) {
              const gt = this.biomeSelector.anyStrata;
              for (let Lt = rt; Lt < rt + this.vx; Lt++)
                for (let Yt = kt; Yt < kt + this.vx; Yt++) {
                  const dt = Dt.stoneTypeIds.get(Lt, Yt),
                    xt = St.get(Lt, Yt, Nt.h.GroundHeight),
                    nt = Math.min(xt - 4, Bt + this.vx),
                    Ut = gt ? this.biomeSelector.getBiomeFromId(Dt.biomeIds.get(Lt, Yt)) : null,
                    Mt = null !== Ut && Ut.strataDepth > 0 ? xt - 4 - Ut.strataDepth : nt;
                  for (let St = Bt; St < nt; St++) {
                    const Nt = St >= Mt ? Ut.getStrataBlock(Lt, St, Yt, xt) : 0;
                    tt.set(Lt - rt, St - Bt, Yt - kt, 0 !== Nt ? Nt : dt)
                  }
                }
            }
            if (Ut - 4 >= Bt && this.oreGenerator.addOresToChunk(tt, rt, Bt, kt, 4, St, Yt), Ut >= Bt && (Kt.addCavesToChunk(tt, rt, Bt, kt, St, Lt), sr.addCaveDecorationsToChunk(tt, rt, Bt, kt, this.vx, dt)), gt.m.bedrockLevel >= Bt && gt.m.bedrockLevel < Bt + this.vx)
              for (let Nt = rt; Nt < rt + this.vx; Nt++)
                for (let St = kt; St < kt + this.vx; St++) tt.set(Nt - rt, gt.m.bedrockLevel - Bt, St - kt, this.bedrockId);
            this.addSurfaceBlocks(tt, Bt, xt.flora)
          }
          addSurfaceBlocks(tt, rt, Bt) {
            for (let kt = 0; kt < Bt.length; kt += 4) {
              const St = Bt[kt + 1] - rt;
              St >= 0 && St < this.vx && tt.set(Bt[kt], St, Bt[kt + 2], Bt[kt + 3])
            }
          }
        }
        class RB {
          constructor(tt) {
            this.closest = tt
          }
          biome(tt, rt) {
            return this.closest.getOrGenerate(tt, rt)[0].biome
          }
          biomeId(tt, rt) {
            return this.closest.getOrGenerate(tt, rt)[0].biomeId
          }
          stoneTypeId(tt, rt) {
            return this.closest.getOrGenerate(tt, rt)[0].biomeModifiers.stoneTypeId
          }
        }
        class EB {
          constructor(tt, rt, Bt, kt) {
            this.native = tt, this.chunkX = rt, this.chunkZ = Bt, this.fixed = kt, this.columns = []
          }
          get(tt, rt) {
            const Bt = this.columns[tt] ??= [];
            let kt = Bt[rt];
            if (void 0 === kt) {
              const St = this.native.column(this.chunkX, this.chunkZ, tt, rt, this.fixed);
              kt = null === St ? null : Float64Array.from(St), Bt[rt] = kt
            }
            return kt
          }
        }
        const tk = Nt.h.NumFields,
          rk = Nt.h.NumFields + 1;
        class Bk {
          constructor(tt, rt) {
            this.outer = tt, this.makeJs = rt, this.js = null
          }
          generateAndSet(tt, rt, Bt) {
            const kt = this.outer.get(tt, rt);
            if (null === kt) return this.js ??= this.makeJs(), void this.js.generateAndSet(tt, rt, Bt);
            Bt.set(tt, rt, Nt.h.GroundHeight, kt[Nt.h.GroundHeight]), Bt.set(tt, rt, Nt.h.WaterHeight, kt[Nt.h.WaterHeight]), Bt.set(tt, rt, Nt.h.CavesAllowedBelowY, kt[Nt.h.CavesAllowedBelowY]), Bt.set(tt, rt, Nt.h.IsLake, kt[Nt.h.IsLake])
          }
        }
        class kk {
          constructor(tt, rt, Bt, kt, St, Nt, gt, Lt) {
            this.biomeSelector = tt, this.chunkX = rt, this.chunkZ = Bt, this.vx = kt, this.biomeIds = St, this.stoneIds = Nt, this.outer = gt, this.js = Lt
          }
          inner(tt, rt) {
            return tt >= this.chunkX && tt < this.chunkX + this.vx && rt >= this.chunkZ && rt < this.chunkZ + this.vx
          }
          biome(tt, rt) {
            if (this.inner(tt, rt)) return this.biomeSelector.getBiomeFromId(this.biomeIds.get(tt, rt));
            const Bt = this.outer.get(tt, rt);
            return null === Bt ? this.js.getOrGenerate(tt, rt)[0].biome : this.biomeSelector.getBiomeFromId(Bt[tk])
          }
          biomeId(tt, rt) {
            if (this.inner(tt, rt)) return this.biomeIds.get(tt, rt);
            const Bt = this.outer.get(tt, rt);
            return null === Bt ? this.js.getOrGenerate(tt, rt)[0].biomeId : Bt[tk]
          }
          stoneTypeId(tt, rt) {
            if (this.inner(tt, rt)) return this.stoneIds.get(tt, rt);
            const Bt = this.outer.get(tt, rt);
            return null === Bt ? this.js.getOrGenerate(tt, rt)[0].biomeModifiers.stoneTypeId : Bt[rk]
          }
        }
        class Sk {
          constructor(tt, rt) {
            this.native = tt, this.parts = rt
          }
          make(tt, rt) {
            const {
              parts: Bt
            } = this, St = Bt.fixedPointPrefabTracker.fixedPointPrefabsForChunk(tt, rt);
            if (St.length > nt.n) return null;
            const gt = this.native.chunk(tt, rt, St);
            if (null === gt) return null;
            const Lt = gt.heightmap.slice(),
              Yt = new kt.e(Bt.vx, [tt, rt], gt.biomeIds.slice()),
              Dt = new kt.e(Bt.vx, [tt, rt], gt.stoneIds.slice()),
              dt = null === gt.Lr ? null : gt.Lr.slice(),
              xt = (this.native.hasSurface ? nt.w : 0) | (null === this.native.placement ? 0 : nt.u & this.native.placement.stages),
              Ut = null !== dt && 0 !== xt ? this.native.surface(tt, rt, xt) : null,
              {
                nearestFixedPrefabInfoForChunk: Mt,
                decodedFixedPointPrefabsForChunk: it
              } = Bt.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(tt, rt),
              Wt = new EB(this.native, tt, rt, St),
              ft = new kt.n(Bt.biomeSelector),
              Kt = new Bk(Wt, (() => Bt.heightmapGenerator(ft, Mt))),
              Zt = kt.q.fromInner(Lt, Bt.vx, [tt, rt], Nt.h.NumFields, Kt),
              Xt = null === dt ? Bt.caveGenerator.getCaveHeightmapVals(tt, rt, Zt) : Bt.caveGenerator.getCaveHeightmapValsFromInner(tt, rt, Zt, dt);
            return {
              mainBiomes: new kk(Bt.biomeSelector, tt, rt, Bt.vx, Yt, Dt, Wt, ft),
              nearestFixedPrefabInfoForChunk: Mt,
              decodedFixedPointPrefabsForChunk: it,
              heightmapVals: Zt,
              caveHeightmapVals: Xt,
              biomeInfos: () => ({
                biomeIds: Yt,
                stoneTypeIds: Dt
              }),
              native: Ut
            }
          }
        }
        const Nk = ["getTopsoilBlock", "getLowsoilBlockType", "getDryBedBlock", "getStrataBlock"];

        function gk(tt) {
          return 65535 & tt
        }

        function Lk(tt) {
          if (!(tt instanceof rr.e)) return null;
          const rt = rr.e.prototype;
          if (Nk.every((Bt => tt[Bt] === rt[Bt]))) return {
            snowy: !1,
            topsoil: gk(tt.topsoilBlockType),
            lowsoil: gk(tt.lowsoilBlockType)
          };
          const Bt = rr.W.prototype;
          if (tt.getTopsoilBlock !== Bt.getTopsoilBlock || tt.getLowsoilBlockType !== Bt.getLowsoilBlockType || tt.getDryBedBlock !== rt.getDryBedBlock || tt.getStrataBlock !== rt.getStrataBlock) return null;
          const kt = [];
          for (const dt of ["Snow", "Stone", "Grass Block", "Rocky Dirt", "Dirt"]) {
            var St;
            const rt = null === (St = tt.blockMetadata) || void 0 === St ? void 0 : St[dt];
            if (void 0 === rt || null === rt) return null;
            kt.push(gk(rt.id))
          }
          const [Nt, gt, Lt, Yt, Dt] = kt;
          return {
            snowy: !0,
            snow: Nt,
            stone: gt,
            grass: Lt,
            rockyDirt: Yt,
            dirt: Dt
          }
        }
        class Yk {
          constructor(tt, rt) {
            this.backend = tt, this.tables = rt, this.registration = void 0, this.registration = new nt.b(tt, (() => tt.addFill(rt.spec)))
          }
          base(tt, rt, Bt, kt, St, Nt, Lt, Yt, Dt, dt) {
            const xt = tt.data;
            if (!(xt instanceof Uint16Array) || 32768 !== xt.length || 0 !== tt.offset || 1024 !== tt.stride[0] || 32 !== tt.stride[1] || 1 !== tt.stride[2] || (0 | rt) !== rt || (0 | Bt) !== Bt || (0 | kt) !== kt) return !1;
            if (function(tt, rt) {
                return tt > rt.maxTerrainHeight + 1 && !(gt.m.bedrockLevel >= tt && gt.m.bedrockLevel < tt + 32)
              }(Bt, dt)) return !1;
            const Ut = this.backend,
              Mt = this.registration.idNow();
            let it = Ut.fillBase(Mt, rt, Bt, kt);
            if (it === nt.f) {
              const tt = function(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt) {
                var Dt, dt;
                if (16 !== Nt.numCaveTypes || 32 !== Nt.vx || Nt.caveTypeToBlockIds !== tt.caveTypeToBlockIds || Nt.caveTypePrioritization !== tt.caveTypePrioritization || !(gt instanceof Int32Array) || !(Yt.banks instanceof Int32Array) || !(Yt.flora instanceof Int32Array)) return null;
                const xt = null !== (Dt = null === (dt = kt.int16DataAt) || void 0 === dt ? void 0 : dt.call(kt, rt, Bt)) && void 0 !== Dt ? Dt : null,
                  nt = St.biomeIds.int16DataAt(rt, Bt),
                  Ut = St.stoneTypeIds.int16DataAt(rt, Bt),
                  Mt = Nt.int16DataAt(rt, Bt);
                if (null === xt || null === nt || null === Ut || null === Mt) return null;
                const it = new Float64Array(4 * Lt.length);
                return Lt.forEach(((tt, rt) => {
                  it[4 * rt] = tt.x, it[4 * rt + 1] = tt.y, it[4 * rt + 2] = tt.z, it[4 * rt + 3] = tt.Id
                })), {
                  heightmap: xt,
                  biomeIds: nt,
                  stoneIds: Ut,
                  Lr: Mt,
                  pr: gt,
                  dr: it,
                  banks: Yt.banks,
                  flora: Yt.flora,
                  minTerrainHeight: Yt.minTerrainHeight,
                  maxTerrainHeight: Yt.maxTerrainHeight
                }
              }(this.tables, rt, kt, St, Nt, Lt, Yt, Dt, dt);
              if (null === tt || !Ut.fillColumn(Mt, rt, kt, tt)) return !1;
              it = Ut.fillBase(Mt, rt, Bt, kt)
            }
            return it === nt.d && (xt.set(Ut.fillOut()), !0)
          }
        }

        function Dk(tt, rt) {
          var Bt;
          return null === (Bt = tt.distribution[rt]) || void 0 === Bt ? void 0 : Bt.value
        }
        const dk = 8,
          xk = 6;
        let nk = null;
        class Uk {
          constructor(tt, rt, Bt, St, gt, Lt, Yt, Dt, dt, Ut) {
            var Mt, it, Wt, ft, Zt, Xt, Qt, wt, ht;
            if (this.vx = tt, this.hashChunkContents = dt, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSelector = void 0, this.fixedPointPrefabTracker = void 0, this.noWaterHeightmapGenerator = void 0, this.heightmapPerturb = void 0, this.waterBodyGenerator = void 0, this.needOutsideWaterDist = 15, this.mostRecentlyAccessedChunkColumnPos = [0, 0], this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = void 0, this.chunkFiller = void 0, this.surfaceGenerator = void 0, this.terrainParts = void 0, this.nativeColumnTerrain = void 0, this.nativePlacementLive = void 0, !nk) {
              const tt = gt ? 1750 : 125;
              nk = new xt.e("chunk columns", tt, 4e4)
            }
            this.chunkColumnInfos = nk.partition(), this.caveGenerator = new Kt(St, tt, rt, null !== (Mt = null === Yt || void 0 === Yt ? void 0 : Yt.Lr.Dr) && void 0 !== Mt ? Mt : "Lava");
            const Ot = new ur(rt, St, tt, null !== (it = null === Yt || void 0 === Yt ? void 0 : Yt.pr) && void 0 !== it ? it : [...Tr, ...null !== (Wt = null === Dt || void 0 === Dt ? void 0 : Dt.Ar) && void 0 !== Wt ? Wt : []]),
              jt = {
                vx: tt,
                blockMetadata: rt,
                worldGenerator: this,
                seed: St,
                biomeOpts: {
                  oreGenerator: Ot
                }
              },
              Pt = null !== (ft = null === Yt || void 0 === Yt ? void 0 : Yt.Pr) && void 0 !== ft ? ft : null,
              ct = null !== (Zt = null === Dt || void 0 === Dt ? void 0 : Dt.buildBiomes) && void 0 !== Zt ? Zt : null,
              bt = null !== Pt ? (0, Br.f)(Pt, jt) : null !== ct ? this.buildTerrainBiomes(ct, jt) : (0, Br.j)(jt);
            this.biomeSelector = new Br.b(this, Ot, St, tt, rt, bt), this.treeGenerator = new vB(this, this.biomeSelector, tt, St, rt), this.fixedPointPrefabTracker = new tr.b(Lt, tt), this.prefabGenerator = new VB({
              seed: St,
              vx: tt,
              blockMetadata: rt,
              itemMetadata: Bt,
              typeSettings: {
                [Nt.q.SURFACE]: {
                  densitySettings: {
                    [Nt.m.MEDIUM]: {
                      minDistanceBetweenPrefabs: 100
                    },
                    [Nt.m.HIGH]: {
                      minDistanceBetweenPrefabs: 50
                    },
                    [Nt.m.VERY_HIGH]: {
                      minDistanceBetweenPrefabs: 25
                    }
                  }
                },
                [Nt.q.UNDERGROUND]: {
                  densitySettings: {
                    [Nt.m.MEDIUM]: {
                      minDistanceBetweenPrefabs: 80
                    },
                    [Nt.m.HIGH]: null,
                    [Nt.m.VERY_HIGH]: null
                  }
                }
              },
              prefabSize: this.prefabSize
            }), this.noWaterHeightmapGenerator = new kr.h((0, kr.k)(St)), this.heightmapPerturb = new kt.h([{
              amplitude: 1,
              frequency: 1 / 14
            }, {
              amplitude: 5,
              frequency: 1 / 65
            }, {
              amplitude: 20,
              frequency: .004
            }], `${St}HeightmapPerturb`);
            let mt = 0;
            for (const {
                amplitude: kt
              }
              of this.heightmapPerturb.customOctaves) mt += kt;
            this.waterBodyGenerator = new Yr(this.biomeSelector, this.noWaterHeightmapGenerator, St, tt, mt, this.needOutsideWaterDist, gt, null === (Xt = null === Yt || void 0 === Yt ? void 0 : Yt.gr) || void 0 === Xt || Xt), this.caveDecorationGenerator = new sr(rt, tt, St, null !== (Qt = null === Yt || void 0 === Yt ? void 0 : Yt.Lr.dr) && void 0 !== Qt ? Qt : null), this.surfaceGenerator = new Ar(tt, this.biomeSelector, St, rt), this.chunkFiller = new GB(tt, this.biomeSelector, this.treeGenerator, this.prefabGenerator, rt, Ot, St, Ut), this.terrainParts = {
              vx: tt,
              biomeSelector: this.biomeSelector,
              caveGenerator: this.caveGenerator,
              fixedPointPrefabTracker: this.fixedPointPrefabTracker,
              closestBiomesForChunk: (tt, rt) => this.getClosestBiomesForChunk(tt, rt),
              heightmapGenerator: (tt, rt) => new kr.d(tt, rt, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator)
            };
            const yt = (0, nt.W)((() => Wr(this)), this.caveGenerator.nativeCaves, (() => Ir(this)), (() => BB(this)));
            this.nativeColumnTerrain = null === yt ? null : new Sk(yt, this.terrainParts), this.nativePlacementLive = null !== (wt = null === yt || void 0 === yt || null === (ht = yt.placement) || void 0 === ht ? void 0 : ht.live) && void 0 !== wt ? wt : null, this.chunkFiller.nativeFill = function(tt) {
              const rt = (0, nt.X)();
              if (!nt.o || null === rt || ! function(tt) {
                  return void 0 !== tt.addFill && void 0 !== tt.fillColumn && void 0 !== tt.fillBase && void 0 !== tt.fillOut
                }(rt)) return null;
              const Bt = tt();
              return null === Bt ? null : new Yk(rt, Bt)
            }((() => function(tt) {
              const {
                biomeSelector: rt,
                chunkFiller: Bt,
                caveGenerator: kt
              } = tt;
              if (32 !== tt.vx || !zr(Bt, GB, ["fillChunk", "fillBaseJs", "addSurfaceBlocks"]) || 32 !== Bt.vx || Bt.biomeSelector !== rt || !zr(rt, Br.b, ["getBiomeFromId"]) || rt.anyStrata || !zr(Bt.oreGenerator, ur, ["addOresToChunk"]) || 32 !== Bt.oreGenerator.vx) return null;
              const St = [];
              for (const Ut of rt.Pr) {
                const tt = Lk(null === Ut || void 0 === Ut ? void 0 : Ut.biome);
                if (null === tt) return null;
                St.push(tt)
              }
              const {
                numCaveTypes: Nt,
                caveTypeToBlockId: gt,
                caveTypePrioritization: Lt
              } = kt.caveMetadataForChunkCache;
              if (16 !== Nt || !Array.isArray(gt) || !Array.isArray(Lt)) return null;
              const Yt = [];
              for (const Ut of Lt) {
                if (!Number.isInteger(Ut) || Ut < 0 || Ut >= 16) return null;
                Yt.push(Ut)
              }
              const Dt = [];
              for (let Ut = 0; Ut < 16; Ut++) {
                const tt = gt[Ut];
                if ("number" === typeof tt) Dt.push({
                  block: gk(tt)
                });
                else if (Yt.includes(Ut)) {
                  const rt = Er(tt);
                  if (null === rt) return null;
                  Dt.push({
                    ud: rt.spec,
                    values: rt.values.map(gk)
                  })
                } else Dt.push({
                  block: 0
                })
              }
              const {
                bedrockId: dt,
                dirtId: xt,
                grassBlockId: nt
              } = Bt;
              return {
                spec: {
                  Pr: St,
                  Lr: Dt,
                  priority: Yt,
                  bedrock: gk(dt),
                  dirt: gk(xt),
                  grass: gk(nt)
                },
                caveTypeToBlockIds: gt,
                caveTypePrioritization: Lt
              }
            }(this)))
          }
          getChunk(tt, rt, Bt, kt) {
            try {
              const {
                specialBlocks: St
              } = this.getChunkInternal(tt, rt, Bt, kt);
              return {
                hash: this.hashChunkContents(tt.data, JSON.stringify(St)),
                specialBlocks: St
              }
            } catch (St) {
              return console.log(St.stack), void console.error(St.stack)
            }
          }
          getDistToLakeEdge(tt, rt, Bt) {
            return this.waterBodyGenerator.getDistToScatteredLakeEdge(tt, rt, Bt)
          }
          getOresForChunkColumn(tt, rt) {
            const Bt = this.vx,
              kt = Math.floor(tt / Bt) * Bt,
              St = Math.floor(rt / Bt) * Bt,
              Nt = Math.floor(Bt / 2);
            return this.getClosestBiomesForChunk(kt, St).getOrGenerate(kt + Nt, St + Nt)[0].biome.oreGenerator.getOreBlocksForChunk(kt, St)
          }
          buildTerrainBiomes(tt, rt) {
            const Bt = tt({
              ...rt,
              biomeAt: (tt, rt) => this.biomeSelector.getBiome(tt, rt).biome
            });
            if (0 === Bt.length) throw new Error("A world-gen terrain must build at least one biome");
            const kt = new Map;
            for (const {
                biome: Nt
              }
              of Bt) {
              var St;
              if ((null !== (St = kt.get(Nt.key)) && void 0 !== St ? St : Nt) !== Nt) throw new Error(`A world-gen terrain built two biomes keyed "${Nt.key}"`);
              kt.set(Nt.key, Nt)
            }
            return [...Bt]
          }
          getPrefabLootChests(tt, rt, Bt, kt, St) {
            const Nt = new Map;
            for (const Yt of this.prefabGenerator.getLootPrefabCentres(tt, rt, Bt, kt, this.biomeSelector)) {
              var gt;
              if (void 0 !== St && Yt.prefab.name !== St) continue;
              const tt = `${Math.floor(Yt.x/this.vx)}|${Math.floor(Yt.z/this.vx)}`,
                rt = null !== (gt = Nt.get(tt)) && void 0 !== gt ? gt : [];
              rt.push(Yt), Nt.set(tt, rt)
            }
            const Lt = [];
            for (const Yt of Nt.values()) {
              const tt = Math.floor(Yt[0].x / this.vx) * this.vx,
                rt = Math.floor(Yt[0].z / this.vx) * this.vx,
                {
                  mainBiomes: Bt,
                  nearestFixedPrefabInfoForChunk: kt,
                  heightmapVals: St,
                  caveHeightmapVals: Nt
                } = this.getColumnTerrain(tt, rt),
                gt = this.prefabGenerator.getPrefabsForChunk(tt, rt, St, Bt, Nt, kt, this.biomeSelector);
              for (const Dt of gt) {
                if (!Yt.some((tt => tt.x === Dt.centreX && tt.z === Dt.centreZ && tt.prefab === Dt.prefab))) continue;
                const tt = null !== Dt.prefab.undergroundYInterval;
                for (const {
                    x: rt,
                    y: Bt,
                    z: kt
                  }
                  of Dt.chestLocationToQuality.entries()) Lt.push({
                  x: rt,
                  y: Bt,
                  z: kt,
                  underground: tt,
                  Et: Dt.prefab.name
                })
              }
            }
            return Lt
          }
          getChunkInternal(tt, rt, Bt, kt) {
            const {
              biomeInfos: St,
              heightmapVals: Nt,
              caveHeightmapVals: gt,
              treesForChunk: Lt,
              chunkPrefabs: Yt,
              chunkOres: Dt,
              decodedFixedPointPrefabsForChunk: dt,
              caveDecorations: xt,
              surface: nt
            } = this.getInfoForChunkColumn(rt, kt);
            return this.chunkFiller.fillChunk(tt, rt, Bt, kt, Nt, Lt, Yt, gt, Dt, St, dt, xt, nt)
          }
          getInfoForChunkColumn(tt, rt) {
            var Bt, kt, St;
            if (this.mostRecentlyAccessedChunkColumn && this.mostRecentlyAccessedChunkColumnPos[0] === tt && this.mostRecentlyAccessedChunkColumnPos[1] === rt) return this.mostRecentlyAccessedChunkColumn;
            const Nt = this.chunkColumnInfos.get(tt, rt);
            if (Nt) return this.mostRecentlyAccessedChunkColumnPos[0] = tt, this.mostRecentlyAccessedChunkColumnPos[1] = rt, this.mostRecentlyAccessedChunkColumn = Nt, Nt;
            const gt = this.getColumnTerrain(tt, rt),
              {
                mainBiomes: Lt,
                nearestFixedPrefabInfoForChunk: Yt,
                decodedFixedPointPrefabsForChunk: Dt,
                heightmapVals: dt,
                caveHeightmapVals: xt,
                native: nt
              } = gt,
              Ut = null !== nt && void 0 !== nt && nt.prefabs && null !== this.nativePlacementLive ? function(tt, rt, Bt) {
                const kt = [];
                let St = 0;
                for (; St < tt.length;) {
                  if (St + dk > tt.length) return null;
                  const Nt = rt.prefabs[tt[St]],
                    gt = tt[St + 6],
                    Lt = tt[St + 7],
                    Yt = St + dk + gt + Lt;
                  if (void 0 === Nt || gt !== Nt.chestLocations.length || Lt !== Nt.spawnerBlockLocations.length || Yt > tt.length) return null;
                  const Dt = Nt.transformationsEnabled ? rt.rotationValues[tt[St + 3]] : 0,
                    dt = !!Nt.transformationsEnabled && rt.mirrorValues[tt[St + 4]];
                  if (void 0 === Dt || void 0 === dt) return null;
                  const xt = [];
                  for (let rt = 0; rt < gt; rt++) {
                    const Bt = Dk(Nt.chestLocations[rt].qualityDistribution, tt[St + dk + rt]);
                    if (void 0 === Bt) return null;
                    xt.push(Bt)
                  }
                  const nt = [];
                  for (let rt = 0; rt < Lt; rt++) {
                    const Bt = Dk(Nt.spawnerBlockLocations[rt].mobTypeDistribution, tt[St + dk + gt + rt]);
                    if (void 0 === Bt) return null;
                    nt.push(Bt)
                  }
                  const Ut = JB(Nt, tt[St + 1], tt[St + 2], Dt, dt);
                  kt.push(Bt.prefabAtPoint(Ut, Dt, dt, tt[St + 5], xt, nt)), St = Yt
                }
                return kt
              }(nt.prefabs, this.nativePlacementLive, this.prefabGenerator) : null,
              Mt = null !== Ut && void 0 !== Ut ? Ut : this.prefabGenerator.getPrefabsForChunk(tt, rt, dt, Lt, xt, Yt, this.biomeSelector),
              it = null !== nt && void 0 !== nt && nt.trees ? function(tt) {
                const rt = [];
                for (let Bt = 0; Bt + xk <= tt.length; Bt += xk) rt.push({
                  treeX: tt[Bt],
                  treeZ: tt[Bt + 1],
                  trunkBase: tt[Bt + 2],
                  height: tt[Bt + 3],
                  vineDir: tt[Bt + 4],
                  treeType: tt[Bt + 5]
                });
                return rt
              }(nt.trees) : this.treeGenerator.getTreesForChunk(tt, rt, dt, Lt, xt, Mt, Yt);
            let Wt = null !== (Bt = null === nt || void 0 === nt ? void 0 : nt.pr) && void 0 !== Bt ? Bt : null;
            if (null === Wt) {
              Wt = Lt.biome(tt + Math.floor(this.vx / 2), rt + Math.floor(this.vx / 2)).oreGenerator.getOreBlocksForChunk(tt, rt)
            }
            const ft = null !== (kt = null === nt || void 0 === nt ? void 0 : nt.dr) && void 0 !== kt ? kt : this.caveDecorationGenerator.getDecorationsForChunkColumn(tt, rt, dt, xt),
              Kt = gt.biomeInfos(),
              Zt = null !== (St = null === nt || void 0 === nt ? void 0 : nt.surface) && void 0 !== St ? St : this.surfaceGenerator.getInfoForChunkColumn(tt, rt, dt, xt, Kt, Yt),
              Xt = {
                biomeInfos: Kt,
                heightmapVals: dt.viewJustInnerChunk(),
                caveHeightmapVals: xt.viewJustInnerChunk(),
                treesForChunk: it,
                chunkPrefabs: Mt,
                chunkOres: Wt,
                decodedFixedPointPrefabsForChunk: Dt,
                caveDecorations: ft,
                surface: Zt
              };
            return this.mostRecentlyAccessedChunkColumnPos[0] = tt, this.mostRecentlyAccessedChunkColumnPos[1] = rt, this.mostRecentlyAccessedChunkColumn = Xt, this.chunkColumnInfos.set(tt, rt, Xt), Xt
          }
          getColumnTerrain(tt, rt) {
            var Bt, St;
            return null !== (Bt = null === (St = this.nativeColumnTerrain) || void 0 === St ? void 0 : St.make(tt, rt)) && void 0 !== Bt ? Bt : function(tt, rt, Bt) {
              const St = tt.closestBiomesForChunk(rt, Bt),
                {
                  nearestFixedPrefabInfoForChunk: gt,
                  decodedFixedPointPrefabsForChunk: Lt
                } = tt.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(rt, Bt),
                Yt = tt.heightmapGenerator(St, gt),
                Dt = kt.q.create(tt.vx, [rt, Bt], Nt.h.NumFields, Yt),
                dt = tt.caveGenerator.getCaveHeightmapVals(rt, Bt, Dt),
                xt = new RB(St);
              return {
                mainBiomes: xt,
                nearestFixedPrefabInfoForChunk: gt,
                decodedFixedPointPrefabsForChunk: Lt,
                heightmapVals: Dt,
                caveHeightmapVals: dt,
                biomeInfos: () => tt.biomeSelector.getBiomeInfoForChunkFill(rt, Bt, xt),
                native: null
              }
            }(this.terrainParts, tt, rt)
          }
          getClosestBiomesForChunk(tt, rt) {
            return kt.u.create(this.vx, [tt, rt], this.biomeSelector)
          }
        }
      },
      65992: (tt, rt, Bt) => {
        Bt.d(rt, {
          A: () => Dt,
          E: () => Nt,
          I: () => St,
          K: () => gt,
          O: () => ht,
          R: () => ct,
          U: () => Qt,
          W: () => jt,
          X: () => Kt,
          Y: () => ft,
          b: () => Zt,
          d: () => Mt,
          f: () => it,
          j: () => Ut,
          n: () => kt,
          o: () => nt,
          r: () => xt,
          u: () => dt,
          w: () => Lt,
          y: () => Yt
        });
        const kt = 16,
          St = 1,
          Nt = 2,
          gt = 4,
          Lt = St | Nt | gt,
          Yt = 8,
          Dt = 16,
          dt = Yt,
          xt = !0,
          nt = !0,
          Ut = 0,
          Mt = 1,
          it = 2;
        let Wt = null;

        function ft(tt, rt) {
          const Bt = Wt;
          Wt = tt;
          try {
            return rt()
          } finally {
            Wt = Bt
          }
        }

        function Kt() {
          return Wt
        }
        class Zt {
          constructor(tt, rt) {
            this.backend = tt, this.add = rt, this.id = 0, this.generation = 0, this.register()
          }
          idNow() {
            return this.generation !== this.backend.generation && this.register(), this.id
          }
          register() {
            const tt = this.backend.generation;
            this.id = this.add(), this.generation = tt
          }
        }
        class Xt {
          constructor(tt, rt, Bt, kt, St) {
            this.backend = tt, this.registration = void 0, this.registration = new Zt(tt, (() => void 0 === St ? tt.addOctaves(rt, Bt, kt) : tt.addThreshold(rt, Bt, kt, St.remaining, St.low, St.high)))
          }
          getOctaves(tt, rt) {
            return this.backend.octaves(this.registration.idNow(), tt, rt)
          }
        }

        function Qt(tt, rt, Bt) {
          const kt = Wt;
          if (null === kt) return null;
          const St = rt.map(((rt, Bt) => `${tt}${Bt}`)),
            Nt = rt.map((tt => {
              let {
                amplitude: rt
              } = tt;
              return rt
            })),
            gt = rt.map((tt => {
              let {
                frequency: rt
              } = tt;
              return rt
            }));
          return new Xt(kt, St, Nt, gt, Bt)
        }
        class wt {
          constructor(tt, rt) {
            this.backend = tt, this.registration = void 0, this.registration = new Zt(tt, (() => tt.addCaves(rt)))
          }
          idNow() {
            return this.registration.idNow()
          }
          chunk(tt, rt, Bt) {
            return this.backend.cavesChunk(this.registration.idNow(), tt, rt, Bt)
          }
          column(tt, rt, Bt, kt) {
            return this.backend.cavesColumn(this.registration.idNow(), tt, rt, Bt, kt)
          }
        }

        function ht(tt) {
          return null === Wt ? null : new wt(Wt, tt)
        }
        class Ot {
          constructor(tt, rt, Bt, kt, St) {
            this.backend = tt, this.registration = void 0, this.hasSurface = void 0, this.placement = void 0, this.hasSurface = null !== kt, this.placement = St, this.registration = new Zt(tt, (() => tt.addTerrain(rt, null === Bt ? null : Bt.idNow(), kt, null === St ? null : St.spec)))
          }
          chunk(tt, rt, Bt) {
            return this.backend.terrainChunk(this.registration.idNow(), tt, rt, Bt)
          }
          column(tt, rt, Bt, kt, St) {
            return this.backend.terrainColumn(this.registration.idNow(), tt, rt, Bt, kt, St)
          }
          surface(tt, rt, Bt) {
            return this.backend.terrainSurface(this.registration.idNow(), tt, rt, Bt)
          }
        }

        function jt(tt, rt, Bt, kt) {
          const St = Wt;
          if (null === St) return null;
          const Nt = tt();
          return null === Nt ? null : new Ot(St, Nt, rt, null === rt ? null : Bt(), null === rt ? null : kt())
        }
        class Pt {
          constructor(tt, rt) {
            this.backend = tt, this.registration = void 0, this.registration = new Zt(tt, (() => tt.addLoot(rt)))
          }
          chest(tt, rt, Bt, kt) {
            return this.backend.lootChest(this.registration.idNow(), tt, rt, Bt, kt)
          }
        }

        function ct(tt) {
          const rt = Wt;
          if (null === rt) return null;
          const Bt = tt();
          return null === Bt ? null : new Pt(rt, Bt)
        }
      },
      65981: (tt, rt, Bt) => {
        Bt.d(rt, {
          d: () => qt,
          e: () => Pt,
          h: () => Ot,
          j: () => jt,
          n: () => Ft,
          q: () => Tt,
          u: () => yt,
          y: () => Qt,
          B: () => Xt,
          C: () => ht,
          E: () => Wt,
          H: () => wt,
          J: () => Zt,
          L: () => Kt
        });
        var kt = Bt(65945),
          St = Bt.n(kt);
        const Nt = .5 * (Math.sqrt(3) - 1),
          gt = (3 - Math.sqrt(3)) / 6,
          Lt = 1 / 3,
          Yt = 1 / 6,
          Dt = (Math.sqrt(5) - 1) / 4,
          dt = (5 - Math.sqrt(5)) / 20,
          xt = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
          nt = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
        const Ut = class {
          constructor() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
            const rt = "function" == typeof tt ? tt : function(tt) {
              let rt = 0,
                Bt = 0,
                kt = 0,
                St = 1;
              const Nt = function() {
                let tt = 4022871197;
                return function(rt) {
                  rt = rt.toString();
                  for (let Bt = 0; Bt < rt.length; Bt++) {
                    tt += rt.charCodeAt(Bt);
                    let kt = .02519603282416938 * tt;
                    tt = kt >>> 0, kt -= tt, kt *= tt, tt = kt >>> 0, kt -= tt, tt += 4294967296 * kt
                  }
                  return 2.3283064365386963e-10 * (tt >>> 0)
                }
              }();
              rt = Nt(" "), Bt = Nt(" "), kt = Nt(" "), rt -= Nt(tt), rt < 0 && (rt += 1);
              Bt -= Nt(tt), Bt < 0 && (Bt += 1);
              kt -= Nt(tt), kt < 0 && (kt += 1);
              return function() {
                const tt = 2091639 * rt + 2.3283064365386963e-10 * St;
                return rt = Bt, Bt = kt, kt = tt - (St = 0 | tt)
              }
            }(tt);
            this.p = function(tt) {
              const rt = new Uint8Array(256);
              for (let Bt = 0; Bt < 256; Bt++) rt[Bt] = Bt;
              for (let Bt = 0; Bt < 255; Bt++) {
                const kt = Bt + ~~(tt() * (256 - Bt)),
                  St = rt[Bt];
                rt[Bt] = rt[kt], rt[kt] = St
              }
              return rt
            }(rt), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
            for (let Bt = 0; Bt < 512; Bt++) this.perm[Bt] = this.p[255 & Bt], this.permMod12[Bt] = this.perm[Bt] % 12
          }
          noise2D(tt, rt) {
            const Bt = this.permMod12,
              kt = this.perm;
            let St = 0,
              Lt = 0,
              Yt = 0;
            const Dt = (tt + rt) * Nt,
              dt = Math.floor(tt + Dt),
              nt = Math.floor(rt + Dt),
              Ut = (dt + nt) * gt,
              Mt = tt - (dt - Ut),
              it = rt - (nt - Ut);
            let Wt, ft;
            Mt > it ? (Wt = 1, ft = 0) : (Wt = 0, ft = 1);
            const Kt = Mt - Wt + gt,
              Zt = it - ft + gt,
              Xt = Mt - 1 + 2 * gt,
              Qt = it - 1 + 2 * gt,
              wt = 255 & dt,
              ht = 255 & nt;
            let Ot = .5 - Mt * Mt - it * it;
            if (Ot >= 0) {
              const tt = 3 * Bt[wt + kt[ht]];
              Ot *= Ot, St = Ot * Ot * (xt[tt] * Mt + xt[tt + 1] * it)
            }
            let jt = .5 - Kt * Kt - Zt * Zt;
            if (jt >= 0) {
              const tt = 3 * Bt[wt + Wt + kt[ht + ft]];
              jt *= jt, Lt = jt * jt * (xt[tt] * Kt + xt[tt + 1] * Zt)
            }
            let Pt = .5 - Xt * Xt - Qt * Qt;
            if (Pt >= 0) {
              const tt = 3 * Bt[wt + 1 + kt[ht + 1]];
              Pt *= Pt, Yt = Pt * Pt * (xt[tt] * Xt + xt[tt + 1] * Qt)
            }
            return 70 * (St + Lt + Yt)
          }
          noise3D(tt, rt, Bt) {
            const kt = this.permMod12,
              St = this.perm;
            let Nt, gt, Dt, dt;
            const nt = (tt + rt + Bt) * Lt,
              Ut = Math.floor(tt + nt),
              Mt = Math.floor(rt + nt),
              it = Math.floor(Bt + nt),
              Wt = (Ut + Mt + it) * Yt,
              ft = tt - (Ut - Wt),
              Kt = rt - (Mt - Wt),
              Zt = Bt - (it - Wt);
            let Xt, Qt, wt, ht, Ot, jt;
            ft >= Kt ? Kt >= Zt ? (Xt = 1, Qt = 0, wt = 0, ht = 1, Ot = 1, jt = 0) : ft >= Zt ? (Xt = 1, Qt = 0, wt = 0, ht = 1, Ot = 0, jt = 1) : (Xt = 0, Qt = 0, wt = 1, ht = 1, Ot = 0, jt = 1) : Kt < Zt ? (Xt = 0, Qt = 0, wt = 1, ht = 0, Ot = 1, jt = 1) : ft < Zt ? (Xt = 0, Qt = 1, wt = 0, ht = 0, Ot = 1, jt = 1) : (Xt = 0, Qt = 1, wt = 0, ht = 1, Ot = 1, jt = 0);
            const Pt = ft - Xt + Yt,
              ct = Kt - Qt + Yt,
              bt = Zt - wt + Yt,
              mt = ft - ht + 2 * Yt,
              yt = Kt - Ot + 2 * Yt,
              Ft = Zt - jt + 2 * Yt,
              pt = ft - 1 + .5,
              st = Kt - 1 + .5,
              Ct = Zt - 1 + .5,
              Vt = 255 & Ut,
              Tt = 255 & Mt,
              ut = 255 & it;
            let Jt = .6 - ft * ft - Kt * Kt - Zt * Zt;
            if (Jt < 0) Nt = 0;
            else {
              const tt = 3 * kt[Vt + St[Tt + St[ut]]];
              Jt *= Jt, Nt = Jt * Jt * (xt[tt] * ft + xt[tt + 1] * Kt + xt[tt + 2] * Zt)
            }
            let At = .6 - Pt * Pt - ct * ct - bt * bt;
            if (At < 0) gt = 0;
            else {
              const tt = 3 * kt[Vt + Xt + St[Tt + Qt + St[ut + wt]]];
              At *= At, gt = At * At * (xt[tt] * Pt + xt[tt + 1] * ct + xt[tt + 2] * bt)
            }
            let qt = .6 - mt * mt - yt * yt - Ft * Ft;
            if (qt < 0) Dt = 0;
            else {
              const tt = 3 * kt[Vt + ht + St[Tt + Ot + St[ut + jt]]];
              qt *= qt, Dt = qt * qt * (xt[tt] * mt + xt[tt + 1] * yt + xt[tt + 2] * Ft)
            }
            let zt = .6 - pt * pt - st * st - Ct * Ct;
            if (zt < 0) dt = 0;
            else {
              const tt = 3 * kt[Vt + 1 + St[Tt + 1 + St[ut + 1]]];
              zt *= zt, dt = zt * zt * (xt[tt] * pt + xt[tt + 1] * st + xt[tt + 2] * Ct)
            }
            return 32 * (Nt + gt + Dt + dt)
          }
          noise4D(tt, rt, Bt, kt) {
            const St = this.perm;
            let Nt, gt, Lt, Yt, xt;
            const Ut = (tt + rt + Bt + kt) * Dt,
              Mt = Math.floor(tt + Ut),
              it = Math.floor(rt + Ut),
              Wt = Math.floor(Bt + Ut),
              ft = Math.floor(kt + Ut),
              Kt = (Mt + it + Wt + ft) * dt,
              Zt = tt - (Mt - Kt),
              Xt = rt - (it - Kt),
              Qt = Bt - (Wt - Kt),
              wt = kt - (ft - Kt);
            let ht = 0,
              Ot = 0,
              jt = 0,
              Pt = 0;
            Zt > Xt ? ht++ : Ot++, Zt > Qt ? ht++ : jt++, Zt > wt ? ht++ : Pt++, Xt > Qt ? Ot++ : jt++, Xt > wt ? Ot++ : Pt++, Qt > wt ? jt++ : Pt++;
            const ct = ht >= 3 ? 1 : 0,
              bt = Ot >= 3 ? 1 : 0,
              mt = jt >= 3 ? 1 : 0,
              yt = Pt >= 3 ? 1 : 0,
              Ft = ht >= 2 ? 1 : 0,
              pt = Ot >= 2 ? 1 : 0,
              st = jt >= 2 ? 1 : 0,
              Ct = Pt >= 2 ? 1 : 0,
              Vt = ht >= 1 ? 1 : 0,
              Tt = Ot >= 1 ? 1 : 0,
              ut = jt >= 1 ? 1 : 0,
              Jt = Pt >= 1 ? 1 : 0,
              At = Zt - ct + dt,
              qt = Xt - bt + dt,
              zt = Qt - mt + dt,
              lt = wt - yt + dt,
              ot = Zt - Ft + 2 * dt,
              et = Xt - pt + 2 * dt,
              Ht = Qt - st + 2 * dt,
              vt = wt - Ct + 2 * dt,
              It = Zt - Vt + 3 * dt,
              Gt = Xt - Tt + 3 * dt,
              Rt = Qt - ut + 3 * dt,
              Et = wt - Jt + 3 * dt,
              tr = Zt - 1 + 4 * dt,
              rr = Xt - 1 + 4 * dt,
              Br = Qt - 1 + 4 * dt,
              kr = wt - 1 + 4 * dt,
              Sr = 255 & Mt,
              Nr = 255 & it,
              gr = 255 & Wt,
              Lr = 255 & ft;
            let Yr = .6 - Zt * Zt - Xt * Xt - Qt * Qt - wt * wt;
            if (Yr < 0) Nt = 0;
            else {
              const tt = St[Sr + St[Nr + St[gr + St[Lr]]]] % 32 * 4;
              Yr *= Yr, Nt = Yr * Yr * (nt[tt] * Zt + nt[tt + 1] * Xt + nt[tt + 2] * Qt + nt[tt + 3] * wt)
            }
            let Dr = .6 - At * At - qt * qt - zt * zt - lt * lt;
            if (Dr < 0) gt = 0;
            else {
              const tt = St[Sr + ct + St[Nr + bt + St[gr + mt + St[Lr + yt]]]] % 32 * 4;
              Dr *= Dr, gt = Dr * Dr * (nt[tt] * At + nt[tt + 1] * qt + nt[tt + 2] * zt + nt[tt + 3] * lt)
            }
            let dr = .6 - ot * ot - et * et - Ht * Ht - vt * vt;
            if (dr < 0) Lt = 0;
            else {
              const tt = St[Sr + Ft + St[Nr + pt + St[gr + st + St[Lr + Ct]]]] % 32 * 4;
              dr *= dr, Lt = dr * dr * (nt[tt] * ot + nt[tt + 1] * et + nt[tt + 2] * Ht + nt[tt + 3] * vt)
            }
            let xr = .6 - It * It - Gt * Gt - Rt * Rt - Et * Et;
            if (xr < 0) Yt = 0;
            else {
              const tt = St[Sr + Vt + St[Nr + Tt + St[gr + ut + St[Lr + Jt]]]] % 32 * 4;
              xr *= xr, Yt = xr * xr * (nt[tt] * It + nt[tt + 1] * Gt + nt[tt + 2] * Rt + nt[tt + 3] * Et)
            }
            let nr = .6 - tr * tr - rr * rr - Br * Br - kr * kr;
            if (nr < 0) xt = 0;
            else {
              const tt = St[Sr + 1 + St[Nr + 1 + St[gr + 1 + St[Lr + 1]]]] % 32 * 4;
              nr *= nr, xt = nr * nr * (nt[tt] * tr + nt[tt + 1] * rr + nt[tt + 2] * Br + nt[tt + 3] * kr)
            }
            return 27 * (Nt + gt + Lt + Yt + xt)
          }
        };
        var Mt = Bt(65986),
          it = Bt(65992);

        function Wt(tt, rt, Bt) {
          return Math.abs(tt[0] - rt) + Math.abs(tt[1] - Bt)
        }

        function ft(tt, rt) {
          const Bt = tt[0] - rt[0],
            kt = tt[1] - rt[1];
          return Bt * Bt + kt * kt
        }

        function Kt(tt, rt, Bt) {
          const kt = tt[0] - rt,
            St = tt[1] - Bt;
          return kt * kt + St * St
        }

        function Zt(tt, rt, Bt) {
          const kt = tt[0] - rt,
            St = tt[1] - Bt;
          return Math.sqrt(kt * kt + St * St)
        }

        function Xt(tt, rt, Bt) {
          const kt = ft(rt, Bt),
            St = ((tt[0] - rt[0]) * (Bt[0] - rt[0]) + (tt[1] - rt[1]) * (Bt[1] - rt[1])) / kt;
          let Nt, gt, Lt;
          return St < 0 ? (Nt = rt[0], gt = rt[1], Lt = 0) : St > 1 ? (Nt = Bt[0], gt = Bt[1], Lt = 1) : (Nt = rt[0] + St * (Bt[0] - rt[0]), gt = rt[1] + St * (Bt[1] - rt[1]), Lt = St), {
            ud: Zt(tt, Nt, gt),
            fracAlong: Lt,
            lineSegmentLength: Math.sqrt(kt)
          }
        }

        function Qt(tt, rt, Bt) {
          const kt = ft(rt, Bt),
            St = ((tt[0] - rt[0]) * (Bt[0] - rt[0]) + (tt[1] - rt[1]) * (Bt[1] - rt[1])) / kt;
          return Zt(tt, rt[0] + St * (Bt[0] - rt[0]), rt[1] + St * (Bt[1] - rt[1]))
        }

        function wt(tt) {
          if (Math.abs(tt[0]) < 1e-4) tt[0] = 0, tt[1] = 1;
          else {
            const rt = Math.sqrt(tt[0] * tt[0] + tt[1] * tt[1]);
            tt[0] = tt[0] / rt, tt[1] = tt[1] / rt
          }
        }

        function ht(tt) {
          let rt = 0;
          for (const {
              amplitude: Bt
            }
            of tt.customOctaves) rt += Bt;
          return rt
        }
        class Ot {
          constructor(tt, rt) {
            if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== rt, "Seed must be defined"), this.customOctaves = tt, this.seed = rt, this.native = (0, it.U)(rt, tt), null === this.native)
              for (let Bt = 0; Bt < tt.length; Bt++) this._simplexes.push(new Ut(`${rt}${Bt}`))
          }
          maxMagnitude() {
            let tt = 1;
            for (const {
                amplitude: rt
              }
              of this.customOctaves) tt += Math.abs(rt);
            return tt
          }
          getOctaves(tt, rt) {
            if (null !== this.native) return this.native.getOctaves(tt, rt);
            let Bt = 0;
            for (let kt = 0; kt < this.customOctaves.length; kt++) {
              const {
                amplitude: St,
                frequency: Nt
              } = this.customOctaves[kt];
              Bt += this._simplexes[kt].noise2D(tt * Nt, rt * Nt) * St
            }
            return Bt
          }
        }
        class jt {
          constructor(tt, rt, Bt) {
            this.customOctaves = void 0, this._simplexes = [], this.remainingAmplitudes = void 0, this.threshold = void 0, this.native = void 0, console.assert(void 0 !== Bt, "Seed must be defined"), this.customOctaves = tt, this.threshold = rt, this.remainingAmplitudes = new Array(tt.length);
            let kt = 0;
            for (let St = this.remainingAmplitudes.length - 1; St >= 0; St--) kt += this.customOctaves[St].amplitude, this.remainingAmplitudes[St] = kt;
            if (this.native = (0, it.U)(Bt, tt, {
                remaining: this.remainingAmplitudes,
                low: rt.low,
                high: rt.high
              }), null === this.native)
              for (let St = 0; St < tt.length; St++) this._simplexes.push(new Ut(`${Bt}${St}`))
          }
          getOctaves(tt, rt) {
            if (null !== this.native) return this.native.getOctaves(tt, rt);
            let Bt = 0;
            for (let kt = 0; kt < this.customOctaves.length; kt++) {
              if (Bt - this.remainingAmplitudes[kt] > this.threshold.high || Bt + this.remainingAmplitudes[kt] < this.threshold.low) return Mt.b;
              const {
                amplitude: St,
                frequency: Nt
              } = this.customOctaves[kt];
              Bt += this._simplexes[kt].noise2D(tt * Nt, rt * Nt) * St
            }
            return Bt
          }
        }
        class Pt {
          constructor(tt, rt) {
            let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Int16Array(tt * tt);
            this.chunkBottomLeft = rt, this.array = void 0, this.array = St()(Bt, [tt, tt])
          }
          set(tt, rt, Bt) {
            this.array.set(tt - this.chunkBottomLeft[0], rt - this.chunkBottomLeft[1], Bt)
          }
          get(tt, rt) {
            return this.array.get(tt - this.chunkBottomLeft[0], rt - this.chunkBottomLeft[1])
          }
          int16DataAt(tt, rt) {
            return this.chunkBottomLeft[0] === tt && this.chunkBottomLeft[1] === rt ? this.array.data : null
          }
        }
        class ct {
          constructor(tt, rt, Bt, kt) {
            let Nt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Int16Array(tt * tt * Bt * kt);
            if (this.chunkBottomLeft = rt, this.chunkTopRight = void 0, this.array = void 0, Nt.length !== tt * tt * Bt * kt) throw new Error(`Int16FourDArray data holds ${Nt.length} values, not ${tt*tt*Bt*kt}`);
            this.chunkTopRight = [this.chunkBottomLeft[0] + tt - 1, this.chunkBottomLeft[1] + tt - 1], this.array = St()(Nt, [tt, tt, Bt, kt])
          }
          isInBounds(tt, rt) {
            return tt >= this.chunkBottomLeft[0] && tt <= this.chunkTopRight[0] && rt >= this.chunkBottomLeft[1] && rt <= this.chunkTopRight[1]
          }
          set(tt, rt, Bt, kt, St) {
            this.array.set(tt - this.chunkBottomLeft[0], rt - this.chunkBottomLeft[1], Bt, kt, St)
          }
          get(tt, rt, Bt, kt) {
            return this.array.get(tt - this.chunkBottomLeft[0], rt - this.chunkBottomLeft[1], Bt, kt)
          }
          int16DataAt(tt, rt) {
            return this.chunkBottomLeft[0] === tt && this.chunkBottomLeft[1] === rt ? this.array.data : null
          }
          fill(tt) {
            for (let rt = 0; rt < this.array.shape[0]; rt++)
              for (let Bt = 0; Bt < this.array.shape[1]; Bt++)
                for (let kt = 0; kt < this.array.shape[2]; kt++)
                  for (let St = 0; St < this.array.shape[3]; St++) this.array.set(rt, Bt, kt, St, tt)
          }
        }
        class bt {
          constructor(tt, rt, Bt) {
            let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Int16Array(tt * tt * Bt);
            this.chunkBottomLeft = rt, this.chunkTopRight = void 0, this.array = void 0, this.chunkTopRight = [this.chunkBottomLeft[0] + tt - 1, this.chunkBottomLeft[1] + tt - 1], this.array = St()(kt, [tt, tt, Bt])
          }
          isInBounds(tt, rt) {
            return tt >= this.chunkBottomLeft[0] && tt <= this.chunkTopRight[0] && rt >= this.chunkBottomLeft[1] && rt <= this.chunkTopRight[1]
          }
          set(tt, rt, Bt, kt) {
            this.array.set(tt - this.chunkBottomLeft[0], rt - this.chunkBottomLeft[1], Bt, kt)
          }
          get(tt, rt, Bt) {
            return this.array.get(tt - this.chunkBottomLeft[0], rt - this.chunkBottomLeft[1], Bt)
          }
          int16DataAt(tt, rt) {
            return this.chunkBottomLeft[0] === tt && this.chunkBottomLeft[1] === rt ? this.array.data : null
          }
        }
        class mt {
          constructor(tt, rt) {
            let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.chunkBottomLeft = rt, this.needOutsideChunkDist = Bt, this.chunkTopRight = void 0, this.array = void 0;
            const kt = tt + 2 * Bt,
              Nt = new Array(kt * kt);
            this.chunkTopRight = [this.chunkBottomLeft[0] + tt - 1, this.chunkBottomLeft[1] + tt - 1], this.array = St()(Nt, [kt, kt])
          }
          isInBounds(tt, rt) {
            return tt >= this.chunkBottomLeft[0] && tt <= this.chunkTopRight[0] && rt >= this.chunkBottomLeft[1] && rt <= this.chunkTopRight[1]
          }
          set(tt, rt, Bt) {
            this.array.set(tt - this.chunkBottomLeft[0] + this.needOutsideChunkDist, rt - this.chunkBottomLeft[1] + this.needOutsideChunkDist, Bt)
          }
          get(tt, rt) {
            return this.array.get(tt - this.chunkBottomLeft[0] + this.needOutsideChunkDist, rt - this.chunkBottomLeft[1] + this.needOutsideChunkDist)
          }
        }
        class yt {
          constructor(tt, rt) {
            this.innerContiguousArray = tt, this.generator = rt, this.outerSparseArray = []
          }
          static create(tt, rt, Bt) {
            const kt = new mt(tt, rt);
            for (let St = rt[0]; St < rt[0] + tt; St++)
              for (let Nt = rt[1]; Nt < rt[1] + tt; Nt++) {
                const tt = Bt.generate(St, Nt);
                kt.set(St, Nt, tt)
              }
            return new yt(kt, Bt)
          }
          getOrGenerate(tt, rt) {
            var Bt;
            if (this.innerContiguousArray.isInBounds(tt, rt)) return this.innerContiguousArray.get(tt, rt);
            let kt = null === (Bt = this.outerSparseArray[tt]) || void 0 === Bt ? void 0 : Bt[rt];
            return void 0 !== kt || (kt = this.generator.generate(tt, rt), this.outerSparseArray[tt] || (this.outerSparseArray[tt] = []), this.outerSparseArray[tt][rt] = kt), kt
          }
        }
        class Ft {
          constructor(tt) {
            this.generator = tt, this.cache = new Map
          }
          getOrGenerate(tt, rt) {
            let Bt = this.cache.get(tt);
            if (void 0 !== Bt) {
              const tt = Bt.get(rt);
              if (void 0 !== tt) return tt
            } else Bt = new Map, this.cache.set(tt, Bt);
            const kt = this.generator.generate(tt, rt);
            return Bt.set(rt, kt), kt
          }
        }
        class pt {
          constructor() {
            this.columns = [], this.lastX = NaN, this.lastZ = NaN, this.lastColumn = void 0
          }
          get(tt, rt) {
            if (tt !== this.lastX || rt !== this.lastZ) {
              var Bt;
              const kt = null === (Bt = this.columns[tt]) || void 0 === Bt ? void 0 : Bt[rt];
              if (void 0 === kt) return;
              this.keep(tt, rt, kt)
            }
            return this.lastColumn
          }
          getOrCreate(tt, rt) {
            return tt === this.lastX && rt === this.lastZ || this.keep(tt, rt, (this.columns[tt] ??= [])[rt] ??= []), this.lastColumn
          }
          keep(tt, rt, Bt) {
            this.lastX = tt, this.lastZ = rt, this.lastColumn = Bt
          }
        }
        class st {
          constructor() {
            this.columns = new pt
          }
          get(tt, rt, Bt) {
            var kt;
            return null === (kt = this.columns.get(tt, rt)) || void 0 === kt ? void 0 : kt[Bt]
          }
          set(tt, rt, Bt, kt) {
            this.columns.getOrCreate(tt, rt)[Bt] = kt
          }
        }
        class Ct {
          constructor(tt, rt) {
            this.outerSparseArray = tt, this.innerContiguousArray = rt
          }
          get(tt, rt, Bt) {
            if (this.innerContiguousArray.isInBounds(tt, rt)) return this.innerContiguousArray.get(tt, rt, Bt);
            const kt = this.outerSparseArray.get(tt, rt, Bt);
            if (void 0 === kt) throw new Error(`Number not found for x=${tt}, z=${rt}, thirdIndex=${Bt}`);
            return kt
          }
          int16DataAt(tt, rt) {
            return this.innerContiguousArray.int16DataAt(tt, rt)
          }
        }
        const Vt = new class {
          get(tt, rt, Bt) {}
        };
        class Tt {
          constructor(tt, rt) {
            this.innerContiguousArray = tt, this.generator = rt, this.outerSparseArray = new st
          }
          static create(tt, rt, Bt, kt) {
            const St = new bt(tt, rt, Bt);
            for (let Nt = rt[0]; Nt < rt[0] + tt; Nt++)
              for (let Bt = rt[1]; Bt < rt[1] + tt; Bt++) kt.generateAndSet(Nt, Bt, St);
            return new Tt(St, kt)
          }
          static fromInner(tt, rt, Bt, kt, St) {
            return new Tt(new bt(rt, Bt, kt, tt), St)
          }
          getOrGenerate(tt, rt, Bt) {
            if (this.innerContiguousArray.isInBounds(tt, rt)) return this.innerContiguousArray.get(tt, rt, Bt);
            {
              const kt = this.outerSparseArray.get(tt, rt, Bt);
              if (void 0 !== kt) return kt
            }
            return this.generator.generateAndSet(tt, rt, this.outerSparseArray), this.outerSparseArray.get(tt, rt, Bt)
          }
          viewJustInnerChunk() {
            return new Ct(Vt, this.innerContiguousArray)
          }
        }
        class ut {
          constructor() {
            this.columns = new pt
          }
          get(tt, rt, Bt, kt) {
            var St, Nt;
            return null === (St = this.columns.get(tt, rt)) || void 0 === St || null === (Nt = St[Bt]) || void 0 === Nt ? void 0 : Nt[kt]
          }
          set(tt, rt, Bt, kt, St) {
            const Nt = this.columns.getOrCreate(tt, rt);
            Nt[Bt] || (Nt[Bt] = []), Nt[Bt][kt] = St
          }
        }
        class Jt {
          constructor(tt, rt) {
            this.outerSparseArray = tt, this.innerContiguousArray = rt
          }
          get(tt, rt, Bt, kt) {
            if (this.innerContiguousArray.isInBounds(tt, rt)) return this.innerContiguousArray.get(tt, rt, Bt, kt);
            const St = this.outerSparseArray.get(tt, rt, Bt, kt);
            if (void 0 === St) throw new Error(`Number not found for x=${tt}, z=${rt}, thirdIndex=${Bt}, fourthIndex=${kt}`);
            return St
          }
          int16DataAt(tt, rt) {
            return this.innerContiguousArray.int16DataAt(tt, rt)
          }
        }
        const At = new class {
          get(tt, rt, Bt, kt) {}
        };
        class qt {
          constructor(tt, rt) {
            this.innerContiguousArray = tt, this.generator = rt, this.outerSparseArray = new ut
          }
          static create(tt, rt, Bt, kt, St) {
            const Nt = new ct(tt, rt, Bt, kt);
            for (let gt = rt[0]; gt < rt[0] + tt; gt++)
              for (let Bt = rt[1]; Bt < rt[1] + tt; Bt++) St.generateAndSet(gt, Bt, Nt);
            return new qt(Nt, St)
          }
          static fromInner(tt, rt, Bt, kt, St, Nt) {
            const gt = new ct(rt, Bt, kt, St, tt);
            return new qt(gt, Nt)
          }
          getOrGenerate(tt, rt, Bt, kt) {
            if (this.innerContiguousArray.isInBounds(tt, rt)) return this.innerContiguousArray.get(tt, rt, Bt, kt);
            {
              const St = this.outerSparseArray.get(tt, rt, Bt, kt);
              if (void 0 !== St) return St
            }
            return this.generator.generateAndSet(tt, rt, this.outerSparseArray), this.outerSparseArray.get(tt, rt, Bt, kt)
          }
          viewJustInnerChunk() {
            return new Jt(At, this.innerContiguousArray)
          }
        }
      },
      65986: (tt, rt, Bt) => {
        Bt.d(rt, {
          b: () => Yt,
          c: () => gt,
          f: () => Dt,
          h: () => Nt,
          i: () => Lt,
          j: () => St,
          m: () => kt
        });
        const kt = {
            seaLevel: 0,
            bedrockLevel: -100
          },
          St = -1e4,
          Nt = 1e4,
          gt = 15,
          Lt = -1e4,
          Yt = -1e4,
          Dt = 2
      },
      65999: (tt, rt, Bt) => {
        Bt.d(rt, {
          d: () => St,
          h: () => kt,
          i: () => Yt,
          m: () => Lt,
          q: () => gt,
          s: () => Nt
        });
        let kt = function(tt) {
            return tt[tt.GroundHeight = 0] = "GroundHeight", tt[tt.WaterHeight = 1] = "WaterHeight", tt[tt.CavesAllowedBelowY = 2] = "CavesAllowedBelowY", tt[tt.IsLake = 3] = "IsLake", tt[tt.NumFields = 4] = "NumFields", tt
          }({}),
          St = function(tt) {
            return tt[tt.FloorY = 0] = "FloorY", tt[tt.CeilingY = 1] = "CeilingY", tt[tt.NumFields = 2] = "NumFields", tt
          }({});
        const Nt = ["Cave Golem", "Draugr Zombie", "Draugr Skeleton", "Frost Golem", "Frost Zombie", "Frost Skeleton", "Draugr Knight", "Draugr Huntress", "Magma Golem"];
        let gt = function(tt) {
            return tt[tt.SURFACE = 0] = "SURFACE", tt[tt.UNDERGROUND = 1] = "UNDERGROUND", tt
          }({}),
          Lt = function(tt) {
            return tt[tt.HIGH = 0] = "HIGH", tt[tt.MEDIUM = 1] = "MEDIUM", tt[tt.VERY_HIGH = 2] = "VERY_HIGH", tt
          }({}),
          Yt = function(tt) {
            return tt[tt.DistanceToNearestFixedPrefab = 0] = "DistanceToNearestFixedPrefab", tt[tt.HeightOfNearestFixedPrefab = 1] = "HeightOfNearestFixedPrefab", tt[tt.NumFields = 2] = "NumFields", tt
          }({})
      },
      3863: (tt, rt, Bt) => {
        Bt.d(rt, {
          b: () => Yt,
          f: () => Nt,
          g: () => kt,
          h: () => Lt,
          i: () => gt,
          k: () => St
        });
        class kt {
          constructor(tt) {
            this.a = void 0, this.reseed(tt)
          }
          reseed(tt) {
            let rt = 2166136261;
            for (let Bt = 0; Bt < tt.length; Bt++) rt = Math.imul(rt ^ tt.charCodeAt(Bt), 16777619);
            this.a = rt
          }
          next() {
            let tt = this.a += 1831565813;
            return tt = Math.imul(tt ^ tt >>> 15, 1 | tt), tt ^= tt + Math.imul(tt ^ tt >>> 7, 61 | tt), ((tt ^ tt >>> 14) >>> 0) / 4294967296
          }
        }

        function St(tt, rt) {
          for (let Bt = 0; Bt < tt.length; Bt++) {
            const kt = Bt + Math.floor(rt.next() * (tt.length - Bt));
            [tt[Bt], tt[kt]] = [tt[kt], tt[Bt]]
          }
          return tt
        }
        class Nt {
          constructor(tt) {
            if (this.distribution = void 0, tt.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(tt)}`);
            const rt = new Set;
            let Bt = 0;
            for (const St of tt) {
              const kt = St.value;
              if (rt.has(kt)) throw new Error(`Values must be unique: ${JSON.stringify(tt)}`);
              rt.add(kt);
              const Nt = St.weight;
              if (Nt <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(tt)}`);
              Bt += Nt
            }
            let kt = 0;
            this.distribution = tt.map((tt => {
              let {
                weight: rt,
                value: St
              } = tt;
              return kt += rt / Bt, {
                cumulativeProbability: kt,
                value: St
              }
            }))
          }
          sample(tt) {
            const rt = tt.next();
            for (const Bt of this.distribution)
              if (rt < Bt.cumulativeProbability) return Bt.value;
            return this.distribution[this.distribution.length - 1].value
          }
        }
        class gt {
          constructor(tt, rt) {
            let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.offset = void 0, this.multiplier = void 0, tt > rt) throw new Error(`Min must be less than or equal to Max, but Min=${tt} and Max=${rt}`);
            Bt ? (this.multiplier = tt - rt, this.offset = rt) : (this.multiplier = rt - tt, this.offset = tt)
          }
          sample(tt) {
            return tt.next() * this.multiplier + this.offset
          }
        }
        class Lt {
          constructor(tt, rt) {
            let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new gt(tt, rt, Bt), !Number.isInteger(tt) || !Number.isInteger(rt)) throw new Error(`Min and Max must be integers, but Min=${tt} and Max=${rt}`)
          }
          sample(tt) {
            const rt = this.uniformRealDistribution.sample(tt);
            return Math.floor(rt)
          }
        }
        class Yt {
          constructor(tt) {
            this.probability = tt
          }
          sample(tt) {
            return tt.next() < this.probability
          }
        }
      },
      467: (tt, rt, Bt) => {
        Bt.d(rt, {
          D: () => Yt,
          M: () => xt,
          d: () => Lt,
          f: () => gt,
          i: () => St,
          t: () => Nt,
          v: () => nt,
          w: () => Dt,
          y: () => Ut,
          z: () => Mt
        });
        var kt = Bt(469);
        const St = 36;
        let Nt = function(tt) {
            return tt[tt.Maple = 0] = "Maple", tt[tt.Pine = 1] = "Pine", tt[tt.Plum = 2] = "Plum", tt[tt.Cedar = 4] = "Cedar", tt[tt.Aspen = 5] = "Aspen", tt[tt.Jungle = 6] = "Jungle", tt[tt.Palm = 7] = "Palm", tt[tt.AutumnMaple = 8] = "AutumnMaple", tt[tt.Pear = 9] = "Pear", tt[tt.Cherry = 10] = "Cherry", tt[tt.Spectral = 11] = "Spectral", tt[tt.Mango = 12] = "Mango", tt[tt.AutumnAspen = 13] = "AutumnAspen", tt[tt.Dead = 14] = "Dead", tt[tt.FallenLog = 15] = "FallenLog", tt
          }({}),
          gt = function(tt) {
            return tt[tt.COMMON = 0] = "COMMON", tt[tt.UNCOMMON = 1] = "UNCOMMON", tt[tt.RARE = 2] = "RARE", tt[tt.EPIC = 3] = "EPIC", tt[tt.LEGENDARY = 4] = "LEGENDARY", tt
          }({}),
          Lt = function(tt) {
            return tt[tt.PLAINS = 0] = "PLAINS", tt[tt.AUTUMN = 1] = "AUTUMN", tt[tt.OASIS = 2] = "OASIS", tt
          }({});

        function Yt(tt) {
          return void 0 === tt || null === tt
        }
        const Dt = 32,
          dt = 0 | Math.log2(Dt);

        function xt(tt) {
          return tt >> dt
        }

        function nt(tt) {
          return tt << dt
        }

        function Ut(tt) {
          return JSON.stringify(tt)
        }
        Ut(new Array(St).fill(null));
        kt.d, Number(atob("NQ==")), Number(atob("MTM="));

        function Mt(tt, rt) {
          if ("Air" === tt) return 0;
          const Bt = rt[tt];
          return null === Bt || void 0 === Bt ? void 0 : Bt.id
        }
      },
      469: (tt, rt, Bt) => {
        Bt.d(rt, {
          d: () => kt
        });
        const kt = 897
      },
      2188: tt => {
        const rt = "object" === typeof performance && performance && "function" === typeof performance.now ? performance : Date,
          Bt = () => rt.now(),
          kt = tt => tt === 1 / 0 || (tt => tt && tt === Math.floor(tt) && tt > 0 && isFinite(tt))(tt);
        class St {
          constructor() {
            let {
              max: tt = 1 / 0,
              ttl: rt,
              updateAgeOnGet: Bt = !1,
              checkAgeOnGet: St = !1,
              noUpdateTTL: Nt = !1,
              dispose: gt,
              noDisposeOnSet: Lt = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            if (this.expirations = Object.create(null), this.data = new Map, this.expirationMap = new Map, void 0 !== rt && !kt(rt)) throw new TypeError("ttl must be positive integer or Infinity if set");
            if (!kt(tt)) throw new TypeError("max must be positive integer or Infinity");
            if (this.ttl = rt, this.max = tt, this.updateAgeOnGet = !!Bt, this.checkAgeOnGet = !!St, this.noUpdateTTL = !!Nt, this.noDisposeOnSet = !!Lt, void 0 !== gt) {
              if ("function" !== typeof gt) throw new TypeError("dispose must be function if set");
              this.dispose = gt
            }
            this.timer = void 0, this.timerExpiration = void 0
          }
          setTimer(tt, rt) {
            if (this.timerExpiration < tt) return;
            this.timer && clearTimeout(this.timer);
            const kt = setTimeout((() => {
              this.timer = void 0, this.timerExpiration = void 0, this.purgeStale();
              for (const tt in this.expirations) {
                this.setTimer(tt, Math.max(0, tt - Bt()));
                break
              }
            }), rt);
            kt.unref && kt.unref(), this.timerExpiration = tt, this.timer = kt
          }
          cancelTimer() {
            this.timer && (clearTimeout(this.timer), this.timerExpiration = void 0, this.timer = void 0)
          }
          cancelTimers() {
            return process.emitWarning('TTLCache.cancelTimers has been renamed to TTLCache.cancelTimer (no "s"), and will be removed in the next major version update'), this.cancelTimer()
          }
          clear() {
            const tt = this.dispose !== St.prototype.dispose ? [...this] : [];
            this.data.clear(), this.expirationMap.clear(), this.cancelTimer(), this.expirations = Object.create(null);
            for (const [rt, Bt] of tt) this.dispose(Bt, rt, "delete")
          }
          setTTL(tt) {
            let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.ttl;
            const kt = this.expirationMap.get(tt);
            if (void 0 !== kt) {
              const rt = this.expirations[kt];
              !rt || rt.length <= 1 ? delete this.expirations[kt] : this.expirations[kt] = rt.filter((rt => rt !== tt))
            }
            if (rt !== 1 / 0) {
              const kt = Math.floor(Bt() + rt);
              this.expirationMap.set(tt, kt), this.expirations[kt] || (this.expirations[kt] = [], this.setTimer(kt, rt)), this.expirations[kt].push(tt)
            } else this.expirationMap.set(tt, 1 / 0)
          }
          set(tt, rt) {
            let {
              ttl: Bt = this.ttl,
              noUpdateTTL: St = this.noUpdateTTL,
              noDisposeOnSet: Nt = this.noDisposeOnSet
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            if (!kt(Bt)) throw new TypeError("ttl must be positive integer or Infinity");
            if (this.expirationMap.has(tt)) {
              St || this.setTTL(tt, Bt);
              const kt = this.data.get(tt);
              kt !== rt && (this.data.set(tt, rt), Nt || this.dispose(kt, tt, "set"))
            } else this.setTTL(tt, Bt), this.data.set(tt, rt);
            for (; this.size > this.max;) this.purgeToCapacity();
            return this
          }
          has(tt) {
            return this.data.has(tt)
          }
          getRemainingTTL(tt) {
            const rt = this.expirationMap.get(tt);
            return rt === 1 / 0 ? rt : void 0 !== rt ? Math.max(0, Math.ceil(rt - Bt())) : 0
          }
          get(tt) {
            let {
              updateAgeOnGet: rt = this.updateAgeOnGet,
              ttl: Bt = this.ttl,
              checkAgeOnGet: kt = this.checkAgeOnGet
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const St = this.data.get(tt);
            if (!kt || 0 !== this.getRemainingTTL(tt)) return rt && this.setTTL(tt, Bt), St;
            this.delete(tt)
          }
          dispose(tt, rt) {}
          delete(tt) {
            const rt = this.expirationMap.get(tt);
            if (void 0 !== rt) {
              const Bt = this.data.get(tt);
              this.data.delete(tt), this.expirationMap.delete(tt);
              const kt = this.expirations[rt];
              return kt && (kt.length <= 1 ? delete this.expirations[rt] : this.expirations[rt] = kt.filter((rt => rt !== tt))), this.dispose(Bt, tt, "delete"), 0 === this.size && this.cancelTimer(), !0
            }
            return !1
          }
          purgeToCapacity() {
            for (const tt in this.expirations) {
              const rt = this.expirations[tt];
              if (!(this.size - rt.length >= this.max)) {
                const tt = this.size - this.max,
                  Bt = [];
                for (const kt of rt.splice(0, tt)) Bt.push([kt, this.data.get(kt)]), this.data.delete(kt), this.expirationMap.delete(kt);
                for (const [rt, kt] of Bt) this.dispose(kt, rt, "evict");
                return
              } {
                delete this.expirations[tt];
                const Bt = [];
                for (const tt of rt) Bt.push([tt, this.data.get(tt)]), this.data.delete(tt), this.expirationMap.delete(tt);
                for (const [tt, rt] of Bt) this.dispose(rt, tt, "evict")
              }
            }
          }
          get size() {
            return this.data.size
          }
          purgeStale() {
            const tt = Math.ceil(Bt());
            for (const rt in this.expirations) {
              if ("Infinity" === rt || rt > tt) return;
              const Bt = [...this.expirations[rt] || []],
                kt = [];
              delete this.expirations[rt];
              for (const tt of Bt) kt.push([tt, this.data.get(tt)]), this.data.delete(tt), this.expirationMap.delete(tt);
              for (const [tt, rt] of kt) this.dispose(rt, tt, "stale")
            }
            0 === this.size && this.cancelTimer()
          }* entries() {
            for (const tt in this.expirations)
              for (const rt of this.expirations[tt]) yield [rt, this.data.get(rt)]
          }* keys() {
            for (const tt in this.expirations)
              for (const rt of this.expirations[tt]) yield rt
          }* values() {
            for (const tt in this.expirations)
              for (const rt of this.expirations[tt]) yield this.data.get(rt)
          } [Symbol.iterator]() {
            return this.entries()
          }
        }
        tt.exports = St
      },
      65949: tt => {
        tt.exports = function(tt) {
          for (var rt = new Array(tt), Bt = 0; Bt < tt; ++Bt) rt[Bt] = Bt;
          return rt
        }
      },
      65957: tt => {
        function rt(tt) {
          return !!tt.constructor && "function" === typeof tt.constructor.isBuffer && tt.constructor.isBuffer(tt)
        }
        tt.exports = function(tt) {
          return null != tt && (rt(tt) || function(tt) {
            return "function" === typeof tt.readFloatLE && "function" === typeof tt.slice && rt(tt.slice(0, 0))
          }(tt) || !!tt._isBuffer)
        }
      },
      66080: tt => {
        tt.exports = function(tt, rt) {
          rt = rt || 2;
          for (var Bt = 2 * (tt = tt || 1) + 1, kt = Math.pow(Bt, rt) - 1, St = new Array(kt), Nt = 0; Nt < kt; Nt++)
            for (var gt = St[Nt] = new Array(rt), Lt = Nt < kt / 2 ? Nt : Nt + 1, Yt = 1; Yt <= rt; Yt++) {
              var Dt = Lt % Math.pow(Bt, Yt);
              gt[Yt - 1] = Dt / Math.pow(Bt, Yt - 1) - tt, Lt -= Dt
            }
          return St
        }
      },
      65945: (tt, rt, Bt) => {
        var kt = Bt(65949),
          St = Bt(65957),
          Nt = "undefined" !== typeof Float64Array;

        function gt(tt, rt) {
          return tt[0] - rt[0]
        }

        function Lt() {
          var tt, rt = this.stride,
            Bt = new Array(rt.length);
          for (tt = 0; tt < Bt.length; ++tt) Bt[tt] = [Math.abs(rt[tt]), tt];
          Bt.sort(gt);
          var kt = new Array(Bt.length);
          for (tt = 0; tt < kt.length; ++tt) kt[tt] = Bt[tt][1];
          return kt
        }

        function Yt(tt, rt) {
          var Bt = ["View", rt, "d", tt].join("");
          rt < 0 && (Bt = "View_Nil" + tt);
          var St = "generic" === tt;
          if (-1 === rt) {
            var Nt = "function " + Bt + "(a){this.data=a;};var proto=" + Bt + ".prototype;proto.dtype='" + tt + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + Bt + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + Bt + "(a){return new " + Bt + "(a);}";
            return new Function(Nt)()
          }
          if (0 === rt) {
            Nt = "function " + Bt + "(a,d) {this.data = a;this.offset = d};var proto=" + Bt + ".prototype;proto.dtype='" + tt + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + Bt + "_copy() {return new " + Bt + "(this.data,this.offset)};proto.pick=function " + Bt + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + Bt + "_get(){return " + (St ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + Bt + "_set(v){return " + (St ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + Bt + "(a,b,c,d){return new " + Bt + "(a,d)}";
            return new Function("TrivialArray", Nt)(Dt[tt][0])
          }
          Nt = ["'use strict'"];
          var gt = kt(rt),
            Yt = gt.map((function(tt) {
              return "i" + tt
            })),
            dt = "this.offset+" + gt.map((function(tt) {
              return "this.stride[" + tt + "]*i" + tt
            })).join("+"),
            xt = gt.map((function(tt) {
              return "b" + tt
            })).join(","),
            nt = gt.map((function(tt) {
              return "c" + tt
            })).join(",");
          Nt.push("function " + Bt + "(a," + xt + "," + nt + ",d){this.data=a", "this.shape=[" + xt + "]", "this.stride=[" + nt + "]", "this.offset=d|0}", "var proto=" + Bt + ".prototype", "proto.dtype='" + tt + "'", "proto.dimension=" + rt), Nt.push("Object.defineProperty(proto,'size',{get:function " + Bt + "_size(){return " + gt.map((function(tt) {
            return "this.shape[" + tt + "]"
          })).join("*"), "}})"), 1 === rt ? Nt.push("proto.order=[0]") : (Nt.push("Object.defineProperty(proto,'order',{get:"), rt < 4 ? (Nt.push("function " + Bt + "_order(){"), 2 === rt ? Nt.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === rt && Nt.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : Nt.push("ORDER})")), Nt.push("proto.set=function " + Bt + "_set(" + Yt.join(",") + ",v){"), St ? Nt.push("return this.data.set(" + dt + ",v)}") : Nt.push("return this.data[" + dt + "]=v}"), Nt.push("proto.get=function " + Bt + "_get(" + Yt.join(",") + "){"), St ? Nt.push("return this.data.get(" + dt + ")}") : Nt.push("return this.data[" + dt + "]}"), Nt.push("proto.index=function " + Bt + "_index(", Yt.join(), "){return " + dt + "}"), Nt.push("proto.hi=function " + Bt + "_hi(" + Yt.join(",") + "){return new " + Bt + "(this.data," + gt.map((function(tt) {
            return ["(typeof i", tt, "!=='number'||i", tt, "<0)?this.shape[", tt, "]:i", tt, "|0"].join("")
          })).join(",") + "," + gt.map((function(tt) {
            return "this.stride[" + tt + "]"
          })).join(",") + ",this.offset)}");
          var Ut = gt.map((function(tt) {
              return "a" + tt + "=this.shape[" + tt + "]"
            })),
            Mt = gt.map((function(tt) {
              return "c" + tt + "=this.stride[" + tt + "]"
            }));
          Nt.push("proto.lo=function " + Bt + "_lo(" + Yt.join(",") + "){var b=this.offset,d=0," + Ut.join(",") + "," + Mt.join(","));
          for (var it = 0; it < rt; ++it) Nt.push("if(typeof i" + it + "==='number'&&i" + it + ">=0){d=i" + it + "|0;b+=c" + it + "*d;a" + it + "-=d}");
          Nt.push("return new " + Bt + "(this.data," + gt.map((function(tt) {
            return "a" + tt
          })).join(",") + "," + gt.map((function(tt) {
            return "c" + tt
          })).join(",") + ",b)}"), Nt.push("proto.step=function " + Bt + "_step(" + Yt.join(",") + "){var " + gt.map((function(tt) {
            return "a" + tt + "=this.shape[" + tt + "]"
          })).join(",") + "," + gt.map((function(tt) {
            return "b" + tt + "=this.stride[" + tt + "]"
          })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
          for (it = 0; it < rt; ++it) Nt.push("if(typeof i" + it + "==='number'){d=i" + it + "|0;if(d<0){c+=b" + it + "*(a" + it + "-1);a" + it + "=ceil(-a" + it + "/d)}else{a" + it + "=ceil(a" + it + "/d)}b" + it + "*=d}");
          Nt.push("return new " + Bt + "(this.data," + gt.map((function(tt) {
            return "a" + tt
          })).join(",") + "," + gt.map((function(tt) {
            return "b" + tt
          })).join(",") + ",c)}");
          var Wt = new Array(rt),
            ft = new Array(rt);
          for (it = 0; it < rt; ++it) Wt[it] = "a[i" + it + "]", ft[it] = "b[i" + it + "]";
          Nt.push("proto.transpose=function " + Bt + "_transpose(" + Yt + "){" + Yt.map((function(tt, rt) {
            return tt + "=(" + tt + "===undefined?" + rt + ":" + tt + "|0)"
          })).join(";"), "var a=this.shape,b=this.stride;return new " + Bt + "(this.data," + Wt.join(",") + "," + ft.join(",") + ",this.offset)}"), Nt.push("proto.pick=function " + Bt + "_pick(" + Yt + "){var a=[],b=[],c=this.offset");
          for (it = 0; it < rt; ++it) Nt.push("if(typeof i" + it + "==='number'&&i" + it + ">=0){c=(c+this.stride[" + it + "]*i" + it + ")|0}else{a.push(this.shape[" + it + "]);b.push(this.stride[" + it + "])}");
          return Nt.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), Nt.push("return function construct_" + Bt + "(data,shape,stride,offset){return new " + Bt + "(data," + gt.map((function(tt) {
            return "shape[" + tt + "]"
          })).join(",") + "," + gt.map((function(tt) {
            return "stride[" + tt + "]"
          })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", Nt.join("\n"))(Dt[tt], Lt)
        }
        var Dt = {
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
        tt.exports = function(tt, rt, Bt, kt) {
          if (void 0 === tt) return (0, Dt.array[0])([]);
          "number" === typeof tt && (tt = [tt]), void 0 === rt && (rt = [tt.length]);
          var gt = rt.length;
          if (void 0 === Bt) {
            Bt = new Array(gt);
            for (var Lt = gt - 1, dt = 1; Lt >= 0; --Lt) Bt[Lt] = dt, dt *= rt[Lt]
          }
          if (void 0 === kt) {
            kt = 0;
            for (Lt = 0; Lt < gt; ++Lt) Bt[Lt] < 0 && (kt -= (rt[Lt] - 1) * Bt[Lt])
          }
          for (var xt = function(tt) {
              if (St(tt)) return "buffer";
              if (Nt) switch (Object.prototype.toString.call(tt)) {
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
              return Array.isArray(tt) ? "array" : "generic"
            }(tt), nt = Dt[xt]; nt.length <= gt + 1;) nt.push(Yt(xt, nt.length - 1));
          return (0, nt[gt + 1])(tt, rt, Bt, kt)
        }
      },
      66058: (tt, rt, Bt) => {
        var kt = Bt(66062).integer,
          St = Bt(66070),
          Nt = Bt(66077);

        function gt(tt, rt) {
          for (var Bt = 0, kt = 0; kt < tt.length; kt++) Bt += Math.pow(tt[kt] - rt[kt], 2);
          return Bt
        }

        function Lt(tt, rt) {
          if ("function" === typeof tt.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the fixed density implementation with a distanceFunction");
          this.shape = tt.shape, this.minDistance = tt.minDistance, this.maxDistance = tt.maxDistance || 2 * tt.minDistance, this.maxTries = Math.ceil(Math.max(1, tt.tries || 30)), this.rng = rt || Math.random, this.dimension = this.shape.length, this.squaredMinDistance = this.minDistance * this.minDistance, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.minDistance / Math.sqrt(this.dimension), this.neighbourhood = Nt(this.dimension), this.currentPoint = null, this.processList = [], this.samplePoints = [], this.gridShape = [];
          for (var Bt = 0; Bt < this.dimension; Bt++) this.gridShape.push(Math.ceil(this.shape[Bt] / this.cellSize));
          this.grid = kt(this.gridShape)
        }
        Lt.prototype.shape = null, Lt.prototype.dimension = null, Lt.prototype.minDistance = null, Lt.prototype.maxDistance = null, Lt.prototype.minDistancePlusEpsilon = null, Lt.prototype.squaredMinDistance = null, Lt.prototype.deltaDistance = null, Lt.prototype.cellSize = null, Lt.prototype.maxTries = null, Lt.prototype.rng = null, Lt.prototype.neighbourhood = null, Lt.prototype.currentPoint = null, Lt.prototype.processList = null, Lt.prototype.samplePoints = null, Lt.prototype.gridShape = null, Lt.prototype.grid = null, Lt.prototype.addRandomPoint = function() {
          for (var tt = new Array(this.dimension), rt = 0; rt < this.dimension; rt++) tt[rt] = this.rng() * this.shape[rt];
          return this.directAddPoint(tt)
        }, Lt.prototype.addPoint = function(tt) {
          var rt, Bt = !0;
          if (tt.length === this.dimension)
            for (rt = 0; rt < this.dimension && Bt; rt++) Bt = tt[rt] >= 0 && tt[rt] <= this.shape[rt];
          else Bt = !1;
          return Bt ? this.directAddPoint(tt) : null
        }, Lt.prototype.directAddPoint = function(tt) {
          var rt, Bt = 0,
            kt = this.grid.stride;
          for (this.processList.push(tt), this.samplePoints.push(tt), rt = 0; rt < this.dimension; rt++) Bt += (tt[rt] / this.cellSize | 0) * kt[rt];
          return this.grid.data[Bt] = this.samplePoints.length, tt
        }, Lt.prototype.inNeighbourhood = function(tt) {
          var rt, Bt, kt, St, Nt = this.dimension,
            Lt = this.grid.stride;
          for (rt = 0; rt < this.neighbourhood.length; rt++) {
            for (Bt = 0, kt = 0; kt < Nt; kt++) {
              if ((St = (tt[kt] / this.cellSize | 0) + this.neighbourhood[rt][kt]) < 0 || St >= this.gridShape[kt]) {
                Bt = -1;
                break
              }
              Bt += St * Lt[kt]
            }
            if (-1 !== Bt && 0 !== this.grid.data[Bt] && gt(tt, this.samplePoints[this.grid.data[Bt] - 1]) < this.squaredMinDistance) return !0
          }
          return !1
        }, Lt.prototype.next = function() {
          for (var tt, rt, Bt, kt, Nt, gt, Lt; this.processList.length > 0;) {
            for (null === this.currentPoint && (this.currentPoint = this.processList.shift()), kt = this.currentPoint, tt = 0; tt < this.maxTries; tt++) {
              for (gt = !0, Bt = this.minDistancePlusEpsilon + this.deltaDistance * this.rng(), 2 === this.dimension ? (rt = this.rng() * Math.PI * 2, Nt = [Math.cos(rt), Math.sin(rt)]) : Nt = St(this.dimension, this.rng), Lt = 0; gt && Lt < this.dimension; Lt++) Nt[Lt] = kt[Lt] + Nt[Lt] * Bt, gt = Nt[Lt] >= 0 && Nt[Lt] < this.shape[Lt];
              if (gt && !this.inNeighbourhood(Nt)) return this.directAddPoint(Nt)
            }
            tt === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, Lt.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, Lt.prototype.getAllPoints = function() {
          return this.samplePoints
        }, Lt.prototype.getAllPointsWithDistance = function() {
          throw new Error("PoissonDiskSampling: getAllPointsWithDistance() is not available in fixed-density implementation")
        }, Lt.prototype.reset = function() {
          var tt = this.grid.data,
            rt = 0;
          for (rt = 0; rt < tt.length; rt++) tt[rt] = 0;
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, tt.exports = Lt
      },
      66088: (tt, rt, Bt) => {
        var kt = Bt(66062).array,
          St = Bt(66070),
          Nt = Bt(66077);

        function gt(tt, rt) {
          for (var Bt = 0, kt = 0; kt < tt.length; kt++) Bt += Math.pow(tt[kt] - rt[kt], 2);
          return Math.sqrt(Bt)
        }

        function Lt(tt, rt) {
          if ("function" !== typeof tt.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the variable density implementation without a distanceFunction");
          this.shape = tt.shape, this.minDistance = tt.minDistance, this.maxDistance = tt.maxDistance || 2 * tt.minDistance, this.maxTries = Math.ceil(Math.max(1, tt.tries || 30)), this.distanceFunction = tt.distanceFunction, this.bias = Math.max(0, Math.min(1, tt.bias || 0)), this.rng = rt || Math.random, this.dimension = this.shape.length, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.maxDistance / Math.sqrt(this.dimension), this.neighbourhood = Nt(this.dimension), this.currentPoint = null, this.currentDistance = 0, this.processList = [], this.samplePoints = [], this.sampleDistance = [], this.gridShape = [];
          for (var Bt = 0; Bt < this.dimension; Bt++) this.gridShape.push(Math.ceil(this.shape[Bt] / this.cellSize));
          this.grid = kt(this.gridShape)
        }
        Lt.prototype.shape = null, Lt.prototype.dimension = null, Lt.prototype.minDistance = null, Lt.prototype.maxDistance = null, Lt.prototype.minDistancePlusEpsilon = null, Lt.prototype.deltaDistance = null, Lt.prototype.cellSize = null, Lt.prototype.maxTries = null, Lt.prototype.distanceFunction = null, Lt.prototype.bias = null, Lt.prototype.rng = null, Lt.prototype.neighbourhood = null, Lt.prototype.currentPoint = null, Lt.prototype.currentDistance = null, Lt.prototype.processList = null, Lt.prototype.samplePoints = null, Lt.prototype.sampleDistance = null, Lt.prototype.gridShape = null, Lt.prototype.grid = null, Lt.prototype.addRandomPoint = function() {
          for (var tt = new Array(this.dimension), rt = 0; rt < this.dimension; rt++) tt[rt] = this.rng() * this.shape[rt];
          return this.directAddPoint(tt)
        }, Lt.prototype.addPoint = function(tt) {
          var rt, Bt = !0;
          if (tt.length === this.dimension)
            for (rt = 0; rt < this.dimension && Bt; rt++) Bt = tt[rt] >= 0 && tt[rt] <= this.shape[rt];
          else Bt = !1;
          return Bt ? this.directAddPoint(tt) : null
        }, Lt.prototype.directAddPoint = function(tt) {
          var rt, Bt = 0,
            kt = this.grid.stride,
            St = this.samplePoints.length;
          for (this.processList.push(St), this.samplePoints.push(tt), this.sampleDistance.push(this.distanceFunction(tt)), rt = 0; rt < this.dimension; rt++) Bt += (tt[rt] / this.cellSize | 0) * kt[rt];
          return this.grid.data[Bt].push(St), tt
        }, Lt.prototype.inNeighbourhood = function(tt) {
          var rt, Bt, kt, St, Nt, Lt, Yt = this.dimension,
            Dt = this.grid.stride,
            dt = this.distanceFunction(tt);
          for (rt = 0; rt < this.neighbourhood.length; rt++) {
            for (Bt = 0, kt = 0; kt < Yt; kt++) {
              if ((St = (tt[kt] / this.cellSize | 0) + this.neighbourhood[rt][kt]) < 0 || St >= this.gridShape[kt]) {
                Bt = -1;
                break
              }
              Bt += St * Dt[kt]
            }
            if (-1 !== Bt && this.grid.data[Bt].length > 0)
              for (var xt = 0; xt < this.grid.data[Bt].length; xt++) {
                Nt = this.samplePoints[this.grid.data[Bt][xt]], Lt = this.sampleDistance[this.grid.data[Bt][xt]];
                var nt = Math.min(Lt, dt),
                  Ut = nt + (Math.max(Lt, dt) - nt) * this.bias;
                if (gt(tt, Nt) < this.minDistance + this.deltaDistance * Ut) return !0
              }
          }
          return !1
        }, Lt.prototype.next = function() {
          for (var tt, rt, Bt, kt, Nt, gt, Lt, Yt; this.processList.length > 0;) {
            if (null === this.currentPoint) {
              var Dt = this.processList.shift();
              this.currentPoint = this.samplePoints[Dt], this.currentDistance = this.sampleDistance[Dt]
            }
            for (kt = this.currentPoint, Nt = this.currentDistance, tt = 0; tt < this.maxTries; tt++) {
              for (Lt = !0, Bt = this.minDistancePlusEpsilon + this.deltaDistance * (Nt + (1 - Nt) * this.bias), 2 === this.dimension ? (rt = this.rng() * Math.PI * 2, gt = [Math.cos(rt), Math.sin(rt)]) : gt = St(this.dimension, this.rng), Yt = 0; Lt && Yt < this.dimension; Yt++) gt[Yt] = kt[Yt] + gt[Yt] * Bt, Lt = gt[Yt] >= 0 && gt[Yt] < this.shape[Yt];
              if (Lt && !this.inNeighbourhood(gt)) return this.directAddPoint(gt)
            }
            tt === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, Lt.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, Lt.prototype.getAllPoints = function() {
          return this.samplePoints
        }, Lt.prototype.getAllPointsWithDistance = function() {
          var tt, rt = new Array(this.samplePoints.length),
            Bt = 0,
            kt = 0;
          for (Bt = 0; Bt < this.samplePoints.length; Bt++) {
            for (tt = new Array(this.dimension + 1), kt = 0; kt < this.dimension; kt++) tt[kt] = this.samplePoints[Bt][kt];
            tt[this.dimension] = this.sampleDistance[Bt], rt[Bt] = tt
          }
          return rt
        }, Lt.prototype.reset = function() {
          var tt = this.grid.data,
            rt = 0;
          for (rt = 0; rt < tt.length; rt++) tt[rt] = [];
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, tt.exports = Lt
      },
      66077: (tt, rt, Bt) => {
        var kt = Bt(66080);
        var St = {};
        tt.exports = function(tt) {
          return St[tt] || (St[tt] = function(tt) {
            var rt, Bt = kt(2, tt),
              St = [];
            for (Bt = Bt.filter((function(rt) {
                for (var Bt = 0, kt = 0; kt < tt; kt++) Bt += Math.pow(Math.max(0, Math.abs(rt[kt]) - 1), 2);
                return Bt < tt
              })), rt = 0; rt < tt; rt++) St.push(0);
            return Bt.push(St), Bt.sort((function(rt, Bt) {
              var kt, St = 0,
                Nt = 0;
              for (kt = 0; kt < tt; kt++) St += Math.pow(rt[kt], 2), Nt += Math.pow(Bt[kt], 2);
              return St < Nt ? -1 : St > Nt ? 1 : 0
            })), Bt
          }(tt)), St[tt]
        }
      },
      66049: (tt, rt, Bt) => {
        var kt = Bt(66058),
          St = Bt(66088);

        function Nt(tt, rt) {
          this.shape = tt.shape, "function" === typeof tt.distanceFunction ? this.implementation = new St(tt, rt) : this.implementation = new kt(tt, rt)
        }
        Nt.prototype.implementation = null, Nt.prototype.addRandomPoint = function() {
          return this.implementation.addRandomPoint()
        }, Nt.prototype.addPoint = function(tt) {
          return this.implementation.addPoint(tt)
        }, Nt.prototype.next = function() {
          return this.implementation.next()
        }, Nt.prototype.fill = function() {
          return this.implementation.fill()
        }, Nt.prototype.getAllPoints = function() {
          return this.implementation.getAllPoints()
        }, Nt.prototype.getAllPointsWithDistance = function() {
          return this.implementation.getAllPointsWithDistance()
        }, Nt.prototype.reset = function() {
          this.implementation.reset()
        }, tt.exports = Nt
      },
      66070: tt => {
        tt.exports = function(tt, rt) {
          var Bt, kt, St, Nt, gt, Lt = new Array(tt),
            Yt = Math.floor(tt / 2) << 1,
            Dt = 0;
          for (gt = 0; gt < Yt; gt += 2) Bt = -2 * Math.log(rt()), kt = Math.sqrt(Bt), St = 2 * Math.PI * rt(), Dt += Bt, Lt[gt] = kt * Math.cos(St), Lt[gt + 1] = kt * Math.sin(St);
          if (tt % 2) {
            var dt = Math.sqrt(-2 * Math.log(rt())) * Math.cos(2 * Math.PI * rt());
            Lt[tt - 1] = dt, Dt += Math.pow(dt, 2)
          }
          for (Nt = 1 / Math.sqrt(Dt), gt = 0; gt < tt; ++gt) Lt[gt] *= Nt;
          return Lt
        }
      },
      66062: tt => {
        tt.exports = {
          integer: function(tt) {
            var rt, Bt = tt.length,
              kt = 1,
              St = new Array(Bt);
            for (rt = Bt; rt > 0; rt--) St[rt - 1] = kt, kt *= tt[rt - 1];
            return {
              stride: St,
              data: new Uint32Array(kt)
            }
          },
          array: function(tt) {
            var rt, Bt, kt = tt.length,
              St = 1,
              Nt = new Array(kt),
              gt = [];
            for (rt = kt; rt > 0; rt--) Nt[rt - 1] = St, St *= tt[rt - 1];
            for (Bt = 0; Bt < St; Bt++) gt.push([]);
            return {
              stride: Nt,
              data: gt
            }
          }
        }
      },
      43326: (tt, rt, Bt) => {
        var kt = Bt(43334);

        function St(tt) {
          for (var rt, Bt, St = 0, Nt = tt.length, gt = 0; gt < tt.length;) {
            for (rt = tt[gt], Bt = 0; gt < Nt && tt[gt] === rt;) ++gt, ++Bt;
            St += kt.log2(Bt) / 7 | 0, St += kt.log2(rt >>> 0) / 7 | 0, St += 2
          }
          return St
        }
        rt.size = St, rt.encode = function(tt, rt) {
          rt || (rt = new Uint8Array(St(tt)));
          for (var Bt, kt, Nt = 0, gt = rt.length, Lt = 0; Lt < tt.length;) {
            for (Bt = tt[Lt], kt = 0; Lt < tt.length && tt[Lt] === Bt;) ++Lt, ++kt;
            for (; Nt < gt && kt >= 128;) rt[Nt++] = 128 + (127 & kt), kt >>>= 7;
            if (Nt >= gt) throw new Error("RLE buffer overflow");
            for (rt[Nt++] = kt, Bt >>>= 0; Nt < gt && Bt >= 128;) rt[Nt++] = 128 + (127 & Bt), Bt >>>= 7;
            if (Nt >= gt) throw new Error("RLE buffer overflow");
            rt[Nt++] = Bt
          }
          return rt
        }, rt.decode = function(tt, rt) {
          for (var Bt, kt, St, Nt, gt = rt.length, Lt = tt.length, Yt = 0, Dt = 0; Dt < Lt;) {
            for (Bt = 0, kt = 0; Dt < Lt && tt[Dt] >= 128;) Bt += (127 & tt[Dt++]) << kt, kt += 7;
            if (Bt += tt[Dt++] << kt, Dt >= Lt) throw new Error("RLE buffer underrun");
            if (Yt + Bt > gt) throw new Error("Chunk buffer overflow");
            for (St = 0, kt = 0; Dt < Lt && tt[Dt] >= 128;) St += (127 & tt[Dt++]) << kt, kt += 7;
            if (Dt >= Lt) throw new Error("RLE buffer underrun");
            for (St += tt[Dt++] << kt, Nt = 0; Nt < Bt; ++Nt) rt[Yt++] = St
          }
          return rt
        }
      },
      43334: (tt, rt) => {
        function Bt(tt) {
          var rt = 32;
          return (tt &= -tt) && rt--, 65535 & tt && (rt -= 16), 16711935 & tt && (rt -= 8), 252645135 & tt && (rt -= 4), 858993459 & tt && (rt -= 2), 1431655765 & tt && (rt -= 1), rt
        }
        rt.INT_BITS = 32, rt.INT_MAX = 2147483647, rt.INT_MIN = -1 << 31, rt.sign = function(tt) {
          return (tt > 0) - (tt < 0)
        }, rt.abs = function(tt) {
          var rt = tt >> 31;
          return (tt ^ rt) - rt
        }, rt.min = function(tt, rt) {
          return rt ^ (tt ^ rt) & -(tt < rt)
        }, rt.max = function(tt, rt) {
          return tt ^ (tt ^ rt) & -(tt < rt)
        }, rt.isPow2 = function(tt) {
          return !(tt & tt - 1) && !!tt
        }, rt.log2 = function(tt) {
          var rt, Bt;
          return rt = (tt > 65535) << 4, rt |= Bt = ((tt >>>= rt) > 255) << 3, rt |= Bt = ((tt >>>= Bt) > 15) << 2, (rt |= Bt = ((tt >>>= Bt) > 3) << 1) | (tt >>>= Bt) >> 1
        }, rt.log10 = function(tt) {
          return tt >= 1e9 ? 9 : tt >= 1e8 ? 8 : tt >= 1e7 ? 7 : tt >= 1e6 ? 6 : tt >= 1e5 ? 5 : tt >= 1e4 ? 4 : tt >= 1e3 ? 3 : tt >= 100 ? 2 : tt >= 10 ? 1 : 0
        }, rt.popCount = function(tt) {
          return 16843009 * ((tt = (858993459 & (tt -= tt >>> 1 & 1431655765)) + (tt >>> 2 & 858993459)) + (tt >>> 4) & 252645135) >>> 24
        }, rt.countTrailingZeros = Bt, rt.nextPow2 = function(tt) {
          return tt += 0 === tt, --tt, tt |= tt >>> 1, tt |= tt >>> 2, tt |= tt >>> 4, tt |= tt >>> 8, (tt |= tt >>> 16) + 1
        }, rt.prevPow2 = function(tt) {
          return tt |= tt >>> 1, tt |= tt >>> 2, tt |= tt >>> 4, tt |= tt >>> 8, (tt |= tt >>> 16) - (tt >>> 1)
        }, rt.parity = function(tt) {
          return tt ^= tt >>> 16, tt ^= tt >>> 8, tt ^= tt >>> 4, 27030 >>> (tt &= 15) & 1
        };
        var kt = new Array(256);
        ! function(tt) {
          for (var rt = 0; rt < 256; ++rt) {
            var Bt = rt,
              kt = rt,
              St = 7;
            for (Bt >>>= 1; Bt; Bt >>>= 1) kt <<= 1, kt |= 1 & Bt, --St;
            tt[rt] = kt << St & 255
          }
        }(kt), rt.reverse = function(tt) {
          return kt[255 & tt] << 24 | kt[tt >>> 8 & 255] << 16 | kt[tt >>> 16 & 255] << 8 | kt[tt >>> 24 & 255]
        }, rt.interleave2 = function(tt, rt) {
          return (tt = 1431655765 & ((tt = 858993459 & ((tt = 252645135 & ((tt = 16711935 & ((tt &= 65535) | tt << 8)) | tt << 4)) | tt << 2)) | tt << 1)) | (rt = 1431655765 & ((rt = 858993459 & ((rt = 252645135 & ((rt = 16711935 & ((rt &= 65535) | rt << 8)) | rt << 4)) | rt << 2)) | rt << 1)) << 1
        }, rt.deinterleave2 = function(tt, rt) {
          return (tt = 65535 & ((tt = 16711935 & ((tt = 252645135 & ((tt = 858993459 & ((tt = tt >>> rt & 1431655765) | tt >>> 1)) | tt >>> 2)) | tt >>> 4)) | tt >>> 16)) << 16 >> 16
        }, rt.interleave3 = function(tt, rt, Bt) {
          return tt = 1227133513 & ((tt = 3272356035 & ((tt = 251719695 & ((tt = 4278190335 & ((tt &= 1023) | tt << 16)) | tt << 8)) | tt << 4)) | tt << 2), (tt |= (rt = 1227133513 & ((rt = 3272356035 & ((rt = 251719695 & ((rt = 4278190335 & ((rt &= 1023) | rt << 16)) | rt << 8)) | rt << 4)) | rt << 2)) << 1) | (Bt = 1227133513 & ((Bt = 3272356035 & ((Bt = 251719695 & ((Bt = 4278190335 & ((Bt &= 1023) | Bt << 16)) | Bt << 8)) | Bt << 4)) | Bt << 2)) << 2
        }, rt.deinterleave3 = function(tt, rt) {
          return (tt = 1023 & ((tt = 4278190335 & ((tt = 251719695 & ((tt = 3272356035 & ((tt = tt >>> rt & 1227133513) | tt >>> 2)) | tt >>> 4)) | tt >>> 8)) | tt >>> 16)) << 22 >> 22
        }, rt.nextCombination = function(tt) {
          var rt = tt | tt - 1;
          return rt + 1 | (~rt & -~rt) - 1 >>> Bt(tt) + 1
        }
      },
      771: tt => {
        function rt(tt) {
          var rt = new Error("Cannot find module '" + tt + "'");
          throw rt.code = "MODULE_NOT_FOUND", rt
        }
        rt.keys = () => [], rt.resolve = rt, rt.id = 771, tt.exports = rt
      }
    },
    rt = {};

  function Bt(kt) {
    var St = rt[kt];
    if (void 0 !== St) return St.exports;
    var Nt = rt[kt] = {
      exports: {}
    };
    return tt[kt](Nt, Nt.exports, Bt), Nt.exports
  }
  Bt.m = tt, Bt.n = tt => {
    var rt = tt && tt.__esModule ? () => tt.default : () => tt;
    return Bt.d(rt, {
      a: rt
    }), rt
  }, Bt.d = (tt, rt) => {
    for (var kt in rt) Bt.o(rt, kt) && !Bt.o(tt, kt) && Object.defineProperty(tt, kt, {
      enumerable: !0,
      get: rt[kt]
    })
  }, Bt.f = {}, Bt.e = tt => Promise.all(Object.keys(Bt.f).reduce(((rt, kt) => (Bt.f[kt](tt, rt), rt)), [])), Bt.u = tt => "static/js/bh5xp." + (96 === tt ? "worldgenTables" : tt) + "." + {
    96: "6eba955c",
    100: "6ebe4bbd",
    101: "403a73f1",
    102: "31ce1d27",
    103: "930e46e4",
    104: "fa171fdf"
  } [tt] + ".chunk.js", Bt.miniCssF = tt => {}, Bt.o = (tt, rt) => Object.prototype.hasOwnProperty.call(tt, rt), Bt.r = tt => {
    "undefined" !== typeof Symbol && Symbol.toStringTag && Object.defineProperty(tt, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty(tt, "__esModule", {
      value: !0
    })
  }, Bt.j = 97, Bt.p = "/", (() => {
    var tt = Bt.u,
      rt = Bt.e,
      kt = {},
      St = {};
    Bt.u = function(rt) {
      return tt(rt) + (kt.hasOwnProperty(rt) ? "?" + kt[rt] : "")
    }, Bt.e = function(Nt) {
      return rt(Nt).catch((function(rt) {
        var gt = St.hasOwnProperty(Nt) ? St[Nt] : 4;
        if (gt < 1) {
          var Lt = tt(Nt);
          if (rt.message = "Loading chunk " + Nt + " failed after 4 retries.\n(" + Lt + ")", rt.request = Lt, kt[Nt] = "cache-bust=" + Date.now(), setTimeout((function() {
              delete St[Nt]
            }), 0), "CSS_CHUNK_LOAD_FAILED" === rt.code) {
            var Yt = Bt.miniCssF(Nt);
            rt.message = rt.message.replace("Loading chunk", "Loading CSS chunk").replace(Lt, Yt), rt.request = Yt, "function" === typeof reportError ? reportError(rt) : console.error(rt);
            var Dt = [];
            return Bt.f.j(Nt, Dt), Promise.all(Dt)
          }
          throw rt
        }
        return new Promise((function(tt) {
          var rt = 4 - gt + 1;
          setTimeout((function() {
            var rt = "cache-bust=" + Date.now();
            kt[Nt] = rt, St[Nt] = gt - 1, tt(Bt.e(Nt))
          }), function(tt) {
            return 500 * Math.pow(2, tt)
          }(rt))
        }))
      }))
    }
  })(), (() => {
    var tt = {
        97: 0
      },
      rt = rt => {
        var kt, St, Nt = rt.ids,
          gt = rt.modules,
          Lt = rt.runtime,
          Yt = 0;
        for (kt in gt) Bt.o(gt, kt) && (Bt.m[kt] = gt[kt]);
        for (Lt && Lt(Bt); Yt < Nt.length; Yt++) St = Nt[Yt], Bt.o(tt, St) && tt[St] && tt[St][0](), tt[Nt[Yt]] = 0
      };
    Bt.f.j = (kt, St) => {
      var Nt = Bt.o(tt, kt) ? tt[kt] : void 0;
      if (0 !== Nt)
        if (Nt) St.push(Nt[1]);
        else {
          var gt = import("../../" + Bt.u(kt)).then(rt, (rt => {
            throw 0 !== tt[kt] && (tt[kt] = void 0), rt
          }));
          gt = Promise.race([gt, new Promise((rt => Nt = tt[kt] = [rt]))]);
          St.push(Nt[1] = gt)
        }
    }
  })();
  var kt = {};

  function St(tt, rt, Bt) {
    rt in tt || Object.defineProperty(tt, rt, {
      value: Bt,
      writable: !0,
      configurable: !0
    })
  }

  function Nt(tt) {
    const rt = Math.trunc(tt) || 0,
      Bt = rt < 0 ? this.length + rt : rt;
    return Bt < 0 || Bt >= this.length ? void 0 : this[Bt]
  }

  function gt(tt, rt) {
    for (let Bt = this.length - 1; Bt >= 0; Bt--)
      if (tt.call(rt, this[Bt], Bt, this)) return Bt;
    return -1
  }

  function Lt(tt, rt) {
    const Bt = gt.call(this, tt, rt);
    return -1 === Bt ? void 0 : this[Bt]
  }
  Bt.r(kt), Bt.d(kt, {
    jn: () => nt,
    Pn: () => Ut,
    qt: () => Mt,
    default: () => Vr,
    initSync: () => Cr,
    It: () => it,
    cn: () => Wt,
    bn: () => ft,
    mn: () => Kt,
    yn: () => Zt,
    Fn: () => Xt,
    pn: () => Qt,
    sn: () => wt,
    Cn: () => ht,
    Vn: () => Ot,
    Tn: () => jt,
    un: () => Pt,
    Jn: () => ct,
    qn: () => bt,
    zn: () => mt,
    Hn: () => yt,
    vn: () => Ft,
    Gn: () => pt,
    Rn: () => st,
    tU: () => Ct,
    rU: () => Vt,
    BU: () => Tt,
    kU: () => ut,
    SU: () => Jt,
    gU: () => At,
    YU: () => qt,
    DU: () => zt,
    dU: () => lt,
    xU: () => ot,
    nU: () => et,
    UU: () => Ht,
    iU: () => vt,
    WU: () => It,
    fU: () => Gt,
    KU: () => Rt,
    ZU: () => Et,
    XU: () => tr,
    QU: () => rr,
    wU: () => Br,
    hU: () => kr,
    OU: () => Sr
  }), St(Object, "hasOwn", ((tt, rt) => Object.prototype.hasOwnProperty.call(tt, rt)));
  const Yt = Object.getPrototypeOf(Uint8Array.prototype);
  for (const Zk of [Array.prototype, Yt]) St(Zk, "at", Nt), St(Zk, "findLast", Lt), St(Zk, "findLastIndex", gt);
  St(String.prototype, "at", Nt), St(String.prototype, "toWellFormed", (function() {
    return String(this).replace(/[\uD800-\uDFFF]/gu, "\ufffd")
  }));
  var Dt = Bt(65945),
    dt = Bt.n(Dt);

  function xt(tt, rt, Bt) {
    const kt = function(tt) {
      return tt instanceof WebAssembly.RuntimeError ? /unreachable/i.test(tt.message) ? "unreachable" : /out of bounds/i.test(tt.message) ? "out_of_bounds" : "runtime_error" : (tt instanceof RangeError || tt instanceof Error && "InternalError" === tt.name) && /call stack|recursion/i.test(tt.message) ? "stack_overflow" : "js_error"
    }(tt);
    if ("unreachable" !== kt) return {
      kind: kt,
      panic: null,
      refusedBytes: 0
    };
    const St = rt(),
      Nt = Bt();
    return {
      kind: kt,
      panic: Nt > 0 ? null : St,
      refusedBytes: Nt
    }
  }
  class nt {
    __destroy_into_raw() {
      const tt = this.__wbg_ptr;
      return this.__wbg_ptr = 0, gr.unregister(this), tt
    }
    free() {
      const tt = this.__destroy_into_raw();
      pr.NibN(tt, 0)
    }
    encode(tt) {
      const rt = hr(tt, pr.y1uz, pr.O14W),
        Bt = ar;
      pr.p9KX(this.__wbg_ptr, rt, Bt)
    }
    mU() {
      return pr.Rf4F(this.__wbg_ptr) >>> 0
    }
    constructor() {
      const tt = pr.NXWQ();
      return this.__wbg_ptr = tt, gr.register(this, this.__wbg_ptr, this), this
    }
    yU() {
      return pr.N1Jx(this.__wbg_ptr) >>> 0
    }
    FU() {
      return pr.erbO(this.__wbg_ptr) >>> 0
    }
    bU() {
      return pr.eIp5(this.__wbg_ptr) >>> 0
    }
  }
  Symbol.dispose && (nt.prototype[Symbol.dispose] = nt.prototype.free);
  class Ut {
    __destroy_into_raw() {
      const tt = this.__wbg_ptr;
      return this.__wbg_ptr = 0, Lr.unregister(this), tt
    }
    free() {
      const tt = this.__destroy_into_raw();
      pr.taEd(tt, 0)
    }
    init(tt) {
      return pr.Plps(this.__wbg_ptr, tt) >>> 0
    }
    pU(tt) {
      return pr.J8Or(this.__wbg_ptr, tt) >>> 0
    }
    constructor(tt) {
      const rt = pr.kSlg(void 0 === (Bt = tt) || null === Bt ? Number.MAX_SAFE_INTEGER : tt >>> 0);
      var Bt;
      return this.__wbg_ptr = rt, Lr.register(this, this.__wbg_ptr, this), this
    }
    aU() {
      return pr.m2E8(this.__wbg_ptr) >>> 0
    }
    sU() {
      return pr.EIOC(this.__wbg_ptr) >>> 0
    }
    run(tt) {
      return pr.LwoH(this.__wbg_ptr, tt) >>> 0
    }
  }

  function Mt(tt, rt) {
    const Bt = hr(tt, pr.y1uz, pr.O14W),
      kt = ar,
      St = pr.n17N(Bt, kt, rt);
    if (St[1]) throw jr(St[0])
  }

  function it() {
    pr.TWL8()
  }

  function Wt() {
    return pr.GDhF() >>> 0
  }

  function ft(tt) {
    return 0 !== pr.Ti19(tt)
  }

  function Kt(tt) {
    return 0 !== pr.A2o1(tt)
  }

  function Zt(tt) {
    pr.iXhz(tt)
  }

  function Xt() {
    return pr.ybtg() >>> 0
  }

  function Qt() {
    return pr.yFxS() >>> 0
  }

  function wt() {
    return 0 !== pr.A0an()
  }

  function ht() {
    return pr.ZMnf() >>> 0
  }

  function Ot() {
    let tt, rt;
    try {
      const Bt = pr.RJNF();
      return tt = Bt[0], rt = Bt[1], nr(Bt[0], Bt[1])
    } finally {
      pr.Otau(tt, rt, 1)
    }
  }

  function jt(tt) {
    pr.B2eo(Yr(tt))
  }

  function Pt(tt) {
    const rt = Xr(tt, pr.y1uz),
      Bt = ar;
    return pr.fgew(rt, Bt) >>> 0
  }

  function ct(tt, rt, Bt) {
    return pr.DFdo(tt, rt, Bt) >>> 0
  }

  function bt() {
    return pr.JMZa() >>> 0
  }

  function mt(tt, rt, Bt, kt, St) {
    return pr.zgB3(tt, rt, Bt, kt, St) >>> 0
  }

  function yt() {
    return pr.hZAU() >>> 0
  }

  function Ft() {
    return pr.VK14() >>> 0
  }

  function pt(tt) {
    const rt = wr(tt, pr.y1uz),
      Bt = ar;
    return pr.bex2(rt, Bt) >>> 0
  }

  function st(tt, rt, Bt, kt) {
    return pr.OfD6(tt, rt, Bt, kt) >>> 0
  }

  function Ct(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt, Dt, dt, xt, nt) {
    const Ut = Xr(kt, pr.y1uz),
      Mt = ar,
      it = Xr(St, pr.y1uz),
      Wt = ar,
      ft = Xr(Nt, pr.y1uz),
      Kt = ar,
      Zt = Xr(gt, pr.y1uz),
      Xt = ar,
      Qt = Qr(Lt, pr.y1uz),
      wt = ar,
      ht = wr(Yt, pr.y1uz),
      Ot = ar,
      jt = Qr(Dt, pr.y1uz),
      Pt = ar,
      ct = Qr(dt, pr.y1uz),
      bt = ar;
    return pr.sFXV(tt, rt, Bt, Ut, Mt, it, Wt, ft, Kt, Zt, Xt, Qt, wt, ht, Ot, jt, Pt, ct, bt, xt, nt) >>> 0
  }

  function Vt() {
    return pr.fXQS() >>> 0
  }

  function Tt(tt, rt) {
    const Bt = wr(tt, pr.y1uz),
      kt = ar,
      St = Xr(rt, pr.y1uz),
      Nt = ar;
    return pr.a16l(Bt, kt, St, Nt) >>> 0
  }

  function ut(tt, rt, Bt, kt, St) {
    return pr.thS6(tt, rt, Bt, kt, St) >>> 0
  }

  function Jt() {
    return pr.C0gn() >>> 0
  }

  function At(tt, rt, Bt, kt) {
    const St = Xr(tt, pr.y1uz),
      Nt = ar,
      gt = Qr(rt, pr.y1uz),
      Lt = ar,
      Yt = wr(Bt, pr.y1uz),
      Dt = ar,
      dt = wr(kt, pr.y1uz),
      xt = ar;
    return pr.f6qR(St, Nt, gt, Lt, Yt, Dt, dt, xt) >>> 0
  }

  function qt(tt, rt, Bt, kt, St, Nt, gt) {
    const Lt = Xr(tt, pr.y1uz),
      Yt = ar,
      Dt = Qr(rt, pr.y1uz),
      dt = ar,
      xt = wr(Bt, pr.y1uz),
      nt = ar,
      Ut = wr(kt, pr.y1uz),
      Mt = ar,
      it = wr(St, pr.y1uz),
      Wt = ar;
    return pr.n80a(Lt, Yt, Dt, dt, xt, nt, Ut, Mt, it, Wt, Nt, gt) >>> 0
  }

  function zt(tt, rt, Bt) {
    return pr.yU9r(tt, rt, Bt)
  }

  function lt() {
    pr.WyGB()
  }

  function ot(tt, rt, Bt, kt, St) {
    const Nt = Xr(tt, pr.y1uz),
      gt = ar,
      Lt = pr.QsX9(Nt, gt, rt, Bt, kt, St);
    let Yt;
    return 0 !== Lt[0] && (Yt = Dr(Lt[0], Lt[1]).slice(), pr.Otau(Lt[0], 8 * Lt[1], 8)), Yt
  }

  function et(tt, rt, Bt, kt, St, Nt, gt) {
    try {
      const Lt = Xr(tt, pr.y1uz),
        Yt = ar,
        Dt = pr.XN9Z(Lt, Yt, rt, Bt, kt, St, Nt, function(tt) {
          if (1 == Or) throw new Error("out of js stack");
          return Kr[--Or] = tt, Or
        }(gt));
      let dt;
      return 0 !== Dt[0] && (dt = Dr(Dt[0], Dt[1]).slice(), pr.Otau(Dt[0], 8 * Dt[1], 8)), dt
    } finally {
      Kr[Or++] = void 0
    }
  }

  function Ht(tt, rt, Bt, kt, St, Nt, gt) {
    const Lt = wr(tt, pr.y1uz),
      Yt = ar,
      Dt = Xr(rt, pr.y1uz),
      dt = ar,
      xt = wr(kt, pr.y1uz),
      nt = ar,
      Ut = Xr(St, pr.y1uz),
      Mt = ar,
      it = wr(Nt, pr.y1uz),
      Wt = ar,
      ft = Xr(gt, pr.y1uz),
      Kt = ar;
    return pr.mpfV(Lt, Yt, Dt, dt, Bt, xt, nt, Ut, Mt, it, Wt, ft, Kt) >>> 0
  }

  function vt() {
    return pr.h0JG() >>> 0
  }

  function It() {
    return pr.SuEl() >>> 0
  }

  function Gt(tt, rt, Bt, kt) {
    return pr.q2hI(tt, rt, Bt, kt) >>> 0
  }

  function Rt(tt, rt, Bt, kt, St, Nt) {
    return pr.LaNR(tt, rt, Bt, kt, St, Nt) >>> 0
  }

  function Et() {
    return pr.yeDI() >>> 0
  }

  function tr() {
    return pr.PWZd() >>> 0
  }

  function rr() {
    return pr.iyaH() >>> 0
  }

  function Br() {
    return pr.Brz2() >>> 0
  }

  function kr(tt, rt, Bt, kt) {
    return pr.Vz37(tt, rt, Bt, kt) >>> 0
  }

  function Sr() {
    return pr.B439() >>> 0
  }

  function Nr() {
    return {
      __proto__: null,
      b5iu: {
        __proto__: null,
        OJzN: function(tt, rt) {
          return Yr(Error(nr(tt, rt)))
        },
        C0Dt: function(tt, rt) {
          throw new Error(nr(tt, rt))
        },
        qrKW: function(tt, rt, Bt, kt) {
          return fr(tt).call(fr(rt), Bt, kt)
        },
        JZi2: function(tt) {
          fr(tt).call()
        },
        EJLI: function(tt, rt) {
          console.error(nr(tt, rt))
        },
        XUCu: function(tt) {
          jr(tt)
        }
      }
    }
  }
  Symbol.dispose && (Ut.prototype[Symbol.dispose] = Ut.prototype.free);
  const gr = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((tt => pr.NibN(tt, 1))),
    Lr = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((tt => pr.taEd(tt, 1)));

  function Yr(tt) {
    Zr === Kr.length && Kr.push(Kr.length + 1);
    const rt = Zr;
    return Zr = Kr[rt], Kr[rt] = tt, rt
  }

  function Dr(tt, rt) {
    return tt >>>= 0, xr().subarray(tt / 8, tt / 8 + rt)
  }
  let dr = null;

  function xr() {
    return null !== dr && 0 !== dr.byteLength || (dr = new Float64Array(pr.memory.buffer)), dr
  }

  function nr(tt, rt) {
    return function(tt, rt) {
      br += rt, br >= cr && (Pr = new TextDecoder("utf-8", {
        ignoreBOM: !0,
        fatal: !0
      }), Pr.decode(), br = rt);
      return Pr.decode(Wr().subarray(tt, tt + rt))
    }(tt >>> 0, rt)
  }
  let Ur = null;
  let Mr = null;
  let ir = null;

  function Wr() {
    return null !== ir && 0 !== ir.byteLength || (ir = new Uint8Array(pr.memory.buffer)), ir
  }

  function fr(tt) {
    return Kr[tt]
  }
  let Kr = new Array(1024).fill(void 0);
  Kr.push(void 0, null, !0, !1);
  let Zr = Kr.length;

  function Xr(tt, rt) {
    const Bt = rt(2 * tt.length, 2) >>> 0;
    return (null !== Ur && 0 !== Ur.byteLength || (Ur = new Uint16Array(pr.memory.buffer)), Ur).set(tt, Bt / 2), ar = tt.length, Bt
  }

  function Qr(tt, rt) {
    const Bt = rt(4 * tt.length, 4) >>> 0;
    return (null !== Mr && 0 !== Mr.byteLength || (Mr = new Uint32Array(pr.memory.buffer)), Mr).set(tt, Bt / 4), ar = tt.length, Bt
  }

  function wr(tt, rt) {
    const Bt = rt(8 * tt.length, 8) >>> 0;
    return xr().set(tt, Bt / 8), ar = tt.length, Bt
  }

  function hr(tt, rt, Bt) {
    if (void 0 === Bt) {
      const Bt = mr.encode(tt),
        kt = rt(Bt.length, 1) >>> 0;
      return Wr().subarray(kt, kt + Bt.length).set(Bt), ar = Bt.length, kt
    }
    let kt = tt.length,
      St = rt(kt, 1) >>> 0;
    const Nt = Wr();
    let gt = 0;
    for (; gt < kt; gt++) {
      const rt = tt.charCodeAt(gt);
      if (rt > 127) break;
      Nt[St + gt] = rt
    }
    if (gt !== kt) {
      0 !== gt && (tt = tt.slice(gt)), St = Bt(St, kt, kt = gt + 3 * tt.length, 1) >>> 0;
      const rt = Wr().subarray(St + gt, St + kt);
      gt += mr.encodeInto(tt, rt).written, St = Bt(St, kt, gt, 1) >>> 0
    }
    return ar = gt, St
  }
  let Or = 1024;

  function jr(tt) {
    const rt = fr(tt);
    return function(tt) {
      tt < 1028 || (Kr[tt] = Zr, Zr = tt)
    }(tt), rt
  }
  let Pr = new TextDecoder("utf-8", {
    ignoreBOM: !0,
    fatal: !0
  });
  Pr.decode();
  const cr = 2146435072;
  let br = 0;
  const mr = new TextEncoder;
  "encodeInto" in mr || (mr.encodeInto = function(tt, rt) {
    const Bt = mr.encode(tt);
    return rt.set(Bt), {
      read: tt.length,
      written: Bt.length
    }
  });
  let yr, Fr, pr, ar = 0;

  function sr(tt, rt) {
    return Fr = tt, pr = tt.exports, yr = rt, dr = null, Ur = null, Mr = null, ir = null, pr.GNcE(), pr
  }

  function Cr(tt) {
    if (void 0 !== pr) return pr;
    void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
      module: tt
    } = tt) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
    const rt = Nr();
    tt instanceof WebAssembly.Module || (tt = new WebAssembly.Module(tt));
    return sr(new WebAssembly.Instance(tt, rt), tt)
  }
  async function Vr(tt) {
    if (void 0 !== pr) return pr;
    void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
      module_or_path: tt
    } = tt) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
    const rt = Nr();
    ("string" === typeof tt || "function" === typeof Request && tt instanceof Request || "function" === typeof URL && tt instanceof URL) && (tt = fetch(tt));
    const {
      instance: Bt,
      module: kt
    } = await async function(tt, rt) {
      if ("function" === typeof Response && tt instanceof Response) {
        if (!tt.ok) throw new Error(`failed to fetch Wasm: ${tt.status} ${tt.statusText} fetching '${tt.url}'`);
        if ("function" === typeof WebAssembly.instantiateStreaming) try {
          return await WebAssembly.instantiateStreaming(tt, rt)
        } catch (Bt) {
          if (! function(tt) {
              switch (tt) {
                case "basic":
                case "cors":
                case "default":
                  return !0
              }
              return !1
            }(tt.type) || "application/wasm" === tt.headers.get("Content-Type")) throw Bt;
          console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Bt)
        }
        const kt = await tt.arrayBuffer();
        return await WebAssembly.instantiate(kt, rt)
      } {
        const Bt = await WebAssembly.instantiate(tt, rt);
        return Bt instanceof WebAssembly.Instance ? {
          instance: Bt,
          module: tt
        } : Bt
      }
    }(await tt, rt);
    return sr(Bt, kt)
  }
  class Tr extends Error {
    retryable;
    constructor(tt, rt, Bt) {
      super(tt, Bt), this.retryable = rt
    }
  }
  class ur extends Tr {
    linkAlive;
    constructor(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      super(tt, rt), this.linkAlive = Bt
    }
  }
  class Jr extends Error {}
  globalThis.crypto, globalThis.isSecureContext, Reflect.apply, Object.defineProperty, "undefined" === typeof Response || Response.prototype.arrayBuffer, Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get, "undefined" === typeof Response || Response.prototype.clone, "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "body"), "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "type"), "undefined" === typeof ReadableStream || ReadableStream.prototype.getReader, "undefined" === typeof ReadableStreamDefaultReader || ReadableStreamDefaultReader.prototype.read, Uint8Array.prototype.set, "undefined" === typeof fetch || fetch, "undefined" === typeof WebAssembly || WebAssembly, Array.from({
    length: 256
  }, ((tt, rt) => rt.toString(16).padStart(2, "0"))), new Set;
  let Ar = "unloaded",
    qr = null,
    zr = null,
    lr = !1,
    or = null,
    er = null;
  const Hr = new Set;
  new Set;
  let vr = null,
    Ir = null,
    Gr = null,
    Rr = !1,
    Er = 0;

  function tB() {
    return "ready" === Ar
  }

  function rB() {
    return Ar
  }

  function BB() {
    return null === qr ? "not failed" : `${qr}: ${(tt=zr)instanceof Error?`${tt.name}: ${tt.message}`:String(tt)}`;
    var tt
  }

  function kB() {
    if (!tB()) throw new Error(`Bloxd wasm is not ready (${rB()}): check isBloxdWasmReady() first`);
    return vr
  }

  function SB() {
    return Gr
  }

  function NB() {
    if (!er || 0 === Er) return 0;
    const tt = new Uint32Array(er.buffer, Er, 1),
      rt = tt[0] ?? 0;
    return tt[0] = 0, rt
  }

  function gB() {
    if (!er) throw new Error("Bloxd wasm has not been instantiated");
    return er
  }

  function LB(tt, rt) {
    let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    if (YB()) {
      let St;
      try {
        St = tt()
      } catch (kt) {
        return dB(kt, function(tt) {
          return tt instanceof Jr ? "integrity" : tt instanceof ur ? "timeout" : tt instanceof Tr ? "fetch" : "compile"
        }(kt)), !1
      }
      try {
        DB(Bt, rt, St, rt.initSync({
          module: St
        }))
      } catch (kt) {
        dB(kt, "instantiate")
      }
    }
    return tB()
  }

  function YB() {
    return "unloaded" === Ar && (Ar = "loading", !0)
  }

  function DB(tt, rt, Bt, kt) {
    Ir = tt, vr = rt, or = Bt, er = kt.memory;
    const {
      Cn: St
    } = rt;
    Er = "function" === typeof St ? St() : 0, Ar = "ready",
      function() {
        if (Rr) return;
        Rr = !0;
        const tt = console.error;
        console.error = function() {
          for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
          const [St] = Bt;
          "string" === typeof St && St.startsWith("panicked at") && (Gr = St, NB()), tt.apply(console, Bt)
        }
      }()
  }

  function dB(tt, rt) {
    Ar = "failed", qr = rt, zr = tt, lr = !1, console.error(`Bloxd wasm failed (${rt}):`, tt);
    const Bt = [...Hr];
    Hr.clear();
    for (const kt of Bt) xB(kt)
  }

  function xB(tt) {
    try {
      tt()
    } catch (rt) {
      console.error("A Bloxd wasm failure listener threw:", rt)
    }
  }

  function nB() {
    return function(tt, rt) {
      if (!tB()) throw new Error(`Bloxd wasm is not ready (${rB()}): check isBloxdWasmReady() first`);
      if (vr !== tt) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${rt}`)
    }(kt, "the wasm client's workers' exports"), kt
  }
  const UB = ["none", "idle", "now"];

  function MB() {
    const tt = () => kB();
    return {
      memoryBytes: () => gB().buffer.byteLength,
      reserveUpFront: rt => tt().mn(rt),
      reserveAhead: rt => tt().bn(rt),
      setCeiling: rt => {
        tt().yn(rt)
      },
      lowWater: () => UB[tt().cn()] ?? "none",
      stats: () => function(tt) {
        const rt = new Uint32Array(gB().buffer, tt, 17),
          Bt = tt => rt[tt] ?? 0,
          kt = tt => ({
            upFront: Bt(tt),
            ahead: Bt(tt + 1),
            onDemandInFrame: Bt(tt + 2),
            onDemand: Bt(tt + 3)
          });
        return {
          memoryBytes: Bt(0),
          initialBytes: Bt(1),
          liveBytes: Bt(2),
          peakLiveBytes: Bt(3),
          headroomBytes: Bt(4),
          unusedBytes: Bt(5),
          ceilingBytes: Bt(6),
          reservesRefused: Bt(7),
          grows: kt(8),
          grownBytes: kt(12),
          allocationsRefused: Bt(16)
        }
      }(tt().Fn()),
      takeBallast: () => tt().pn(),
      takePressure: () => tt().sn()
    }
  }
  var iB = Bt(65992),
    WB = Bt(467);
  class fB {
    constructor(tt, rt, kt, St, Nt, gt, Lt, Yt, Dt) {
      var dt, xt;
      let nt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : {
        qr: !1
      };
      this.defaultGenerator = void 0, this.layerEntries = void 0;
      const {
        qr: Ut
      } = nt, {
        WorldGenerator: Mt
      } = Bt(66107), it = function(tt, rt, Bt) {
        if (null === tt) return null;
        for (const Lt of tt.Ar) hB(Lt, Bt);
        const kt = tt.terrain;
        if (null === kt) return {
          Ar: tt.Ar,
          buildBiomes: null
        };
        const St = Object.hasOwn(rt, kt.name) ? rt[kt.name] : void 0;
        if (void 0 === St) {
          const tt = Object.keys(rt);
          throw new Error(`Custom world-gen terrain "${kt.name}" is not in this generator's catalogue (${tt.length>0?tt.join(", "):"empty"})`)
        }
        const Nt = St(),
          gt = function(tt, rt) {
            if (!rt.parseOptions) {
              if (null !== tt.Jr) throw new Error(`Custom world-gen terrain "${tt.name}" takes no options`);
              return null
            }
            let Bt = null;
            if (null !== tt.Jr) try {
              Bt = JSON.parse(tt.Jr)
            } catch (kt) {
              throw new Error(`Custom world-gen terrain "${tt.name}" has invalid optionsJson: ${String(kt)}`, {
                cause: kt
              })
            }
            return rt.parseOptions(Bt)
          }(kt, Nt);
        return {
          Ar: tt.Ar,
          buildBiomes: tt => Nt.buildBiomes(tt, gt)
        }
      }(null !== (dt = null === Lt || void 0 === Lt ? void 0 : Lt.Vr) && void 0 !== dt ? dt : null, Yt, rt);
      this.defaultGenerator = new Mt(tt, rt, kt, St, Nt, gt, null, it, Dt, Ut);
      const Wt = null !== (xt = null === Lt || void 0 === Lt ? void 0 : Lt.layers) && void 0 !== xt ? xt : [];
      ! function(tt, rt) {
        for (const kt of tt) KB(kt, rt);
        const Bt = [...tt].sort(((tt, rt) => tt.kr - rt.kr));
        for (let kt = 1; kt < Bt.length; kt++)
          if (Bt[kt].kr < Bt[kt - 1].Sr) throw new Error(`Custom world-gen layers overlap: [${Bt[kt-1].kr}, ${Bt[kt-1].Sr}) and [${Bt[kt].kr}, ${Bt[kt].Sr})`)
      }(Wt, rt), this.layerEntries = Wt.map((Bt => ({
        layer: Bt,
        generator: new Mt(tt, rt, kt, St, Nt, gt, Bt, null, Dt, Ut)
      })))
    }
    getChunk(tt, rt, Bt, kt) {
      for (const {
          layer: St,
          generator: Nt
        }
        of this.layerEntries)
        if (Bt >= St.kr && Bt < St.Sr) return Nt.getChunk(tt, rt, Bt - St.Nr, kt);
      return this.defaultGenerator.getChunk(tt, rt, Bt, kt)
    }
    getBiomeSelector() {
      return this.defaultGenerator.biomeSelector
    }
    getPrefabLootChests(tt, rt, Bt, kt, St) {
      return this.defaultGenerator.getPrefabLootChests(tt, rt, Bt, kt, St)
    }
    getTreeGenerator() {
      return this.defaultGenerator.treeGenerator
    }
    getOresForChunkColumn(tt, rt) {
      return this.defaultGenerator.getOresForChunkColumn(tt, rt)
    }
  }

  function KB(tt, rt) {
    if (tt.kr >= tt.Sr) throw new Error(`Custom world-gen layer has minY (${tt.kr}) >= maxY (${tt.Sr})`);
    if (tt.kr % WB.w !== 0 || tt.Sr % WB.w !== 0 || tt.Nr % WB.w !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${WB.w}); got minY=${tt.kr}, maxY=${tt.Sr}, groundY=${tt.Nr}`);
    if (function(tt, rt) {
        if (void 0 === (0, WB.z)(tt.Dr, rt)) throw new Error(`Custom world-gen caves lavaPitBlock "${tt.Dr}" not found in blockMetadata`);
        if (tt.dr)
          for (const Bt of tt.dr) ZB(Bt, rt)
      }(tt.Lr, rt), 0 === tt.Pr.length) throw new Error("Custom world-gen layer must have at least one biome");
    let Bt = 0;
    for (const kt of tt.Pr) wB(kt, rt), Bt += kt.frequency;
    if (Bt <= 0) throw new Error("Custom world-gen layer biome frequencies must sum to > 0");
    for (const kt of tt.pr) hB(kt, rt)
  }

  function ZB(tt, rt) {
    const {
      blockName: Bt,
      Ur: kt,
      Mr: St,
      ir: Nt
    } = tt;
    if (void 0 === (0, WB.z)(Bt, rt)) throw new Error(`Custom world-gen cave decoration blockName "${Bt}" not found in blockMetadata`);
    if (!kt && !St && !Nt) throw new Error(`Custom world-gen cave decoration "${Bt}" must allow at least one of floor/walls/ceiling anchoring`);
    if (St)
      for (const gt of ["meta|rot1|side", "meta|rot2|side", "meta|rot3|side", "meta|rot4|side"]) XB(Bt, gt, rt);
    if (Nt && XB(Bt, "meta|rot1|top", rt), QB(tt.Wr, Bt, "Wr"), QB(tt.Kr, Bt, "Kr"), !Number.isInteger(tt.Zr) || tt.Zr < 0) throw new Error(`Custom world-gen cave decoration "${Bt}" minPlacements must be a non-negative integer, got ${tt.Zr}`);
    if (!(0, WB.D)(tt.Xr) && (QB(tt.Xr.wr, Bt, "depthRamp.deepClusterChance"), tt.Xr.hr <= tt.Xr.jr)) throw new Error(`Custom world-gen cave decoration "${Bt}" deepY must be strictly smaller than shallowY, but ${tt.Xr.hr} <= ${tt.Xr.jr} `)
  }

  function XB(tt, rt, Bt) {
    const kt = `${tt}|${rt}`;
    if (void 0 === (0, WB.z)(kt, Bt)) throw new Error(`Custom world-gen cave decoration "${tt}" is missing directional variant "${kt}" required for wall/ceiling anchoring`)
  }

  function QB(tt, rt, Bt) {
    if (tt < 0 || tt > 1) throw new Error(`Custom world-gen cave decoration "${rt}" ${Bt} must be in [0, 1], got ${tt}`)
  }

  function wB(tt, rt) {
    if (tt.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${tt.frequency}`);
    if (void 0 === (0, WB.z)(tt.br, rt)) throw new Error(`Custom world-gen biome topsoilBlock "${tt.br}" not found in blockMetadata`);
    if (void 0 === (0, WB.z)(tt.mr, rt)) throw new Error(`Custom world-gen biome lowsoilBlock "${tt.mr}" not found in blockMetadata`);
    if (0 === tt.yr.length) throw new Error("Custom world-gen biome must have at least one stoneType");
    for (const Bt of tt.yr) {
      if (Bt.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${Bt.frequency}`);
      if (void 0 === (0, WB.z)(Bt.blockName, rt)) throw new Error(`Custom world-gen biome stoneType blockName "${Bt.blockName}" not found in blockMetadata`)
    }
  }

  function hB(tt, rt) {
    if (void 0 === (0, WB.z)(tt.blockName, rt)) throw new Error(`Custom world-gen ore blockName "${tt.blockName}" not found in blockMetadata`);
    if (tt.radius < 0) throw new Error(`Custom world-gen ore "${tt.blockName}" radius must be >= 0, got ${tt.radius}`);
    if (tt.sr <= 0) throw new Error(`Custom world-gen ore "${tt.blockName}" minDistBetweenDeposits must be > 0, got ${tt.sr}`);
    if (tt.kr > tt.Sr) throw new Error(`Custom world-gen ore "${tt.blockName}" minY (${tt.kr}) must be <= maxY (${tt.Sr})`);
    if (tt.Cr < 0 || tt.Cr > 1) throw new Error(`Custom world-gen ore "${tt.blockName}" spawnChance must be in [0, 1], got ${tt.Cr}`)
  }
  const OB = "buildAFactory2/wasteland",
    jB = {
      blockName: "Uranium Ore",
      radius: 2,
      sr: 10,
      kr: -98,
      Sr: -78,
      Cr: .4
    },
    PB = [{
      blockName: "Copper Ore",
      radius: 2,
      sr: 6,
      kr: -40,
      Sr: 20,
      Cr: .6
    }, {
      blockName: "Voltite Ore",
      radius: 2,
      sr: 10,
      kr: -75,
      Sr: -55,
      Cr: .4
    }],
    cB = {
      name: OB,
      Jr: null
    };
  const bB = {
    [OB]: () => Bt(65963).b
  };
  Math.round(29.999999999999996);
  const mB = 0,
    yB = 1,
    FB = 2,
    pB = 32;
  const aB = "1336701983750492191";

  function sB() {
    {
      if ("undefined" === typeof window) return !1;
      const tt = window.location.hostname;
      return tt.includes("preprod") || tt.includes(aB)
    }
  }
  const CB = [8, 11, 15, 16, 17, 18, 19],
    VB = [];
  for (let Zk = 0; Zk <= 30; Zk++) CB.includes(Zk) || VB.push(10 * Zk);
  const TB = VB;
  TB.filter((tt => 0 !== tt));
  const uB = function(tt) {
      if (void 0 === tt || "" === tt) return 0;
      const rt = Number(tt);
      if (!TB.includes(rt)) throw new Error(`Invalid port offset "${tt}". Must be one of: ${TB.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
      return rt
    }("0"),
    JB = 4500;

  function AB(tt, rt) {
    const Bt = {};
    for (const kt of Object.keys(tt)) Bt[kt] = tt[kt] + rt;
    return Bt
  }
  const qB = {
      1: 6585,
      2: 6586,
      3: 6587
    },
    zB = {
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
    lB = {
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
  ! function(tt) {
    const rt = sB() ? qB : zB;
    AB(rt, tt), AB(lB, tt)
  }(uB);
  const oB = {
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
  !0 === oB.offlineMode && (console.log("Booting in offline mode..."), !1 === oB.useLocalDatabase && console.log("useLocalDatabase is false in offline mode. Setting useLocalDatabase to true."), oB.useLocalDatabase = !0, !0 === oB.greenlightChecksEnabled && console.log("greenlightChecksEnabled is true in offline mode. Setting greenlightChecksEnabled to false."), oB.greenlightChecksEnabled = !1, oB.useBillingSandbox = !0);
  const eB = 10,
    HB = 3,
    vB = (oB.greenlightChecksEnabled, oB.greenlightChecksEnabled, {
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
  const IB = new Set;
  for (const Zk in vB) {
    const tt = vB[Zk].code;
    if (IB.has(tt)) throw new Error(`Duplicate leave code: ${tt}`);
    IB.add(tt)
  }! function() {
    const tt = RB(eB + 1, HB + 1);
    let rt = tt;
    for (; GB(rt) < tt;) rt++
  }();

  function GB(tt) {
    return tt - Math.floor(tt / 6)
  }

  function RB(tt, rt) {
    const Bt = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && rt >= 2 && tt >= 2.5,
      kt = Math.max(tt, rt);
    let St = 0;
    for (let Nt = -kt; Nt <= kt; Nt++)
      for (let gt = -kt; gt <= kt; gt++)
        for (let Lt = -kt; Lt <= kt; Lt++) EB(tt, rt, Nt, Bt && 1 === Math.abs(gt) ? 0 : gt, Lt) && St++;
    return St
  }

  function EB(tt, rt, Bt, kt, St) {
    const Nt = Bt * Bt + St * St;
    return tt === rt ? Nt + kt * kt <= tt * tt : tt > rt ? Math.abs(kt) <= rt && Nt + kt * kt <= tt * tt : Nt <= tt * tt && Nt + kt * kt <= rt * rt
  }
  const tk = 65536;
  ! function(tt) {
    const rt = 6815744 + (Bt = tt, Math.floor(33554432 * Bt / 6144)) + 135680 * tt;
    var Bt;
    Math.ceil((85983232 + rt) / tk)
  }(6144);
  const rk = 67108864;
  const Bk = "the block and item tables did not load";

  function kk(tt, rt, Bt) {
    return new tt(gB().buffer, rt, Bt)
  }
  class Sk {
    type;
    ptr;
    length;
    currentView;
    constructor(tt, rt, Bt) {
      this.type = tt, this.ptr = rt, this.length = Bt, this.currentView = kk(tt, rt, Bt)
    }
    view() {
      return this.currentView.length !== this.length && (this.currentView = kk(this.type, this.ptr, this.length)), this.currentView
    }
  }
  class Nk {
    constructor() {
      this.numbers = [], this.units = []
    }
    f() {
      for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
      for (const kt of rt) this.numbers.push(kt)
    }
    bool(tt) {
      this.numbers.push(tt ? 1 : 0)
    }
    str(tt) {
      this.numbers.push(tt.length);
      for (let rt = 0; rt < tt.length; rt++) this.units.push(tt.charCodeAt(rt))
    }
    octaves(tt) {
      this.numbers.push(tt.seeds.length), tt.seeds.forEach(((rt, Bt) => {
        this.str(rt), this.f(tt.amplitudes[Bt], tt.frequencies[Bt])
      }))
    }
    points(tt) {
      this.str(tt.seed), this.f(tt.gridSize, tt.minDistance, tt.shapeSize)
    }
    jitter(tt) {
      this.str(tt.seed), this.f(tt.gridSize, tt.minDistance)
    }
    ud(tt) {
      this.f(tt.cumulative.length, ...tt.cumulative)
    }
    encoded() {
      return [Float64Array.from(this.numbers), Uint16Array.from(this.units)]
    }
  }

  function gk(tt, rt) {
    const Bt = new Error(rt);
    throw tt(Bt), Bt
  }

  function Lk(tt, rt) {
    const Bt = tt.Rn;
    let kt = null;
    const St = tt => gk(rt, `world-gen fill has no fill ${tt}`),
      Nt = tt => {
        try {
          return tt()
        } catch (Bt) {
          throw rt(Bt), Bt
        }
      };
    return {
      addFill: rt => {
        const Bt = function(tt) {
          const rt = new Nk;
          rt.f(tt.Pr.length);
          for (const Bt of tt.Pr) "snow" in Bt ? (rt.bool(!0), rt.f(Bt.snow, Bt.stone, Bt.grass, Bt.rockyDirt, Bt.dirt)) : (rt.bool(!1), rt.f(Bt.topsoil, Bt.lowsoil));
          rt.f(tt.Lr.length);
          for (const Bt of tt.Lr) "ud" in Bt ? (rt.bool(!0), rt.ud(Bt.ud), rt.f(...Bt.values)) : (rt.bool(!1), rt.f(Bt.block));
          return rt.f(tt.priority.length, ...tt.priority), rt.f(tt.bedrock, tt.dirt, tt.grass), rt.encoded()[0]
        }(rt);
        return Nt((() => tt.Gn(Bt)))
      },
      fillColumn: (rt, Bt, kt, gt) => {
        const Lt = Nt((() => tt.tU(rt, Bt, kt, gt.heightmap, gt.biomeIds, gt.stoneIds, gt.Lr, gt.pr, gt.dr, gt.banks, gt.flora, gt.minTerrainHeight, gt.maxTerrainHeight)));
        return 3 === Lt && St(rt), Lt === iB.d
      },
      fillBase: (tt, kt, Nt, gt) => {
        let Lt;
        try {
          Lt = Bt(tt, kt, Nt, gt)
        } catch (Yt) {
          throw rt(Yt), Yt
        }
        return Lt === iB.d || Lt === iB.f || Lt === iB.j ? Lt : St(tt)
      },
      fillOut: () => Nt((() => (kt ??= new Sk(Uint16Array, tt.rU(), 32768), kt.view())))
    }
  }

  function Yk(tt, rt) {
    tt.f(rt.multiplier, rt.offset)
  }

  function Dk(tt) {
    const rt = new Nk;
    return rt.str(tt.seed),
      function(tt, rt) {
        tt.f(rt.slots, rt.qualities.length);
        for (const Bt of rt.qualities) {
          tt.f(Bt.categories.length);
          for (const rt of Bt.categories) {
            Yk(tt, rt.numItems), tt.ud(rt.ud), tt.f(rt.items.length);
            for (const Bt of rt.items) {
              tt.str(Bt.name), tt.bool(null !== Bt.amount), null !== Bt.amount && Yk(tt, Bt.amount), tt.bool(null !== Bt.mob), null !== Bt.mob && tt.str(Bt.mob), tt.f(Bt.perks.length);
              for (const rt of Bt.perks) tt.str(rt)
            }
          }
          tt.f(Bt.enchantProbability), tt.str(Bt.tier), tt.f(Bt.enchantments)
        }
        tt.ud(rt.adjectives), tt.f(rt.adjectiveNames.length);
        for (const Bt of rt.adjectiveNames) tt.str(Bt);
        tt.str(rt.alphabet)
      }(rt, tt), rt.encoded()
  }
  const dk = new Float64Array(0),
    xk = new Uint16Array(0);
  const nk = new WeakMap;

  function Uk(tt, rt) {
    var Bt;
    const kt = tt.DU,
      St = tt.zn;
    let Nt = null;
    const gt = () => (Nt ??= {
        heights: new Sk(Float64Array, tt.vn(), 2048),
        chunk: new Sk(Int16Array, tt.qn(), 32768),
        column: new Sk(Float64Array, tt.Hn(), 32)
      }, Nt),
      Lt = (tt, Bt) => 1 === tt || 0 !== tt && gk(rt, `world-gen caves has no generator ${Bt}`);
    let Yt = null;
    const Dt = () => (Yt ??= {
        fixed: new Sk(Float64Array, tt.XU(), 5 * iB.n),
        heightmap: new Sk(Int16Array, tt.QU(), 4096),
        biomeIds: new Sk(Int16Array, tt.iU(), 1024),
        stoneIds: new Sk(Int16Array, tt.wU(), 1024),
        Lr: new Sk(Int16Array, tt.WU(), 32768),
        column: new Sk(Float64Array, tt.ZU(), 6)
      }, Yt),
      dt = (tt, rt) => {
        if (0 === rt.length) return;
        const Bt = tt.fixed.view();
        rt.forEach(((tt, rt) => {
          const kt = 5 * rt;
          Bt[kt] = tt.bottomLeftX, Bt[kt + 1] = tt.bottomLeftZ, Bt[kt + 2] = tt.topRightX, Bt[kt + 3] = tt.topRightZ, Bt[kt + 4] = tt.floorY
        }))
      },
      xt = tt => gk(rt, `world-gen terrain has no generator ${tt}`),
      nt = (tt, rt) => 1 === tt || 3 === tt || 0 === tt ? tt : xt(rt),
      Ut = tt.KU,
      Mt = tt.hU;
    let it = null,
      Wt = null;
    const ft = new TextDecoder,
      Kt = tt => {
        try {
          return tt()
        } catch (Bt) {
          throw rt(Bt), Bt
        }
      },
      Zt = tt.dU,
      Xt = null !== (Bt = nk.get(Zt)) && void 0 !== Bt ? Bt : {
        value: 0
      };
    return nk.set(Zt, Xt), {
      ...Lk(tt, rt),
      get generation() {
        return Xt.value
      },
      reset: () => {
        Xt.value++, Kt((() => {
          Zt()
        }))
      },
      addOctaves: (rt, Bt, kt) => {
        const [St, Nt] = ik(rt);
        return Kt((() => tt.gU(St, Nt, Float64Array.from(Bt), Float64Array.from(kt))))
      },
      addThreshold: (rt, Bt, kt, St, Nt, gt) => {
        const [Lt, Yt] = ik(rt);
        return Kt((() => tt.YU(Lt, Yt, Float64Array.from(Bt), Float64Array.from(kt), Float64Array.from(St), Nt, gt)))
      },
      octaves: (tt, Bt, St) => {
        let Nt;
        try {
          Nt = kt(tt, Bt, St)
        } catch (gt) {
          throw rt(gt), gt
        }
        return Nt !== Nt && Bt - Bt === 0 && St - St === 0 ? gk(rt, `world-gen noise has no octaves ${tt}`) : Nt
      },
      poissonCell: (rt, Bt, kt, St, Nt) => {
        var gt;
        const Lt = Mk(rt);
        return null !== (gt = Kt((() => tt.xU(Lt, Bt, kt, St, Nt)))) && void 0 !== gt ? gt : null
      },
      poissonCellVariable: (rt, Bt, kt, St, Nt, gt, Lt) => {
        const Yt = Mk(rt),
          Dt = {
            threw: !1,
            error: void 0
          },
          dt = (tt, rt) => {
            try {
              return Lt(tt, rt)
            } catch (Bt) {
              return Dt.threw = !0, Dt.error = Bt, NaN
            }
          },
          xt = Kt((() => tt.nU(Yt, Bt, kt, St, Nt, gt, dt)));
        if (Dt.threw) throw Dt.error;
        return null !== xt && void 0 !== xt ? xt : null
      },
      addCaves: rt => {
        const Bt = Mk(rt);
        return Kt((() => tt.un(Bt)))
      },
      cavesChunk: (rt, Bt, kt, St) => {
        const Nt = Kt((() => (gt().heights.view().set(St), tt.Jn(rt, Bt, kt))));
        return Lt(Nt, rt) ? gt().chunk.view().slice() : null
      },
      cavesColumn: (tt, Bt, kt, Nt, Yt) => {
        let Dt, dt;
        try {
          dt = gt().column, Dt = St(tt, Bt, kt, Nt, Yt)
        } catch (xt) {
          throw rt(xt), xt
        }
        return Lt(Dt, tt) ? dt.view() : null
      },
      addTerrain: (rt, Bt, kt, St) => {
        const [Nt, gt] = function(tt) {
          const rt = new Nk;
          rt.str(tt.seed), rt.f(tt.Pr.length);
          for (const St of tt.Pr) {
            const {
              height: tt
            } = St;
            "octaves" === tt.kind ? (rt.f(0), rt.octaves(tt.octaves)) : (rt.f(1, tt.ridgedAmplitude), rt.octaves(tt.ridged1), rt.octaves(tt.ridged2), rt.octaves(tt.nonRidged)), rt.f(St.offsettedHeight), rt.bool(St.hasScatteredLakes), rt.f(St.minDistanceFromOrigin, St.waterKept)
          }
          rt.f(tt.entries.length);
          for (const St of tt.entries) rt.f(St.biome, St.frequency, St.altEntry, St.stoneIds.length, ...St.stoneIds, ...St.stoneFrequencies, St.stonesTotalFrequency);
          rt.f(tt.biomesTotalFrequency), rt.points(tt.biomePoints), rt.octaves(tt.biomeOffset), rt.f(tt.biomeOffsetBound), rt.octaves(tt.globalOffset), rt.octaves(tt.perturb), rt.bool(tt.gr);
          const {
            water: Bt
          } = tt;
          rt.str(Bt.seed), rt.f(Bt.gridSize, Bt.cellCenterMaxOffset, Bt.riverMaxWidth, Bt.riverMaxWidthAtFlux, Bt.lakeMinRadius, Bt.lakeMaxRadius, Bt.lakeMaxRadiusAtFlux, Bt.noLakeFluxCutoff, Bt.widthOffset, Bt.needOutsideWaterDist), rt.octaves(Bt.lakeRadiusNoise), rt.f(Bt.lakeRadiusNoiseAmplitude);
          const kt = tt.scatteredLakes;
          return rt.str(kt.seed), rt.points(kt.points), rt.f(kt.minRadius, kt.maxRadius, kt.minGapFromHydrologyWater, kt.needOutsideWaterDist), rt.octaves(kt.lakeRadiusNoise), rt.f(kt.lakeRadiusNoiseAmplitude), rt.encoded()
        }(rt), [Lt, Yt] = null === kt ? [dk, xk] : function(tt) {
          const rt = new Nk;
          rt.str(tt.seed), rt.f(tt.pr.length);
          for (const kt of tt.pr) rt.f(kt.Id, kt.radius, kt.kr, kt.Sr, kt.Cr), rt.jitter(kt.points);
          const {
            dr: Bt
          } = tt;
          rt.jitter(Bt.points), rt.f(Bt.configs.length);
          for (const kt of Bt.configs) {
            rt.f(kt.anchors.length);
            for (const tt of kt.anchors) rt.f(...tt.offset, tt.Id), rt.bool(tt.below);
            rt.f(kt.clusterBoxSize, kt.Kr, kt.Zr, kt.Wr), rt.bool(null !== kt.ramp), null !== kt.ramp && rt.f(...kt.ramp)
          }
          rt.f(Bt.maxHalfBox, Bt.air.length);
          for (const kt of Bt.air) rt.bool(kt);
          rt.f(tt.floras.length);
          for (const kt of tt.floras) {
            rt.str(kt.seed), rt.f(...kt.chances, ...kt.ids, kt.cactusChance, kt.maxCactusHeight);
            const {
              flowers: tt
            } = kt;
            if (rt.bool(null !== tt), null !== tt) {
              rt.points(tt.points), rt.f(tt.flowers.length);
              for (const Bt of tt.flowers) rt.f(Bt.patchChance, Bt.insidePatchSpawnChance, Bt.patchRadius, Bt.Id);
              rt.f(tt.maxPatchRadius, tt.totalPatchChance)
            }
          }
          rt.f(tt.Pr.length);
          for (const kt of tt.Pr) rt.f(kt.topwaterBlock), rt.bool(kt.hasScatteredLakes), rt.f(kt.maxFloraHeight, kt.flora);
          return rt.f(tt.baseFlora, tt.lilyPadId), rt.encoded()
        }(kt), [Dt, dt] = null === St ? [dk, xk] : function(tt) {
          const rt = new Nk;
          rt.str(tt.seed), rt.f(tt.prefabRadius, tt.Qp.length);
          for (const Bt of tt.Qp) rt.f(Bt.prefabType, Bt.density), rt.jitter(Bt.points);
          rt.ud(tt.rotation), rt.ud(tt.mirror), rt.f(tt.rotationValues.length, ...tt.rotationValues), rt.f(tt.mirrorValues.length);
          for (const Bt of tt.mirrorValues) rt.bool(Bt);
          rt.f(tt.prefabs.length);
          for (const Bt of tt.prefabs) {
            rt.f(...Bt.dims), rt.bool(Bt.centreGrounding), rt.f(Bt.groundingPoints.length);
            for (const tt of Bt.groundingPoints) rt.f(...tt);
            rt.f(Bt.groundingRadius), rt.bool(null !== Bt.underground), null !== Bt.underground && rt.f(...Bt.underground), rt.f(Bt.yOffset), rt.bool(Bt.transformations), rt.f(Bt.clearingRadiusSq);
            for (const tt of [Bt.chests, Bt.spawners]) {
              rt.f(tt.length);
              for (const Bt of tt) rt.f(...Bt.local), rt.ud(Bt.ud)
            }
          }
          rt.f(tt.Pr.length);
          for (const Bt of tt.Pr) {
            for (const tt of Bt.tables) rt.bool(null !== tt), null !== tt && (rt.f(tt.density), rt.ud(tt.ud), rt.f(tt.prefabs.length, ...tt.prefabs));
            for (const tt of [Bt.lakeEdgeMax, Bt.maxRelief, Bt.treeMinDist]) rt.bool(null !== tt), null !== tt && rt.f(tt);
            rt.f(Bt.densityDist, Bt.treeChances.length);
            for (const tt of Bt.treeChances) rt.f(...tt);
            rt.f(Bt.totalTreeChance)
          }
          rt.points(tt.treePoints), rt.f(tt.treeMin, tt.treeMax, tt.maxTreeRadius, tt.treeInfos.length);
          for (const Bt of tt.treeInfos) rt.f(Bt.minHeight, Bt.maxHeight, Bt.vineProbability);
          return rt.f(tt.fallenLogType), rt.encoded()
        }(St);
        return Kt((() => tt.UU(Nt, gt, null !== Bt && void 0 !== Bt ? Bt : 4294967295, Lt, Yt, Dt, dt)))
      },
      terrainChunk: (rt, Bt, kt, St) => {
        const Nt = Kt(Dt),
          gt = Kt((() => (dt(Nt, St), tt.fU(rt, Bt, kt, St.length))));
        return 0 === nt(gt, rt) ? null : {
          heightmap: Nt.heightmap.view(),
          biomeIds: Nt.biomeIds.view(),
          stoneIds: Nt.stoneIds.view(),
          Lr: 1 === gt ? Nt.Lr.view() : null
        }
      },
      terrainColumn: (tt, Bt, kt, St, Nt, gt) => {
        let Lt, Yt;
        try {
          const rt = Dt();
          Yt = rt.column, dt(rt, gt), Lt = Ut(tt, Bt, kt, St, Nt, gt.length)
        } catch (xt) {
          throw rt(xt), xt
        }
        return 1 === nt(Lt, tt) ? Yt.view() : null
      },
      terrainSurface: (rt, Bt, kt, St) => 1 !== ((tt, rt) => 1 === tt || 0 === tt ? tt : xt(rt))(Kt((() => Mt(rt, Bt, kt, St))), rt) ? null : Kt((() => (it ??= new Sk(Float64Array, tt.OU(), 15), function(tt, rt) {
        const [Bt, kt, St, Nt, gt, Lt, Yt, Dt] = tt, dt = tt[8], xt = tt[9], nt = 1 === tt[10], Ut = kk(Int32Array, Bt, St + Nt + gt + Lt + Yt);
        let Mt = 0;
        const it = tt => {
            const rt = Ut.slice(Mt, Mt + tt);
            return Mt += tt, rt
          },
          Wt = it(St),
          ft = it(Nt),
          Kt = it(gt),
          Zt = it(Lt),
          Xt = it(Yt);
        let Qt = null;
        if (rt & iB.E) {
          const tt = kk(Float64Array, kt, Dt);
          Qt = [];
          for (let rt = 0; rt + 3 < tt.length; rt += 4) Qt.push({
            x: tt[rt],
            y: tt[rt + 1],
            z: tt[rt + 2],
            Id: tt[rt + 3]
          })
        }
        const [wt, ht, Ot, jt] = tt.subarray(11, 15), Pt = 0 === jt ? null : kk(Float64Array, wt, ht + Ot);
        return {
          pr: rt & iB.I ? Wt : null,
          dr: Qt,
          surface: rt & iB.K ? {
            minTerrainHeight: dt,
            maxTerrainHeight: xt,
            hasWater: nt,
            water: ft,
            banks: Kt,
            flora: Zt,
            lilyPads: Xt
          } : null,
          prefabs: null !== Pt && jt & iB.y ? Pt.slice(0, ht) : null,
          trees: null !== Pt && jt & iB.A ? Pt.slice(ht, ht + Ot) : null
        }
      }(it.view(), St)))),
      addLoot: rt => {
        const [Bt, kt] = Dk(rt);
        return Kt((() => tt.BU(Bt, kt)))
      },
      lootChest: (Bt, kt, St, Nt, gt) => {
        let Lt, Yt = null;
        try {
          if (Lt = tt.kU(Bt, kt, St, Nt, gt), 1 === Lt) {
            Wt ??= new Sk(Float64Array, tt.SU(), 2);
            const [rt, Bt] = Wt.view();
            Yt = ft.decode(kk(Uint8Array, rt, Bt))
          }
        } catch (Dt) {
          throw rt(Dt), Dt
        }
        return 1 === Lt || 0 === Lt ? Yt : gk(rt, `world-gen loot has no generator ${Bt}`)
      }
    }
  }

  function Mk(tt) {
    const rt = new Uint16Array(tt.length);
    return Wk(tt, rt, 0), rt
  }

  function ik(tt) {
    let rt = 0;
    for (const Nt of tt) rt += Nt.length;
    const Bt = new Uint16Array(rt),
      kt = new Uint32Array(tt.length);
    let St = 0;
    return tt.forEach(((tt, rt) => {
      St = Wk(tt, Bt, St), kt[rt] = tt.length
    })), [Bt, kt]
  }

  function Wk(tt, rt, Bt) {
    for (let kt = 0; kt < tt.length; kt++) rt[Bt + kt] = tt.charCodeAt(kt);
    return Bt + tt.length
  }

  function fk(tt) {
    return function(tt) {
      return LB((() => tt), kt)
    }(tt)
  }
  const Kk = globalThis.WorkerGlobalScope;
  if (void 0 !== Kk && globalThis instanceof Kk) {
    const tt = Promise.all([Bt.e(101), Bt.e(103), Bt.e(102), Bt.e(104), Bt.e(100), Bt.e(96)]).then((() => Bt(67912))).then((tt => {
      let {
        worldGenMetadata: rt
      } = tt;
      return rt
    }));
    tt.catch((() => {})),
      function(tt, rt) {
        let {
          initWasm: Bt = fk,
          terrains: kt,
          loadTables: St,
          now: Nt,
          loadNoise: gt = nB
        } = rt, Lt = 0, Yt = null, Dt = null, nt = null, Ut = null, Mt = new Uint16Array(0), it = !1, Wt = null;
        const ft = tt => (Wt ??= function(tt) {
            return {
              ...xt(tt, SB, NB),
              memoryBytes: gB().buffer.byteLength
            }
          }(tt), Wt),
          Kt = function(tt, rt, Bt) {
            let kt = 0,
              St = -1,
              Nt = !1;
            const gt = () => {
              if (Nt) return;
              let gt;
              kt = 0;
              try {
                gt = tt.stats()
              } catch (Lt) {
                return Nt = !0, void Bt(Lt)
              }
              St = gt.memoryBytes, rt(gt)
            };
            return {
              now: gt,
              afterJob: () => {
                kt++, (kt >= 64 || tt.memoryBytes() !== St) && gt()
              }
            }
          }(MB(), (rt => {
            tt.postMessage({
              type: "memory",
              stats: rt
            })
          }), (rt => {
            Dt = null, tt.postMessage({
              type: "lost",
              reason: `its memory stats trapped (${String(rt)})`,
              trap: ft(rt)
            })
          })),
          Zt = (tt, rt) => {
            if (!Dt) throw new Error("no encoder");
            try {
              const Bt = Dt.bU();
              new Uint16Array(gB().buffer, Bt, tt.length).set(tt), Dt.encode(rt);
              const kt = function(tt) {
                return String.fromCharCode(...new Uint8Array(gB().buffer, tt.mU(), 32))
              }(Dt);
              return it = !0, kt
            } catch (Bt) {
              throw ft(Bt), Bt
            }
          };
        tt.onmessage = rt => {
          let {
            data: xt
          } = rt;
          switch (xt.type) {
            case "start":
              Lt = xt.vx, Mt = new Uint16Array(Lt * Lt * Lt),
                function(rt) {
                  if (32 === Lt)
                    if (Bt(rt)) {
                      try {
                        MB().setCeiling(rk)
                      } catch (kt) {
                        return void tt.postMessage({
                          type: "lost",
                          reason: `the memory ceiling was not set (${String(kt)})`
                        })
                      }
                      try {
                        nt = Uk(gt(), ft)
                      } catch (kt) {
                        return void tt.postMessage({
                          type: "lost",
                          reason: `world-gen noise did not start (${String(kt)})`
                        })
                      }
                      try {
                        Dt = new(nB().jn)
                      } catch (kt) {
                        return void tt.postMessage({
                          type: "lost",
                          reason: `GeneratedChunkEncoder did not start (${String(kt)})`
                        })
                      }
                      St().then((rt => {
                        Yt = rt, tt.postMessage({
                          type: "started"
                        }), Kt.now()
                      }), (rt => {
                        tt.postMessage({
                          type: "lost",
                          reason: `${Bk} (${String(rt)})`
                        })
                      }))
                    } else tt.postMessage({
                      type: "lost",
                      reason: `wasm did not start (${BB()})`
                    });
                  else tt.postMessage({
                    type: "lost",
                    reason: `chunk size ${Lt} is not the encoder's 32`
                  })
                }(xt.module);
              break;
            case "seed": {
              const {
                settings: tt
              } = xt;
              if (Ut = null, null === tt) break;
              if (null === Yt || null === nt) throw new Error("a map's seed before the worker started");
              try {
                nt.reset();
                const rt = Yt;
                Ut = (0, iB.Y)(nt, (() => new fB(Lt, rt.blockMetadata, rt.itemMetadata, tt.Gt, !1, tt.Rt, tt.tr, kt, Zt, {
                  qr: tt.qr
                })))
              } catch (Xt) {
                console.error("[bloxd-wasm-client] the map's world generator did not start", Xt)
              }
              break
            }
            case "generate":
              ! function(rt, Bt, kt, St, gt) {
                var Yt;
                if (null !== Wt || !Dt) return void tt.postMessage({
                  type: "result",
                  ticket: rt,
                  status: FB,
                  workerUs: 0,
                  bytes: gt,
                  len: 0,
                  trap: null !== (Yt = Wt) && void 0 !== Yt ? Yt : ft(new Error("no encoder"))
                }, [gt]);
                it = !1;
                const xt = Nt();
                let Zt = !1;
                if (Ut && nt) {
                  Mt.fill(0);
                  const tt = Ut;
                  Zt = void 0 !== (0, iB.Y)(nt, (() => tt.getChunk(dt()(Mt, [Lt, Lt, Lt]), Bt, kt, St)))
                }
                const Qt = (wt = xt, ht = Nt(), Math.min(4294967295, Math.max(0, Math.round(1e3 * (ht - wt)))));
                var wt, ht;
                let Ot = null;
                if (null === Wt && Zt && it) try {
                  Ot = function(tt, rt) {
                    const Bt = tt.yU(),
                      kt = pB + Bt,
                      St = rt.byteLength >= kt ? rt : new ArrayBuffer(kt),
                      Nt = gB().buffer,
                      gt = new Uint8Array(St, 0, kt);
                    return gt.set(new Uint8Array(Nt, tt.mU(), pB)), gt.set(new Uint8Array(Nt, tt.FU(), Bt), pB), {
                      bytes: St,
                      len: kt
                    }
                  }(Dt, gt)
                } catch (Xt) {
                  ft(Xt)
                }
                null !== Wt ? (Dt = null, tt.postMessage({
                  type: "result",
                  ticket: rt,
                  status: FB,
                  workerUs: Qt,
                  bytes: gt,
                  len: 0,
                  trap: Wt
                }, [gt])) : null === Ot ? tt.postMessage({
                  type: "result",
                  ticket: rt,
                  status: yB,
                  workerUs: Qt,
                  bytes: gt,
                  len: 0
                }, [gt]) : Ot.bytes === gt ? tt.postMessage({
                  type: "result",
                  ticket: rt,
                  status: mB,
                  workerUs: Qt,
                  bytes: gt,
                  len: Ot.len
                }, [gt]) : tt.postMessage({
                  type: "result",
                  ticket: rt,
                  status: mB,
                  workerUs: Qt,
                  bytes: Ot.bytes,
                  len: Ot.len,
                  spare: gt
                }, [Ot.bytes, gt]), null === Wt && Kt.afterJob()
              }(xt.ticket, xt.x, xt.y, xt.z, xt.bytes)
          }
        }
      }(globalThis, {
        terrains: bB,
        loadTables: () => tt,
        now: () => performance.now()
      })
  }
})();