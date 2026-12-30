/*! For license information please see sc9uua.worldgenWorker.1d58e70e.chunk.js.LICENSE.txt */
(() => {
  var mm = {
      66809: (mm, Hm, Um) => {
        Um.d(Hm, {
          c: () => PH
        });
        var dm = Um(66905),
          xm = Um(66842),
          Am = Um(66944);

        function Dm(mm) {
          let Hm = 2166136261;
          for (let Um = 0; Um < mm.length; Um++) Hm = Math.imul(Hm ^ mm.charCodeAt(Um), 16777619);
          return Hm
        }

        function Bm(mm, Hm, Um) {
          let dm = Math.imul(mm, 668265261) ^ Math.imul(Hm, 374761393) ^ Um;
          return dm = Math.imul(dm ^ dm >>> 15, 2246822507), dm = Math.imul(dm ^ dm >>> 13, 3266489909), dm ^= dm >>> 16, (dm >>> 0) / 4294967296
        }

        function Pm(mm, Hm, Um, dm) {
          return Bm(mm, Um, dm ^ Math.imul(Hm, 1540483477))
        }
        const Lm = {
          dustFlats: 30,
          scorchedMesa: 18,
          shatteredHighlands: 14,
          ruinFields: 12,
          saltFlats: 7,
          survivorGrove: 5
        };
        const Fm = .3,
          hm = 528734635,
          bm = {
            dustFlats: .75,
            scorchedMesa: Fm,
            shatteredHighlands: Fm,
            ruinFields: Fm,
            saltFlats: Fm,
            survivorGrove: 0
          };

        function am(mm, Hm, Um) {
          return Bm(mm, Hm, Um ^ hm)
        }

        function km(mm, Hm, Um, dm) {
          return 36 * (1 === dm ? mm : Hm) + 2 + Math.floor(32 * Bm(mm, Hm, Um ^ hm ^ dm))
        }
        var Rm = Um(66817);
        const lm = 160,
          Im = 10,
          Nm = 3 * (Math.ceil(50 / 6) + 1) + 2 + Im,
          sm = .9238795325112867,
          pm = .7071067811865476,
          Mm = .3826834323650898,
          Km = [
            [1, 0],
            [sm, Mm],
            [pm, pm],
            [Mm, sm]
          ].flatMap((mm => {
            let [Hm, Um] = mm;
            return [
              [Hm, Um],
              [-Um, Hm],
              [-Hm, -Um],
              [Um, -Hm]
            ]
          }));

        function Qm(mm, Hm, Um) {
          let {
            salt: dm,
            globalHeight: xm
          } = mm;
          const Am = 625341585 ^ dm,
            Dm = lm - 2 * Nm,
            Pm = Hm * lm + Nm + Math.floor(Bm(Hm, Um, 1 ^ Am) * Dm),
            Lm = Um * lm + Nm + Math.floor(Bm(Hm, Um, 2 ^ Am) * Dm),
            Fm = Math.round(-8 + xm.getOctaves(Pm, Lm)),
            hm = -46 + Math.floor(7 * Bm(Hm, Um, 3 ^ Am)),
            bm = Fm - hm;
          if (bm < 20 || bm > 50) return null;
          const am = Math.ceil(bm / 6);
          return {
            x: Pm,
            z: Lm,
            topY: Fm,
            floorY: hm,
            turns: am,
            pitch: bm / am,
            radius: 3 * (am + 1) + 2
          }
        }

        function qm(mm, Hm, Um, dm) {
          const xm = Qm(mm, Hm, Um);
          if (!xm || "saltFlats" !== dm(xm.x, xm.z)) return null;
          const Am = xm.radius + Im + 2;
          for (const [Dm, Bm] of Km)
            for (const mm of [Am, Am / 2])
              if ("saltFlats" !== dm(Math.round(xm.x + Dm * mm), Math.round(xm.z + Bm * mm))) return null;
          return xm
        }

        function cm(mm, Hm, Um, dm) {
          const xm = Hm - mm.x,
            Am = Um - mm.z,
            Dm = Math.sqrt(xm * xm + Am * Am);
          if (Dm >= mm.radius + Im) return null;
          if (Dm >= mm.radius) {
            const Hm = Dm - mm.radius,
              Um = Math.floor(Hm),
              xm = Math.min(Math.max(dm, mm.topY - Um), mm.topY + Um);
            return xm + Math.round((dm - xm) * Hm / Im)
          }
          const Bm = function(mm, Hm) {
              const Um = Math.abs(mm),
                dm = Math.abs(Hm);
              if (0 === Um && 0 === dm) return 0;
              const xm = Math.min(Um, dm) / Math.max(Um, dm);
              let Am = xm * (Math.PI / 4 + .273 * (1 - xm)) / (2 * Math.PI);
              return dm > Um && (Am = .25 - Am), mm < 0 && (Am = .5 - Am), Hm < 0 ? 1 - Am : Am
            }(xm, Am),
            Pm = (mm.radius - Dm) / 3 - Bm,
            Lm = Math.floor(Pm);
          if (Lm < 0) return mm.topY;
          if (Lm >= mm.turns) return mm.floorY;
          const Fm = 3 * (Pm - Lm) >= 2 ? 1 : 0;
          return Math.round(mm.topY - mm.pitch * (Lm + Bm)) + Fm
        }

        function Xm(mm, Hm, Um) {
          const dm = mm.radius + Im,
            xm = Hm - mm.x,
            Am = Um - mm.z;
          return xm * xm + Am * Am < dm * dm
        }
        const tm = ["White Baked Clay", "Clay", "Sand", "Light Gray Baked Clay", "Clay", "White Baked Clay", "Andesite", "Light Gray Baked Clay", "Stone", "Andesite", "Stone"],
          jm = ["Chalk", "Sand", "Clay"],
          Zm = -40,
          Cm = -20,
          nm = .05;
        class om {
          constructor(mm, Hm, Um, dm) {
            this.source = mm, this.fine = Um, this.lookAt = dm, this.cells = new Map, this.lastCellX = NaN, this.lastCellZ = NaN, this.lastHole = null, this.upperBandIds = void 0, this.bandIds = void 0, this.copperId = void 0, this.clayId = void 0, this.gravelId = void 0;
            const xm = mm => Hm[mm].id;
            this.upperBandIds = jm.map(xm), this.bandIds = tm.map(xm), this.copperId = xm("Copper Ore"), this.clayId = xm("Clay"), this.gravelId = xm("Gravel")
          }
          carveGround(mm, Hm, Um) {
            const dm = this.cellHole(mm, Hm);
            return dm ? cm(dm, mm, Hm, Um) : null
          }
          taking(mm, Hm) {
            const Um = this.cellHole(mm, Hm);
            return Um && Xm(Um, mm, Hm) ? Um : null
          }
          clearsPrefab(mm, Hm, Um, dm, xm) {
            const Am = Um + Nm;
            for (let Dm = Math.floor((mm - Am) / lm); Dm <= Math.floor((mm + Am) / lm); Dm++)
              for (let Bm = Math.floor((Hm - Am) / lm); Bm <= Math.floor((Hm + Am) / lm); Bm++) {
                const Am = this.holeIn(Dm, Bm);
                if (Am && xm >= Am.floorY - Rm.g && dm <= Am.topY + Im) {
                  const dm = Am.radius + Im + Um;
                  if ((Am.x - mm) ** 2 + (Am.z - Hm) ** 2 < dm * dm) return !1
                }
              }
            return !0
          }
          wallBlock(mm, Hm, Um, dm) {
            const xm = this.taking(mm, Um);
            if (!xm || dm >= xm.topY) return 0;
            if (Hm === dm && Hm <= xm.floorY) return this.fine(mm, Um) > .2 ? this.clayId : this.gravelId;
            if (Hm >= Zm && Hm <= Cm && Pm(mm, Hm, Um, 1779033703 ^ this.source.salt) < nm) return this.copperId;
            const Am = Math.floor((-10 - Hm - Math.round(this.fine(mm, Um))) / 3);
            return Am < 0 ? this.upperBandIds[-Am % this.upperBandIds.length] : this.bandIds[Math.min(Am, this.bandIds.length - 1)]
          }
          cellHole(mm, Hm) {
            return this.holeIn(Math.floor(mm / lm), Math.floor(Hm / lm))
          }
          holeIn(mm, Hm) {
            if (mm === this.lastCellX && Hm === this.lastCellZ) return this.lastHole;
            const Um = 65536 * mm + Hm;
            let dm = this.cells.get(Um);
            return void 0 === dm && (this.cells.size >= 4096 && this.cells.clear(), dm = qm(this.source, mm, Hm, this.lookAt), this.cells.set(Um, dm)), this.lastCellX = mm, this.lastCellZ = Hm, this.lastHole = dm, dm
          }
        }
        var zm = Um(66892),
          Jm = Um(66824);
        const um = new Set(["rock", "rubble", "dryCactus", "bone"]);
        class Tm {
          constructor(mm, Hm, Um, dm, xm, Am) {
            this.Bb = Hm, this.chances = xm, this.mound = Am, this.ids = void 0, this.salt = void 0, this.sinkholes = void 0, this.salt = Um.salt ^ Dm(dm), this.sinkholes = Um.sinkholes;
            const Bm = Hm => mm[Hm].id;
            this.ids = {
              deadBush: Bm("Dead Bush"),
              rock1: Bm("Andesite"),
              rock2: Bm("Stone"),
              rock3: Bm("Messy Stone"),
              rubble1: Bm("Mossy Messy Stone"),
              rubble2: Bm("Cracked Stone Bricks"),
              rubble3: Bm("Messy Stone"),
              dryCactus: Bm("Dry Fat Cactus"),
              bone: Bm("Bone Block"),
              grass: Bm("Grass"),
              tallGrass: Bm("Tall Grass"),
              tallGrassTop: Bm("Tall Grass|Top")
            }
          }
          addBiomeFloraToColumn(mm, Hm, Um, dm, xm, Am, Dm) {
            const Pm = this.mound(dm, Am);
            if (Pm) {
              const Bm = Dm + 1 - xm;
              for (let xm = 0; xm < Pm.height && Bm + xm < this.Bb; xm++) Bm + xm >= 0 && mm.set(dm - Hm, Bm + xm, Am - Um, Pm.block);
              return
            }
            const Lm = Bm(dm, Am, this.salt);
            let Fm = 0;
            for (const bm of Jm.c) {
              var hm;
              if (Fm += null !== (hm = this.chances[bm]) && void 0 !== hm ? hm : 0, Lm < Fm) return void(um.has(bm) && this.sinkholes.taking(dm, Am) || this.place(mm, dm - Hm, Dm + 1 - xm, Am - Um, bm, Bm(dm, Am, 1540483477 ^ this.salt)))
            }
          }
          place(mm, Hm, Um, dm, xm, Am) {
            const Dm = (xm, Am) => {
                Um + xm >= 0 && Um + xm < this.Bb && mm.set(Hm, Um + xm, dm, Am)
              },
              Bm = this.ids;
            if ("rock" === xm) {
              const mm = Am < .5 ? Bm.rock1 : Am < .8 ? Bm.rock2 : Bm.rock3;
              Dm(0, mm), Am < .3 && Dm(1, mm)
            } else "rubble" === xm ? Dm(0, Am < .55 ? Bm.rubble1 : Am < .75 ? Bm.rubble2 : Bm.rubble3) : "dryCactus" === xm ? (Dm(0, Bm.dryCactus), Am < .5 && Dm(1, Bm.dryCactus)) : "tallGrass" === xm ? (Dm(0, Bm.tallGrass), Dm(1, Bm.tallGrassTop)) : Dm(0, Bm[xm])
          }
        }
        class em extends zm.j {
          constructor(mm, Hm, Um, dm, xm, Am) {
            super(mm, Hm, Um, dm, xm, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null), this.noise = Am, this.key = void 0, this.grassChance = 0, this.tallGrassChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = null, this.maxFloraHeight = 3, this.waterKept = .25, this.maxSurfacePrefabRelief = 6, this.floraChances = void 0, this.canyonStrength = 1, this.canyonDepth = 26, this.outcropChance = void 0, this.ids = void 0, this.floraSalt = 0;
            const Dm = {};
            for (const Bm of ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "Brown Baked Clay", "Red Baked Clay", "Yellow Baked Clay", "Light Gray Baked Clay", "White Baked Clay", "Copper Ore", "Gold Ore", "Coal Ore", "Iron Ore"]) Dm[Bm] = Hm[Bm].id;
            this.ids = Dm, this.lowsoilBlockType = Dm.Dirt
          }
          init() {
            super.init();
            const mm = new Tm(this.blockMetadata, this.Bb, this.noise, this.seed, this.floraChances, ((mm, Hm) => this.mound(mm, Hm)));
            this.floraGenerator = mm, this.floraSalt = mm.salt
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
          getHeightmapVal(mm, Hm) {
            const Um = this.getGroundHeight(mm, Hm);
            return this.canyonStrength > 0 ? Um - this.canyonStrength * this.canyonDepth * this.noise.canyonDepth(mm, Hm) : Um
          }
          carveGround(mm, Hm, Um) {
            return this.noise.sinkholes.carveGround(mm, Hm, Um)
          }
          allowsPrefab(mm, Hm, Um, dm, xm) {
            return this.noise.sinkholes.clearsPrefab(mm, Hm, Um, dm, xm)
          }
          getTopsoilBlock(mm, Hm, Um) {
            const dm = this.noise.sinkholes.wallBlock(mm, Hm, Um, Hm);
            return dm || (this.outcropDistance(mm, Um) <= 2 ? function(mm, Hm, Um, dm) {
              return Pm(mm, Hm, Um, dm ^ hm) < .85
            }(mm, Hm, Um, this.noise.salt) ? this.ids["Copper Ore"] : this.ids.Andesite : this.soilTop(mm, Hm, Um))
          }
          soilTop(mm, Hm, Um) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(mm, Hm, Um, dm) {
            const xm = this.noise.sinkholes.wallBlock(mm, Hm, Um, dm);
            return xm || (Hm >= dm - 2 && this.outcropDistance(mm, Um) <= 1 ? this.ids["Copper Ore"] : this.soilBelow(mm, Hm, Um, dm))
          }
          soilBelow(mm, Hm, Um, dm) {
            return this.copperSeam(mm, Hm, Um) || this.lowsoilBlockType
          }
          outcropDistance(mm, Hm) {
            const Um = function(mm, Hm, Um, dm) {
              const xm = Math.floor(mm / 36),
                Am = Math.floor(Hm / 36);
              return am(xm, Am, Um) >= dm ? 1 / 0 : Math.abs(mm - km(xm, Am, Um, 1)) + Math.abs(Hm - km(xm, Am, Um, 2))
            }(mm, Hm, this.noise.salt, this.outcropChance);
            return Um <= 2 && this.noise.sinkholes.taking(mm, Hm) ? 1 / 0 : Um
          }
          mound(mm, Hm) {
            const Um = function(mm, Hm, Um, dm) {
              return 0 === dm || 1 === dm && Bm(mm, Hm, Um ^ hm ^ 3) < .5 ? 2 - dm : 0
            }(mm, Hm, this.noise.salt, this.outcropDistance(mm, Hm));
            return Um > 0 ? {
              block: this.ids["Copper Ore"],
              height: Um
            } : null
          }
          copperSeam(mm, Hm, Um) {
            return function(mm, Hm, Um, dm, xm) {
              const Am = 1013904242 ^ dm;
              if ((7 & Hm) !== (7 & Am) || Pm(mm >> 3, Hm, Um >> 3, Am) >= .5) return !1;
              const Dm = xm(mm, Um);
              return Dm > .05 && Dm < .95 && Pm(mm, Hm, Um, Am) < .75
            }(mm, Hm, Um, this.noise.salt, ((mm, Hm) => this.noise.canyonDepth(mm, Hm))) ? this.ids["Copper Ore"] : 0
          }
          getDryBedBlock(mm, Hm, Um) {
            const dm = this.noise.patch(mm + 900, Um);
            return dm > .45 ? this.ids.Sand : dm < -.6 ? this.ids.Clay : this.ids.Gravel
          }
        }
        var Sm = Um(66929);

        function rm(mm) {
          return mm < 0 ? 0 : mm > 1 ? 1 : mm
        }
        class gm {
          constructor(mm, Hm, Um) {
            this.salt = void 0, this.sinkholes = void 0, this.canyon = void 0, this.canyonWarp = void 0, this.canyonMask = void 0, this.patchNoise = void 0, this.fineNoise = void 0, this.shared = void 0, this.canyonAtX = NaN, this.canyonAtZ = NaN, this.canyonAt = 0, this.salt = function(mm) {
              return Dm(`${mm}Wasteland`)
            }(mm);
            const dm = (0, Sm.k)(mm);
            this.sinkholes = new om({
              salt: this.salt,
              globalHeight: dm
            }, Hm, ((mm, Hm) => this.fine(mm, Hm)), ((mm, Hm) => {
              return dm = Um(mm, Hm), Object.hasOwn(Lm, dm.key) ? dm.key : null;
              var dm
            })), this.canyon = new xm.i([{
              amplitude: 1,
              frequency: 1 / 260
            }], `${mm}WastelandCanyon`), this.canyonWarp = new xm.i([{
              amplitude: 28,
              frequency: 1 / 90
            }], `${mm}WastelandCanyonWarp`), this.canyonMask = new xm.i([{
              amplitude: 1,
              frequency: 1 / 650
            }], `${mm}WastelandCanyonMask`), this.patchNoise = new xm.i([{
              amplitude: 1,
              frequency: 1 / 48
            }, {
              amplitude: .4,
              frequency: 1 / 14
            }], `${mm}WastelandPatch`), this.fineNoise = new xm.i([{
              amplitude: .75,
              frequency: 1 / 16
            }, {
              amplitude: .25,
              frequency: .2
            }], `${mm}WastelandFine`), this.shared = {
              salt: this.salt,
              globalHeight: dm,
              canyon: this.canyon,
              canyonWarp: this.canyonWarp,
              canyonMask: this.canyonMask,
              patch: this.patchNoise,
              fine: this.fineNoise
            }
          }
          canyonDepth(mm, Hm) {
            if (mm === this.canyonAtX && Hm === this.canyonAtZ) return this.canyonAt;
            let Um = 0;
            const dm = rm(2.5 * (this.canyonMask.getOctaves(mm, Hm) + .15));
            if (dm > 0) {
              const xm = Math.abs(this.canyon.getOctaves(mm + this.canyonWarp.getOctaves(mm, Hm), Hm + this.canyonWarp.getOctaves(mm + 311, Hm - 173))),
                Am = .09 * dm;
              if (xm < Am) {
                const mm = rm((Am - xm) / (.45 * Am));
                Um = mm * mm * (3 - 2 * mm)
              }
            }
            return this.canyonAtX = mm, this.canyonAtZ = Hm, this.canyonAt = Um, Um
          }
          patch(mm, Hm) {
            return this.patchNoise.getOctaves(mm, Hm)
          }
          fine(mm, Hm) {
            return this.fineNoise.getOctaves(mm, Hm)
          }
        }
        var ym = Um(4732),
          Em = Um(469),
          Vm = Um(66914),
          Wm = Um(66912);
        const Om = "oldWorks";

        function fm(mm) {
          return Uint8Array.from(atob(mm), (mm => mm.charCodeAt(0)))
        }
        let Gm = null;

        function wm() {
          return Gm ??= function() {
            const mm = new Vm.d;
            return mm.set(0, 0, 0, fm("5BMAAh0CiAEBHQGIAQEdA4gBBB0BiAECHQ8AAoEBAYgBAYEBBIgBAYEBBYgBA4EBDwAFgQEBiAEFfwOBAQOIAQ8AAYIBBYABBX8BgAEBggEBgAEBggEBgAEBggEPAAGCAQWAAQV/AYIBBIABAYIBDwABggEFgAEFfwGAAQEAA4ABAYIBDwABggEFgAEFfwWAAQGCAQ8AAYIBAYABAQAMgAECggEPAAGCAQWAAQKCAQiAAQGCAQ8AEYIBDwABggEBgAEBggEKgAEBggEBgAECggERAAGCAQmAAQEAAoABFQACgAEBAAGAAQEAAYABAgABgAG7AQAGHwGIAQEfGAAHgQEBiAEYAAGBAQGIAQKBAQGIAQOBARgAAogBBoEBGAABgQEBiAEDgQEBiAECgQEYAAGIAQGBAQGIAQSBAQGIARgAAogBAoEBA4gBAYEBGQABgQEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAYEBHwABgQEWAAMdAogBAR0DiAEBgQECiAEDHQKIAQ8AAYEBAx8BiAECHwEHAh8CiAECBwIfAYgBDwABiAEGfwFQCH8BgQEPAAGAAQZ/AQcIfwGAAQ8AAYABD38BgAEPAAGAAQ9/AYABDwABgAEPfwGAAQ8AAYABD38BgAEPAAGAAQ9/AYABDwABggEPfwGCAQ8AAYABDwABgAH3AQABiAEEHwGIAQEfAYgBGAABgQEB4AEEfwFYAYEBGAABgQEB4AEFfwGIARgAAYEBAeABBX8BiAEYAAGIAQHgAQV/AYEBGAABgQEB4AEFfwGBARgAAYEBAeABBoEBGAABgQEB4AEBgQEdAAGBAQHgAQGBAR0AAYEBAeABAYEBHQABgQEB4AEBgQEdAAGBAQHgAQGBAR0AAYEBAeABAYEBHQABgQEB4AEBgQEVAAIdAogBAR0DiAEBgQEB4AEBgQEBHQGIAQIdAogBDwABiAEEHwGIAQEfAYgBAR8B4AECHwKIAQIfAYgBDwABiAEBfwFFAX8DVgl/AYgBDwABgAECfwVWCH8BgAEPAAN/BVYJfw8AA38FVgl/DwAEfwNWCn8PABF/DwABgAEPfwGAAQ8AAYIBD38BggEPAAGAAQ8AAYAB9wEAAR8BiAEDHwGIAQIfGAABgQEGfwGBARgAAYEBBn8BgQEYAAGBAQZ/AYEBGAABiAEGfwGIARgAAYEBBn8BiAEYAAGIAQOBAQGIAQOBARkAAYEBHwABgQEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAYEBFgAJHQGBAQUdAogBDwABgQEEHwEHAYgBCR8BgQEPAAGBAQFQAX8BBwNUAYgBCH8BgQEPAAGAAQEHAX8BWAFUAlgBVAh/AYABDwADfwRUAVgJfw8AA38CWANUCX8PAAR/A1QKfw8AEX8PAAGAAQ9/EAABggEPfwGCAQ8AAYABDwABgAH3AQAGHwGIAQEfGAABgQEGfwGBARgAAYEBBn8BgQEYAAGBAQZ/AYgBGAABgQEGfwGBARgAAYgBBn8BgQEYAAWBAQGIAQKBAfABAAOIAQEdAYgBAh0BiAEEHQGIAQEdA4gBDwABgQECHwGIAQIHBB8BiAECHwGIAQIfAYgBDwABiAEDfwNUA38BiAEFfwGBAQ8AAYIBAn8BVAFYA1QCfwEHBX8BggEPAAGCAQJ/AVQBWAJUAVgIfwGCAQ8AAYIBAn8DWAJUCH8BggEPAAGCAQN/AlQBWAl/AYIBDwABggEEfwFWCn8BggEPAAGCAQR/AVYKfwGCAQ8AAYIBBH8BWAp/AYIBDwABggEEAAFWCgABggEUAAFWHwABWB8AAVaiAQACHwGIAQUfGAABgQEFfwHMAQGIARgAAYEBBn8BiAEYAAGBAQZ/AYEBGAABgQEGfwGBARgAAYgBBn8BiAEYAAKIAQKBAQGIAQOBAfABAAGIAQEdA4gBAh0CiAEBHQKIAQIdA4gBDwABgQEBBwUfAogBAR8BBwMfAQcBHwGBAQ8AAYgBAX8CBwFUAVgBVAZ/AVQBBwF/AYEBDwABgAECfwRUAVgFfwG/CQEHAX8BgAEPAAGAAQJ/AVQBWAJUAVgIfwGAAQ8AAYABAn8BVANYAVQIfwGAAQ8AAYIBA38BVAFYAVQJfwGAAQ8AAYABD38BgAEPAAGAAQ9/EAABggEPfxAAAYABhwIAAogBAh8BiAEDHxgAAYEBBn8BgQEYAAGIAQZ/AYgBGAABgQEGfwGIARgAAYEBBn8BgQEYAAGBAQZ/AYEBGAAGgQEBiAEBgQHwAQABHQGIAQIdAYgBAh0CiAEBHQKIAQEdA4gBAR0PAAGBAQgfAQcCHwGIAQEfAYgBAQcBgQEPAAGBAQEHAn8DVgd/AQcBfwGBAQ8AAYIBAn8FVgV/Ab8JAQcBfwGCAQ8AA38FVgl/DwADfwVWCX8PAAR/A1YKfw8AEX8PAAGAAQ9/AYABDwABggEPfwGCAQ8AAYABAVgBVAJYAVQBWAFUBVgDAAGCAREAAlgBVAMAAVQDAAFUFwACWAIAAVQCAAJYGQACWAFUAlgdAAFYfwABHwGIAQMfAYgBAh8YAAGBAQV/AVQBgQEYAAGIAQZ/AYEBGAABgQEGfwGBARgAAYEBBn8BgQEYAAGBAQZ/AYgBGAADgQEBiAEEgQHwAQACHQGIAQEdAYgBAR0BiAEBHQKIAQEdAogBAh0BiAEBHQ8AAYEBAgcBiAEFHwKIAQUfAYEBDwABiAEBRQJ/A1QJfwGBAQ8AAYABAQcBfwJUAVgCVAV/Ab8JAn8BgAEPAAN/AVQBWAJUAVgJfw8AA38FVAl/DwAEfwFYAlQKfw8AEX8PAAGAAQ9/AYIBDwABggEPfwGCAQ8AAYABDwABgAH3AQAIHxgAAYEBAVQBVQF/AdEMAX8BWAGBARgAAYEBAVQEfwFUAYEBGAABgQEBVAV/AYEBGAABgQEGfwGBARgAAYEBBn8BgQEYAAeBAQGIAfABAAIdA4gBBB0BiAECHQKIAQEdAogBDwABgQEBHwGIAQIfAYgBAR8CiAEFHwIHAYEBDwABgQEDfwNUAn8BiAEDfwFUAn8BgQEPAAGCAQJ/A1QBWAFUBX8BvwkCfwGCAQ8AAYIBAn8CVAJYAVQIfwGCARAAAn8EVAFYCH8BggEPAAGCAQN/AlQBWAl/AYIBDwABggEPfwGCAQ8AAYIBD38BggEPAAGCAQ9/AYIBDwABggEPAAGCAfcBAAGIAQQfAYgBAh8YAAGIAQGBAQGIAQSBAQGIARgAAYEBAogBAoEBAYgBAoEBGAABiAEHgQEYAAGBAQOIAQGBAQGIAQGBAQGIARgAAogBBoEBGAACiAECgQEBiAEDgQHwAQABHQGIAQEdBIgBAx0BiAEBHQOIAQIdDwABiAEDHwGIAQQfAYgBAR8BiAEEHwGIAQ8AAYgBA38DVAJ/AYgBAVADfwEHAX8BgQEPAAGAAQJ/AVQBWANUBX8BvwkCfwGAAQ8AAYIBAn8CVAFYAVQBWAh/AYABDwABgAECfwVUCH8BgAEPAAGAAQN/AVQBWAFUCX8BgAEPAAGAAQ9/AYIBDwABgAEPfwGAAQ8AAYIBD38BggEPAAGAAQ8AAYABrwUAAYgBAR0BiAEBHQSIAQMdAYgBBR0PAAGBAQMfAYgBCB8BiAECBwGBAQ8AAYEBA38DVgJ/AUUGfwGBAQEHDgABgAECfwVWAX8BBwN/Ab8JAn8BgAEPAAN/BVYJfw8AA38FVgl/DwAEfwNWCn8PABF/EAAPfxEAD3/QBQACiAEBHQaIAQEdAogBAR0EiAEPAAGIAQEfAYgBAh8CiAECHwEHAYgBAh8BiAEBBwEfAYEBDwABiAEDfwFFAYgBAUUEfwFQAX8BVAFFAQcBiAEPAAGAAQx/Ab8JAYABAX8BgAEPAAV/AVUKfxAAEH8QABB/EAAQfxEAD38RAA9/0AUAA4gBAh0CiAEBHQOIAQEdAogBAx0PAAGBAQUfAYgBBh8BiAECHwGBAQ8AAYgBBH8BRQGIAQZ/AQcBWAF/AYEBAQABgAEBggEMAAGCAQR/AQcGfwFYAb8JAn8QAAGCAQl/AlgEfxAAAYIBBH8BVQN/AVQGfxAAAYIBBn8CWAd/EAABggEEfwJYCX8QAAGCAQJ/AVgBVAt/EAABggEBfwFYDX/QBQABHQKIAQIdAogBBB0BiAECHQGIAQIdDwABgQEKHwEHAR8BiAECHwGBAQ8AAYgBA38DVgF/AgcBRQJ/AUUCfwGIAQEAAYIBDQABggECfwFWAX8BVAF/AVYCBwN/Ab8JAn8BgAEPAAGCAQF/AVYCfwFUAn8BVgd/EQABfwFWAlQBVQJUAVYHfxEAAX8BVgJ/AVQCfwFWB38RAAJ/AVYBfwFUAX8BVgh/EQADfwNWCX8RAA9/0AUABIgBAR0DiAEBHQGIAQYdAYgBDwABiAEBBwIfAQcBHwEHAYgBCB8BgQEPAAGBAQV/AVAFfwEHAX8BBwFFAYEBAYABAQABggEMAAGAAQV/AQcIfwKAARAAD38RAA9/EQAPfxEAD38RAA9/EQAPf9AFAASIAQEdBYgBAx0DiAEBHQ8AAYgBAR8BBwMfAYgBBR8BBwMfAYEBDwABiAEDfwFFA38BBwF/A4EBA38BiAEBBwEAAYIBDAABgAEKfwFUBH8BgAEQAAp/AVQEfxEACn8BVAR/EQAKfwFUBH8RAAp/AVQEfxEACn8BVAR/EQAKfwFWBH/QBQABHQGIAQMdBIgBAh0CiAEBHQGIAQIdDwABgQEDHwIHAx8BBwOIAQMfAYEBDwABgQEBRQR/AUUDfwOBAQN/AYEBDwABggEFfwEHCX8RAA9/EQAPfxEACX8CVQFYA38RAAl/A1UDfxEAD38RAAp/AVYEf9AFAAEdAogBAR0EiAEBHQKIAQMdA4gBDwABiAEDHwEHAR8BBwQfAQcCHwGIAQEfAYgBDwABgQEGfwFQAX8BiAEDgQEDfwGIAQEHDgABgAEIfwEHBn8QAAGAAQ9/EAABgAEPfxAAAYABCX8DVQN/EAABgAEJfwJVAVgDfxAAAYABD38QAAGCAQp/AVYEf9AFAAGIAQEdAogBAR0CiAEBHQKIAQEdAYgBAR0BiAEBHQGIAQEdDwABgQEEHwEHAh8BBwEfAYgBBR8BiAEPAAGBAQR/AUUCfwGIAQFQA4EBAUUBfwFQAYgBDwABggEEfwEHCn8BgAEPABF/DwAQfxAACn8DVQN/EAAKfwFYAlUDfxEAD38RAAp/AVYEfxAAAYABAVgBVAJYAVQFWAFUAVgBVAJYEgACWAFUAwABVAMAAVQCWBMAAVABRQJYAgABVAIAAlgXAAJFAlgBVAJYGwACRQFYtwQAAR0BiAEFHQGIAQEdA4gBAR0EiAEPAAGBAQEfAYgBAR8CiAEBBwMfAQcBiAEEHwGBAQ8AAYgBCX8DgQECfwEHAYEBDwABggEKfwFUBH8QAAt/AVgEfxAAC38BVAR/EAALfwFUBH8QAAt/AVgEfxAAAYABCn8BWAR/EAABggEKfwFWBH8QAAGCASAAAVABWAsAAVgTAAJQAQABWAUAAVgYAAJQIAABUAEAAVi3BAACiAEFHQKIAQMdAYgBAh0CiAEPAAGIAQMfAYgBAR8BiAEDHwGIAQEfAYgBAR8BBwEfAYEBDwABgQEBBwN/AYgBB38BUAGAAQF/AYEBDwABggENfwGAAQF/EAABggEPfxAAAYIBD38QAAGCAQ9/EAABggEPfxAAAYIBD38QAAGCAQ9/MgABWAsAAVgUAAFFAQABWAUAAVgYAAFQIQABRQEAAVi3BAACHQGIAQIdBYgBAh0BiAEEHQ8AAYEBAYgBCh8BBwGIAQIfAYgBDwABgQEBfwFFCn8CRQF/AYgBAQABgAENAAGCAQF/AQcKfwGAAQJ/EAABgAEPfxAAAYABD38QAAGAAQ9/EAABgAEPfxAAAYABD38QAAGCAQ9/MQABRQFYCwABWBMAAVACAAFYBQABWBgAAVABRSAAAVABAAFYtwQAAYgBAx0BiAEBHQKIAQIdAYgBAR0EiAEBHQ8AAYgBAoEBA4gBAYEBAogBAYEBAYgBBIEBAogBAwABRQsAAYgBBIEBAogBAoEBAYgBBYEBAYgBAYEBAQcCAAFYCwACgAEBggEGgAEBggEHgAEDAAFYCwAJgAEBggEHgAEDAAFFCwABgAEBggEBgAEBggEKgAEBggECgAEDAAFFCwAOgAEBAAKAAQ8AA4ABAYIBC4ABAYIBAYABAwABWAsADoABAYIBAoABDwAGggEBAAaCAQEAA4IBDwAEgAEBAAOAAQF/CIABEQABgAEBggEDgAEDfwWAARUABIABAX8BAAGAAQKCARkABYABHQABgAG9BAAEgQEcAASBAQkAA1gQAASBAQkAA1gQAASBAQkAAUUBWAFFEAAEgQEJAAJFAVgQAASBAQkAAVgCRRAAA4ABHQADgAEKAAFFEgADgAEdAAOCAR0AA4ABHQADgAEdAAOAAR0AA4ABHQADgAEdAAOCAR0AA4AB/QMAAYEBAgABgQEcAAGBAQJ/AYEBCAABWAFFAlgBRQ8AAYEBAn8BgQEIAANFAVgBRQ8AAYEBAn8BgQEIAANYAUUBWA8AAYEBAn8BgQEIAAJFA1gPAAGBAQJ/AYEBCAADRQJYDwABgAEBfwGAAQkAAUUCAAFFAVgPAAGAAQF/AYABDAABRRAAAYABAX8BgAEdAAGCAQF/AYIBHQABgAEBfwGAAR0AAYABAX8BgAEdAAGAAQF/AYABHQABgAEBfwGAAR0AAYABAX8BgAEdAAGCAQF/AYIBHQABgAEBfwGAAf0DAAGBAQIAAYEBHAABgQECfwGBAQkAAlgBRRAAAYEBAn8BgQEJAANFEAABgQECfwGBAQkAAVgCRRAAAYEBAn8BgQEJAAJFAVgQAAGBAQJ/AYEBCQABRQJYEAADgAEKAAFYAQABRRAAA4ABCwABRQFYEAADgAEdAAOCAR0AA4ABHQADgAEdAAOAAR0AA4ABHQADgAEdAAOCAR0AA4AB/QMABIEBHAAEgQEKAAFYEQAEgQEKAAFYEQAEgQEKAAFYEQAEgQEKAAFFEQAEgQEKAAFYPwABRacaAA==")), mm.set(0, 1, 0, fm("isgBAAOAAR0AA4ABHQADgAEdAAOAAR0AAYABAlYdAAJWAYABHQADVh4AAYABngYAAYABAX8BgAEdAAGAAQF/AYABHQABgAEBfwGAAR0AAYABAX8BgAEdAAGAAQF/AVYdAAFWAX8BgAEdAAFWAX8eAAFWAX8BVp0GAAOAAR0AA4ABHQADgAEdAAOAAR0AA1YdAAGAAQJWHQADgAEeAAFWlCYA")), new Wm.b(Om, {
              x: 0,
              y: 0,
              z: 0
            }, {
              x: 29,
              y: 40,
              z: 29
            }, mm)
          }(), Gm
        }
        const Ym = 3,
          im = 6,
          mH = {
            name: Om,
            get schematic() {
              return wm()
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
              qualityDistribution: new ym.f([{
                value: Em.e.UNCOMMON,
                weight: 1
              }, {
                value: Em.e.RARE,
                weight: 2
              }, {
                value: Em.e.EPIC,
                weight: 1
              }])
            }],
            spawnerBlockLocations: [{
              localX: 10,
              localY: 2,
              localZ: 16,
              mobTypeDistribution: new ym.f([{
                value: "Draugr Zombie",
                weight: 1
              }])
            }]
          };

        function HH(mm, Hm, Um) {
          return (0, zm.gb)(mm, [{
            prefab: mH,
            frequency: Um
          }, ...zm.f.map((mm => ({
            prefab: mm,
            frequency: Hm
          })))])
        }
        class UH extends em {
          constructor(mm, Hm, Um, Am, Dm, Bm) {
            super(mm, Hm, Um, `${Am}DustFlats`, Dm, Bm, HH(dm.i.MEDIUM, 1.25, Ym)), this.key = "dustFlats", this.floraChances = {
              deadBush: .012,
              rock: .0015,
              bone: 2e-4
            }, this.deadTreeChance = 3, this.fallenLogChance = 1, this.outcropChance = bm.dustFlats, this.height = void 0, this.treeMinDist = 20, this.topsoilBlockType = this.ids["Dry Grass Block"], this.height = new xm.i([{
              amplitude: 5,
              frequency: 1 / 90
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${Am}DustFlatsHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(mm, Hm) {
            return -2 + this.height.getOctaves(mm, Hm)
          }
          soilTop(mm, Hm, Um) {
            const dm = this.noise.patch(mm, Um);
            if (dm > .45) return this.ids.Gravel;
            if (dm < -.55) return this.ids.Sand;
            const xm = this.noise.fine(mm, Um);
            return xm > .3 ? this.ids["Messy Dirt"] : xm < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
        }
        class dH extends em {
          constructor(mm, Hm, Um, dm, Am, Dm) {
            super(mm, Hm, Um, `${dm}ScorchedMesa`, Am, Dm), this.key = "scorchedMesa", this.floraChances = {
              deadBush: .015,
              dryCactus: .0012,
              rock: 8e-4
            }, this.outcropChance = bm.scorchedMesa, this.deadTreeChance = 1, this.strataDepth = 90, this.canyonStrength = 1.3, this.height = void 0, this.bandPalette = void 0, this.treeMinDist = 45, this.topsoilBlockType = this.ids["Red Sand"], this.lowsoilBlockType = this.ids["Orange Baked Clay"], this.height = new xm.i([{
              amplitude: 40,
              frequency: 1 / 300
            }, {
              amplitude: 12,
              frequency: 1 / 80
            }], `${dm}ScorchedMesaHeight`);
            const Bm = this.ids;
            this.bandPalette = [Bm["Orange Baked Clay"], Bm["Baked Clay"], Bm["Orange Baked Clay"], Bm["Brown Baked Clay"], Bm["Red Baked Clay"], Bm["Orange Baked Clay"], Bm["Yellow Baked Clay"], Bm["Baked Clay"], Bm["Light Gray Baked Clay"], Bm["Red Baked Clay"], Bm["White Baked Clay"], Bm["Brown Baked Clay"]]
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(mm, Hm) {
            const Um = this.height.getOctaves(mm, Hm) + 8;
            if (Um <= 6) return .6 * Um;
            const dm = (Um - 6) / 9,
              xm = Math.floor(dm);
            return 3.6 + 9 * (xm + rm((dm - xm - .7) / .3)) * 1.5
          }
          soilTop(mm, Hm, Um) {
            return Hm >= 12 ? this.ids["Red Sand"] : this.noise.fine(mm, Um) > .45 ? this.ids["Messy Dirt"] : this.ids["Red Sand"]
          }
          soilBelow(mm, Hm, Um, dm) {
            return Hm >= dm - 1 ? this.ids["Red Sand"] : this.getStrataBlock(mm, Hm, Um, dm) || this.lowsoilBlockType
          }
          getStrataBlock(mm, Hm, Um, dm) {
            if (Hm < -8) return 0;
            const xm = this.noise.patch(.25 * mm, .25 * Um),
              Am = Math.floor((Hm + 4 * xm) / 3);
            return function(mm, Hm, Um, dm, xm, Am, Dm) {
              const Lm = 1541459225 ^ dm;
              return xm > .15 && Hm >= Dm - 16 && Bm(Am, 1, Lm) < .25 && Pm(mm, Hm, Um, Lm) < .06
            }(mm, Hm, Um, this.noise.salt, xm, Am, dm) ? this.ids["Gold Ore"] : this.bandPalette[Math.floor(Bm(Am, 0, this.noise.salt) * this.bandPalette.length)]
          }
          getDryBedBlock(mm, Hm, Um) {
            return this.ids["Red Sand"]
          }
        }
        class xH extends em {
          constructor(mm, Hm, Um, dm, Am, Dm) {
            super(mm, Hm, Um, `${dm}ShatteredHighlands`, Am, Dm), this.key = "shatteredHighlands", this.floraChances = {
              deadBush: .006,
              rock: .004
            }, this.outcropChance = bm.shatteredHighlands, this.deadTreeChance = 2, this.fallenLogChance = 1, this.strataDepth = 24, this.canyonStrength = .3, this.ridge1 = void 0, this.ridge2 = void 0, this.bumps = void 0, this.treeMinDist = 30, this.topsoilBlockType = this.ids["Rocky Dirt"], this.ridge1 = new xm.i([{
              amplitude: 60,
              frequency: 1 / 240
            }], `${dm}HighlandsRidge1`), this.ridge2 = new xm.i([{
              amplitude: 25,
              frequency: 1 / 110
            }], `${dm}HighlandsRidge2`), this.bumps = new xm.i([{
              amplitude: 6,
              frequency: .02
            }], `${dm}HighlandsBumps`)
          }
          heightNoises() {
            return [this.ridge1, this.ridge2, this.bumps]
          }
          getGroundHeight(mm, Hm) {
            return 1.2 * (85 - Math.abs(this.ridge1.getOctaves(mm, Hm)) - Math.abs(this.ridge2.getOctaves(mm, Hm))) - 25 + this.bumps.getOctaves(mm, Hm)
          }
          soilTop(mm, Hm, Um) {
            const dm = this.noise.fine(mm, Um);
            return Hm > 58 ? dm > .35 ? this.ids.Gravel : dm < -.4 ? this.ids.Andesite : this.ids.Stone : Hm > 36 ? dm > .25 ? this.ids.Gravel : dm < -.45 ? this.ids.Stone : this.ids["Rocky Dirt"] : dm > .3 ? this.ids["Messy Dirt"] : dm < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
          }
          soilBelow(mm, Hm, Um, dm) {
            const xm = this.peakSeam(mm, Hm, Um);
            return 0 !== xm ? xm : Hm > 50 ? this.ids.Stone : Hm > 34 ? this.ids["Rocky Dirt"] : this.ids.Dirt
          }
          getStrataBlock(mm, Hm, Um, dm) {
            return this.peakSeam(mm, Hm, Um)
          }
          peakSeam(mm, Hm, Um) {
            const dm = function(mm, Hm, Um, dm) {
              if (Hm <= 40 || Hm % 3 !== 0) return null;
              const xm = 2600822924 ^ dm,
                Am = Bm(Hm, 0, xm),
                Dm = Am < .4 ? "Coal Ore" : Am < .7 ? "Iron Ore" : null;
              return null === Dm || Pm(mm >> 2, Hm, Um >> 2, xm) >= .25 ? null : Pm(mm, Hm, Um, xm) < .65 ? Dm : null
            }(mm, Hm, Um, this.noise.salt);
            return dm ? this.ids[dm] : 0
          }
        }
        class AH extends em {
          constructor(mm, Hm, Um, Am, Dm, Bm) {
            super(mm, Hm, Um, `${Am}RuinFields`, Dm, Bm, HH(dm.i.HIGH, 2.25, im)), this.key = "ruinFields", this.floraChances = {
              deadBush: .02,
              rubble: .008,
              rock: .001,
              bone: 3e-4
            }, this.outcropChance = bm.ruinFields, this.deadTreeChance = 3, this.fallenLogChance = 2, this.canyonStrength = .45, this.height = void 0, this.treeMinDist = 12, this.topsoilBlockType = this.ids["Overgrown Dry Grass Block"], this.height = new xm.i([{
              amplitude: 3,
              frequency: 1 / 80
            }, {
              amplitude: 1.5,
              frequency: .04
            }], `${Am}RuinFieldsHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(mm, Hm) {
            return -3 + this.height.getOctaves(mm, Hm)
          }
          soilTop(mm, Hm, Um) {
            const dm = Bm(mm, Um, 461845907 ^ this.noise.salt);
            return dm < .05 ? this.ids["Mossy Messy Stone"] : dm < .08 ? this.ids["Messy Stone"] : dm < .09 ? this.ids["Cracked Stone Bricks"] : this.noise.fine(mm, Um) > -.1 ? this.ids["Overgrown Dry Grass Block"] : this.ids["Dry Grass Block"]
          }
        }
        class DH extends em {
          constructor(mm, Hm, Um, dm, Am, Dm) {
            super(mm, Hm, Um, `${dm}SaltFlats`, Am, Dm), this.key = "saltFlats", this.floraChances = {
              deadBush: .002,
              bone: 6e-4
            }, this.outcropChance = bm.saltFlats, this.canyonStrength = 0, this.strataDepth = 6, this.height = void 0, this.treeMinDist = null, this.topsoilBlockType = this.ids.Chalk, this.lowsoilBlockType = this.ids.Sand, this.height = new xm.i([{
              amplitude: 1.5,
              frequency: 1 / 120
            }, {
              amplitude: .6,
              frequency: .05
            }], `${dm}SaltFlatsHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(mm, Hm) {
            return -8 + this.height.getOctaves(mm, Hm)
          }
          soilTop(mm, Hm, Um) {
            const dm = this.noise.patch(mm, Um);
            return dm > .5 ? this.ids.Sand : dm < -.55 ? this.ids.Clay : this.ids.Chalk
          }
          soilBelow(mm, Hm, Um, dm) {
            return Hm >= dm - 2 ? this.ids.Sand : this.ids.Clay
          }
          getStrataBlock(mm, Hm, Um, dm) {
            return this.noise.sinkholes.wallBlock(mm, Hm, Um, dm)
          }
        }
        class BH extends em {
          constructor(mm, Hm, Um, dm, Am, Dm) {
            super(mm, Hm, Um, `${dm}SurvivorGrove`, Am, Dm), this.key = "survivorGrove", this.floraChances = {
              grass: .12,
              tallGrass: .015,
              deadBush: .004
            }, this.mapleTreeChance = 6, this.deadTreeChance = 1, this.canyonStrength = .3, this.outcropChance = bm.survivorGrove, this.height = void 0, this.treeMinDist = 9, this.topsoilBlockType = this.ids["Grass Block"], this.height = new xm.i([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${dm}SurvivorGroveHeight`)
          }
          heightNoises() {
            return [this.height]
          }
          getGroundHeight(mm, Hm) {
            return -3 + this.height.getOctaves(mm, Hm)
          }
          soilTop(mm, Hm, Um) {
            return this.noise.fine(mm, Um) < -.6 ? this.ids["Dry Grass Block"] : this.ids["Grass Block"]
          }
          getDryBedBlock(mm, Hm, Um) {
            return this.ids.Dirt
          }
        }
        const PH = {
          buildBiomes: function(mm) {
            let {
              Bb: Hm,
              blockMetadata: Um,
              worldGenerator: dm,
              seed: xm,
              biomeOpts: Dm,
              biomeAt: Bm
            } = mm;
            const Pm = [Hm, Um, dm, xm, Dm, new gm(xm, Um, Bm)],
              Fm = {
                dustFlats: new UH(...Pm),
                scorchedMesa: new dH(...Pm),
                shatteredHighlands: new xH(...Pm),
                ruinFields: new AH(...Pm),
                saltFlats: new DH(...Pm),
                survivorGrove: new BH(...Pm)
              },
              hm = (0, Am.k)(Um);
            return Object.keys(Lm).map((mm => ({
              biome: Fm[mm],
              frequency: Lm[mm],
              altBiome: null,
              ...hm
            })))
          }
        }
      },
      445: (mm, Hm, Um) => {
        Um.d(Hm, {
          e: () => dm
        });
        class dm {
          constructor(mm, Hm) {
            this.keyToValueTable = mm, this.valueToKeyTable = void 0;
            const Um = {};
            for (const dm in this.keyToValueTable) {
              const mm = this.keyToValueTable[dm];
              if (void 0 !== Um[mm]) throw new Error(`Duplicate value found in bi-directional table: ${String(mm)}`);
              Um[mm] = "string" === Hm ? dm : Number(dm)
            }
            this.valueToKeyTable = Um
          }
          get(mm) {
            return this.keyToValueTable[mm]
          }
          entries() {
            return Object.keys(this.keyToValueTable).map((mm => {
              const Hm = this.keyToValueTable[mm];
              return [this.valueToKeyTable[Hm], Hm]
            }))
          }
          reverseGet(mm) {
            return this.valueToKeyTable[mm]
          }
        }
      },
      66912: (mm, Hm, Um) => {
        Um.d(Hm, {
          b: () => xm
        });
        var dm = Um(66914);
        class xm {
          constructor(mm, Hm, Um, xm) {
            let Am = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new dm.d,
              Dm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {
                x: 0,
                y: 0,
                z: 0
              },
              Bm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              Pm = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
            this.name = mm, this.startOffset = Hm, this.dimensions = Um, this.rleChunkStorage = xm, this.blockData = Am, this.pasteOffset = Dm, this.lobbyCode = Bm, this.disjoint = Pm
          }
          getRLEChunk(mm, Hm, Um) {
            return this.rleChunkStorage.get(mm, Hm, Um)
          }
          getNumRLEChunks() {
            return this.rleChunkStorage.getNumItems()
          }* getRLECoords() {
            const mm = [0, 0, 0];
            for (const {
                x: Hm,
                y: Um,
                z: dm
              }
              of this.rleChunkStorage) mm[0] = Hm, mm[1] = Um, mm[2] = dm, yield mm
          }
        }
      },
      66914: (mm, Hm, Um) => {
        Um.d(Hm, {
          d: () => dm
        });
        class dm {
          constructor() {
            this.storage = new Map, this.zeroStorage = new Map, this.mutationCountMask = 2147483647, this.mutationCount = 0, this.itemCount = 0, this.hasBoxes = !1
          }
          set(mm, Hm, Um, dm) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const xm = 1023 & mm | (1023 & Hm) << 10 | (1023 & Um) << 20;
            let Am = dm;
            if (Pm(mm) && Pm(Hm) && Pm(Um) || (Am = new Lm(mm, Hm, Um, dm), this.hasBoxes = !0), Math.abs(mm) < 512 && Math.abs(Hm) < 512 && Math.abs(Um) < 512) {
              const mm = this.unbox(this.zeroStorage.get(xm));
              return this.zeroStorage.has(xm) || this.itemCount++, this.zeroStorage.set(xm, Am), mm
            }
            const Dm = mm >> 10 & 1023 | (Hm >> 10 & 1023) << 10 | (Um >> 10 & 1023) << 20;
            let Bm = this.storage.get(Dm);
            Bm || (Bm = new Map, this.storage.set(Dm, Bm));
            const Fm = this.unbox(Bm.get(xm));
            return Bm.has(xm) || this.itemCount++, Bm.set(xm, Am), Fm
          }
          get(mm, Hm, Um) {
            var dm;
            const xm = 1023 & mm | (1023 & Hm) << 10 | (1023 & Um) << 20;
            if (Math.abs(mm) < 512 && Math.abs(Hm) < 512 && Math.abs(Um) < 512) return this.unbox(this.zeroStorage.get(xm));
            const Am = mm >> 10 & 1023 | (Hm >> 10 & 1023) << 10 | (Um >> 10 & 1023) << 20;
            return this.unbox(null === (dm = this.storage.get(Am)) || void 0 === dm ? void 0 : dm.get(xm))
          }
          remove(mm, Hm, Um) {
            this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
            const dm = 1023 & mm | (1023 & Hm) << 10 | (1023 & Um) << 20;
            if (Math.abs(mm) < 512 && Math.abs(Hm) < 512 && Math.abs(Um) < 512) return void(this.zeroStorage.delete(dm) && this.itemCount--);
            const xm = mm >> 10 & 1023 | (Hm >> 10 & 1023) << 10 | (Um >> 10 & 1023) << 20,
              Am = this.storage.get(xm);
            Am && Am.delete(dm) && this.itemCount--
          }
          removeBy(mm) {
            for (const {
                x: Hm,
                y: Um,
                z: dm,
                val: xm
              }
              of this.iterate(!0)) {
              mm(Hm, Um, dm, xm) && this.remove(Hm, Um, dm)
            }
          }
          unbox(mm) {
            return this.hasBoxes && hm(mm) ? mm.val : mm
          }* iterate(mm) {
            let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : am;
            const Um = this.mutationCount;
            for (const dm of Hm(this.zeroStorage)) {
              if (!this.zeroStorage.has(dm)) continue;
              const Hm = this.zeroStorage.get(dm);
              if (this.hasBoxes && hm(Hm) ? yield {
                  x: Hm.x,
                  y: Hm.y,
                  z: Hm.z,
                  val: Hm.val
                } : yield {
                  x: xm(dm),
                  y: Am(dm),
                  z: Dm(dm),
                  val: Hm
                }, !mm && Um !== this.mutationCount) throw new km
            }
            for (const dm of Hm(this.storage)) {
              const xm = this.storage.get(dm);
              if (xm)
                for (const Am of Hm(xm)) {
                  if (!xm.has(Am)) continue;
                  const Hm = xm.get(Am);
                  if (this.hasBoxes && hm(Hm) ? yield {
                      x: Hm.x,
                      y: Hm.y,
                      z: Hm.z,
                      val: Hm.val
                    } : yield {
                      x: Bm(dm, Am, 0),
                      y: Bm(dm, Am, 10),
                      z: Bm(dm, Am, 20),
                      val: Hm
                    }, !mm && Um !== this.mutationCount) throw new km
                }
            }
          }
          entries() {
            return Array.from(this.iterate(!0))
          }
          iterateUnorderedAllowingMutation() {
            return this.iterate(!0, bm)
          }
          forEachUnordered(mm) {
            this.zeroStorage.forEach(((Hm, Um) => {
              this.hasBoxes && hm(Hm) ? mm(Hm.x, Hm.y, Hm.z, Hm.val) : mm(xm(Um), Am(Um), Dm(Um), Hm)
            })), this.storage.forEach(((Hm, Um) => {
              Hm.forEach(((Hm, dm) => {
                this.hasBoxes && hm(Hm) ? mm(Hm.x, Hm.y, Hm.z, Hm.val) : mm(Bm(Um, dm, 0), Bm(Um, dm, 10), Bm(Um, dm, 20), Hm)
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
            let mm = 0;
            for (const Hm of this.storage.values()) mm += Hm.size;
            return mm += this.zeroStorage.size, mm
          }
        }

        function xm(mm) {
          return mm << 22 >> 22
        }

        function Am(mm) {
          return mm << 12 >> 22
        }

        function Dm(mm) {
          return mm << 2 >> 22
        }

        function Bm(mm, Hm, Um) {
          return ((mm >> Um & 1023) << 10 | Hm >> Um & 1023) << 12 >> 12
        }

        function Pm(mm) {
          return mm << 12 >> 12 === mm && (0 !== mm || 1 / mm > 0)
        }
        class Lm {
          constructor(mm, Hm, Um, dm) {
            this.x = mm, this.y = Hm, this.z = Um, this.val = dm, Fm.add(this)
          }
        }
        const Fm = new WeakSet;

        function hm(mm) {
          return "object" === typeof mm && null !== mm && Fm.has(mm)
        }

        function bm(mm) {
          return mm.keys()
        }

        function am(mm) {
          return Array.from(mm.keys()).sort(((mm, Hm) => mm - Hm))
        }
        class km extends Error {
          constructor() {
            super(`${dm.name} has been mutated during iteration`)
          }
        }
      },
      66883: (mm, Hm, Um) => {
        Um.d(Hm, {
          e: () => dm,
          h: () => Dm
        });
        class dm {
          constructor(mm, Hm, Um) {
            var dm;
            this.name = mm, this.max = Hm, this.vy = Um, this.head = new Bm(0, null, null), this.size = 0, this.epoch = 0, this.epochStartMs = Date.now(), this.hits = 0, this.misses = 0;
            const xm = setInterval((() => {
              this.dropIdleEntriesIfDue(Date.now())
            }), Um);
            null === (dm = xm.unref) || void 0 === dm || dm.call(xm)
          }
          setMax(mm) {
            for (this.max = mm; this.size > mm;) this.drop(this.head.prev)
          }
          partition() {
            return new xm(this)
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
          recordLookup(mm) {
            if (void 0 !== mm) return this.hits++, mm.epoch = this.epoch, this.head.next !== mm && (Pm(mm), this.linkFirst(mm)), mm.value;
            this.misses++
          }
          add(mm) {
            this.dropIdleEntriesIfDue(Date.now()), mm.epoch = this.epoch, this.linkFirst(mm), this.size++, this.size > this.max && this.drop(this.head.prev)
          }
          replace(mm, Hm) {
            Pm(mm), this.size--, this.add(Hm)
          }
          dropIdleEntriesIfDue(mm) {
            mm - this.epochStartMs >= this.vy && (this.dropEntriesIdleSince(this.epoch - 1), this.epoch++, this.epochStartMs = mm)
          }
          dropEntriesIdleSince(mm) {
            for (; this.size > 0 && this.head.prev.epoch < mm;) this.drop(this.head.prev)
          }
          drop(mm) {
            Pm(mm), mm.entries.delete(mm.key), this.size--
          }
          linkFirst(mm) {
            const Hm = this.head.next;
            mm.prev = this.head, mm.next = Hm, Hm.prev = mm, this.head.next = mm
          }
        }
        class xm {
          constructor(mm) {
            this.partitioner = mm, this.entries = new Map
          }
          get(mm, Hm) {
            return this.partitioner.recordLookup(this.entries.get(Dm(mm, Hm)))
          }
          set(mm, Hm, Um) {
            const dm = Dm(mm, Hm),
              xm = new Bm(dm, Um, this.entries),
              Am = this.entries.get(dm);
            this.entries.set(dm, xm), void 0 === Am ? this.partitioner.add(xm) : this.partitioner.replace(Am, xm)
          }
        }
        const Am = 2 ** 25;

        function Dm(mm, Hm) {
          return mm > -Am && mm < Am && Hm > -Am && Hm < Am ? mm * (2 * Am) + Hm : `${mm}|${Hm}`
        }
        class Bm {
          constructor(mm, Hm, Um) {
            this.key = mm, this.value = Hm, this.entries = Um, this.prev = this, this.next = this, this.epoch = 0
          }
        }

        function Pm(mm) {
          mm.prev.next = mm.next, mm.next.prev = mm.prev
        }
      },
      66923: (mm, Hm, Um) => {
        function dm(mm) {
          const Hm = atob(mm),
            Um = new Uint8Array(Hm.length);
          for (let dm = 0; dm < Hm.length; dm++) Um[dm] = Hm.charCodeAt(dm);
          return Um
        }
        Um.d(Hm, {
          d: () => dm
        })
      },
      66892: (mm, Hm, Um) => {
        Um.d(Hm, {
          b: () => gm,
          f: () => cm,
          j: () => jm,
          k: () => Wm,
          n: () => Om,
          q: () => im,
          s: () => Zm,
          v: () => em,
          x: () => Ym,
          z: () => wm,
          C: () => ym,
          E: () => Cm,
          G: () => um,
          H: () => nm,
          I: () => rm,
          J: () => Em,
          L: () => zm,
          O: () => Sm,
          S: () => om,
          W: () => fm,
          Z: () => Gm,
          bb: () => Vm,
          cb: () => Tm,
          fb: () => Jm,
          gb: () => tm
        });
        var dm = Um(66842),
          xm = Um(469),
          Am = Um(66901),
          Dm = Um(66905),
          Bm = Um(66912),
          Pm = Um(66914),
          Lm = Um(66923);

        function Fm(mm, Hm, Um) {
          const dm = new Pm.d;
          for (const Am of Um) {
            const mm = dm.get(Am.chunkX, Am.chunkY, Am.chunkZ);
            if (!(0, xm.L)(mm)) throw new Error(`Duplicate chunk at ${Am.chunkX}, ${Am.chunkY}, ${Am.chunkZ}`);
            dm.set(Am.chunkX, Am.chunkY, Am.chunkZ, Am.rle)
          }
          return new Bm.b(mm, {
            x: 0,
            y: 0,
            z: 0
          }, Hm, dm)
        }
        const hm = {
          treeJungleLarge1: Fm("treeJungleLarge1", {
            x: 31,
            y: 33,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Lm.d)("gIACAA==")
          }]),
          treeJungleLarge2: Fm("treeJungleLarge2", {
            x: 28,
            y: 35,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Lm.d)("gIACAA==")
          }]),
          treeMapleLarge1: Fm("treeMapleLarge1", {
            x: 24,
            y: 27,
            z: 24
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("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")
          }]),
          treeMapleLarge2: Fm("treeMapleLarge2", {
            x: 32,
            y: 34,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("iB4AAdIBAgAB0gEdAAHSAQEAAdIBHAAB0gGeBwAB0gEeAATSAQIAAdIBGQAB4w8BAALSAQIAAdIBGQAG0gEeAAHSAeoFAAHSAQIAAeMPAQAC0gEaAAHSAQIAAdIBAQAB0gEZAAHSARkAAdIBBAAB4w8B0gEZAAHSAQQAAdIBEQAB0gEDAAHSARwABdIBGQAB0gEBAAXSARoACNIBGQAB0gEBAAHSAQEAAtIBHAAB0gEBAAHSAY0FAALSAR0AAdIBAgAB0gEYAAHSAQEAAdIBAQAE0gEXAAjSARMAAtIBAgAB0gECAAHSAQQAAtIBEgAB0gEBAAHSAQMAA9IBAwAB0gETAAHSAQoAAdIBDAAD0gECAAHSAQEAAdIBGAAD0gEBAATSARkAAtIBAeMPAdIBAQAD0gEWAAHSAQEAAtIBBQAB4w8YAAHjDwHSAQEAAdIBHwAB0gEBAAHSAaoFAAHSAQIAAdIBAQAB0gEOAAHSAQYAAdIBAwAB0gECAALSAQHjDw0AAdIBBAAC0gEEAAHSAQIAA9IBAQAC0gENAAHSAQQAAeMPAQAB0gEBAAfSARQABNIBAQAC0gEBAAPSAQEAAtIBFAAC0gECAAPSAQEAAdIBAQAB0gEMAAHSAQEAAdIBAeMPAdIBAwAB0gEBAAHSAQMAAdIBEQAB0gECAAHSAQHjDwEAAtIBFgAD0gEBAAHSAQMAAtIBFgAB0gECAALSAQEAAdIBGQAB0gEFAALSAQEAAdIBHAAD0gEdAAHSAR8AAdIB3QQAAdIBAQAB0gEGAAHSAQUAAQkDAAHSAQwAA9IBBAAB0gEBAALSAQMAAdIBAQAB0gEBAAHSAQ4AAtIBBAAB0gEBAAHSAQMAAuMPAQAB0gEB4w8B0gEB4w8MAAHSAQUAAdIBAQAB0gECAAHSAQEABdIBFAAB0gEBAAHSAQMABdIBAgAB4w8UAAHSAQIAAtIBAQAD0gEPAAHjDwcAAdIBBAAC0gEQAALSAQEAAtIBAQAB0gEXAAHjDwEABdIBAQAB0gEYAAHSAQHjDwHSAQEAAtIBAQAC0gEWAAXSAQIAAdIBGgAC0gEfAAHSAQIAAdIBAQAB0gEdAAHSAb0DAAHSAQIAAdIBHQAB0gF9AALSAQEAAdIBBgAC0gEBAAHSAQEAAQkBAAHSAQ0AAdIBAgABCQHSAQQAAtIBAQAB0gEBAAHSAQMAAtIBDgAC0gEGAALSAQIAAtIBAgAB0gENAAHSAQEAAdIBAQAB0gECAAEJAtIBAQAB0gECAAHSAQEAAtIBAQAB0gEMAAHSAQcAAdIBAwAG0gEVAAHSAQQAA9IBAQAB4w8B0gEcAAHjDwLSAQ4AAtIBAeMPAQAB0gEBCQIAAtIBFgAE0gEBAAHSAQEAA9IBFwAB0gEBAAPSAQEAAdIBAQAB0gEWAALSAQEABNIBGQAB0gEBAAXSARkAAdIBAQAC0gEBAAPSARsAAdIBAgAB4w+9AwAC0gEdAAPSAQEAAdIBHAAB0gFgAALSAQMAAQkB0gEBAAHSAQIAAgkDAAHSAQsAAdIBAQkB0gEBCQYABtIBAQABCQEAA9IBCQAB0gEBAAXSAQQABNIBAeMPBAAB4w8B0gEMAAHjDwHSAQEAAtIBAgkD0gEDAAHSAQYAAdIBCwAB0gEFAAHSAQEJBAAC0gEBAAHSAQQAAdIBEQAD0gEDAAPSAREAAtIBAQkDAAHSAQEAAdIBBQAC0gENAAHSAQEAAtIBAgABCQHSAQEAAdIBFgAB0gEB4w8G0gEBAAHSAQEAAdIBFQAC0gECAAPSAQEAAdIBFwAC0gEBAATSARkAAtIBAQAG0gEYAAHSAQEABNIBGwAB4w8BAAHSAQEAAdIBvAMAAdIBAQAD0gEbAAPSAR4AAtIBAeMPSQAB0gERAALSAQIJBAABCQMAAgkB4w8DAAHSAQwAAtIBAQkB0gEBAAHSAQEJBAAB0gEDAALSAQIAAeMPAdIBDgAD0gEBCQMAAdIBAwAC0gECAAHSAQEAAtIBCgAB0gEBAATSAQIAA9IBAgAC0gEB4w8BAAHSAQEABNIBCwAB0gELAAHSAQIAAdIBAgAB4w8C0gERAAHjDwLSAQMAAdIBAgAB0gEBAALSAQ0AAdIBAQkBAAHjDwIAAdIBAeMPAwAB4w8B0gEQAALSAQEABdIBAeMPAQAB0gEVAALSAQMABdIBGgAC0gEB4w8B0gECAAHSARUAAdIBAwAB0gEBAALSARkAAeMPAdIBAeMPAdIBAQAB0gEcAAXSARsABNIBHgAB4w+eAwAB0gEBCQHSAR0AAdIBAQAC0gEbAALSAQEAAdIBHQAB0gEFAAEJHwADCQQAAdIBEQAB0gEBAAEJBwABCQEAAdIBAQAB0gEQAAPSAQEAAdIBAQkHAAHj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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Lm.d)("gIACAA==")
          }]),
          treePalmLarge1: Fm("treePalmLarge1", {
            x: 11,
            y: 14,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("xQoAAeYP/gcAA/ADnQgAA/AD2wcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AOdBQAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMbAAHmDwHwAwIAAfYDAgAB8AMB5g8ZAAXwAx0AAfADvAcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AP8BwAD8APdBwAD8AP+BwAB5g+6tQEA")
          }]),
          treePalmLarge2: Fm("treePalmLarge2", {
            x: 13,
            y: 16,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("hgsAAeYP/gcAA/ADnQgAA/AD/QcAA/AD2gcAAfADBwAB8AMYAALwAwEAAfADAQAC8APcBAAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDGgAB5g8B8AMDAAH2AwMAAfADAeYPFwAH8AMcAAHwA7sHAAHwAwcAAfADGAAC8AMBAAHwAwEAAvAD+wcAA/AD/QcAA/AD3QcAA/AD/gcAAeYP+aQBAA==")
          }]),
          treePineLarge1: Fm("treePineLarge1", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Lm.d)("zUgAA9AB/AcAAdABAagNBNABGwAD0AGdBwAB0AEgAALQARsAAeQPBtABGgAD0AEBCgHQAR0AAtABHgAC0AEfAAHkD7wGAALQAQIKHQAB0AECCgHQARsAAtABAgoC0AEBqA0ZAAHQAQMKAtABGwAC0AEBCgHQAR0AAdABAQoB0AEdAAPQAR4AAeQPnQYAAdABAgoB0AEbAAHQAQHkDwIKAtABGQAD0AECCgPQARkAAtABAwoB0AEcAAPQAR4AAtABHgAB0AEfAAHQAb0GAAHQAQEAAagNAdABGgAD0AEB5A8E0AEaAAHQAQEKA9ABHAAD0AG7BwAG0AEcAAHQAQEAAdABj4cBAA==")
          }]),
          treePineLarge2: Fm("treePineLarge2", {
            x: 30,
            y: 40,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Lm.d)("y1AAA9ABvAcAAtABAagNPAABqA0F0AEbAAHkDwLQAZwHAAPQAQHkDx4AAtABGwAG0AEbAAHQAQHkDwHQAQEKAdABHAAD0AH7BgAD0AECCh0AAdABAgoB0AEaAAHkDwLQAQIKAtABGgAB0AEDCgLQARoAAtABAgoB0AEcAAPQAR4AAdABHwAB0AGcBgAB0AEB5A8B0AECCgHQAQGoDRsAAdABAgoB0AEaAAPQAQIKA9ABGQAC0AEDCgHQARoAAdABAwoB0AEcAAHQAQEKAdABHQAB0AEB5A8B0AEdAALQAZwGAAfQARwAAdABHAAC0AEB5A8F0AEZAALQAQEKAdABAeQPAtABGgAB0AEB5A8BCgHQAR0AAtAB2wYAB9ABOgAC0AEB5A8C0AEdAAHQAQHkDwLQAR0AAdAB/QYAA9ABAeQP8ncA")
          }]),
          treeSpectralLarge1: Fm("treeSpectralLarge1", {
            x: 37,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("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AuAMAv8MAwAD/wwTAAH/DAEAA+AMBQAC4AwB/wwTAAH/DAEAA+AMBAAF/wwHAAL/DAkAAv8MAuAMAf8MAQAB/wwCAAH/DAHgDAEAAeAMCAAD/wwDAAHgDAQAAf8MAgAB4AwFAAT/DAgABP8MAQAD4AwDAAH/DAEAAf8MAQAB/wwEAAHdDALgDAH/DAcABv8MA+AMAwAB/wwBAAHgDAH/DAEAAeAMBwAB/wwFAALgDAP/DAMAAuAMCAAB/wwLAAH/DAEAAf8MAuAMBQAB/wwXAAHgDAL/DBsAAf8MAgAB/wwB4AwB/wwGAATgDAQAAf8MDgAB4AwBAAH/DAYABOAMBAAB/wwSAAPgDAMABv8MAQAB/wwNAAH/DAHgDAIAA+AMAf8MAgAH/wwBAAH/DMcDAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAB/wwCAAH/DBYAAf8MBQAC/wwB4AwB/wwUAALgDAH/DAUAAf8MAuAMAv8MEgAE4AwFAAb/DBEAA+AMAQAB/wwFAAHgDAb/DAMAAv8MCAAB/wwD4AwD/wwDAAHgDAMAAf8MAwAC4AwCAAP/DAMAAuAMAgAD4AwBAAHgDAH/DAHgDAQAAf8MBgAC/wwC4AwD/wwB4AwCAATgDAEAAf8MAwAB/wwLAAP/DAEAAuAMBQAD4AwCAAH/DAMAAf8MDgAB4AwD/wwFAAHgDBcAAf8MAeAMAf8MBgAB4AwUAAH/DAHgDAH/DAcAA+AMDAAB/wwIAAHgDAQAAeAMAf8MAQAB3QwD4AwCAAH/DAgAAf8MAwAB/wwIAAPgDAIAAd0MA/8MAQAB/wwIAAH/DAMAAf8MAwAB/wwB4AwB/wwCAALgDAL/DAEABv8MiQUAAuAMFAAC4AwGAAL/DAPgDAEAAf8MDwAD4AwIAAT/DALgDA4AB+AMBAAB/wwBAAL/DAEAAv8MAuAMAf8MAQAC4AwBAAHgDAMABuAMAv8MAQAB/wwBAAH/DAQAAf8MAeAMAwAC4AwBAAbgDAEABuAMAQAB/wwOAAL/DAEAA+AMAQAH4AwDAAH/DBEAAf8MAuAMAf8MBQAB4AwFAAP/DAEAAf8MDQAB/wwGAAPgDAQAA/8MAQAB/wwMAAL/DAUABOAMBAAD/wwBAAH/DAwAAf8MAwAB/wwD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/wwCAAL/DAHgDAH/DAkAAv8MAgAB/wwDAAL/DAEAAf8MAuAMAQAB/wwBAAHgDAEAAeAMAf8MAeAMAf8MCQAD/wwFAAHgDAEAAv8MAQAC4AwB/wwB4AwB/wwCAAHgDAL/DAwAAv8MBAAB/wwB4AwD/wwBAAL/DAEAAf8MAQAD/wwJAAL/DAHdDAYAAf8MAQAB3QwBAALgDAL/DAEAA/8MVgAH4AwaAAXgDPgDAAHgDB8AAuAMIAAB4AwyAAH/DAEAAf8MHwAB4AwdAAH/DAEAAv8MAQAB/wwbAAP/DAHgDAoAAuAMEAAB4AwBAAH/DAgAAv8MBOAMBQAB/wwUAAH/DAEAAf8MBuAMAf8MAgAB/wwSAAn/DAHgDAEAA+AMEgAB/wwBAAL/DAHgDAEAAf8MAeAMAQAC/wwB3QwUAAH/DAMAAd0MAf8MAd0MAf8MAQAB3QwB/wxYAAXgDJAEAAH/DB8AAf8MEgAB/wwMAAH/DBIAAf8MDAAB/wwKAAH/DAcAAf8MCwAB/wwB4AwKAAH/DAcAAf8MCwAB4AwB/wwBAAH/DAgAAf8MBwAB/wwLAAL/DAoAAf8MBwAB/wwOAAH/DAgAAf8MAeAMBgAB/wwNAAH/DAcAAf8MAQAG4AwB/wwB4AwB/wwYAAH/DAfgDBcAAeAMAv8MA+AMAv8MAQAC/wwVAAHgDAH/DAEAA/8MAQAD/wwYAAL/DAHdDAH/DAHgDJkGAAH/DBMAAf8MAQAB4AwJAAH/DBMAAeAMCwAB/wwfAAL/DAMAA+AMAf8MFAAC4AwBAAP/DAbgDAH/DBMAAv8MAQAC4AwD/wwD4AwC/wwUAAv/DBkAA/8MAd0MAf8MAeAMAf8M2gUAAf8MHwAB/wwCAAH/DBMAAf8MCAAB/wwCAAH/DAIAAf8MEAAB/wwIAAH/DAIAAf8MAgAB/wwQAAH/DAcAAf8MAeAMAgAB/wwCAAH/DBAAAf8MAQAD/wwHAAH/DAEAAv8MDwAB/wwC4AwD/wwB4AwBAAH/DAEAAf8MAQAD4AwBAAH/DA8ABv8MAuAMAgAB/wwB4AwB/wwC4AwC/wwRAAH/DAEAAv8MAeAMAf8MAeAMBP8MAeAMAQAB4AwB/wwRAAHdDAL/DAHdDAIAAd0MAf8MAt0MAQAD/wyvBgAB/wwfAAH/DAMAA/8MAwAB/wwVAAH/DAIABf8MAgAB/wwEAAH/DBAAAf8MAQAB4AwF/wwB4AwBAAH/DAIAAf8MAgAB/wwQAAf/DALgDAH/DAHgDAX/DBEAAf8MAQAD/wwC4AwD/wwCAAHdDAH/DAHdDBIABf8MAgAB3QzZBQAB/wwfAAH/DB8AAf8MCwAB/wwTAAH/DAsAAf8MEgAB4AwD/wwJAAH/DBEABv8MCAAB4AwQAAH/DAHgDAX/DALgDAQAAv8MAeAMEAAH/wwF4AwBAAHgDAH/DBEAAd0MBv8MA+AMAf8MBAAB/wwRAAHdDAH/DALdDAL/DAHdDAL/DEgA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Lm.d)("w18AAf8M3wcAAf8MPAAB/wzBBgAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MHQAB4AwBAAH/DL0HAAH/DAHgDAEAAf8MHQAD4AwB/wwbAAX/DPsFAAH/DB8AAf8MYAAB/ww/AAPgDAH/DBsABeAMHAAD4AycBwAB/wwfAALgDAP/DBsABOAMHAAC4AwD/wybBgAB/wwfAAH/DCIAAf8MHAAB/wwB4AwBAAH/DBwAAf8MAQAC/wwcAAHgDAIAAf8MHAAD4AwB/wwcAAHgDAP/DJwFAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MXwAB/wwfAAHgDAH/DB4AAf8MHwAC/wwBAAHgDBwABP8MnAYAAf8MfwAB/wwfAAH/DB8AAf8MAeAMAf8MHQAB/wygDwAB/wwfAAH/DB8AAf8MHwAB/wzeDgAB/ww/AAH/DL8IAAH/DB8AAf8M3wYAAf8MHwAB/wwfAAHgDP8wAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Lm.d)("EgAB/wwfAAH/DN8HAALgDAH/DB0AAeAMAd0M3QcAAf8MA+AMAf8MHAAB/wwB4AwC3QwcAAH/DAHgDB4AAd0MngcAAf8MA+AMAf8MGwAC/wwB4AwB/wwcAAH/DALgDAL/DBsAAf8MnQcAAeAMAQAE4AwB/wwEAAL/DBQAAv8MAuAMBQAB4AwXAAH/DAHgDAL/DAUAAd0MAf8MFQAD/wwB3QwdAAH/DP0GAAH/DAPgDAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAC/wwB4AwBAAHgDAQAAd0MAuAMEwAB4AwD/wwB4AwB/wwFAAL/DBUAAf8MAQAB3QwB/wwGAAH/DBQAAf8MAd0M/QYAAf8MAeAMA/8MAwAD/wwC4AwB/wwB4AwQAAH/DAEABP8MBAAC/wwB4AwC/wwRAAb/DAQABP8MFAAC/wwJAAHdDBQAAv8M/QYAAeAMBf8MBAAC4AwTAAf/DAMAAuAMA/8MEQAH/wwDAAHdDAIAAf8MEwAE/wwB3QwcAAHdDPwGAAH/DALgDAX/DAEAAeAMBP8MAQAC4AwPAAL/DAHgDAX/DAIAAv8MAt0MAf8MEQAB/wwB4AwG/wwKAAH/DA8AAf8MAd0MA/8MCwAB/wwPAAH/DA8AAf8M5gYAAv8MBgAC4AwF/wwB4AwBAAX/DAsAAf8MBQAB/wwBAAHgDAX/DAMAAv8MAd0MDAAB3QwFAAHgDAEABv8MEAAB/wwIAAH/DAHdDAEAAf8MAd0MAf8MGgAB/wz2BgAB/wwHAAH/DALgDAEAA/8MAQAH/wwDAAH/DAQAAv8MAuAMBAAC/wwB4AwB/wwBAAP/DAEAAv8MAd0MA/8MBAAB/wwEAAH/DAHgDAHdDAL/DAIAA/8MAuAMAQAD/wwLAAH/DAQAAv8MBwAB4AwB/wwB3QwBAAH/DAwAAv8MHwAB/wzmBgAB4AwBAAL/DAMAAf8MAuAMAf8MAeAMAgAI/wwJAAL/DALgDAQABP8MAwAH/wwKAAP/DAQAAv8MAeAMAf8MBQAB3QwC/wwEAAL/DALgDAYAAf8MBQAC4AwD/wwMAAPgDA0AAd0MEAAC3QzpBgAC4AwB/wwBAAH/DAEAAeAMAf8MAwAH/wwBAAH/DAsAAeAMAf8MAQAB/wwBAAL/DAHgDAH/DAMABf8MAwAB/wwB4AwB/wwIAAP/DAMAAf8MAd0MAv8MBAAD/wwB3QwB/wwCAALgDAEAAf8MBwAC/wwDAAH/DAIAAt0MCAAB/wwDAAH/DAEAAf8MHwAB/wziBgAB/wwDAAH/DAEAAf8MAQAD/wwDAAH/DAHdDAH/DAEABv8MAQAB4AwGAAL/DAIAAv8MAQAE/wwB4AwB/wwB4AwB/wwDAAb/DAIAAuAMBAAC/wwCAAf/DAHdDAP/DAQACP8MBgAB/wwBAAL/DAkAAf8MCAAB3QwC/wwIAAP/DBMAAv8MCQAB/wwB3QwUAAH/DAHdDMwGAAX/DAEAAv8MAeAMAwAE/wwE4AwBAAH/DAMAAf8MAeAMAf8MBOAMBf8MAuAMAf8MBAAE/wwCAALgDAQAAf8MAQAB/wwC4AwI/wwBAAHdDAH/DAUAAd0MAv8MAQAC4AwB/wwB4AwEAAb/DAIAA/8MCgAD/wwB4AwC/wwGAAX/DBEAAf8MAd0MAeAMAQAC/wwEAAHdDAEAA/8MEwAB3QwIAAL/DBYAAf8MpgYAAf8MAQAE4AwF/wwBAAH/DAEAAf8MBgAF4AwBAAL/DAIAAeAMAf8MBOAMBv8MAQAC4AwGAAH/DAEABeAMBQAE4AwH/wwJAAH/DAEAAf8MAQAE4AwCAAHgDAH/DAPgDAL/DAHdDAH/DAHdDAL/DAoAAf8MAgAC/wwBAAHgDAH/DAMAAv8MAQAB/wwBAAH/DBAAAv8MAQAC/wwB4AwBAAH/DAMAAf8MAeAMAf8MAeAMAf8MEwAF/wwEAAHdDAH/DBUAAv8MAd0MqAYAA+AMBf8MCQAB/wwE4AwBAAH/DAEAAf8MAwAB/wwBAATgDAX/DAkAAeAMBP8MA+AMAf8MAgAC/wwC4AwBAAf/DAkAAd0MBP8MA+AMAgAB/wwCAAH/DAHgDAL/DAHgDAHdDAL/DAHdDAsAAf8MAeAMA/8MA+AMAQAB3QwBAAT/DAHgDAH/DBAAAd0MAQAB/wwBAAP/DAIAAv8MAwAC/wwRAAH/DAHdDAIAAf8MAeAMBAAB/wwC3QwVAAL/DKgGAAH/DAPgDAf/DAcACP8MBgAH/wwBAAP/DAYABv8MAQAC4AwEAAL/DAMABP8MCwAC/wwB3QwB/wwE4AwDAAb/DBIAAf8MBOAMBAAB4AwB/wwBAAHgDAL/DBEAAeAMAf8MAuAMAf8MBAAB/wwB3QwC/wwB3QwSAAL/DAHgDAH/DAcAAd0MFQAC/wwB3QwB/wypBgAB/wwB3QwB/wwBAAX/DAcABP8MAQAB4AwB/wwGAAL/DAUABf8MBgAB/wwB3QwB/wwB4AwCAAHgDAgAAv8MBQAB/wwB3QwB/wwKAAL/DAPgDAYAA/8MEgAC/wwD4AwGAAHgDAH/DBMAAf8MAeAMA/8MBgAC/wwTAAHdDAP/DB4AAv8MqgYAAd0MAgAG/wwIAAHgDAEAAeAMAf8MAeAMAf8MDQAD/wwB3QwB/wwIAAP/DAEAAuAMDgAC/wwLAAL/DAPgDBwAAf8MA+AMHAAD/wweAAHdDAH/DAHdDMwGAAb/DAcAAv8MAgAB/wwQAAL/DAoAAd0MAv8MAQAB/wwB4AwOAAHdDA0AAv8MAuAMHQAC/wwB4AwcAAH/DAHdDAH/DAHgDB4AAv8MzgYAAv8MAd0MCQAB/wwBAAH/DCIAAeAMHgAC4AwdAAL/DAHgDBwAAf8MAQAC/wweAAHdDP8GAAL/DB8AAeAMHQAC/wwB4AwfAAHgDP4GAAH/DB8AAf8MHwAB4AwgAAH/DB4AAv8M3wcAAf8MgD8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Lm.d)("oDgAAf8MHwAB/wwfAAHgDB8AAv8M3gcAAeAMAf8MHgAB4AwB3QyfBwAB/wwfAAH/DB4AAeAMAf8MHgAB/wwB4Ay+BwAB4AwfAAHgDAH/DJ4PAAH/DP8HAAH/DAIAAv8MHAAB/wwB3QzdBwAC/wwBAAH/DAHgDBwAAd0MAeAMAd0M3AcAA+AMAv8MGwAB3QwB/wwB3QwC/wzbBwAE/wwB4AwbAAHdDAL/DAHgDNwHAAL/DAHgDAH/DBwAAf8MAd0MAf8MAd0MHAAB/wwfAAH/DD8AAf8M3wYAAf8MAeAMAv8MHAAB4AwC/wxdAAH/DP8GAAH/DAIAAf8MHAAD/wwdAAHgDAH/DAHdDB0AAeAMHwAB/wwfAAHdDOAGAAH/DB4AAv8MHgAB4AwB/wwfAAH/DB4AAf8MHwAB/wzgBgAB/wweAAL/DB4AAeAMAv8MHQAC/wwfAAH/DB4AAd0MgAcAAf8MPgAC/wweAAH/DL8HAAH/DB8AAf8MAQAB/wweAAH/DP4GAAH/DB8AAf8MHwAB/wwgAAH/DB4AAf8M/z4A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("zgQAAf8MHwAB/wwfAAH/DB8AAeAMHQAC/wwB4AwFAAH/DBcAAv8MAQAB/wwEAAH/DBcAA/8MAgAE/wwYAALgDAEABf8MGQAH/wwBAALgDAEAAf8MAgAC/wwRAAb/DALgDAEAAf8MAeAMFgAB3QwE/wwBAAHgDB0AAd0MAeAMAf8MAeAM9QUAA/8MHQAC4AwB/wwdAAT/DBsAAf8MAeAMAQAB4AwcAAT/DAEAA/8MGQAB4AwB3QwB/wwBAAP/DBwABP8MAgAB4AwdAAH/DAEAAf8MAeAMHgAB3QwB/wzYBAAB/wwcAAH/DAIAAf8MHAAB/wwCAAH/DBwAAf8MAgAB/wwcAAH/DAIAAf8MHAAC/wwB4AwB/wwcAAH/DALgDAL/DBsABv8MGgAB/wwB4AwG/wwXAAHgDAH/DAHdDAEAAf8MAwAC4AwXAAH/DAYAAv8MAeAMHAAD/wwB3QwB4AwfAAH/DB8AAf8MlwYAAuAMHAAC/wwD4AwBAAH/DBoABP8MAuAMGgAB3QwC/wwBAAL/DALgDAH/DBgAAf8MAeAMAwAC4AwB/wwdAAHdDAH/DAHdDAHgDB8AAf8MvgUAAf8MFgAB/wwIAAH/DBYAAf8MCAAB/wwWAAH/DAgAAf8MFgAB/wwBAAHgDAL/DAQAAf8MFgAB/wwB4AwB/wwBAAL/DAMAAf8MFwAB/wwC4AwB/wwB4AwC/wwBAAH/DBgAAf8MAeAMAf8MAQAB4AwD/wwZAAHdDAIAAd0MAf8MAd0MqtkBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Lm.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Lm.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Lm.d)("gIACAA==")
          }]),
          treeSpectralLarge2: Fm("treeSpectralLarge2", {
            x: 34,
            y: 40,
            z: 37
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Lm.d)("4EcAAf8MwR4AAf8MHwAB/wwfAAH/DB8AAf8MHQAB/wwBAAH/DP0GAAL/DB4AAv8MHgAC/wweAALgDAH/DB0AAf8MHwAB4AwBAAH/DB0AAf8MAQAB/wyABgAB/wwcAAL/DAEAAf8MHAAE/wwcAAT/DBwABP8MHAAC/wwB4AwB/wwcAAPgDAH/DBwAA/8MHQAC/wyeBgAC/wweAAP/DB0AA/8MHQAD/wwdAAL/DB4AAeAMAv8MHQAB/wwCAAH/DBwAAf8MwAUAAf8MHwAB/wwfAAH/DB4AAv8MHgAD/wwdAAP/DB0AA/8MHQAC/wweAAP/DB0AAv8MHgAD/wz/BQAB/wwfAAL/DBwABP8MHAAC/wwB3QwdAAL/DB4AAv8MHgAB/wwfAAHgDAH/DB4AAv8MoAYAAuAMHAAD/wwdAAL/DB4AAf8MAd0MHgAB/wwfAAH/DB8AAf8MHwAB/wyBBgAB/wwfAAL/DBwAA+AMHgAB4AweAAH/DL8HAAH/DAEAAf8MHQAC/wy+WQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Lm.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Lm.d)("gEAAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DL8HAAHgDB8AAeAMHwAB4AwfAAH/DP8GAAHgDB8AAuAMHgAB4AwfAAL/DB4AAf8M4AYAAf8MHwAB/wweAAHgDAH/DB4AAv8MHgAB/wwB3QzeBwAB/wwfAAH/DN8WAAL/DP4HAAHdDAH/DP4HAAH/DP93AA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("7wMAAf8MHwAB/wwfAAH/DB8AAf8MHAAB4AwCAAH/DBsAAf8MAuAMAv8MHAAB/wwC4AwcAAT/DAHgDBsABP8MHQAD3QydBgAB/wwfAAH/DB8AAf8MHwAB/wwgAAH/DEAAAf8MHQAD/wzx8QEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Lm.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Lm.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Lm.d)("gIACAA==")
          }])
        };

        function bm(mm, Hm, Um) {
          const dm = new Pm.d;
          for (const Am of Um) {
            const mm = dm.get(Am.chunkX, Am.chunkY, Am.chunkZ);
            if (!(0, xm.L)(mm)) throw new Error(`Duplicate chunk at ${Am.chunkX}, ${Am.chunkY}, ${Am.chunkZ}`);
            dm.set(Am.chunkX, Am.chunkY, Am.chunkZ, Am.rle)
          }
          return new Bm.b(mm, {
            x: 0,
            y: 0,
            z: 0
          }, Hm, dm)
        }
        const am = {
          rockJungleLarge1: bm("rockJungleLarge1", {
            x: 30,
            y: 19,
            z: 30
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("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")
          }]),
          rockJungleLarge2: bm("rockJungleLarge2", {
            x: 29,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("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")
          }]),
          rockJungleLarge3: bm("rockJungleLarge3", {
            x: 29,
            y: 22,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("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")
          }]),
          rockJungleLarge4: bm("rockJungleLarge4", {
            x: 29,
            y: 24,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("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")
          }]),
          rockJungleLarge5: bm("rockJungleLarge5", {
            x: 32,
            y: 25,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Lm.d)("gIACAA==")
          }]),
          rockJungleLarge6: bm("rockJungleLarge6", {
            x: 30,
            y: 28,
            z: 32
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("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")
          }]),
          rockSnowLarge1: bm("rockSnowLarge1", {
            x: 36,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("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AR0LHBQAAR0KHAEdFAAB3QwBHQkcAdUMFQACHQHVDAccAd0MFQAB3QwDHQYcFwAC3QwBHQYcGQAB3QwFHAEdGgABHQQcAdUMGgACHQIcAdUMAd0MGgAB3QwBHQEcAdUMAR0SABMcBh0GHAEAExwE3QwCHQYcAQATHAQAAt0MBhwBAAEdERwBHQYABhwBAAEdERwBHQYABhwBAAHdDBEcAd0MBgAGHAIAERwHAAYcAgARHAcABhwCABEcBwABHQUcAgABHQ8cAdUMBwABHQUcAgABHQ8cAR0HAAHdDAUcAgAB3QwPHAHdDAgABRwDAA8cCQAFHAMADxwJAAUcAwAPHAkAAR0EHAMAAdUMDRwBHQkAAdUMBBwDAAEdDRwBHQkAAd0MBBwDAAHdDA0cAd0MCgADHAHVDAQADRwLAAIcAh0EAA0cCwACHAEdAd0MBAABHQwcCwABHAEdAd0MBQABHQwcCwACHQYAAd0MDBwLAAEdAd0MBwAMHAsAAd0MCAABHQocAR0UAAEdChwBHRQAAd0MAR0JHAHdDBUAAdUMCRwWAAHdDAEdBxwBHRcAAh0GHAEdFwAB3QwBHQYcAd0MGAAB3QwB1QwEHAEdEgATHAMdAdUMAh0GHAEAExwF3QwB1QwGHAEAExwFAAHdDAYcAQATHAYABhwBAAEdERwBHQYABhwBAAHVDBEcAR0GAAYcAQAB3QwRHAHdDAYABhwCABEcBwABHQUcAgARHAcAAR0FHAIAERwHAAHdDAUcAgARHAgABRwCAAEdDxwB1QwIAAUcAgAB1QwPHAEdCAAFHAIAAd0MDxwB3QwIAAUcAwAPHAkAAdUMAxwBHQMADxwJAAEdAxwBHQMAAR0NHAHVDAkAAd0MAxwB3QwDAAEdDRwB1QwKAAMcBAAB3QwNHAHdDAoAAdUMARwB1QwFAA0cCwABHQHVDAEdBQANHAsAAd0MAR0B3QwFAAEdDBwMAAHdDAYAAR0MHBMAAd0MDBwUAAscAR0UAAEdChwBHRQAAR0KHAHdDBQAAd0MAR0JHBYAAR0IHAHVDBYAAd0MAdUMBxwBHRcAAdUMBhwBHQHdDBcAAd0MBhwBHRIAExwB3QwBHQLVDAIdBhwBABMcAQAE3QwBHQYcAQATHAUAAd0MAR0FHAEAExwGAAEdBRwBABMcBgAB3QwFHAEAAR0RHAEdBwAFHAEAAR0RHAEdBwAFHAEAAd0MERwB3QwHAAUcAgARHAgABRwCABEcCAAFHAIAAR0QHAgAAR0DHAEdAgABHQ8cAR0IAAEdAxwBHQIAAd0MDxwBHQgAAd0MAxwB3QwDAA8cAd0MCQADHAQADxwKAAHVDAEcAR0EAA8cCgABHQEcAdUMBAAPHAoAAd0MAdUMAd0MBAABHQ0cAR0LAAEdBQABHQ0cAR0LAAHdDAUAAd0MDRwB3QwSAA0cEwANHBMAAR0LHAEdEwABHQscAR0TAAHdDAEdChwB3QwUAAEdChwVAAHdDAocFgABHQkcFgABHQgcAR0WAAHdDAgcAR0XAAccAR0B3QwXAAHVDAYcAR0SABMcAR0B3QwCHQHVDAEdBhwBABMcAd0MAQAE3QwBHQUcAQATHAYAAh0DHAEdAQATHAYAAd0MAR0DHAEdAQABHREcAR0HAAHdDAMcAd0MAQAB1QwRHAEdCAADHAIAAd0MERwB3QwIAAMcAwARHAkAAR0BHAEdAwARHAkAAx0DAAEdEBwJAAHdDAEdAd0MAwABHRAcCgAB3QwEAAHdDA8cAR0QAA8cAR0QAA8cAd0MEAAPHBEADxwRAAEdDRwB1QwRAAEdDRwB1QwRAAHdDA0cAd0MEgABHQwcEwABHQwcEwAB3QwLHAEdFAALHAEdFAAB1QwKHAHdDBQAAdUMChwVAAHdDAEdCBwBHRYAAR0IHAHVDBYAAd0MCBwB3QwXAAgcGAAHHAEdGAABHQYcAR0YAAEdBRwBHQHdDBIAAR0SHAcdBRwBAAHdDBIcAh0E3QwFHQEcAgASHALdDAQAAd0MAx0B1QwBHQIAERwB1QwHAATdDAEdAgARHAEdCwAB3QwCABEcAd0MDgARHA8AERwPAAEdEBwPAAEdDxwBHQ8AAd0MDxwBHRAADxwB3QwQAAEdDhwRAAEdDhwRAAHdDA4cEgANHAEdEgANHAEdEgAB1QwMHAHdDBIAAR0MHBMAAd0MDBwUAAscAR0UAAscAR0UAAIdCRwB3QwUAAIdCRwVAALdDAgcAR0XAAgcAR0XAAEdBxwB3QwXAAEdBxwYAAHdDAYcAR0ZAAYcAR0ZAAUcAR0B3QwZAAEdBBwBHRMAAd0MFBwFHQHVDAQcAgAUHAXdDAEdBBwCABIcAR0B1QwFAAHdDAEdAxwCABIcAR0B1QwGAAEdAxwCABIcAt0MBgAB3QwDHAIAAR0RHAkAAxwCAAHVDBEcCQADHAIAAd0MERwJAAMcAwAPHAHVDAEcCQABHQIcAwABHQ4cAdUMARwJAAEdAhwDAAEdDhwB3QwBHAkAAd0MAh0DAAHdDA4cAQABHQoAAh0EAA4cAQAB1QwKAALdDAQADRwB1QwBAAHdDBAAAR0MHAEdEgABHQwcAd0MEgAB3QwMHBQADBwUAAscAR0UAAMdCBwBHRQAAx0IHAHdDBQAA90MCBwYAAccAR0YAAccAR0YAAEdBhwB3QwYAAEdBhwZAAHdDAUcAR0aAAUcAR0aAAQcAdUMAd0MGgAEHAHVDBsAAR0CHAEdAd0MGwABHQEcAh0VABQcAdUMBR0EHAIAFBwBHQXdDAQcAgAUHAHdDAUABBwCAAEdEhwBHQYABBwCAAEdEhwB1QwGAAQcAgAB3QwBHQ4cAR0CHAHdDAYABBwDAAEdDhwBHQIcBwABHQMcAwAB3QwOHAHdDAIcBwABHQMcBAAOHAEAAhwHAAHdDAMcBAABHQ0cAQACHAgAAxwEAAIdDBwBAAEcAR0IAAEdARwBHQQAAd0MAdUMCxwBHQEAARwBHQgAAR0BHAHVDAUAAd0MCxwBHQEAARwB3QwIAAHdDAHVDAHdDAYACxwB3QwBAAEcCgABHQcACxwCAAEcCgAB3QwHAAscAgABHBIAChwBHQIAAdUMEgABHQkcAdUMAgABHRIAAh0IHAHdDAIAAd0MEgAB3QwB1QwBHQccFwAB3QwBHQYcAdUMGAAB3QwBHQUcAR0ZAAEdBRwB3QwZAAHdDAQcAR0bAAQcAR0bAAMcAR0B3QwbAAEdAhwB1QwcAAEdARwBHQHdDBwAAd0MARwBHR4AAR0B3QweAAEdHwAB3QwWAAHVDBQcBB0B1QwEHAIAAR0THAIdBN0MBBwCAAHdDBMcAR0B3QwEAAQcAwATHAHdDAUABBwDAAEdEhwGAAQcAwABHRIcBgAEHAMAAd0MEhwGAAQcBAAB1QwMHAEdAxwB1QwGAAEdAxwEAAEdDBwB1QwDHAHVDAYAAR0DHAQAAd0MAR0LHAHdDAMcAd0MBgAB3QwDHAUAAR0LHAEAAxwIAAMcBQAB3QwLHAEAAxwIAAMcBgABHQkcAR0BAAMcCAABHQEcAdUMBgACHQgcAR0BAAMcCAABHQEcAR0GAAHdDAHVDAgcAd0MAQACHAEdCAAB3QwBHQHdDAcAAd0MCBwCAAIcAR0JAAEdCQAHHAEdAgACHAHdDAkAAd0MCQABHQYcAR0CAAIcFAAB1QwBHQUcAd0MAgACHBQAAd0MAh0EHAMAARwBHRUAAd0MAR0DHAEdAwABHAEdFgAB3QwDHAEdAwABHAHdDBcAAx0B3QwDAAEcGAABHQLVDAQAAR0YAAPdDAQAAR0fAAHdDM8BAAHdDBUcAdUMAx0EHAMAAR0SHAEdAdUMAR0C3QwBHQQcAwABHRIcAh0B3QwCAAHdDAQcAwAB3QwNHAEdBBwC3QwEAAQcBAABHQwcAR0EHAYABBwEAAHVDAwcAd0MBBwGAAEdAxwEAAHdDAwcAQAEHAYAAR0DHAUAAR0LHAEABBwGAAHdDAMcBQABHQocAR0BAAMcAR0HAAMcBQAB3QwKHAEdAQADHAEdBwADHAYAAR0JHAHdDAEAAxwB3QwHAAHVDAEcAR0GAAHVDAkcAgADHAgAAR0BHAEdBgAB3QwBHQccAR0CAAMcCAAB3QwBHQHdDAcAAR0HHAEdAgADHAkAAR0IAAHdDAccAd0MAgADHAkAAd0MCQABHQYcAwADHBMAAR0FHAHVDAMAAhwB1QwTAAHdDAHVDAQcAR0DAAIcAdUMFAABHQHVDAIcAR0B3QwDAAIcAd0MFAAB3QwB1QwCHAEdBAACHBYAAd0MAh0B3QwEAAEcAR0XAAIdBQABHAEdFwAC3QwFAAEcAd0MHgABHR8AAR0fAAHdDNABAAHdDBUcBB0DHAQAAR0SHAIdAt0MAh0DHAQAAR0RHAMdAgAC3QwDHAQAAd0MCxwB1QwFHAEdAt0MBAADHAUAAR0KHAEdBRwB3QwGAAMcBQABHQocAd0MBRwHAAEdAhwFAAHdDAocAQAFHAcAAR0BHAEdBgAJHAIdBRwHAAHdDAIdBgABHQgcAh0EHAEdCAABHQHdDAYAAR0IHALdDAQcAR0IAAHdDAcAAd0MAR0HHAIABBwB3QwRAAEdBhwBHQIABBwSAAHdDAEdBRwBHQIABBwTAAEdBBwB1QwB3QwCAAQcEwAB3QwB1QwDHAEdAwADHAEdFAABHQIcAR0B3QwDAAMcAR0UAAHdDAMdBAADHAHdDBUAAh0B3QwEAAMcFgAC3QwFAAMcHQACHAEdHQABHQHVDAEdHQACHQHdDB0AAt0MsgIAFxwCAAIcBQAXHAIAAR0BHAUAAR0WHAIAAh0FAAEdFRwBHQIAAd0MAR0FAAHdDBUcAR0DAAHdDAYAAdUMFBwB3QwKAAEdDxwB1QwDHAEdCwAB3QwBHQYcAh0FHAHVDAEdAhwCHQwAAR0FHAEdAdUMAR0FHAEdAd0MAtUMAR0B3QwMAAHdDAEdAxwC1QwC3QwFHAHdDAEAAh0B3QwOAAEdAxwBHQHdDAIABBwBHQIAAt0MDwAB3QwB1QwCHQHdDAMAAR0DHAEdFAADHQQAAR0DHAHdDBQAA90MBAAB3QwDHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MswMAAR0OHAEABxwB1QwCHAYAAd0MFhwB3QwCHAcAAR0VHAEAAhwHAAHVDAEdExwBHQEAAh0HAAHdDAIdARwEHQ0cAR0BAAIdCAAB3QwDHQLVDAIdDBwB3QwBAALdDAkAAd0MAR0E3QwBHQwcDgAB3QwEAAHdDAEdBBwB1QwGHBQAAR0C1QwEHQUcFAAB3QwBHQLVDAEdAd0MAdUMBRwVAATdDAEAAd0MBRwbAAUcGwAB1QwEHBsAAR0EHBsAAd0MBBwcAAQcHAAEHBwAAR0CHAEdHAABHQIcAR0cAAHdDAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AARwfAAEcHwABHR8AAR0fAAHdDKsBAAEdGRwGAAEdGRwGAAHdDAHVDBgcBwADHRMcAR0CHAcAAd0MAx0B1QwCHQ8cAdUMAhwIAALdDAEdAtUMAR0B1QwOHAHdDAIcCgAE3QwBHQHVDAwcAR0BAAIcDgAB3QwB1QwMHAEdAQABHQEcDwAB3QwEHAIdAdUMBRwB3QwBAAEdARwQAAEdAxwDHQUcAgAB3QwBHRAAAR0DHAPdDAUcAwAB1QwQAAHdDAMcAwAFHAMAAd0MEQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwBHQHdDAMABRwWAAEdBAAFHBYAAd0MBAAFHBsAAR0EHBsAAdUMBBwbAAHdDAQcHAAEHBwABBwcAAEdAhwB1QwcAAEdAhwBHRwAAd0MAR0BHAHdDB0AAR0BHB4AAd0MARwfAAEdHwABHR8AAd0MSAAB3QwcHAQAHBwEAAQcAR0XHAQABBwCHRYcBAADHAEdAd0MAdUMAR0VHAQAAR0BHALVDAEAAd0MAdUMEhwBHQIcBAABHQEcAR0B3QwCAAHdDAMcAdUMAR0NHAEdAhwEAAHdDAEdAd0MBAABHQEcAdUMAh0FHAEdBhwBHQHdDAIcBQAB1QwFAAEdARwB1QwC3QwFHAEdBhwBHQEAAhwFAAHdDAUAAd0MAR0B3QwCAAUcAd0MBhwB3QwBAAHVDAEcDAABHQMABRwBAAEdBRwCAALVDAwAAd0MAwAFHAEAAR0FHAIAAd0MAR0QAAEdAxwBHQEAAd0MBRwDAAHdDBAAAR0DHAEdAgAFHBQAAd0MAxwB3QwCAAUcFQABHQEcAR0DAAUcFQABHQEcAR0DAAUcFQAB3QwB1QwB3QwDAAUcFgABHQQABRwWAAHdDAQAAR0DHAHVDBsAAdUMAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MiQEAHRwDAB0cAwAFHAIdFhwDAAUcAdUMAR0THAHVDAIcAwAFHALdDAEdEhwB1QwCHAMAAR0DHAEdAgABHRIcAd0MAhwDAAEdAxwBHQIAAd0MAxwCHQUcAR0GHAHVDAEAAhwDAAHdDAMcAd0MAwADHALVDAUcAR0GHAHVDAEAAR0BHAQAAxwEAAMcAt0MBRwB3QwBHQUcAd0MAQABHQEcBAADHAQAAR0BHAEdAgAFHAEAAR0FHAIAAd0MAdUMBAAB1QwBHAEdBAADHQIABRwBAAHdDAUcAwABHQQAAR0BHAEdBAAB3QwBHQHdDAIABRwCAAUcAwAB3QwEAAHdDAEdAd0MBQAB3QwDAAUcAgAFHAkAAR0KAAEdAxwB1QwCAAUcCQAB3QwKAAEdAxwBHQIABRwUAAHdDAMcAd0MAgAFHBUAAxwDAAUcFQABHQEcAdUMAwABHQMcAR0VAAMdAwAB1QwDHAHVDBUAAd0MAR0B3QwDAAHdDAMcAd0MFgAB3QwFAAMcHQADHB0AAR0BHAEdHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MqQEAHRwDAB0cAwAFHAEdAdUMFhwDAAUcAdUMAR0THAIdARwDAAUcAt0MAR0DHAEdDRwEHQMABRwCAAEdAxwBHQYcAh0FHAEdAt0MAdUMAwAFHAIAAd0MAxwB3QwBHQUcAh0FHAHdDAIAAd0MAwABHQMcAR0DAAMcAQABHQUcAt0MBRwHAAHVDAMcAdUMAwABHQEcAR0BAAHdDAUcAgAFHAcAAd0MAxwB3QwDAAMdAgAFHAIABRwIAAMcBAAB3QwB1QwB3QwCAAUcAgAFHAgAAxwFAAHdDAMABRwCAAQcAR0IAAEdAhwJAAEdAxwB1QwCAAEdAxwB1QwIAAHVDAIcCQAB1QwDHAHVDAIAAR0DHAHdDAgAAd0MARwBHQkAAd0MAxwB3QwCAAHdDAMcCgABHAHVDAoAAdUMARwBHQQAAxwKAAEdAd0MCgABHQEcAR0EAAMcCgAB1QwLAAHdDAEdAd0MBAABHQEcAR0KAAHdDAwAAR0FAAEdARwBHRcAAd0MBQAB3QwBHQHdDB4AAR0fAAHdDMkCAB0cAwAdHAMABhwBHRQcAR0B1QwDAAUcAx0DHAHVDAEdDBwB1QwDHQMABRwBHQHdDAHVDAEdAdUMAx0FHAEdAdUMBBwB1QwCHQLdDAMAAR0DHAEdAd0MAQAB3QwC1QwBHQLdDAUcAx0DHAEdAt0MBQABHQMcAR0DAAPdDAIABRwC3QwBHQMcAd0MBwAB3QwDHAHdDAgABRwCAAHdDAMcCQADHAkAAR0DHAEdAwAB1QwBHAEdCQADHAkAAR0DHAEdAwABHQEcAdUMCQAC1QwBHAkAAd0MAxwB3QwDAAHdDAEdAd0MCQAC1QwBHAoAAxwFAAEdCgAC3QwBHQoAAdUMARwBHQUAAd0MDAAB1QwKAAHVDAIdEgAB3QwKAAHdDAEdAd0MHgAB3QyQBAAB3QwGHAIAFBwEAAYcAR0BAAEdCxwBHQccBAAFHAIdAdUMAx0B1QwHHAEdAtUMBhwEAAQcAh0D3QwE1QwEHAMdAd0MAdUMBRwBHQQABBwB1QwB3QwDAAPdDAEdBBwCHQHdDAEAAd0MAh0DHAEdBAAB1QwDHAHdDAcAAd0MAR0BHAIdAt0MAwAB1QwBHQIcAdUMAd0MBAAB1QwCHAHVDAkABB0FAALdDAEdARwBHQUAAd0MAdUMARwBHQkAAd0MAdUMAt0MBwACHQHdDAYAAR0BHAHdDAoAAd0MCQAB3QwBHQcAAd0MARwWAAHdDAgAAR0fAAEdHwAB3Qz+BAAFHAEdDRwBHQccBQAFHAHdDAUcAR0B1QwBHQUcAR0HHAUABRwBAAQcAR0B1QwCHQHVDAIcAh0B3QwHHAUABBwBHQEAAxwB1QwBHQPdDAIdAdUMAh0BAAEdBhwFAAEdAxwBHQEAAxwBHQHdDAMAAd0MAdUMAR0C3QwBAAEdBhwFAAEdAxwB3QwBAAMcAd0MBQAC3QwDAAHdDAYcBQAB3QwDHAIAAdUMARwBHQwABhwGAAHVDAEcAR0CAAMdDAAB1QwFHAYAAR0BHAEdAgAB3QwB1QwB3QwMAAHVDAUcBgAB3QwB1QwB3QwDAAHdDA0AAd0MBRwHAAEdEwAFHAcAAd0MEwAFHBsAAR0DHAEdGwABHQMcAdUMGwAB3QwBHQEcAR0B3QwcAAMdHQAB3QwBHQHdDB4AAd0MxwMACxwCHQ4cBQAKHAEdAdUMAx0MHAUAChwB1QwC3QwB1QwBHQwcBQAKHAHdDAIAAt0MAR0LHAUAAR0DHAEdBRwFAAEdCxwFAAEdAxwB1QwFHAUAAd0MAR0KHAUAAd0MAxwB3QwB1QwDHAEdBgABHQocBgADHAEAAR0DHAHVDAYAAd0MAR0CHAEdBhwGAAMcAQAB3QwDHAHdDAcAAh0BHAEdBhwGAAEdARwBHQIAAxwIAAHdDAHVDAEdAd0MBhwGAAMdAgABHQEcAR0JAAHdDAEdAQAGHAYAAd0MAR0B3QwCAAEdARwBHQoAAd0MAQAGHAcAAd0MAwAB3QwBHQHdDAwABhwMAAEdDQABHQUcDAAB3QwNAAHVDAUcGgAB3QwFHBsABRwbAAUcGwABHQMcAR0bAAHVDAMcAdUMGwAB3QwBHQEcAR0B3QwcAAEdAdUMAR0dAAHdDAHVDAHdDB4AAd0MhwIACxwDHQ0cBQAKHAEdAdUMAh0B1QwMHAUAChwBHQPdDAEdDBwFAAEdCRwB3QwDAAHdDAwcBQAB1QwDHAHVDAUcBQAB1QwLHAUAAd0MAxwB1QwFHAUAAR0LHAYAAxwB3QwFHAUAAd0MCxwGAAEdARwBHQEAAdUMAxwBHQYACxwGAAMdAQABHQMcAR0GAAscBgAB3QwB1QwB3QwBAAHdDAMcAd0MBgALHAcAAd0MAwADHAcAAdUMChwLAAEdAhwHAAEdChwLAAEdARwBHQcAAd0MAhwCHQYcCwAB3QwCHQgAAhwB1QwBHQYcDAABHQHdDAgAAR0BHALdDAYcDAAB3QwJAAEdARwCAAYcFgAB3QwBHQIABhwXAAEdAgAGHBcAAd0MAgABHQUcGgABHQUcGgAB3QwEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAR0BHAEdHQACHQHVDB0AAd0MAR0B3QweAAHdDGYAAd0MAdUMChwCHQHVDAEdDBwFAAHdDAMcAR0FHAIdAdUMAd0MAdUMDBwGAAMcAR0FHAEdAt0MAQAB3QwMHAYAAR0BHAEdAd0MBRwB3QwEAAwcBgADHQEABRwFAAwcBgAB3QwBHQHdDAEAAR0DHAEdBQAMHAcAAd0MAgABHQMcAdUMBQAEHAEdBxwKAAHdDAMcAd0MBQABHQMcAR0HHAsAAxwGAAEdAxwB3QwHHAsAAR0CHAYAAd0MAxwBAAccCwABHQEcAR0HAAscCwAB3QwCHQcACxwMAAHVDAHdDAcACxwMAAHdDAgAAxwBHQccFQAB1QwCHAIdBhwVAAEdAhwB3QwBHQYcFQAB3QwCHAEAAd0MBhwWAAIcAgAGHBYAAhwCAAYcFgABHQEcAgAGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwB1QwbAAHVDAMcAd0MGwAB3QwBHQEcAR0dAALVDAEdHQAB3QwBHQHdDB4AAd0MJgAC3QwBAAPdDAEdBxwBHQHVDAwcCgABHQYcAR0C3QwMHAoAAd0MBhwBHQIADBwLAAYcAd0MAgAMHAsABhwDAAwcCwABHQEcAR0CHAEdAwAMHAsAAR0BHAHVDAIcAR0DAAwcCwAB3QwBHQHdDAIdAd0MAwAMHAwAAR0BAAIdBAABHQscDAAB3QwBAALdDAQAAR0LHBQAAd0MCxwVAAMcAR0HHBUAAxwBHQccFQADHAHdDAccFQADHAEABxwVAAMcAQABHQYcFQABHQIcAQABHQYcFQABHQIcAQAB3QwGHBUAAd0MAhwCAAYcFgACHAIABhwWAAEdARwCAAYcFgAB1QwBHAIAAdUMBRwWAAHdDAEcAgABHQUcFwABHQIAAd0MBRwXAAHVDAMABRwXAAHdDAMABBwBHRsAAR0DHAHVDBsAAR0DHAHdDBsAAd0MAR0BHAEdHQADHR0AAd0MAR0B3QweAAHdDAMAAt0MAR0DHAEdAwABHQYcAt0MDBwDAAHdDAMcAd0MAwAB3QwGHAIADBwEAAMcBQABHQUcAgAMHAQAAxwFAAEdBRwCAAwcBAADHAUAAd0MBRwCAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAABHQEcAdUMBgABHQMcAR0CAAwcBAAB3QwB1QwB3QwGAAHdDAMcAd0MAgABHQscBQABHQgAAxwDAAEdCxwFAAHdDAgAAxwDAAHdDAscDgABHQEcAR0EAAMcAR0HHA4AAR0BHAEdBAADHAEdBxwOAAHdDAEdAd0MBAADHAHdDAccDwABHQUAAxwBAAccDwAB3QwFAAEdAhwBAAccFQAB1QwCHAEABxwVAAHdDAIcAQAHHBYAAhwBAAEdBhwWAAIcAQABHQYcFgABHQEcAQAB3QwGHBYAAh0CAAEdBRwWAAHdDAEdAgABHQUcFwAB3QwCAAHdDAUcGwAFHBsABBwBHRsAAdUMAxwBHRsAAR0DHAHdDBsAAd0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MIgAC3QwB1QwFHAMAAR0GHALdDAwcAgAB3QwFHAMAAdUMBhwCAAwcAwAFHAMAAd0MAR0FHAIAAR0LHAMABRwEAAHVDAUcAgABHQscAwAFHAQAAd0MBRwCAAHdDAMcAR0HHAMAAdUMAxwBHQUABRwDAAMcAdUMBxwDAAEdAxwBHQUABRwDAAMcAd0MBxwDAAHdDAMcAd0MBQAEHAEdAwADHAEABxwEAAMcBgAEHAHVDAMAAxwBAAccBAADHAYABBwB3QwDAAMcAQAHHAQAAdUMARwBHQYAAR0DHAQAAR0CHAEABxwEAAEdARwBHQYAAR0DHAQAAR0CHAEABxwEAAHdDAEcAd0MBgAB3QwBHQEcAR0EAAHdDAIcAQAHHAUAAR0IAAEdARwBHQUAAhwBAAccBQABHQgAAd0MAR0B3QwFAAEdARwBAAccBQAB3QwJAAEdBgABHQEcAQAHHA8AAd0MBgAB3QwBHQEAAR0GHBcAAR0BAAEdBhwXAAHdDAEAAd0MAR0FHBoAAR0EHAEdGgAB3QwEHAHVDBsABBwB3QwbAAEdAxwcAAEdAxwcAAHdDAIcAR0dAAMdHQACHQHdDB0AAt0MggEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Lm.d)("gCgAARwfAAEcHwAB1QwfAAEdHwAB3Qz/BgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8FAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB3QzfBQABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAR0dAAEcAdUMAR0dAAEdAdUMAd0MHQABHQHdDB4AAd0M/wYAAhwBHQHdDBwAAhwB1QwdAAHVDAEdAd0MHQACHR4AAt0M/gYAAhwBHQHdDBwAARwBHQHVDB0AAh0B3QwdAAEdAd0MHgAB3Qz/BgABHAEdAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDP8EAAEcAdUMAt0MHAABHAHVDB4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/BAACHAEdAd0MHAABHAIdHQABHAEdAd0MHQABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MvwUAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAEdAd0MHgAB3QzfBgACHAEdAd0MHAABHAIdHQAB1QwBHQHdDB0AAdUMAd0MHgAB3Qz/BgACHAHdDB0AARwBHR4AAR0B1QweAAEdAd0MHgAB3Qz/BgABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M3wUAAhwB3QwdAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MnwUAARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3QzfBQABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8GAAEdHwAB1QwfAAHdDL8HAAEcAd0MHgAB1QwfAAEdHwAB3QyfBwABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAdUMHwAB3Qz/BQACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEdHwAB1QwfAAHdDJ8EAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3QyfAwADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDP8CAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAHVDB0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwB1QweAAEcAd0MHgABHB8AAR0fAAEdHwAB3QzfAgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQACHAHVDB0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwAB1QwfAAEdHwAB3QyfAgADHB0AAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHB8AAR0fAAEdHwAB3Qz/AQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Lm.d)("jigAAd0M/AcAAd0MAR0B1QwB3QwdAAEdAd0MHgAB3Qy8BwAB1QwBHAEdAhwBHRoAAd0MBB0B3QwbAAEdAd0MAh0cAAHdDAEAAt0MmgcAAR0FHAHdDBkAAh0BHAEdAdUMAR0aAAHdDAEdAdUMAx0bAAHdDAHVDAPdDBwAAd0M/AYAAR0B1QwFHAHdDBgAAd0MAh0DHAEdGgAB3QwBHQMcAR0bAAHdDAIcAR0B3QwcAAEcAh0dAAHVDAEdAd0MHQABHQHdDB4AAd0MnAYAAd0MAdUMBBwBHRoAAh0CHAEdAd0MGgAB3QwCHQEcAR0cAAHdDALVDAHdDB0AAd0MAR0fAAHdDNwGAAMdARwBHQHdDBoAAd0MAx0B1QwcAALdDAEdAd0MHgAB3QydBwAB3QwCHQHdDB0AAR0B3QweAAHdDLWfAQA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Lm.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("AQAB3QwBHQUcAgAB3QwBHQYcAwALHAIAAd0MBRwDAAEdBhwDAAscAwAFHAMAAd0MAR0FHAMAAdUMChwDAAUcBAABHQUcAwABHQocAwAFHAQAAd0MBRwDAAHdDAocAwAFHAUABBwBHQQAChwDAAUcBQAEHAEdBAAKHAMABBwBHQUABBwB3QwEAAEdAhwBHQYcAwAEHAEdBQAEHAUAAh0BHAHVDAYcAwAEHAHdDAUAAR0DHAUAAd0MAR0B1QwB3QwGHAMAAdUMAxwGAAHVDAEdAhwGAAHdDAEdAQAGHAMAAdUMAxwGAAHdDAEdARwBHQcAAd0MAQAGHAMAAd0MAR0BHAEdBwAB3QwCHQkABhwEAAEdARwBHQgAAR0B3QwJAAYcBAAB3QwBHQHdDAgAAd0MCgAGHAUAAdUMFAAGHAUAAd0MFAAGHBoABhwaAAIdBBwaAAEdAdUMBBwaAALdDAEdARwBHQEcHAADHQEcHAAB3QwBHQHdDAHVDB0AAd0MAQAB1QwfAAHdDOIBAAHdDAUcAd0MAQAB3QwB1QwGHAcAAR0GHAMABRwDAAIdBRwHAAHVDAYcAwAFHAMAAd0MAR0EHAEdBwAB3QwGHAMABRwEAAHdDAQcAR0IAAYcAwAFHAUAAdUMAxwB3QwIAAYcAwAEHAEdBQABHQMcCQAGHAMABBwB1QwFAAHdDAMcCQAGHAMABBwB3QwGAAMcCQABHQUcAwAEHAcAAxwJAAEdBRwDAAEdAxwHAAIcAR0JAAHdDAUcAwABHQIcAR0HAAHVDAIdCgAFHAMAAd0MAhwBHQcAAh0B3QwKAAUcBAABHAEdAd0MBwAC3QwLAAUcBAABHAEdFQAFHAQAARwB3QwVAAUcBAABHRYABRwEAAHVDBYAAdUMBBwEAAHdDBYAAR0BHAHVDAIcGwAB3QwCHQIcHAABHQHdDAIcHAAB3QwBAAEdARweAAHVDAEdHgAB3QwBHR8AAd0MggIAAd0MBRwB3QwBAALdDAMdAd0MCgAB3QwFHAMAAR0DHAEdBAADHQwABRwDAAEdAxwBHQQAA90MDAAFHAMAAd0MAxwB3QwTAAUcBAADHBQAAR0EHAQAAxwUAAHVDAQcBAADHBQAAd0MBBwEAAMcFQABHQMcBAACHAEdFQABHQMcBAACHAEdFQAB3QwDHQQAAhwB3QwWAAMdBAABHAEdFwAD3QwEAAIdHgABHQHdDB4AAd0MvgQAAt0MAR0B1QwBHQMAA90MFwAB3QwC1QweAALdDLjnAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Lm.d)("AxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AARwB1QweAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0M/wEAAhweAAIcHgACHB4AAhweAAIcHgABHAHVDB4AARwBHR4AARwB3QweAAEcHwAB1QwfAAHVDB8AAd0MnwUAARwfAAEdHwAB1QwfAAHdDJ/vAQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Lm.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Lm.d)("gIACAA==")
          }]),
          rockSnowLarge2: bm("rockSnowLarge2", {
            x: 36,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("BgACHAHVDAHdDBwAAR0BHAEdHQABHQHVDAHdDB0AAd0MAR0fAAH6Cf4GAAUcAR0GAATdDAcAAR0CHAYABRwB3QwRAAHdDAIcBgAFHBMAAhwGAAUcEwACHAYAAR0EHBMAAdUMARwGAAIdAhwBHRMAAdUMARwGAAHdDAHVDAIcAR0TAAHdDAEdBwAB3QwBHQEcAd0MFAAB1QwIAAHVDAEcFQAB3QwIAAHdDAEdHwAB1QwfAAHdDJwFAAEdBRwEAAccAd0MBAAB3QwDHAYAAR0FHAQAAR0GHAYAAxwGAAHdDAUcBAABHQYcBgADHAcABRwEAAHdDAUcAR0GAAMcBwAEHAEdBQADHAEdARwB1QwGAAHVDAIcBwAEHAEdBQABHQEcAh0BHAHdDAYAAdUMAhwHAAQcAd0MBQADHQHdDAEdBwAB3QwCHAcAAR0DHAYAAfoJAR0B3QwBAAEdCAACHAcAAR0DHAcAAd0MAgAB+gkIAAIcBwAB+gkBHQEcAR0TAAEdARwIAAMdEwAB1QwBHQgAAd0MAR0B3QwTAAHdDAEdCQAB3QwVAAHdDOYEAAHdDAUcAwAIHAHdDAQAAd0MAxwHAAUcAwAB1QwHHAYAAxwHAAUcAwABHQccBgADHAcABRwDAAHdDAccBgADHAcABRwEAAccBgADHAcABRwEAAccBgADHAcAAdUMAxwBHQQABhwBHQYAAR0CHAcAAR0DHAHVDAQAAR0DHAMdBgABHQIcBwAB3QwDHAHdDAQAAR0DHAIdAd0MBgAB3QwCHAgAAxwFAAHdDAMcAt0MCAACHAgAAdUMARwBHQYAAxwKAAEdARwIAAEdARwBHQYAAxwKAAEdARwIAAHdDAEdAd0MBgADHAoAAd0MAR0JAAHVDAcAAxwLAAEdCQAB+gkHAAMcCwAB3QwRAAMcCwAB3gwRAAMcCwAB3gwRAAIcAR0LAAHeDBEAARwCHR0AARwBHQH6CR0AAR0B3QweAAEdHwAB+gmvAgAB3QwFAAUcAwAIHAHdDAUAAxwHAAUcAwAIHAYAAxwHAAUcAwAIHAYAAxwHAAUcAwAHHAEdBgADHAcAAR0DHAEdAwAHHAEdBgABHQIcBwABHQMcAR0DAAHVDAUcAR0B3QwGAAEdAhwHAAHdDAMcAd0MAwABHQUcAR0HAAHdDAIcCAADHAQAAd0MBRwB3QwIAAIcCAADHAUABRwJAAIcCAABHQEcAR0FAAUcCQABHQEcCAACHQHVDAUABRwJAAIdCAAB3QwBHQHdDAUAAR0BHAEtAhwJAAHdDAEdCQAB3QwGAAEdARwBLQIcCgAB3QwQAAHdDAEcAS0CHBwAAxwBHRwAAxwBHRwAARwBHQHVDAHdDBwAAx0dAAHVDALdDB0AAd0MjgMAAR0BHAEdAd0MAwABHQMcAR0BAALdDAccAd0MBgABHQIcAdUMARwB1QwEAAHdDAMcAd0MAwAHHAcAAd0MAhwB3QwBHQHdDAUAAxwEAAccCAACHAEAAR0GAAMcBAAHHAgAAhwBAAH6CQYAAdUMARwBHQQABxwIAAEdARwIAAEdARwBHQQABxwIAAEdARwIAAHdDAEdAd0MBAABHQUcAR0IAAHdDAHVDAkAAR0FAAEdBRwBHQkAAR0JAAHdDAUAAd0MBRwB3QwJAAHdDBAABRwbAAUcGwAFHBsAAR0DHAHVDBsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAHVDAEcAdUMHQAC1QwBHR0AAd0MAR0B3QweAAHdDI0DAAUcAR0DAAHdDAEAAd0MAR0BHAEdBxwCAAH6CQEAAd0MBAAB+gkFHAHdDAYAAh0B1QwHHAoAAR0EHAcAAd0MAdUMAd0MBxwKAAEdBBwIAAHdDAEABxwKAAHdDAEcAR0BHAEdCgAHHAsAAh0BHAHVDAoAAR0FHAHVDAsAAR0B3QwBHQH6CQoAAR0FHAHVDAsAAd0MAQAB1QwLAAHdDAUcAd0MDQAB3QwMAAUcGwAFHBsABRwbAAHVDAMcAR0bAAEdAxwB1QwbAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAR0B+gkeAAHdDK0DAAEdBRwDAA0cAgAB3QwB1QwBHAEdBAABHQUcAwAFHAIdBRwBHQMAAdUMARwB1QwEAAH6CQUcAwAFHAIdBRwB1QwDAAHdDAEdAd0MBQAFHAMAAR0DHAEdAt0MBRwB3QwEAAEdBgABHQMcAR0DAAEdAxwBHQIABRwFAAHdDAYAAdUMAxwB1QwDAAHdDAMcAd0MAgAFHAwAAd0MAxwB3QwEAAMcAwAFHA0AAxwFAAMcAwAB1QwDHAEdDQADHAUAAxwDAAEdAxwBHQ0AAR0BHAEdBQADHAMAAd0MAxwB3QwNAAEdARwBHQUAAR0CHAQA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GgABHQUcGgAB3QwB1QwDHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAR0BHAEdHQADHR0AAd0MAdUMAd0MHgAB3QxyAAHdDAEdAd0MAwAB+gkMHAHdDAEAAfoJAd0MBAABHAUAAR0FAAEdCxwIAAEcBQAB3QwFAAEdCxwIAAEcCwAB3QwLHAgAARwMAAscCAABHAwAAR0JHAEdCAABHAwAAdUMCRwB1QwIAAEcDAAB3QwJHAHdDAgAARwNAAkcCQABHA0ACRwJAAEdDQAJHAkAAR0NAAkcCQAB3QwNAAkcFwAJHBcAAR0HHAHVDBcAAdUMBxwBHRcAAd0MBxwB3QwYAAccGQAHHBkABxwZAAccGQABHQUcAdUMGQAB1QwFHAHVDBkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAEdBBwbAAIdAxwbAAHdDAEdAdUMAhwbAAHeDAHdDAMdHQAB3QwCHRAABRwCAAHdDAwcAR0GAAEcBAAB1QwDHAEdAwAMHAEdBgABHAQAAdUMAxwBHQMACxwBHQHdDAYAARwEAAHdDAMcAd0MAwALHAEdBwABHAUAAxwEAAscAd0MBwABHAUAAR0BHAEdBAALHAgAARwFAAMdBAALHAgAARwFAAHdDAHVDAHdDAQACxwIAAEcBgAB3QwFAAEdCRwBHQgAARwMAAEdCRwBHQgAARwMAAHdDAkcAd0MCAABHQ0ACRwJAAEdDQAJHAkAAd0MDQAJHBcACRwXAAkcFwAJHBcAAR0HHAEdFwABHQccAR0XAAHdDAccAd0MGAAHHBkABxwZAAccGQAHHBkABxwZAAEdBhwZAAEdBhwZAAHdDAYcGgAGHBoABhwaAAEdAxwBHQEcGgAB1QwDHAEdAdUMDgAHHAEAAd0MDRwB3QwDAAH6CQHdDAEcAwABHQUcAR0CAA0cBgABHAMAAR0FHAEdAgAMHAHVDAYAARwDAAHdDAUcAd0MAgAMHAHVDAYAARwEAAUcAwALHAEdAd0MBgABHAQABRwDAAscAdUMBwABHAQABRwDAAscAd0MBwABHAQAAR0DHAHVDAMACxwIAAEcBAAB1QwDHAEdAwALHAgAARwEAAHdDAMcAd0MAwABHQkcAR0IAAEdBQADHAQAAR0JHAEdCAAB1QwFAAEdARwBHQQAAd0MCRwB3QwIAAHdDAUAAR0B1QwBHQUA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AR0EAAEdBRwQAAUcAR0EAAHdDAEdBBwQAAEdBBwB3QwFAAEdBBwQAAHVDAMcAR0GAAHdDAQcEAAB3QwDHAHVDAcABBwRAAMcAd0MBwAEHBEAAhwBHQgAAR0CHAEdEQADHQgAAR0CHAEdEQAB1QwBHQH6CQgAAd0MARwB1QwB3QwRAAHdDAH6CQoAAdUMAR0eAAEdAd0MHgAB3Qz7AgABHQccBQAB3QwB1QwB3QwGAAccAgABHAHdDAccBgAB3QwHAAHVDAUcAR0CAAEdAQAHHA4AAR0FHAEdAgABHQEABxwOAAHdDAUcAfoJAgAB3QwBAAccDwAFHAUABxwPAAUcBQAHHA8ABRwFAAccDwABHQQcBQAHHA8AAdUMBBwFAAHVDAUcAR0PAAHdDAQcBQABHQUcAR0QAAEdAxwFAAHdDAUcAd0MEAACHQHVDAEcBgAFHBEAAd0MAh0BHAYABRwSAALdDAHVDAYABRwUAAEdBgAB1QwEHBQAAd0MBgABHQQcGwAB3QwEHBwAAxwB1QwcAAMcAR0cAAMcAd0MHAAB1QwCHB0AAdUMAhwdAAHdDAEcAR0eAAIdHgABHQHdDB4AAd0MuwEA")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Lm.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Lm.d)("kYABAAHeDAHdDAH6CfsHAAHdDAIcAR0B3QwBHRsAAR0BHAEdAQAB3QwbAAEdARwB3QwBAAHeDBsAAfoJAR0CAAHeDBwAAR0CAAHeDBwAAd0MHwAB3gy9BgABHQEcAfoJARwB1QwBHRoAAd0MARwBLQEcAt0MGwAB1QwBLQEdHQABHQEtAR0dAAHdDAEtAd0MHgABLR8AAR0fAAHdDJ0GAAHdDAIcAdUMAd0MHAAB1QwBHAH6CQHeDBwAAR0BHB4AAd0MARwfAAHVDB8AAR0fAAH6Cb0GAAEcAd0MAR0B3QwcAAEdAQAB3QwdAAEdAQAB3gwdAAHdDB8AAd4MHwAB3gwfAAHeDLBeAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Lm.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("AR0HHA8ABRwB3QwDAAEdBxwPAAEdAxwBHQQAAd0MBxwPAAHVDAMcAR0FAAccDwAB+gkDHAHdDAUABxwQAAMcBgAHHBAAAR0CHAYABxwQAALVDAEcBgAHHBAAAd0MAR0BHAYABxwRAAHdDAEdBgABHQYcEgABHQYAAR0FHAEdEgAB3QwGAAHdDAUcAdUMGgAFHAHdDBoABRwbAAUcGwAFHBsABRwbAAEdBBwbAAEdAxwBHRsAAd0MAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAEdAhwdAAEdARwBHR0AAd0MARwBHR4AAR0B3QweAAEdAd4MHgAB3QwB3gwfAAHeDDoAAR0HHBgAAd0MBxwZAAccGQAHHBkABxwZAAccGQAHHBkABxwZAAccGQABHQUcAR0ZAAEdBRwB1QwZAAHdDAUcAd0MGgAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAR0DHAEdGwAB3QwDHAHdDBwAAxwdAAMcHQADHB0AAdUMARwBHR0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDJsBAAHdDAccGQAHHBkABxwZAAEdBRwBHRkAAR0FHAEdGQAB3QwFHAHdDBoABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAEdARwBHR0AAx0dAAHdDAHVDAHdDB4AAd0M/QIABRwB3QwaAAUcGwAFHBsAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAADHB0AAxwdAAMcHQADHB0AAdUMAhwdAAEdAhwdAAHdDAIcHgACHB4AAhweAAHVDAEdHgAB1QwBHR4AAt0M2uMBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Lm.d)("AhwBHQHdDBwAAhwB1QwdAAIcAd0MHQACHB4AAhweAAIdHgAC1QweAAHdDAH6CZ8GAALdDP33AQA=")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Lm.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Lm.d)("gIACAA==")
          }]),
          rockSnowLarge3: bm("rockSnowLarge3", {
            x: 38,
            y: 40,
            z: 33
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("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AR0ZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAh0DHBsAAh0DHBsAAt0MAR0BHAEdHQABHQHVDAEdHQAB3QwBHQHdDB4AAd0MjAEAAd0MChwBHQHVDAwcCAABHQHVDAEdBBwCHQHVDAIdDBwIAAMdAdUMARwEHQHVDALdDAwcCAAD3QwBHQHVDAIdA90MAgAMHAsAAd0MAR0C3QwFAAscAdUMDAAB3QwHAAEdChwBHRQAAdUMChwB3QwUAAHdDAocFgAKHBYACRwBHRYACRwBHRYACRwB3QwWAAHVDAgcFwABHQgcFwAB3QwIHBgACBwYAAccAdUMGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAdUMBBwB1QwaAAEdBBwB1QwaAAHdDAEdAxwB3QwbAAEdAxwcAAHdDAIcAdUMHQABHQEcAR0dAAEdAdUMAd0MHQAB3QwBHQ8AAR0HHAIdDBwKAAHVDAEdBhwCHQwcCgAB3QwBHQYcAt0MDBwLAAHdDAUcAR0CAAwcDAAEHAIdAgAMHAwAAhwBHQHVDAEdAd0MAgABHQscDAAEHQHdDAMAAR0KHAEdDAABHQHVDALdDAQAAd0MChwBHQwAAt0MBwAKHAHdDBUACRwBHRYACRwBHRYACRwB3QwWAAkcFwABHQgcFwABHQgcFwAB3QwIHBgACBwYAAgcGAAHHAEdGAAHHAHVDBgAAR0GHAHdDBgAAR0GHBkAAd0MBhwaAAYcGgAGHBoAAR0EHAEdGgABHQQcAR0aAAHdDAQcAd0MGwABHQMcHAABHQMcHAAB3QwCHAEdHQABHQEcAR0OAAEdBxwCHQwcCgAB3QwHHALdDAwcCwAHHAIADBwLAAccAgAMHAsAAR0FHAEdAgAMHAsAAR0EHAIdAgAB1QwLHAsAAd0MAdUMAR0BHAIdAd0MAgAB1QwKHAHVDAwABB0B3QwDAAHdDAocAR0MAALdDAEdAd0MBQAKHAHdDA4AAd0MBgAKHBYAChwWAAkcAR0WAAEdCBwBHRYAAR0IHAHdDBYAAd0MCBwYAAgcGAAIHBgACBwYAAgcGAABHQccGAABHQYcAR0YAAHdDAYcAdUMGQAGHAHdDBkAAR0FHBoAAR0EHAEdGgAB3QwEHAEdGwAEHAHdDBsAAR0DHBwAAR0DHBwAAd0MAR0BHAHVDB0AAR0BHAHVDB0AAd0MAR0B3QwNAAIdBxwCHQwcCQAB3QwBHQccAt0MDBwKAAHdDAccAgAMHAsABxwCAAEdCxwLAAEdBhwCAAHVDAscCwABHQUcAR0CAAHdDAscCwAB3QwB1QwDHALVDAMAChwBHQwAAh0CHAEdAd0MAwAKHAEdDAAB3QwBHQEcAR0B3QwEAAocAd0MDQAB3QwBHAEdBQAKHA8AARwB3QwFAAEdCBwBHQ8AAdUMBgABHQgcAR0PAAEdBgAB3QwIHAHdDA8AAd0MBwAIHBgACBwYAAHVDAccGAABHQccGAAB3QwHHBkABhwBHRkABhwB1QwZAAYcAd0MGQABHQUcGgAB1QwEHAEdGgAB3QwBHQMcAR0bAAEdAxwB3QwbAAHdDAMcHQABHQEcAR0dAAEdARwBHR0AAd0MAR0B3QweAAHVDB8AAd0MLQACHQgcAR0B1QwMHAgAAd0MAh0HHALdDAwcCQAB3QwBHQccAgAB1QwLHAoAAd0MBxwCAAEdCxwLAAccAgAB3QwKHAEdCwABHQUcAdUMAwAKHAEdCwABHQUcAR0DAAHVDAkcAd0MCwAB3QwB1QwDHAEdAd0MAwAB1QwJHA0AAR0DHAEdBAAB3QwJHA0AAd0MAxwB3QwFAAgcAdUMDgADHAYACBwBHQ4AAdUMARwBHQYAAR0HHAHdDA4AAh0B1QwGAAEdBxwPAAHdDAEdAd0MBgAB3QwHHBAAAd0MCAAHHBkABxwZAAEdBhwZAAEdBRwB1QwZAAHdDAUcAR0aAAUcAd0MGgAFHBsAAR0EHBsAAh0CHAEdGwAB3QwB1QwCHAEdHAAB3QwCHQHdDB0AAh0eAALdDKcBAAHVDA4cAh0LHAHVDAMAAd0MDhwC3QwLHAHdDAQABRwC1QwGHAHVDAIAAdUMChwFAAEdBBwBHQHVDAYcAR0CAAHVDAEdCRwFAAHVDAMcAR0C3QwGHAHdDAIAAd0MAdUMCRwFAAHdDAEdAhwB1QwCAAYcBAAB3QwJHAYAAdUMAR0B1QwB3QwCAAEdBBwBHQUACBwBHQYAAd0MAdUMAR0DAAEdBBwBHQUACBwBHQcAAt0MAwAB3QwBHQMcAd0MBQABHQccAd0MDQABHQMcBgAB1QwGHAEdDgAB3QwBHQEcAR0GAAHdDAYcAdUMDwAC1QwBHQcAAdUMBRwB3QwPAAHdDAEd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CxwB3QwMAAEdAxwBHQMACxwNAAHdDAEdARwB1QwB3QwDAAscDgAB1QwCHQQACxwOAAHdDAHVDAHdDAQACxwPAAHdDAUACxwVAAscFQABHQkcAR0VAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwAJHBcAAdUMCBwXAAEdCBwXAAHdDAgcGAAHHAEdGAAHHAEdGAAHHAHdDBgAAR0GHBkAAR0GHBkAAd0MBRwBHRoABRwBHRoAAR0EHAHdDBYADRwBAAccAx0GHAEdAQANHAEAAR0GHAPdDAYcAR0BAA0cAQAB1QwBHQQcAR0DAAYcAd0MAQANHAEAAd0MAdUMBBwB1QwDAAYcAgANHAIAAd0MBBwB3QwDAAYcAgANHAMABBwEAAEdBRwCAAEdCxwBHQMAAxwBHQQAAR0FHAIAAR0LHAEdAwADHAEdBAAB3QwFHAIAAd0MCxwB3QwDAAEdARwBHQHdDAUABRwDAAscBAADHQYAAR0DHAEdAwALHAQAAd0MAR0B3QwGAAHVDAMcAR0DAAscBQAB3QwHAAHdDAEdARwBHQHdDAMACxwOAAHVDAIdBAALHA4AAd0MAR0B3QwEAAscDwAB3QwFAAEdCRwB1QwVAAEdCRwBHRUAAd0MCRwB3QwWAAkcFwABHQgcFwABHQccAdUMFwAB3QwHHAEdGAABHQYcAd0MGAACHQUcGQAB3QwBHQUcGgAB3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwXAA0cAQAHHAMdBhwBHQEADBwB1QwBAAEdBhwD3QwGHAHdDAEADBwBHQEAAR0GHAMABhwCAAEdCxwB3QwBAAHdDAUcAR0DAAYcAgABHQscAwAFHAEdAwABHQUcAgAB3QwLHAMABRwB3QwDAAEdBRwDAAscAwAFHAQAAd0MBRwDAAscAwAFHAUABRwDAAscAwABHQIcAh0FAAEdAxwB1QwDAAscAwABHQIcAdUMAR0FAAEdAxwB1QwDAAscAwAB3QwBHQHVDALdDAUAAd0MAR0BHAHVDAHdDAMAChwBHQQAAR0B1QwIAAMdBAAKHAEdBAAC3QwIAAHdDAEdAd0MBAAB1QwJHAHdDA8AAd0MBQABHQkcFgAB3QwJHBcACRwXAAkcFwABHQccAR0XAAHVDAccAdUMFwAB3QwHHAHdDBgABhwBHRkAAx0DHAEdGQADHQMcAd0MGQAD3QwDHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAR0BHB4AAh0YAAEdCxwDHQYcAR0B3QwBAAYcAgAB3QwLHALdDAEdBhwB3QwBAAHdDAYcAwALHAIAAd0MBhwDAAEdBRwDAAscAwAGHAMAAdUMBRwDAAscAwAFHAEdAwAB3QwFHAMAAR0KHAMABRwBHQQABBwBHQMAAR0KHAMABRwB3QwEAAEdAxwBHQMAAd0MChwDAAQcAR0FAAEdAxwB3QwEAAocAwAEHAEdBQAB3QwBHQEcAdUMBQAJHAEdAwABHQIcAR0B3QwGAAMdBQAJHAHVDAMAAR0B1QwBHAHVDAcAAd0MAR0B3QwFAAkcAd0MAwAB3QwBHQEcAd0MCAAB3QwGAAgcAR0FAAHdDAHVDBAACBwB1QwGAAEdEAAIHAHdDAYAAd0MEAAIHBgAAdUMBxwYAAEdBxwYAAHdDAYcAR0ZAAEdBRwB1QwZAAMdAxwB3QwZAAHdDAIdAhwBHRsAAt0MAhwBHR0AAdUMAR0B3QwdAAIdHgAC3QzZAQALHAEAAd0MAR0HHAMABBwEAAEdCRwBHQIAAd0MBxwDAAQcBAABHQkcAR0DAAEdBhwDAAEdAxwEAAHdDAkcAd0MAwABHQQcAR0BHAMAAR0DHAUACRwEAAHdDAQcAR0B3QwDAAIdARwBHQUACRwFAAQcAd0MBAAEHQUACRwFAAQcBQABHQHdDAHVDAHdDAUAAR0IHAUAAxwBHQUAAd0MAQAB3QwGAAEdCBwFAAIcAh0OAAHdDAgcBQACHAHVDAHdDA8ABxwBHQUAAhwB3QwQAAccAdUMBQABHAEdEQAB1QwFHAEdAd0MBQABHAEdEQABHQUcAR0GAAEdAd0MEQAB3QwFHAHdDAYAAR0TAAUcBwAB3QwTAAUcGwAFHBsAAh0CHAEdGwACHQIcAR0bAALdDAIcAd0MHQABHQEcHgAB1QwBHR4AAd0MAdUMHwAB3Qz6AQAB1QwIHAMAAd0MAR0JHAEAAx0FAAEdCBwEAAEdCRwBAAPdDAUAAd0MCBwEAAHdDAHVDAIcAR0B3QwEHAoABxwBHQUAAR0CHAHdDAEABBwKAAccAdUMBQAB3QwCHAIABBwKAAccAd0MBgACHAIABBwKAAccBwACHAIABBwKAAccBwAB1QwBHQIABBwKAAccBwAB1QwBHQIABBwKAAEdBRwBHQcAAt0MAgAEHAoAAR0FHAEdCwABHQMcCgAB3QwCHQMcAd0MCwABHQMcCwAB1QwBHQMcDAAB3QwDHAsAAt0MAhwBHQ0AAxwNAAIcAdUMDQADHA0AARwBHQHdDA0AAxwNAAIdDgADHA0AAR0B3QwOAAMcDQAB3QwPAAMcHQACHAEdHQABHQEcAR0dAALVDAHdDB0AAd0MAR0fAAHdDIgCAA==")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Lm.d)("gHAAARwfAAHVDB8AAR0fAAHdDJ8HAAEcHwABHB8AAdUMHwABHR8AAd0M/wYAARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wYAARwfAAEcHwABHR8AAdUMHwAB3Qz/BgABHR8AAR0fAAHdDL9vAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Lm.d)("mngAAd0M/gcAAh0B3QwdAAHdDAEdHwAB3Qy/BwAB1QwfAAHdDMo3AAMcAd0MHAABHQEcAR0dAAHVDAIdHQAB3QwBHQHdDB4AAd0M/QYAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAABHQEcAR0dAAIdAdUMHQAB3QwBHQHdDB4AAd0MvQYAAR0EHBsAAd0MAxwBHRwAAxwBHRwAAxwB3QwcAAHVDAEcAR0dAAMdHQAB3QwBHQHdDB4AAd0MngYAAxwB1QwcAAEdAhwBHRwAAR0CHAHdDBwAAd0MARwBHR4AAh0eAAEdAd0MHgAB3Qy/BgAB3QwB1QwfAAHdDNgfAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Lm.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("AwABHQUcAR0EAAHdDAIdAdUMAx0EHAoAAd0MBRwB3QwFAALdDAQdBBwLAAHVDAQcCAAE3QwEHAsAAR0DHAHVDAwABBwLAAHdDAQdDAAEHAwAAdUMAh0B3QwMAAQcDAAD3QwNAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwB1QwdAAHVDAEcAd0MHQACHR4AAd0MAR0fAAHdDLYBAAHdDAUcAR0EHBYABRwB1QwEHBYAAR0DHAEdAd0MBBwWAAEdAxwBHQEABBwWAAHdDAMcAd0MAQAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAxwCAAQcFwADHAIABBwXAAMcAgAEHBcAAhwBHQIAAR0DHBcAAR0BHAHVDAIAAR0DHBcAAdUMARwB3QwCAAHdDAMcFwAB3QwBHQQAAxwYAAEdBAADHBgAAd0MBAADHB0AAhwB1QwdAAIcAR0dAAHVDAEcAd0MHQABHQEcHgAB3QwBHB8AAR0fAAEdHwAB3Qz2AQABHQUcAR0EHBUAAd0MBRwB3QwEHBYABRwBAAQcFgAFHAEAAR0DHBYABRwBAAEdAxwWAAUcAQAB3QwDHBYABRwCAAMcFgAFHAIAAxwWAAUcAgACHAEdFgAEHAHVDAIAAhwBHRYABBwBHQIAARwBHQHdDBYABBwB3QwCAAIdFwAEHAMAAR0B3QwXAAQcAwAB3QwYAAEdAxwcAAHVDAMcHAAB3QwDHB0AAxwdAAMcHQADHB0AAR0CHB0AAR0BHAEdHQAB3QwBHAEdHgABHQHdDB4AAR0fAAHdDNsBAAHdDAEdBRwEHQEcFQAB3QwFHATdDBcABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwAEHBwABBwcAAQcHAAEHBwABBwcAAEdAxwcAAEdAxwcAAHdDAMcHQADHB0AAxwdAAMcHQADHB0AAR0BHAHVDB0AAR0BHAEdHQAB3QwBHQHdDB4AAR0fAAHdDHsAAd0MAR0FHAMdAd0MFgAB3QwFHAPdDBgABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsABBwcAAQcHAAEHBwABBwcAAQcHAAB1QwDHBwAAR0DHBwAAd0MAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHQABHQEcAdUMHQAB3QwBHAEdHgAB1QwB3QweAAEdHwAB3QybAQAC3QwFHAHVDAHdDBkABRwB3QwaAAEdAxwB1QwbAAEdAxwBHRsAAd0MAxwB3QwcAAMcHQADHB0AAxwdAAMcHQADHB0AAhwBHR0AAR0BHAHVDB0AAR0B1QwB3QwdAAHdDAEdHwAB3Qyu1AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Lm.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Lm.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Lm.d)("gIACAA==")
          }])
        };

        function km(mm, Hm, Um) {
          const dm = new Pm.d;
          for (const Am of Um) {
            const mm = dm.get(Am.chunkX, Am.chunkY, Am.chunkZ);
            if (!(0, xm.L)(mm)) throw new Error(`Duplicate chunk at ${Am.chunkX}, ${Am.chunkY}, ${Am.chunkZ}`);
            dm.set(Am.chunkX, Am.chunkY, Am.chunkZ, Am.rle)
          }
          return new Bm.b(mm, {
            x: 0,
            y: 0,
            z: 0
          }, Hm, dm)
        }
        const Rm = {
          ruinSnowLarge1: km("ruinSnowLarge1", {
            x: 37,
            y: 40,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Lm.d)("gBAAAd0M/wcAAR0B3QweAAEdHwAB+gm/BwABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAdUMAd0MHAACHAEdHQAB1QwBHQHdDB0AAh0eAALdDP4GAAMcAR0cAAIcAh0cAAIcAR0B3QwcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0M/wQAASIfAAEiHwABIh8AASIfAAEiHwABIh8ABBwBHRsABBwB3QwbAAMcAR0cAAIcAh0cAAIcAR0B+gkcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0MnwQAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIeAAQcAR0bAAQcAdUMGwAEHAHdDBsAAxwBHRwAAhwCHRwAAhwB1QwB3QwcAAEcAR0B3QwdAAIdHgABHQHdDB4AAd0MvwMAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4ABRwB3QwaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAhwCHRwAAhwBHQHVDBwAAtUMAt0MHAACHR4AAt0M/gIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAyIeAAIiHgACIh4AASIB3QweAAEiHgAFHAEdGgAFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAAEHRwAAR0B1QwBHQHdDBwAA90M/QIAASIfAAIiHgACIh4AAiIeAAMiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAGHBoABhwaAAUcAR0aAAUcAR0aAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAABHAMdHAABHAEdAdUMAd0MHAAB1QwC3QwdAAEdHwAB3QyfAQABIh8AASIfAAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIfAAEiHwABIh8AASIeAAIiHQAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAEHAEdAd0MGgAEHAEdGwADHAEdAd0MGwADHAEdHAABHAHVDAEdAd0MHAABHAIdHQABHQLdDB0AAR0fAAHdDH8AASIfAAIiHgACIh4AAiIeAAIiHgADIh4AAiIeAAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAEHAHVDAH6CRoABBwBHRsAAxwBHQHdDBsAAhwC1QwcAAEcAh0B3QwcAAIdAd0MHQABHQHdDB4AAd0MfwABIh8AAiIeAAIiHgACIh4AAyIdAAHdDAIiHgACIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwB1QwaAAUcAfoJGgAEHAEdGwADHAIdGwADHAEdAfoJGwACHAEdAd0MHAABHAIdHQABHAHVDAHdDB0AAR0B3QweAAEdHwAB3QxfAAIiHgADIh0AAyIdAAMiHQAB3QwCIh4AAd0MAiIeAAIiHgACIh4AAiIeAAIiHgACIh8AASIfAAHdDDwABhwaAAYcGgAGHBoABhwaAAUcAR0aAAUcAdUMGgAFHAHdDBoABBwBHRsABBwBHRsAAxwBHQH6CRsAAxwBHRwAAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AAh0eAAHVDAHdDB4AAd0MPwACIh4AAyIdAAMiHQADIh0AAd0MAyIdAAHdDAIiHgACIh4AAd0MASIfAAEiHwABIh8AAd0MfAAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAACHAHVDAHdDBwAAhwBHR0AASIBHAHdDB0AASIBHB4AAiIeAAIiHgADIh0AAyIdAAEiAd0MAiIcAALdDAIiHgACIh4AAiIeAAHdDAEiHwABIh8AASIfAAHdDJwBAAYcGgAGHBoABhwaAAYcGgAFHAEdGgAFHAEdGgAFHAHdDBoABRwbAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAASIBHAHVDAHdDBwAAiIBHR0AAiIB3QwdAAIiHgACIh4AAyIdAAQiHAAEIhwAAt0MAiIeAAIiHgAB3QwBIh8AASIfAAEiHwABIh8AAd0MnAEABhwaAAYcGgAGHBoABhwaAAUcAdUMGgAFHAEdGgAFHAHdDBoABBwBHRsABBwBHRsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAABIgEcAR0dAAIiAR0dAAIiAd0MHQABHAEiHgABHAIiHQABHAIiHQABHQMiHAABHQMiHAAB3QwDIh0AAt0MASIfAAEiHwABIh8AASIfAAIiHgAC3QybAQAGHBoABhwaAAYcGgAGHBoABRwBHRoABRwBHRoABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAH6CRwAAhwBHR0AASIBHAHVDB0AAiIB3QwdAAIiHgADIh0AAyIdAAMiHQAEIhwAAd0MAyIdAALdDAEiHwABIh8AASIfAAEiHwACIh4AAiIeAAEiAd0MHgAB3QxcAAYcGgAGHBoABRwBHRoABRwBHRoABRwB+gkaAAUcGwAEHAEdGwAEHAEdGwAEHAHdDBsAAxwBHRwAAxwBHRwAAxwB3QwcAAIcAR0dAAIcAR0dAAEiARwB3QwdAAIiHgACIh4AAiIeAAMiHQADIh0AAyIdAAQiHAAC3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AASIB3QweAAHdDDwABhwaAAUcAR0aAAUcAR0aAAUcAd0MGgAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAADHAEdHAADHAHVDBwAAxwB3QwcAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAEiARweAAIiHgACIh4AAiIeAAMiHQADIh0ABCIcAAHdDAMiHQAB3QwCIh4AAiIeAAHdDAEiHwABIh8AASIfAAIiHgACIh4AAiIeAAEiAd0MGwAFHAEdGgAFHAHVDBoABRwB3QwaAAQcAdUMGwAEHAHVDBsABBwB3QwbAAMcAR0cAAMcAR0cAAMcAd0MHAADHB0AAxwdAAIcAR0dAAIcAR0dAAEcAR0B+gkdAAEcAR0eAAEcAd0MHgABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQAEIhwABCIdAAMiHgACIh4AAiIfAAEiHwABIh8AAiIeAAEiAd0MHgABIhwABRwBHRoABRwB1QwaAAQcAR0B+gkaAAQcAR0bAAQcAd0MGwADHAEdHAADHAEdHAADHAHdDBwAAxwdAAIcAR0dAAIcAR0dAAIcAd0MHQACHB4AARwBHR4AARwBHR4AARwB3QweAAEiHwABIh8AAiIeAAIiHgADIh0AAyIdAAMiHQADIh0AASIBAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIhwABRwB3QwaAAQcAdUMGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAR0cAAMcAd0MHAACHAHVDB0AAhwB1QwdAAIcAd0MHQACHB4AAhweAAEcAR0eAAEcAR0eAAHVDAHdDB4AAR0fAAHdDD8AASIfAAEiHwACIh4AAyIdAAMiHQADIh0AAyIeAAIiHwACIh4AAiIeAAIiHgACIh4AAiIeAAIiHAAEHAEdGwAEHAEdGwAEHAHdDBsAAxwB1QwcAAMcAdUMHAADHAHdDBwAAhwB1QwdAAIcAR0dAAIcAfoJHQABHAHVDB4AARwBHR4AARwB3QweAAEcHwABHR8AAdUMHwAB3Qx/AAEiHwABIh8AAiIeAAIiHgADIh4AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHQAEHAEdGwAEHAH6CRsAAxwB1QwcAAMcAR0cAAIcAR0B3QwcAAIcAR0dAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0M3wEAASIfAAEiHwACIh4AAiIeAAIiHgACIh4AAiIfAAEiHwACIh4AAiIeAAIiHQADIh0ABBwBHRsAAxwBHQHdDBsAAhwCHRwAAhwB1QwB3QwcAAIcAd0MHQABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAASIfAAEiHwABIh8AAiIeAAIiHgACIh4AAiIeAAIiHgACIh4AAiIeAAIiHgADHAEdHAACHAIdHAACHAEdAd0MHAABHAEdAd0MHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDL8DAAEiHwABIh8AASIfAAEiHwABIh8AASIfAAEiHwABIh8AAhwBHQHdDBwAAhwBHR0AARwBHQHdDB0AARwBHR4AARwB3QweAAEdHwABHR8AAd0MnwYAAhwB3QwdAAEcAR0eAAEcAR0eAAEdAd0MHgAB1QwfAAHdDN8GAAEcAd0MHgAB1QwfAAEdHwAB+gmfBwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Lm.d)("DgAC3QwJIgLdDBUACd0M0wcAAd0MDyIB3QwQAA8iEQAC3QwLIgLdDBMAC90MoAcABCIPABAiAd0MDwAPIgHdDBAAA90MCSID3QwUAAciAt0MFwAH3QzRBgACIhIAAyIJAAHdDAIiEAADIgHdDAoAAd0MAyILAAUiAd0MDAAB3QwRIgHdDA4AAt0MBiID3QwEIgLdDBEADd0MzQYAAd0MAiITAAIiCQADIhEAAyIJAAHdDAMiDwADIgHdDAoAAd0MBiICAAsiAd0MDAAC3QwBIgPdDAIiB90MAiIC3QwPAAXdDAEiCd0MEwAL3QyuBgACIhUAAiIHAAMiEwADIgcAAd0MAyIRAAMiAd0MCAAB3QwHIgcAByIB3QwKAAHdDAIiBN0MByIF3QwBIgHdDAwAB90MASIL3QwPAA/dDKsGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAHdDAYiCwAGIgHdDAgAAd0MAyIC3QwLIgTdDAEiAd0MCgAC3QwBIgXdDAEiDN0MDQAR3QwVAAXdDI8GAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwCIhUAAiIHAAQiEAAFIgcAAd0MByIJAAMiAt0MAiIB3QwIAALdDAIiA90MCSIH3QwLABPdDBEAC90MjAYAAiIeAAHdDAIiFwABIgYAAyIVAAIiBgAB3QwDIhIABCIHAAHdDAYiCwADIgHdDAIiAd0MCAAB3QwCIgPdDAsiBN0MASIB3QwKABXdDA8ADd0MiwYAAiIeAAIiHgAB3QwCIhcAASIGAAUiEgADIgYAAd0MASID3QwBIg8ABSIHAAXdDAMiCQADIgLdDAEiAt0MCQAG3QwJIgbdDA4AD90MiQYAAiIeAAHdDAIiHgADIhcAASIFAAHdDAQiEwADIgYABN0MAiIPAAIiAt0MASIHAAXdDAIiCwACIgXdDAgABt0MCyIG3QwMABHdDIgGAAIiHgADIh0AAd0MAiIeAAQiFQACIgUAAd0MASIC3QwCIhEAAiIC3QwGAAXdDAIiDQACIgTdDAcABt0MBCIFAAQiBt0MCwAG3QwFAAbdDIcGAAMiHQAB3QwCIh4AAyIdAAHdDAQiFQACIgUAAd0MASIC3QwBIhMAASIC3QwGAATdDAIiDwACIgPdDAcABd0MBCIHAAQiBd0MCAAI3QwHAAXdDIcGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGAABIgUAAd0MBCITAAIiAd0MBgAE3QwCIg8AAiID3QwHAAXdDAMiCQADIgXdDAgAB90MCQAF3QyGBgACIh4AAiIeAAHdDAIiHgADIhgAASIEAAHdDAUiEwADIgUAAd0MAyIB3QwCIg8AAiID3QwGAALdDAEiA90MAiILAAIiBd0MCAAG3QwLAAXdDIUGAAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAIiHgACIh4AAyIdAAHdDAMiGAABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAyILAAMiBN0MBwAH3QwLAAXdDIQGAAHdDAEiHwACIh4AAyIdAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAyIWAAEiAd0MBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAIiHgAB3QwCIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIQGAAHdDAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MAiIXAAIiBQAB3QwFIhEAAiIC3QwGAAHdDAIiAt0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAEiHwACIh4AAiIeAAHdDAIiGQABIgQAAd0MBCIVAAIiBQAB3QwCIgHdDAIiEQACIgLdDAYABd0MAiINAAIiBN0MBwAG3QwNAATdDIUGAAIiHgACIh4AAyIdAAHdDAIiGQABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAIiEQACIgLdDAYABd0MAyILAAMiBN0MBwAH3QwLAAXdDIUGAAIiHgACIh4AAd0MAiIeAAMiGAABIgQAAd0MBCIVAAEiAd0MBQAB3QwBIgLdDAMiDwADIgLdDAYABt0MAiILAAIiBd0MBwAH3QwLAAXdDIUGAAIiHgAB3QwCIh4AAiIeAAMiGAABIgQAAd0MBSITAAIiAd0MBQAB3QwBIgPdDAIiDwACIgPdDAYABt0MAyIJAAMiBd0MCgAF3QwJAAXdDIcGAAIiHgACIh4AAyIdAAHdDAMiFgACIgUAAd0MBSIRAAIiAt0MBgAB3QwBIgPdDAIiDQACIgTdDAcABt0MDSIG3QwKABPdDIcGAAHdDAIiHgACIh4AAyIXAAEiBQAB3QwCIhUAAyIGAAHdDAUiDwACIgLdDAEiBwAB3QwBIgPdDAMiCQADIgXdDAgAB90MCSIH3QwMABHdDIkGAAMiFwABIgUAAyIXAAEiBQAB3QwDIhUAAiIGAAHdDAIiEwAEIgcAByIMAAIiA90MASIHAAHdDAEiBd0MDCIG3QwIABfdDKcGAAMiFQACIgYAAd0MAiIVAAIiBwADIhMAAyIHAAQiDwAGIgcAAd0MCyICAAUiBt0MCAAB3QwBIgndDAIiA90MAiIF3QwKABXdDKkGAAMiEwADIgcABCIRAAQiBwAB3QwEIg8ABCIB3QwIAAoiAwAKIgkAAt0MAiIF3QwKIgTdDAsAAd0MASIF3QwJIgPdDA4AEd0MrAYABiILAAYiCQAB3QwIIgUACCIB3QwKABUiCwAB3QwTIgHdDAwAAt0MASID3QwLIgLdDA8AD90M0AYAESIB3QwOABEiDwAC3QwNIgLdDBEAAd0MCyIB3QwUAAvdDOcGAA==")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Lm.d)("gDAAASIfAAHdDN8HAAEiAd0MHgABIh8AAd0MvwcAAiIeAAEiAd0MHgABIh8AAd0MnwcAAiIeAAIiHgABIgHdDB4AASIfAAHdDIAHAAIiHQACIgHdDB0AAiIeAAEiAd0MHgAB3QyABwACIh0AAyIdAAIiAd0MHQACIh4AASIB3QweAAHdDOAGAAIiAd0MHQACIh0AAyIdAAIiAd0MHQABIgHdDB4AAd0M4QYAASIB3QwdAAIiHgACIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh8AASIeAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzhBgABIh4AAiIdAAMiHQACIgHdDB0AAt0MHgAB3QyABwACIh0AAyIdAAHdDAEiAd0MHQAC3QweAAHdDIAHAAIiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAASIfAAEiHQADIh0AAd0MASIB3QwdAALdDB4AAd0M4QYAAiIeAAEiAd0MHAADIh0AA90MHQAC3QweAAHdDOEGAAIiHgACIhwAAyIB3QwcAAPdDB0AAt0MHgAB3QzCBgABIh4AAiIeAAIiHAADIgHdDBwAA90MHQAC3QweAAHdDMEGAAIiHgACIh0AAyIcAAMiAd0MHAAB3QwBIgHdDB0AAt0MHgAB3QzBBgACIh4AAiIdAAIiAd0MHAADIh0AAiIB3QwdAAEiAd0MHgAB3QzBBgACIh0AAiIB3QwdAAIiHQADIh0AAiIB3QwdAAEiAd0MHgAB3QzABgACIh4AAiIdAAMiHQACIgHdDB0AASIB3QweAAHdDN8GAAIiAd0MHQACIh4AAiIeAAEiAd0MHgAB3Qz/BgACIh4AAiIeAAEiAd0MHgAB3QyfBwABIh8AAd0M3x8A")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("BwACHRYcAR0HAAHdDAEdFRwCHQgAAd0MFRwB1QwB3QwJAAEdExwBHQHdDAoAAdUMAR0B1QwRHAHVDAsAAd0MAx0PHAEdAd0MDAAC3QwBHQHVDA0cAh0PAAHdDAIdCxwBHQHVDAHdDBAAAd0MAdUMChwBHQHVDAHdDBIAAd0MAh0GHAMdAfoJFAADHQHVDAMcAh0B1QwB+gkVAALdDAMdAhwBHQLdDBgAAt0MAx0B3QwcAAHdDAIdHgAC3QyaAQAHIhYADSITAA4iEgAPIhEAAyIB3QwBAAPdDAciEQABIgLdDAUAAd0MByIQAAHdDAkAAd0MBSIZAAciFwAIIgHdDBYACSIWAAoiFAAMIhEADiIB3QwLAAH6CQEdFRwB1QwB3QwIAAHdDAEdExwCHQoAAR0B1QwBHRAcAdUMAR0B3QwKAAHdDAHVDAIdDxwBHQHdDAwAAt0MAh0NHAEdAfoJDwAB+gkCHQkcBB0RAAHdDAIdAdUMBxwCHQHVDAHdDBIAAd0MAx0FHAEdA90MFAAC3QwFHQHVDAEdGQAB3QwEHQHVDAHdDBoABd0MugIABSIaAAciGQAJIhcACiIWAAPdDAciGQAB3QwGIhoAAd0MBSIaAAUiAd0MGQAEIgLdDBoABCIcAAMiAd0MHAAB3QwBIgHdDBMAAh0RHAIdAfoJCgAC3QwCHQ4cAdUMAR0B3QwNAAEdAdUMAh0KHAMdAd0MDgAC3QwC1QwBHQgcAx0B3QwRAALdDAIdBhwBHQHVDALdDBQAAd0MAdUMBRwCHQHdDBcAAd0MAx0BHAHVDAEdAd0MGQABHQHVDAIdAdUMAd0MGgAB+gkC3QwB1QwB3QweAAHdDNYFAALVDAIdCxwCHQ8AA90MAh0IHAMdAd0MEgAB3QwCHQUcBB0B3QwUAAHdDAIdAdUMAhwDHQLdDBYAAd0MBR0C3QwZAALdDAIdAd0MHQAC3Qy4BgAB3QwDHQHVDAMcBB0B3QwUAAH6CQHdDAgdAd0MFwAC3QwDHQPdDBoAAvoJAd0Mi98BAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Lm.d)("Ad0M/wcAAfoJ//cBAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Lm.d)("DQANIgHdDBIAAd0MCyIB3QwUAAsiFQAL3QybBwAB3Qzr9wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Lm.d)("gIACAA==")
          }]),
          ruinSnowLarge2: km("ruinSnowLarge2", {
            x: 37,
            y: 40,
            z: 36
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Lm.d)("gEgAARwfAAHVDB8AAR0fAAHdDJ8HAAIcHgACHB4AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BAACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAHVDB8AAd0M3wMAAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAH6CR4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8DAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDN8DAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AARwfAAEcHwABHR8AAR0fAAHdDL8EAAIcHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQABHB8AAR0fAAEdHwAB+gmfBwAB+gn/BwABHAEdAfoJHQABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDJ8GAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDP8DAAQcHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAIcAdUMHQACHAEdHQACHAHdDB0AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHR8AAR0fAAHdDN8CAAQcHAAEHBwABBwcAAQcHAAEHBwAAxwBHRwAAxwBHRwAAxwB3QwcAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAEcAdUMHgABHAEdHgABHAHdDB4AARwfAAEdHwAB1QwfAAHdDL8CAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAMcAR0cAAMcAR0cAAMcAfoJHAADHB0AAxwdAAMcHQADHB0AAhwBHR0AAhwBHR0AAhwB3QwdAAIcHgABHAHVDB4AARwB1QweAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEdHwABHR8AAd0MPwAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAIcAR0dAAIcAdUMHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAEcAR0eAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAHVDB8AAR0fAAHdDD8ABBwcAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQADHB0AAxwdAAMcHQACHAEdHQACHAEdHQACHAH6CR0AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEcHwABHB8AAR0fAAEdHwAB3QxfAAQcHAAEHBwABBwcAAQcHAADHAEdHAADHAEdHAADHAHdDBwAAxwdAAMcHQACHAEdHQACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgAB1QwB3QweAAEdHwAB3Qz/AQADHAEdHAADHAEdHAACHAEdAd0MHAACHAEdHQACHAHdDB0AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AAhweAAIcHgABHAEdHgABHAEdHgABHAHdDB4AARwfAAEdHwABHR8AAd0MvwIAAhwBHQH6CRwAAhwBHR0AARwB1QwB3QwdAAEcAR0eAAEcAd0MHgABHB8AARwfAAEcHwABHB8AARwfAAEcHwABHB8AARwfAAEcHwAB1QwfAAEdHwAB3Qz/AwABHAEdAfoJHQABHAHdDB4AAR0fAAEdHwAB3Qz/FgA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Lm.d)("hBAAAR0fAAHVDB8AAd0MvgcAAR0BHAEdHQAB+gkBHAEdHgABHQHdDB4AAR0fAAH6Cf8GAAHdDIQwAAYiAd0MGQAC3QwEIhwABN0MtwcABiIDAAEiAt0MFAAC3QwHIgHdDBgAAt0MBSIbAAXdDJYHAAMiCQAC3QwSAAUiGwAB3QwKIhYAAt0MCCIYAAjdDPMGAAQiCwACIg8AAd0MBCIKAALdDBAACCIYAALdDAoiFgAC3QwIIhgACN0M0gYAAd0MAyINAAEiAd0MDgAEIgEtCwAB3QwPAAkiFwAC3QwMIhQAAt0MCSIB3QwWAAndDNIGAAMiDgACIg0ABCICAAEtCgABIgHdDA0AAd0MBiIBLQkAAd0MDwAB3QwJIgQAASISAALdDAwiFAAC3QwHIgPdDBYAB90MswYAAiIPAAIiDQADIg4AASIB3QwNAAHdDAUiAS0KAAHdDA8AAd0MBiIaAALdDAwiFAAC3QwJIgHdDBYACd0MsQYAASIRAAEiAd0MDAACIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAEiAd0MEAAC3QwNIhMAAd0MCiIC3QwUAArdDLAGAAHdDAEiEQABIgHdDAwAAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCQACIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QyvBgAB3QwBIhEAASIB3QwMAAIiDwACIg0AAd0MBCIMAAEiAd0MDgAB3QwFIgkAAiIQAALdDA0iAd0MEgAB3QwLIgHdDBQAC90MrwYAAiIRAAEiAd0MCwAB3QwCIg8AAiINAAHdDAQiDAABIgHdDA4AAd0MBSIJAAIiEAAC3QwNIgHdDBIAAd0MCyIB3QwUAAvdDK8GAAIiEQABIgHdDAsAAd0MAiIPAAIiDQAB3QwEIgwAASIB3QwOAAHdDAUiCAADIhAAAt0MDSIB3QwSAAHdDAsiAd0MFAAL3QywBgACIg8AAiIJAAHdDAMAAiIPAAIiDQAB3QwEIgsAAiIB3QwOAAHdDAUiBQAGIhAAAt0MDSIB3QwSAAHdDAoiAt0MFAAK3QyxBgACIg8AAiIHAAHdDAMdAgAB3QwCIg4AASIB3QwIAAMdAwAEIgsAAiIJAAH6CQLdDAMAAd0MByIBAAciAd0MEAAC3QwNIhMABN0MByIC3QwXAAfdDLEGAAHdDAIiDgABIgHdDAcAAd0MAhwB3QwDAAIiDQACIgkAAR0BHAQAAd0MAyIJAAQiCQACHQUAAt0MDSIB3QwJAAHdDAHVDAcAAd0MCyIB3QwLAAHdDAgAC90M0QYAAd0MASIB3QwMAAIiCQAB1QwBHQUAAd0MDQACIgkAAR0B3QwRAAMiAd0MCQAB3QwLAAkiAd0MFgAC3QwGIgHdDBkABt0M1AYAAt0MCgACIh0AAyIXAAgiAd0MFwAHIgHdDBgAB90M9gYAAt0MAyIDAAQiFgAC3QwHIgHdDBgABiIB3QwZAAbdDJgHAAgiGAAC3QwFIgHdDBoABd0MsB8A")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Lm.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("BQABHQccAd0MAfoJAQALHAHdDAkAAd0MBxwDAAHVDAkcAR0LAAccAwABHQkcAdUMCwAHHAMAAd0MCRwB3QwLAAccBAAJHAwABxwEAAgcAR0MAAccBAAIHAHVDAwABxwEAAgcAd0MDAAHHAQAAR0HHA0ABxwEAAHVDAccDQAB1QwGHAQAAd0MBxwNAAEdBRwBHQUABxwNAAHdDAUcAR0FAAccDgAFHAHdDAUABhwBHQ4ABRwGAAHVDAUcAdUMDgAFHAYAAR0EHAEdAd0MDgAFHAYAAd0MAxwCHQ8ABRwHAAIdARwBHQHdDA8ABRwHAAHVDAIdAfoJEAAFHAcAAt0MAR0RAAEdBBwJAAHdDBEAAR0EHBsAAd0MBBwcAAMcAR0cAAMcAR0cAAMcAd0MHAABHQIcHQABHQIcHQAB3QwCHB4AAh0eAAEdAdUMHgAB+gkB3QwaAAHdDAccAfoJAgAJHALVDAH6CQoABxwDAAHVDAgcAR0B3QwLAAccAwACHQccAd0MDAAHHAMAAd0MAR0HHA0ABxwEAAHdDAYcAR0NAAccBQAGHAEdDQAHHAUABhwB3QwNAAccBQAGHA4ABxwFAAEdBRwOAAccBQABHQUcDgAHHAUAAfoJBRwOAAccBgAEHAEdDgAHHAYABBwBHQ4AAR0FHAEdBgAEHAHdDA4AAR0FHAHVDAYAAh0BHAEdDwAB3QwFHAHdDAYAAx0B1QwQAAUcBwAC3QwBHQHdDBAABRwJAAHdDBEABRwbAAUcGwAFHBsABRwbAAUcGwABHQQcGwABHQMcAR0bAAHdDAMcAR0cAAMcAd0MHAADHB0AAdUMAhwdAAEdAhwdAAHdDAEdARweAAHVDAEcGgAB+gkHHAQAAdUMBhwCHQwABxwEAAH6CQYcAR0B3QwMAAccBQABHQUcAfoJDQAHHAUAAdUMBRwOAAccBQAB3QwEHAHVDA4ABxwGAAMcAh0OAAccBgADHAEdAd0MDgAHHAYAAxwB3QwPAAccBgABHQIcEAAHHAYAAx0QAAccBgAB3QwB1QwBHRAAAR0FHAEdBwAB+gkB3QwQAAEdBRwBHRkAAd0MBRwB+gkaAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAEdAxwBHRsAAh0CHAEdGwAB+gkBHQIcAd0MHAAB3QwCHB4AAhweAAIcHgACHR4AAh0eAAHdDAH6CRsABxwFAAHdDAHVDAMcAR0B3QwB+gkMAAccBgABHQIcAR0B3QwOAAccBgAB3QwCHAEdDwAHHAcAAhwB3QwPAAEdBRwBHQcAAh0QAAEdBRwB1QwHAAIdEAAB3QwFHAHdDAcAAt0MEQAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAFHBsABRwbAAUcGwAEHAEdGwAEHAEdGwABHQMcAd0MGwABHQMcHAAB3QwDHB0AAxwdAAMcHQABHQEcAdUMHQABHQEcAR0dAAHdDAEdAd0MHgABHR8AAd0MnAEABhwaAAEdBRwaAAEdBRwaAAHdDAUcGwAEHAHVDBsABBwBHRsABBwB3QwbAAQcHAAEHBwAAR0DHBwAAdUMAxwcAAHdDAEdARwBHR0AAdUMARwBHR0AAd0MAR0B3QweAAEdHwAB3QyW3AEA")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Lm.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Lm.d)("iQgAAd0MAR0fAAEdHwAB3Qy19wEA")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Lm.d)("gIACAA==")
          }]),
          ruinSnowMedium1: km("ruinSnowMedium1", {
            x: 13,
            y: 19,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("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")
          }]),
          ruinSnowMedium2: km("ruinSnowMedium2", {
            x: 34,
            y: 21,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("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")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("gIACAA==")
          }]),
          ruinSnowSmall1: km("ruinSnowSmall1", {
            x: 12,
            y: 7,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("gQgAASIBhgEGAAEiGAAB3gzeBwABjAUBIgEABd0MAQABIgGMBRUAASMJAAEjFQABgQEJAAGBAR8AAYYBHwAB3gz2BgABIgXdDAECAd0MGgAF3QwdAAHfDLsHAAPdDAECAd0MAwIB3QwYAALdDAGMBQHdDAGMBQLdDBwAAdAFugcAAd0MAgIBzgEC3QwEAgHdDBYAAt0MAYwFAt0MAowFAt0MGgABzwUBjAUBzQUBAAHfDBwAAdEFmgcAAd0MAwIC3QwEAgHdDBYAAt0MAQIB3QwBzwEBAgPdDBcAAd8MAgABzwUB0QwBzQUeAAHRBZoHAAHdDAUCAd0MAwIB3QwWAAPdDAKMBQLdDAECAd0MGQAB3wwBzwUBjAUBzQUeAAHRBZsHAAHdDAICAd0MAQIB3QwCAgHdDBgAA90MAYwFAd0MAQIB3QwcAAHOBQIAAd8MtwcAAiIH3QwaAAXdDBwAAd8MuwcAAYwFAQABIgXdDAIAAYwFFQABIwkAASMVAAGBAQkAAYEBFQABhgEfAAHeDIAHAAEiBgACIvWnAQA=")
          }]),
          ruinSnowSmall2: km("ruinSnowSmall2", {
            x: 14,
            y: 19,
            z: 14
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("gQgABd0MAx0F3QwYAAHdDAHVDAH6CR4AAd0MuQcAAt0MAx0FHAPdDBUACB0CAAHfDBUAAfoJAt0MAdUMAx0B1QwbAAEdA90MAR0bAAGIAQEAAdEMAd8MAYEBGwABgQEDAAGIARsAAYEBAwABiAEbAAGIAQMAAYEBGwABiAEDAAGBARsAAoEBAQACgQEcAAKIAQGBAbcFAAHdDAEdCRwC3QwUAAHdDAMdBBwCHRcAAx0C1QwEHRcAA90MAR0C1QwBHQLdDJUHAAHdDAEdCRwBHQHdDBQAAR0B1QwHHAEdAfoJFQAB3QwFHQHVDAMdFwAB3QwBHQHVDAQdAdUMAd0MGAAB+gkC3QwDHAHdDAHfDPUGAAHdDAEdCRwBHQHdDBQAAh0HHAIdFQAB3QwCHQHVDAIdAdUMAx0B3QwVAAHfDAHdDAcdAd0MGAAD3QwDHAHdDBsAAd8MAxwB3wwdAAHPAbgGAAEdAdUMCRwB1QwB3QwTAAHdDAHVDAkcAR0VAAHdDAHVDAgdAd0MFgAEHQLVDAMdFwAD3QwEHAHVDAH6CRgAAd8MAQAEHAHdDBsAARwB3gwBHAHeDBwAAhwB3gwBHRwAAR0B3gwBHAHeDBwAAR0BHAHeDAHVDBwAAd0MAd4MAdUMAR0dAAIdAd0MHQABHQHdDB4AAd0M2QQAAh0JHAEdAd0MEwAB3QwBHQkcAR0VAAHdDAQdAdUMBB0B3QwWAALVDAUdAtUMAd8MFgAD3QwFHAHdDBoABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwACHAHMAQEcHAACHAIdHAACHAIdHAABHAEdAt0MHAACHR4AAR0B+gkeAAHdDJoEAAEdAdUMCRwBHQHdDBMAAd0MAR0JHAEdFQAB3QwFHQHVDAMdAd0MFgAC1QwCHQHVDAQdFwAB+gkC3QwFHAHdDBkAAd8MBRwbAAUcGwAEHAEdGwAEHAHVDBsABBwB3QwbAAEcAR0BHAEdHAABHAMdHAABHQHdDAEdAd0MHAABHQEAAd0MHQAB3Qy6BAABHQHVDAkcAR0B3QwTAAHdDAEdAdUMBxwCHQHfDBQAAd0MAR0B1QwBHQHVDAUdAd0MFQAB3wwB3QwDHQPVDAEdAd0MGAAC3QwFHBsABRwbAAQcAR0bAAQcAR0bAAQcAd0MGwADHAEdHAABHQEcAh0cAAEdARwBHQHdDBwAAfoJAR0B3QweAAEdHwAB3Qy5BAAB1QwBHQkcAdUMAd0MEwAB+gkBHQHVDAccAtUMFQAB3QwJHQH6CRYAAd0MBx0B3QwYAALdDAHVDAMcAR0B3wwYAAHfDAEAAdUMAxwB3QwbAAHdDAEdARwBHR0AAh0B1QwdAAHdDAHVDAHdDB4AAfoJ2AUAAd0MAdUMCRwBHQHdDBQAAd0MAh0EHAQdFgADHQLVDAQdAd0MFgAB+gkB3QwEHQPdDBkAAt0MAvoJAQAB3wz2BgAC3QwBHQccAh0B3QwVAAcdAdUMAR0B3QwWAAHdDAMdAtUMAh0B+gkYAAHdDAH6CQXdDBwAAd8M+QYAA90MCB0C3QwWAAHdDAIdBd0MGQAC3Qy5lwEA")
          }]),
          ruinSnowSmall3: km("ruinSnowSmall3", {
            x: 13,
            y: 14,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("BAAC3Qz7BwAD3QwB1QwDHQLVDBoAAfoJBd0M1gcAAt0MAdUMBR0C1QwBHQHdDBYAAh0B1QwBHQXdDBcAAfoJA90MugcAAt0MAdUMAR0DAgHVDAEdAdUMAh0WAAEdAdUMAwIDHQLdDBYAAt0MAR0BLgHVDAHdDAH6CQHdDBsAAYEBHwABiAEfAAGBAR8AAYYBHgABgQECiAEeAAGIAfoFAAHdDAHVDAMCAdUMAwIB1QwBHQHVDBUAAd0MAwIBHQMCAh0B3QwWAAEdAdUMAR0B3QwBgQEBHQECAt0MFwABiAEBzQEEAAGIARkAAYEBBQABiAEZAAGBAQUAAYgBGQABhgEFAAGGARkAAYgBAYEBAwABgQEBiAEZAAGBAQUAAYgB9wUAAd0MAdUMAQIB1QwDAgEdAQIBHQHVDAEdFQAB1QwBAgEdAwIBHQECAh0B3QwVAAHdDAEdAd0MA+MHAd0MAR0B3QwB+gmXAQABiAEFAAGBAZcGAAHdDAcCAdUMAQICHRUAAR0GAgEdAQIBHQHdDBUAAR0B1QwF4wcB3QwBHQHdDBYAAYEBfwABiAEHAAGBAZYGAAHdDAcCAR0BAgEdAd0MFQABHQYCAdUMAQIBHRYAAR0B1QwC4wcB0QwC4wcB3QwBAgHdDBYAAYgBBwABgQEXAAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGIAQcAAYEBFwABiAEHAAGBAfYFAAHdDAECAR0HAgEdAd0MFQACHQcCAd0MFgAB1QwB3QwF4wcCHZcBAAGIAQcAAYEBlgYAAd0MAdUMBwICHRYAAd0MBwIB3QwB+gkXAAIdA+MHAdUMAR2ZAQABgQEFAAGBAZcGAAHdDAIdAQIBHQECAdUMAgIB3QwXAAH6CQHdDAECAR0BAgEdAQIBHRkAAh0B3QwBHQHdDAHVDAEdGQABiAEFAAGBARkAAYgBBQABgQEZAAGIAQUAAYEBGQABhgECAAGBAQIAAYYBGQACgQEBAAHPAQEAAYEBAYgBGQABgQEFAAGIAfgFAAMdAdUMAR0B1QwBHQHdDBgAAt0MBB0B3QwbAAHdDAMdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGIAQKBAR4AAYgB/QUAAd0MAx0B3QwcAAHVDAH6CQHdDB0AAfoJu58BAA==")
          }]),
          ruinSnowSmall4: km("ruinSnowSmall4", {
            x: 11,
            y: 9,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("AwAH3Qz5BwABHAPdDAEdARwC3QwYAAEcAwAB3QwBHRoAARwEAAEdGgABHAQAAd0MGgABHP4GAAUdAxwBHQHdDBYAASID3QwCHQHVDAIdFwABIgMAAd0MAx0B3QwXAAEiBAAD3QwYAAEiBgABHfcGAAEiAdUMBB0CHAEdARwB3QwVAAEiAtUMBx0WAAEiBd0MAR0B1QwB3QwBHRYAASICAAHQBQIAAt0MAQIB3QwdAAEdAYwFAdUMHwAB0wXVBgAB3QwBHQHVDAMdAdUMAhwBHQEcAR0VAAHVDAIdAd0MAtUMAR0B1QwCHQHVDBUAA90MAYwFAt0MAdUMAR0BjAUBHQHdDBcAAc8FAYwFAc0FAd8MAt0MAYwFAd0MGQAB0QUDAAHVDAGMBQHVDB8AAdMF1QYAAd0MBB0B1QwBHQIcAdUMARwBHRUAAd0MAh0B3QwFHQHVDAEdFgAC3QwBzQEC3QwCHQHdDAEdAd0MFwABzwUB0QwBzQUBAALdDAECAd0MGQAB0QUDAAEdAYwFAR0fAAHTBdUGAAHdDAYdBBwB1QwVAAHdDAHVDAEdAd0MBx0VAAHfDALdDAGMBQLdDAHVDAEdAdUMAR0B3QwXAAHPBQGMBQHNBQEABN0MAd8MGAAB0QUEAAEd9wYABB0B1QwBHQQcAdUMFQAB3QwBHQHVDAYdAdUMAR0WAAXdDAQdAd0MGAABzgUBAAHfDATdDB0AAd8M+QYAAR0B1QwIHRYAAt0MBB0B1QwCHQHdDBgAB90MuAcAAdUMAR0C1QwEHQEiFwAI3QwBIhgAAd8MAgAB3wwDAAEcHwABHJkHAAXdDAEiHwABIh8AASK1rwEA")
          }]),
          ruinStoneLarge1: km("ruinStoneLarge1", {
            x: 26,
            y: 33,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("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")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Lm.d)("gIACAA==")
          }]),
          ruinStoneLarge2: km("ruinStoneLarge2", {
            x: 38,
            y: 31,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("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AAEjBgABHQGBAQEAAdwBAQABgQEGAgGBAQESAhgCEgGBAQYAAdwBBwABHQGBAQHcAQEAAYEBBgIBgQEFAAGBAQ8AAR0B3AEBAAGBAQYCAYEBBQABgQEQAAEdAoEBBgIBgQEFAAGBAREAAR0BiAEFEgECAYEBAQABGAISAQABgQETAAHdAQMAAaAIAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQQAAoEBBQABgQETAAHdAQGBAQEAAYgBA4EBAhICGAESAYEBGQABgQEFAAGBARkAAYEBBQABgQEZAAGIAQUAAYEBGQABgQEBAAESAQABEgEAAYcBGQABhwEFAAGHARkAAYEBBQABhwEZAAGIAQUAAYEBGQABhwECEgEAAhIBgQEZAAGBAQEwAgABiAEBAAGBARkAAYEBAogBAwABiAHGAQABAgEAAQIBAAYCAQAKAgIAAQIIAAGzBwuBAQEjAwIBgQECAgEjBIEBAbMHASMGAAEcBQIBgQEFAgEjARwDgQECHAEjAYEBAwABgQEBIwYAAR0FAgGBAQUdASMCgQEBHAOBAQEjAYEBAwABgQEBIwYAAYcBBQIBHAQAAdwBAbMHAYEBAYgBAoEBAYgBAYEBASMCgQEBAAGBAQGHAQEjBgABgQEFAgEdBAAB3AEBHQKIAQGBAQGIAQKBAQEjAYcBAYEBASMCgQEBIwYAA4EBAQABiAECgQEEAAHcAQGIAQaBAQEjA4cBAoEBASMGAAEjBgABHQMAAdwBAYEBBgIBgQEChwEDgQEBIwYAAYEBBwABHQIAAdwBARwGAgWBAQGIAQEjDwABHQEAAdwBAYEBBgICgQECiAECgQEBIxEAAdwBAYEBBgIGgQEBIxEAAR0BgQEDEgEYARIBAgaBAQEjEQAB3gEB3QEFAAOBAQGIAQGABAGIAQGBAQEjEgAB3QEFAAGBAQGIAQKBAQGIBAGIAQGBAQEjEgAB3QEFAAGIAQOBAQEjAoEBASMSAAHdAQOBAQEAAoEBASMFgQEBIxIAAd4BBgABIwGzBwMAAYcBASMZAAEjAYcBAwABhwEBIxkAASMBhwEBgQEBAAKBAQEjGQABIwGBAQGIAQEjAoEBASMZAAEjAoEBAYgBAYcBAYEBASMZAAEjA4EBAYcBAYEBASMZAAEjAYEBAYgBAYcBAogBASMZAAEjAYcBBIEBASMZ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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Lm.d)("gJUBAAGBAR8AAR0fAAEjHwABiAGfAgACAh4AA7MHAYEBHAABHQGzBwGHAR0AAh0BswcdAAGBAQEdAYcBHQABhwEBHR4AAocBHgABhwEBgQEeAAKBAR4AAoEBHgACgQEeAAKIAR4AAYgBHwABgQEfAAGHAR8AAYEBHwABIx8AAYgBHwABhwEBAAJkHAABgQEBAAJkHAADgQEBZBwAA4EBHgACIx8AAYEBnQIAAQIBAAICHAABgQEBswcBgQEBhwEcAAKBAQKHARwAAYEBAocBAR0cAAKBAQGzBx0AA4EBHQABhwECgQEdAAOBAR0AA4EBHQABgQEBiAEBgQEdAAOBAR0AAYEBAocBHQABgQEBhwEBgQEdAAKIAQGBAR0AAYcBAYEBAYgBHQABhwEBgQEBiAEdAAGHAQIjHgAChwEeAAGBAQGIAR4AAYgBAYEBHgACgQEBZBwAAYcBAYgBAoEBHwABI74CAAECHQAEgQEcAAOBAQGHARwAA4EBAYcBHAAEgQEcAAOBAQGzBxwABIEBHAADgQEBiAEcAAOBAQGIARwABIEBHAADgQEBiAEcAASBARwABIEBHAADgQEBhwEcAAGBAQKIAQGHARwAAYcBAYgBAYEBAYcBHAABiAEBgQEBAAEjHwABgQEfAAGHAR8AAYgBHwABgQEcAAGIAQGHAQGIAQGBAd4CAAICHAAEgQEcAASBARwAA4EBAYcBHAAEgQEcAASBARwABIEBHAAEgQEcAAOBAQGIARwABIEBHAADgQEdAASBARwAA4EBAYgBHAAEgQEcAAGBAQKIAQGBARwAARwBiAEeAAGHAQGIAZ4BAAGBAQGIAd4CAAECAQACAhwABIEBHAAEgQEcAAOBAR0AA4EBHQADgQEdAAKBAQGIAR0AA4EBHQAEgQEcAASBARwABIEBHAAEgQEcAAKBAQISHAABgQEBiAEeAAGHAQGIAR4AAYgBAYEBvgEAAYgB4QIAAQIdAAOBAQECHAACgQEBAgEdHAADgQEdAAKBAR4AAoEBHgACgQEeAAOBAR0ABIEBHAADgQEdAASBARwAA4EBAYgBHAACEgEYARIcAAGBAQGIAR4AARwBgQHeAQABiAHfAgABAgEAAgIcAAKBAQECAbMHHAABgQECAh0AAoEBAQIdAAKBAR4AAoEBHgACgQEeAAOBAR0AA4EBHQADgQEBiAEcAASBARwABIEBHAACEgEYARIcAAKBAf4BAAGBAd8CAAECAQACAhwAAYEBAgIBswccAAGBAQECAR0dAAGBAQGzBx4AAQIfAAGBAR8AAoEBHgABgQEBiAEBgQEdAAOBAQGIARwABIEBHAAEgQEcAASBARwAARIBGAISHAADnQjeBAACAh0AAYEBAQIBswcdAAGBAQGzBx4AAQIfAAEdPwABgQEfAAGBAR8AAYEBAYgBHgABiAEDgQEcAAOBAQGIARwAA4EBAYgBHAACEgEYARIcAAGdCN8EAAICHgACAgGzBx0AAQIBswceAAEdXwABgQG/AQABGAIS/QQAAwIdAAICAbMHHQACswe+AgABEv8EAAICHgACswfeDwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("CAACAgIABQIIAAMCCwABZAGzBwEjA7MHAoEBASMBHQYAAWQDgQEBswcMAAEdASMDswcCgQEBIwGzBwYAAWQDgQEBswcMAAEcASMBHQGzBwKIAQGBAQEjCAABiAEEgQELAAHdAQEjAYcBAYgBARwCgQEBIwcAAogBA4EBAYgBCwAB3QEBIwGBAQMcAYEBASMHAAGHAQWBAQsAAd0BASMCgQEBHAGIAQGHAQEjBgABHAaBAQsAAd0BASMCgQEBhwEBHAGHAQEjAWQFAAKHAQSBAQGIAQsAAd0BASMBgQEBhwEBiAEChwEBIwYAAYcBBoEBCwAB3QEBIwSBAQGIAQEjBgABHQaBAQsAAd0BASMFgQEBIwcAAYEBAYgBAYcBAoEBAYgBCwAB3QEBIwEABIEBASMIAAKHAQOBAQwAASMCAAQjCAABhwECEgEYAQACEgoAASMDAAGBAQEAASMIAAGIARAAASMFAAEjCAABiAEVAAIfCAABgQEeAAFkASMeAAFkAYEBHgABZAGHAR4AAWQBgQEfAAKBAR4AAoEBAogB0wIAAQIJAAMCDgAB3AEBAAHcAQEAAYcBAR0IAAFkAYEBArMHDgAB3AEBAALcAQGBAQGHAQcAAWQDgQEBswcNAALcAQEAAdwBCgABswcDgQEOAALcAQEAAdwBAWQJAAKzBwKBAQ4AAtwBAQAB3AEKAAGzBwGBAQGIAQGBAQ4AAtwBAQAB3AEKAAKHAQOBAQGIAQwAAtwBAQAB3AEKAAGHAQGBAQGHAQOBAQwAAtwBAQAC3AEBAAFkBwABhwEFgQEMAALcAQEAAtwBCgAEgQEBiAEMAALcAQEAAtwBCgAEhwEBgQEMAAHcAQIAAtwBCwABhwEDgQEPAALcAQsAAYcBAhIBGAESGgABZAGBAR4AAWQBhwEfAAGHAR8AASMeAAFkAYEBHwABgQEfAAGIAR4AAoEBgAMAAwIaAAJkAQABgQEBswcBgQERAAFkCQACZAKBAR4AAYEBAYcBHAABZAEAAocBHgABgQEBiAEdAAFkAoEBHgABHQGBAQGIAR0AAogBAYEBGwABhwEDgQEdAAFkAocBHgACgQEeAAKBAQESHQABhwEBgQEeAAGBAQGHAR4AAoEBHgACIx4AAocBHgABiAEBhwEeAAKIAbIDAAFkCAABZAQAAYcBGwABZAEAAWQBAAGzBx8AAbMHHwABgQEfAAEcHgABgQEfAAGBAT4AAWQfAAFkQQABhwEfAAGBAR8AAYcBHwABgQEfAAEjHwABhwEfAAGBAaPjAQA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Lm.d)("gIACAA==")
          }]),
          ruinStoneLarge3: km("ruinStoneLarge3", {
            x: 38,
            y: 39,
            z: 38
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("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")
          }, {
            chunkX: 0,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Lm.d)("gFEAARwfAAEcHwABhwEfAAGHAR8AAYcBHwABhwEfAAGHAb8NAAECHwABhwF/AAHbAR8AAdsBHwAB2wGhBgABAh0AAYcBArMHXQAB2wEfAAHbAR8AAdsBHwAB2wGgBgACAh0AAoEBAhwfAAEcngEAAYgBHwABHB8AARwfAAEcHwABiAEfAAGIAR8AAYgBHwABiAEfAAGIAR8AASP9AwABAgIAAQIcAAOHAQEcHQABHAKHAR0AA4cBHgABhwEfAAGHAR4AAocBHQACgQEBhwEdAAKBAQGIAQGBARwABIEBHAACgQEBiAEBgQEcAAKBAQEfAYEBHAAEgQEcAAKBAQGIAQGBARwAAoEBAYgBARwcAAOBAQEcHAABiAECgQEBIxwAAogBARwdAAGIAQGBAQEcHQADgQEdAAKBAQGIAR0AAYEBAogBHQACiAEBHB0AAYEBAYgBARwdAAIKARwfAAGIAR8AAYEBHwABiAEfAAGIAR4AAYYBAYgBHQABHwKIAR0AAYEBAYgBAeQHHgACAh0AARkBHAGHAR4AARwfAAEcHwABhwEfAAGHAR8AAYcBHwABgQEgAAGIAR8AARwfAAGBAR8AAYEBHwABiAEfAAGIAR8AAYgBHwABgQEfAAEcHwABgQEfAAFtHwABgQEfAAGBAR8AAYgBHwABgQEdAAITARwfAAEKnwEAAYYBHwABgQEfAAGBAR0AAQIfAAEZAocBXgABhwEfAAGHAR8AAYEBQAABiAEfAAGIAR8AARwfAAGBAR8AAYEBAWQeAAGIAR0AAhIBgQEfAAGBAR8AAYEBHwABbR8AAeIHHwABbR8AAYEBHwABgQEfAAEcHQACEwGBAR8AAQq/AQABHx8AAYEBHQABAgGsAR4AARkChwEeAAGHAQHbAR4AAYcBAdsBHgABhwEB2wEeAAGIAQHbAX8AAYgBHwABiAEfAAHiBx8AAeIHIAABZBwAARgBEgGBAQFkHAABgQEBLwEcHQABgQEBAAFtHQABgQEBAAHiBx0AAYEBAQAB4gcdAAGBAQEAAeIHHQABgQEBAAFtHQABgQEBAAGIAR0AAYEBAQABgQEdAAEZARMBgQEfAAEKXQABYx8AAWMfAAFjHwABYyEAAYYBHwABAh0AARkChwFeAAEcAdsBnwEAAYgBHwABgQEfAAGBAR8AAYEBHwABgQEdAAISAYEBHwABgQEfAAGBAR8AAW0fAAHiBx8AAW0fAAGIAR8AAYgBHwABiAEdAAIZAYEBHwABCr8BAAEfHwABgQEfAAECHQABEwGBAQGHAR4AAYcBAdsBHgABgQEB2wEeAAGIAQHbAR4AAYEBAdsBXwABHB8AAYgBHwABiAEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAYEBHwABgQEfAAGBAR8AAW0fAAGIAR8AAYgBHwABiAEfAAGBAR0AAhkBgQEfAAEKnwEAAYYBHwABgQEfAAGBAR8AAgIcAAKBAQIcHQAChwEBHB0AA4cBHgABhwEfAAGBAR0AAdsBAQABgQEdAAHbAQEAAYEBAYgBHAACgQECiAEcAAKBAQKIARwAA4EBAYgBHAACgQEBHwGBARwABIEBHAAEgQEcAASBARwABIEBHAABiAECgQEBIxwAA4gBHQADiAEdAAKBAQGIAR0AAoEBAYgBHQABgQEBHAGBAR0AARwBgQEBHB0AAoEBARwdAAIKAYEBHwABgQEfAAGBAR8AAYEBHwABHB4AAYYBARwdAAEfAoEBHQACgQEB5Ac9AAOHAQEcfAAB2wEfAAHbAR8AAdsBIQABiAEfAAEcHwABgQEfAAGBAR8AARwfAAEcHwABHB8AARwfAAEjnQQAAYcBARwBswfdBwABAh8AAYcB/wcAAYcBHwAB3gEfAAHeAZ8HAAECHwABhwEB2wEeAAEcAdsBHgABswcfAAEcHwABhwEfAAGHAR8AAYcBHwABiAEfAAGIAR8AAYEB3wUAAbMHAdsB3icA")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Lm.d)("nXgAAuQHART8BwAB5AcDFB0AARQBAAEUHQAB5Ae+BwAB5AcBFAGzBx8AARoBswceAAEUARoeAAHkB50HAAEUARofAAEaAbMHHwABGgHWAx8AARQfAAHkBx8AAeQH3AYAAeQHARoBswcfAAEaAbMHHgACGh4AAeQHnQcAAeQHAxodAAEaAQABFB0AAeQHvwcAAuQHARTgVwA=")
          }, {
            chunkX: 0,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Lm.d)("gHgAAuQH/gcAAhQB5AceAAEUHwAB5Ae+BwABswcBFAHkBx0AARQfAAEUHwAB5AegBwACFB0AAbMHARQeAAEavwcAAbMHARQB5AcdAAEaHwABFB8AAeQHnwcAAhQB5AceAAEUHwAB5Ae+BwAC5Af+VwA=")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("EgAFAgEAAQIWAAGzBwEcARMBGQUTAYcBAbMHAWQUAAGzBwEcAS8BAAQQAc4BARwXAAGzBwGSCAEABZIIAbMHFwABgQEHAAGHARcAAYEBBwABhwEXAAGHAQcAAYcBFwABgQEHAAGHARcAAYEBBwABgQEXAAGBAQcAAYEBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQcAAYEBHwABgQEeAAEUAYEBHQACGgGzBxwAAhodAAGBAQEaHgABswcfAAHkB5wDAAMCAQACAgEAAgIVAAeHAQEcAYEBAYcBARwVAAGHAQEcAoEBAocBARwBgQEDHBUAC7MHFQADgQECcAHuBwJwAYcBAhwVAAOHAQFvAeUHAe4HAeUHAW8BgQEBhwEBHBUAA4cBAW8B5QcB7gcB5QcBbwOHARUAA4cBAW8B5QcB7gcB5QcBbwGBAQKHARUAA4EBAW8B5QcB7gcB5QcBbwKBAQGHARUAARwCgQEBbwHlBwHuBwHlBwFvA4EBFQABHAKBAQFvAeUHAe4HAeUHAW8DhwEVAAGBAQIfAXAB5QcB7gcB5QcBcAIfAYcBFQADgQEBhgEBcAHuBwFwAYYBA4cBFwACgQEBHwHuBwEfBIEBGAACgQEBhgEFgQEZAASBAQEaAbMHASMaAAKBAQEaAQAB5AcbAAGBAQEaHgABswcfAAHkB5sDAAICAQABAgEAAQIBAAECFwABswcBhwECswcBHAKzBwEcAbMHARwWAAHdAQGHAQcAARwB2wEWAAGzBwcAAbMHAdsBFQAB3QEBhwEHAAGHAQHbARUAAd0BAYcBBwABhwEXAAGHAQHcAQYAAYcBFwABhwEB3AEEAALcAQGHARcAAYcBAdwBBAAC3AEBgQEXAAGBAQLcAQMAAtwBAYcBFwABgQEC3AECAAPcAQGHARcAAYEBAtwBAgAD3AEBhwEXAAGBAQPcAQEAA9wBAYcBGAABFAXcAQEUAYcBGQABFAPcAQEUAVgBgQEaAAEUAdwBARQBUAEUASMaAAFYARQBWAEaHQABUAEUHgAB5AfbAwAC3AEFAALcARcAAdwBBwAB3AEXAAHcAQcAAdwBFwAB3AEHAAHcARcAAdwBHwAB3AEfAAHcAQIAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AFfAAHcAR8AAdwBjOQBAA==")
          }, {
            chunkX: 1,
            chunkY: 0,
            chunkZ: 1,
            rle: (0, Lm.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 0,
            rle: (0, Lm.d)("gIACAA==")
          }, {
            chunkX: 1,
            chunkY: 1,
            chunkZ: 1,
            rle: (0, Lm.d)("gIACAA==")
          }]),
          ruinStoneMedium1: km("ruinStoneMedium1", {
            x: 11,
            y: 16,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("BAABAgEAAgIBAAECAgABAhcAA7MHAYgBAQACswcBiAECswcBAAGHARUAArMHAYgBAwABiAEBHQGzBwEAAYcBFwABiAEDAAGBAQEAAR0BAAGIARcAAYEBAwABiAEDAAGHARcAAYcBAwABgQEDAAGBARcAAYEBBwABiAEXAAGHAQcAAYgBFwABhwH7BQAFAgEAAQICAAMCFAABiAEEIgGzBwUiArMHEwABhwEBHAMiAbMHAR0BswcDIgGzBxQAAYgBArMHARwCIgKzBwEiARwBIgEcFAABgQECHAGzBwEiARwBswcBHAEiAbMHARwBswcUAAGBAQEiARwCIgGzBwIcASIBswcCHBQAAYEBBSIBHAIiAhwVAAGIAQMAARwCIgGzBwMiHgACIvcFAAciAQICAAICEQABHQwiArMHEQABswcLIgEcAR0TAAEdCiIBHBQACyIBHBQADCIUAAEiARwBIgEECCIYAAEcASICBAQiHAABHAEEASL1BQAJIhYAAbMHBSIDswcEIgGzBxIAAR0FIgOzBwQiAR0SAAGzBwUiArMHARwEIgEdEgABHAUiARwBswcBHAMiAR0TAAIiAQQDIgIcAbMHAyIBHBYAAiIBswcBIgEcBSIZAAciHAABHAEEAiLyBQALIgEAAwIRAAGHAQQiAbMHAYgBA7MHAYEBAyIBiAERAAGHAQQiAbMHAYgBArMHAQABiAEDIgGIAREAAR0EIgGzBwGIAQMAAYgBAyIBiAERAAGBAQUiAYEBAwABgQEDIgGIAREAAYgBAiICBAGzBwGBAQMAAYgBAyIBiAERAAGIAQUAAYEBAwABgQEDIgGBAREAAYEBBQABiAEDAAGBAQMiAYEBFwABiAEDAAGHAQMiAYgBGwABhwECHAEiAYcBGwABiAEDAAGHARsAAYEBAwABhwEbAAGIAQMAAYcBHwABhwHSBAABAgIAAgICAAMiFQABswcDIgGBAQGzBwQAArMHAiIBHREAAR0DIgYAA7MHASIBswcRAAEdAyIBiAEGAAEcAiIBHREAASIBBAGzBwEiAYcBBgABswcBIgEcFgABhwEGAAEcASIBswcWAAGIAQYAAiIBHB0AAiIBHB0AAyIcAAGHAQEiAbMHASIBhwEbAAGHAQMAAYcBOwABgQEjAAGHAdAEAAICAgABAgEAAQICAAMiAQITAAGzBwUiAYgBBAACswcCIgGzBxEAAR0DIgHPAQGIAQQAArMHAiIBHREAAbMHBCIBgQEFAAGzBwIiAbMHEQAEIgEAAYcBBQABHAEiAR0dAAEcASIBHB0AARwCIh0AAyIdAAMiHQABIgHRDAEiHAABhwEDAAGBAbAFAAICAQACAgEAAgIBAAMiBAIQAAEdBiIBswcDAAWzBxAAArMHBiIEAAOzBwEdEQABHQEiAQQBswcBHAYAAbMHARwBswcSAAEiARwKAAEcAR0eAAGzBwEcHgACHB0AASIBHAEiHQADIhwAAYEBAyIBgQEbAAGBAQEAAc8BAQABgQGxBQABAgIAAQICAAICAyIBAgIAAS8RAAKzBwQiAYEBAiIBAAGIAQOzBwGIARIAAbMHAiIBswcBIgEcAwABhwEBAAKzBwGIARIAASIBBAEiBgABhwEDAAGIAR8AAYcBHwABhwEfAAGBAR8AAYEBGwABgQEDAAGBARsAAoEBAQABhwEBgQEbAAKBAQOHAR8AAYcBHgABgQEBiAEeAAGBAdQEAAQCAQABAgIAAbMHFwABiAEEswcCIhkAAYgBAbMHAiIcAAGHAR8AAYcBgwcAAQIfAAEiARzXrwEA")
          }]),
          ruinStoneMedium10: km("ruinStoneMedium10", {
            x: 13,
            y: 30,
            z: 28
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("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")
          }]),
          ruinStoneMedium11: km("ruinStoneMedium11", {
            x: 11,
            y: 20,
            z: 31
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("KQAB3gECAAHeAQMAAd4BATAXAALeAQEAAd4BAwAC3gEBAAHeARQAA94BAQAC3gECAALeAQEAAd4BFAAD3gEBAALeAQIAAt4BAQAB3gEUAAPeAQIAAd4BBQAB3gEVAALeAQIAAd4BBQAB3gGzBgABAgIAAQIBAAECAQABAgEAAwIBAAICAgABAgEAAgIFAAKBAQIcAQABHAEdAhwDHQIcAR0CHAEdARwCHQIcAR0BAAIdBgABgQECAAEdARwBgQEBHAGBAQEdAhwBHQGBAQEcAR0BHAKBAQEdARwBHQGIAQEdARwBHQcAAYEBAxwCgQEBHQEcAQABHAKBAQIdAgABgQEBHQEcAh0BgQEBHAIdCAACgQEBHQIcAYEBAR0DgQEBHAGBAQEcAYEBAxwBgQEBHAGIAQEcAR0BAAHbAQoAAYEBAR0DgQECHQEAAYEBARwBgQEBHAGBAQEAAR0BHAEAARwBgQECAAHbAQkAAYEBARwBiAEBHAHeAQGBAQEcAYEBAR0BgQECHAGBAQIdAYEBAR0BHAEdARwCAAHbAQsAAYEBARwBgQECAAEdAYEBAQABiAEBgQEBiAEBHQGBAQEAAYgBAYEBAYgBAoEBARwB2wEMAAEcBIEBAYgBAoEBARwFgQEBHAGIAQEcAYEBAYgBCwAEiAEBHAiBAQEcA4gBAoEBAYgBCwABiAEBgQEBHAKBAQGIAQiBAQKIAQEcAYEBAogBAYEBCwADgQEBiAEDgQEBiAEDgQEBiAEHgQEBiAECgQEKAAGBAQGIAQaBAQEAAYEBAYgBAoEBAYgBAoEBAYgBA4EBAQABgQEKAAiBAQGIAQEABIEBAYgBBIEBAcwBDAABiAEBgQEBiAECgQEBiAECgQEBAAmBARAAB4EBAQACgQECAAaBAQ8AAYEBAogBAoEBBgADgQEBiAEEgQENAAGIAQEAAYEBAQABgQEGAAGBAQEAAYgBAQABgQEBAAGBAcwDAAECAgABAgwAAgINAAJCAQACQgwAAkIBAAJCCgABQgE/AUIBOwFCAQAC3AECAAEzBgABQgE7AUIBPwFCCwABQgE7AkIBAALcAQEAAVQCMwUAAkIBOwFCCwABQgE7AUIBOwEzAUIC3AECVAIzAVQDAAFCATMBOwFCATsBQgsAAkIDMwFCAdwBAlQCMwJUAQABQgMzAUIB3AEBQg0AAUIDMwFCAlQCMwJUAUIDMwFCAQAC3AEKAAQMAUICMwFCAlQCMwJUAUIBMwEvAUICDALcAQoAAoMBAQACgwEDQgJUAjMBvQcB3AEDQgWDAQoABwwBGgJUATMBvQcBAAHcAQEaBwwKAAaBAQEaAQwCVAIzAQAB3AEBDAEaA4EBA4gBCgAGVAEMARQCVAHNAQEzAVQB3AEBFAEMBFQBAAFUDAAGFAJUAjMCVAYUDwAFVAYfBVQXAAKBARwAAYEBAVQCFAFUAYEBGQABgQEGAAGIAfIDAAEUBAACFAEAARQBAAQUAQACFBoAAtwBBgAB3AENAAHcAQkAAtwBBgAC3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBBwAB3AEMAAHcAQkAAtwBFAAB3AEJAALcARQAAdwBCQAC3AEyAAGBAUEAAYgBIAABiAEgAAGIASAAAYEBBAACgQEaAAOBAQFUAhQBVAKBAQGIARcAAYgBAwAB0QwBAAHdAQGBAfEDAAEcAQABHAcAARwBAAIcAQACHAEAAhwWAAHRDJYCAAGIASAAAYgBIAABgQEgAAGBASAAAYgBBAACgQEEAAGIARUAAoEBAYgBAVQCFAEAAYgBAYEBAYgBFwABgQEFAAHdAQGBAfUDAAECAgABAgYAAQIVAAFUAgABgwEBvQcDAAGDAQEAAYMBAb0HAYMBAVQB2wERAAGBAQgAARwBAAGBAQEAARwB2wEQAAHdAQGBAQgAAdwBAwABgQEB2wEQAAHdAQEcCAAB3AEDAAGIAQHbARAAAd0BARwIAAHcAQMAARwB2wEQAAHdAQEcCAAB3AEVAAHdAQGIAQgAAdwBAwABiAERAAHdAQGIAQgAAdwBAwABiAEOAAGBAQIAAd0BAYgBCAAB3AEDAAGBAQ4AASMBgQEBAAHdAQGBAQgAAdwBAwABgQEPAAEjAYEBAd0BAYEBCAAB3AEDAAGBARAAASMCgQEIAAHcAQMAAoEBEAABIwGBAQgAAdwBAwABgQEBIxEAASMBgQEEAAKBAQEAAdwBAgABgQEBIxMAASMCgQEBiAEBVAEvARQBVAHcAQKBAQEjFQABIwGIAQUAAd0BAYEBASOfBAAB3AEfAALcAR8AAdwBEAAB3AEOAAHcARAAAdwBDgAB3AEQAALcAQ0AAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEAAC3AEBAAHcAQsAAdwBEQAB3AEBAAHcAQsAAdwBHwAB3AEfAAHcARkAAoEBBAAB3AEWAAGBAQGIAQFUAc8BARQBVAGIAQGBAR4AAd0BAYEBmwUAAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBHwAB3AEfAAHcAR8AAdwBAYEBHAABgQEBAAIUAVQBiAEBgQEfAAGBAbsHAAKBAR0AAVQCFAFUAoEBHwABgQG7BwACgQEgAAFUj7QBAA==")
          }]),
          ruinStoneMedium2: km("ruinStoneMedium2", {
            x: 19,
            y: 15,
            z: 19
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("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")
          }]),
          ruinStoneMedium3: km("ruinStoneMedium3", {
            x: 16,
            y: 18,
            z: 29
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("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")
          }]),
          ruinStoneMedium4: km("ruinStoneMedium4", {
            x: 20,
            y: 15,
            z: 23
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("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")
          }]),
          ruinStoneMedium5: km("ruinStoneMedium5", {
            x: 16,
            y: 24,
            z: 18
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("JAABZAoAAWQVAAFkHwACZB4AAWT+BgABAgMcAQICHBkABLMHCAACZBIAAR0CswcdAAOzBx0AAWQBHAEiAWQcAAFkARzdBgAGHAECAQACHAEAAQIVAASzBwYAAbMHAgABZBIAAR0DswccAAEcA7MHAwACZBcAAhwCIgFkAQABZAIAAmQYAAEiAhwfAAIctwYAChwBAgEcFQAGswcFAAKzBwFkEQABHAazBwUAAh0BZBEAAhwBswcBHAKzBwEdBQACswcUAAEcAyIBswcBZAQAAhwXAAMcBAABHAFkGQAEHAEAARwBZBwAAxwfAAEcmAIAAYEBHgADgQG4AwAIHAEAAgICAAICEgAHswcFAAKzBxIAB7MHBgABswcSAAEcArMHAhwCswcGAAGzBwFkEwABHAEiAhwBswcGAAGzBwFkFQACswcCHAUAAbMHAWQVAAEcBLMHBAABHBYAAR0CHAIABRwWAAIcAR0GAAEcFgABIgIcHQABIgEcASIdAAEiAhwdAAMcHQABIgEAASIdAAEiAQABIh0AASIBAAEiHQADIhwAAYcBAyIBgQEaAAKBAQMAAYEBAYcBtgMABhwBAAEcAgABAgEcAQABHBIAA7MHAc0BArMHAWQBswcGAAGzBxEABrMHAQABHQYAAbMHEwABHAGIAQGzBwEcAQABswcGAAGzBxQAAYgBARwCAAKzBwUAAWQUAAGHAQEcAwACHBkAAYgBARwDAAIcGQABhwEBHAMAAbMHAYcBAhwBIgEcFQABhwEBHAMAARwBhwEZAAGIAQEiAwABHAGBARkAAYEBARwDAAEcAYEBGQABgQEBHAMAASIBiAEZAAGIAQEiAwABIgGIARkAAYgBASIDAAEiAYEBGQABhwEBIgMAASIBgQEZAAGIAQEiAwABIgGBARkAAYcBAyIBAAEiAYgBGQABhwEBIgEEAWQCIgGIARgAAYEBBAABZAEAAWQBhwG0AwAHHAEAAQIDHAECARwSAASzBwIAAbMHAWQYAAIcA7MHAQABswccAAEcAbMHHgAB3QEBswcDAAIcGQAB3QEBHAQAAhwYAAHeAQEcBQABHBkAAbMHBQACHAEiAhwVAAEcBQABHAGzBxgAARwFAAEcGQABIgUAARwZAAEcBQABHBkAASIFAAEiGQABIgUAARwZAAEiBQABIhkAASIFAAEiGQACIgEAAWQBAAIiGAABgQEBIgMAASIBMAEiAYcBFwABgQEFAAJkAYcBtAMABhwBAgQAAxwSAAWzBwFkBQABswcVAAIcAbMHAgABHAQAAbMHFgAB3QEBswcHAAEcFgAB3QEBswcEAAEcAgABHBYAAd0BAR0HAAGzBxYAAd0BAbMHARwGAAEcFgAB3QEBHAHbAQYAARwBIgEcASITAAHdAQEcAdsBBgACHAEiFQABHAHbAQYAARwXAAEcAdsBBgABswcXAAEiAdsBBAABZAEAASIXAAEiAdsBBAABZAEAASIXAAEiAdsBBgABIhcAASIHAAEiFwABIgYAAWQBIhcAAyIEAAIiFwABIgEEBAABIgEEASIWAAGBAQFkBwABZAGHAbMDAAccAgIEHBMABbMHAgAB0QwBAAJkArMHFgABswcHAAEdFwABswcHAAGzBxcAAbMHBwABswcXAAEcBgACHBYAAd0BAxwFAAEcFgAB3QEBswcHAAEcAiIUAAHdAQEcBwABHAIiFAAB3QEBIgcAAbMHFgAB3QEBHAcAASIWAAHdAQIcBQACHBYAAd0BAxwDAAEcAiIXAAHeAQUAAmQYAAHeAR8AAd4BHwACIgUAAWQBIhYAAYEBASIB2wEFAAFkASIBgQEVAAGBAQFkAdsBBgABZAGHARYAAWQB2wGbAwAEHAECAQACHAECAxwBAhMAAxwBswcGAAFkAbMHFwABHQYAAWQBswcXAAGzBwcAAR0XAAEcBwABswcXAAGzBwYAARwBswcXAAUcAQADHBcAARwHAAEcFgAB3QEBHAcAARwCIhQAAd0BARwHAAGzBxYAAd0BARwHAAEdFgAB3QECHAUAAhwWAAFkASIIHBYAAWQBHAHeAQHRDAQAAc4BARwWAAFkASIB3gEFAAFkARwWAAFkASIB3gEGAAEiFwABIgHeAQYAASIXAAEiAd4BBQACIhYAAYEBAWQB2wEHAAGBARUAAmQB2wGbAwABHAECAhwBAgIAARwCAAIcAgIbAAFkArMHHgACswceAAEdHwABswcZAAEcBQABHRkABhwBswcZAAGzBwUAARwZAAEcBQADHAEiFgABHAUAARwBswcBHAEiFQABZAEiBQABswcYAAFkAhwDAAEcAR0YAAFkBxwZAAEiBAABZAEcGQABIgUAASIZAAEiBQABIhcAAWQBAAMiAgACIhcAAWQBhwEBIgHbAQEEAgABBAEiAYEBFgABZAGBAQcAAYEBFgAC3AGcAwABAgEcAQACHAEAAQIBHAEAAhwBAAEcAQIZAAJkArMHHAABZAEAArMHHgACswceAAEcAbMHHgACHBoAAbMHBRwZAAGIAQEcAmQBAAIcGQABhwEBHAFkAgACHBgAAWQBiAEBHAMABBwBIhYAAYcBARwDAAEcAYcBARwYAAGHAQEdBBwBhwEZAAGBAQMiARwBHQGIARkAAYgBARwBIgEAASIBswcBhwEZAAGIAQIiAQACIgGBARkAAYEBAiIBAAIiAYgBGQABhwECIgEAAiIBiAEZAAGHAQMiAQQBIgGIARgAAYEBBwABgQG1AwACHAEAAQIFHAEAAhwaAAKzBwEdHQACswcdAAEdAbMHAR0dAAOzBx0AAR0BswcBHB0AARwBswcBHB0AAbMHAhwdAAMcGwACZAQcAgACHBcAAWQCHQEcAbMHAxwYAAFkAyIBHQEcGwACIgEdHQABIgEAASIdAAEiAQABIh0AASIBAAEiHQADIhwAAYcBAyIBgQEaAAKHAQMAAoEBtwMAAQIDHAICAQACHAECAQABAh8AAbMHHwABHR8AAR0aAAFkBAABswcaAAFkBAABHBkAAWQFAAEcGQABZAUAARwZAAFkAQABHAIAAhwaAAFkASICAAIcGAACZAEiBRwYAAMiAbMHARwbAAMingEAAYEBHgABhwECgQG8AwACAgEAAhwDAAECGQAB3QECswcDAAGzBxkAAd0BAbMHAdsBAwABHRoAAR0B2wEDAAGzBxoAAbMHHwABHB8AARwfAAEcHwABHB4AARwBIh4AAyIdAAIiAhwbAAMigAUAARwfAAGzBx4AAdwBAbMHHgAB3AGXhwEA")
          }]),
          ruinStoneMedium6: km("ruinStoneMedium6", {
            x: 21,
            y: 15,
            z: 26
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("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")
          }]),
          ruinStoneMedium7: km("ruinStoneMedium7", {
            x: 16,
            y: 23,
            z: 17
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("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")
          }]),
          ruinStoneMedium8: km("ruinStoneMedium8", {
            x: 14,
            y: 18,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("JAACZN4HAAMCHQABIgGBAQEiHwABgQG7BwABAgEAAwIaAAGBAQUiAYEBHAABIgEEASIeAAGWAZsHAAQCAQABAhkAAWQHIhkAAYgBASIBBAEiAgQBgQEbAAGWAQHRDF0AAbMHHwABswcBAAIcHAABswcBAAIcHAABswcBAAKzBxwAAbMHAQACHRwAAbMHAQACHR4AAh38BAACAgEAAwIZAAGHAQUiAYcBGgABBAIiAQQBIhsAAZYBAQAB3gEB1QgeAAHeAQHWCBwAAbMHAQAB3gEdAAGzBwEAAd4BHQABHQEAAhwcAAEdAQACHBwAAR0BAAKzBxwAAR0BAAIdHAABswcBAAIdHgACHfsEAAcCGAABZAciGQABgQEFIgGBARsAAd0BAhwcAAGzBwEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABHQEAArMHHAABswcBAAIdHAABHQEAAh0cAAGzBwEAAh0eAAIdHQAEHBwAAxwdAAIcnAQAAQICAAMCGgABhwEFIgGHARoABSIbAAGzBwEAAhwcAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECswccAAGzBwHbAQKzBxwAAR0B2wECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwBzAEBAAEcugQAAQICAAMCGgAGIhoAAYgBAc4BAyIBBBsAAbMHAcwBAgABlgEbAAEdAdsBHgABHQHbAR4AAR0B2wEeAAGzBwEvArMHHAABHQHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHBwAARwCAAEcugQAAQIBAAECAQABAhsAAYgBBSIbAAECAyIBBBsAAbMHAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECswccAAGzBwHdAQKzBxwAAR0B3QECHRwAAR0B2wECHRwAAbMHAdsBAh0eAAIdHQAEHNoEAAICAQABAgEAAQIaAAYiGgABgQEFIhwAAd0BAhwcAAGzBwHdAQKzBxwAAR0B3QECswccAAEdAd0BArMHHAABHQHdAQKzBxwAAR0B3QECswccAAGzBwHdAQIdHAABHQHdAQIdHAABswcB3QECHR4AAh0dAAQcHgACHL0EAAICGgABZAGBAQUiAYcBGgABBAEiAQQBIgEEGwAB3AEfAAHcAR8AAbMHHwABswcfAAEdAQACHBwAAR0BAAIcHAABHQEAArMHHAABHQEAAh0cAAGzBwEAAh0eAAId/QQABQIZAAciGQABgQEBIgIEASIBBAGIARoAAdwBAQAB0QwBAAGWARsAAdwBHwAB3AEfAAGzBx8AAbMHAQACHBwAAbMHAQACHBwAAbMHAQACswccAAGzBwEAAh0cAAGzBwEAAh0eAAId+wQAAgIBAAMCGgABiAEFIgGIARoAASIBBAMiHAABlgGgBwACAhwAASIBgQEBIgGBAQEiGwABiAEBAAGBAQEAAYEBuZcBAA==")
          }]),
          ruinStoneMedium9: km("ruinStoneMedium9", {
            x: 14,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("AgACAh4AA7MHHQABswcBHQGBAR0AARwB4gceAAEdHwACgQEeAAGIAQGBAQGIAR0AAoEBAYgBHQABgQEB4gf+BQACAh0AAbMHARkBEwEAAYEBGwABgQEDAAEcGwABHAMAAYgBGwABiAEDAAGBARsAAR0DAAGBARsAAYEBAhMBAAGBARsAAYEBAcwBHgABiAH/BQACAh0AAbMHARkCEwEAARMBswcZAAGzBwG9BwQAARwZAAGIAQUAAR0ZAAGBAQUAAYgBHwABgQHcBgABAgIAAQIZAAGzBwETARkDEwGBARkAAYEBAgAB0QwCAAGIARkAAeIHBQABgQEfAAGBAfoGAAICAQACAgEAAgIBAAICFAABgQEBGQQTAQACgQEDHAGBARMAARwGAAOBARYAAYEBBgABiAGZBwABzQEKAAECFAABgQECAAETARkGAAGzBxQAAYEBHwABiAEfAAGIAR8AAYEBHwABgQHABgADAh0AAbMHAYEBARMHAAGBARUAAYEBARwIAAEcFQABHAGHAR4AAoEBHgABiAEBgQEfAAGBAcAGAAECBQABAgEAAQIXAAGHAQUAARMBGQGzBxYAAWQBgQEHAAGHARYAAZYBARwfAAGBAf8GAAMCAwADAhcAAYEBARkBEwEAAxMBGQGzBxcAAR0HAAGIARcAAYEBnwcABAICAAMCFwABswcFEwEZARMBswcXAAEdBAAB0QwCAAEcHwABgQGaBwAFAhgAAYcBAgAFEwGHAR4AAaAIARwfAAGBAR8AAYgB9wYAAQICAAICAgACAhcAAYcBAgACEwEZAhMBswccAAGkAQEAAc4BAYEBHwABgQEfAAGBAfcGAAQCAQACAgEAAQIXAAGzBwGHAQOzBwEdAbMHAh0ZAAGBAQMdAocBAR0ZAAGBAQGIAQGBAQLiBwEdARwbAAGBAQGIAQOBAR0AAoEBAYgB+wYAAmQfAAGWAbaXAQA=")
          }]),
          ruinStoneSmall1: km("ruinStoneSmall1", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("ghAAAQICAAGzBwEuAR0aAAGHAQMAAYgBHwABiAEfAAGBAR8AAYYBHgAChwEBgQEeAAGHAbsGAAICAbMHAYEBARwCHRkAAocBBQABiAEZAAGHAQUAAYcBHwABhwEfAAGGAR4AAYEBAYgBHwABgQG5BgABswcBzAED6AcBHAGzBxoAAYcB3QcAAR0BHAXoBwEdAQIXAAFkBwABgQF3AAGBAQcAAYcB2AYAARwF6AcBswcBAhYAAWQBiAEDAAHRDAMAAYgBFgABZAGIAQcAAYgBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQYAAWQBhwEXAAGBAQcAAYcBtwYAAbMHAR0F6AcBHAGzBxUAAmRIAAFkHwABZBcAAYEBBgABZAGHAR8AAWS4BgACHQPoBwEdAbMHmQEAAYcBBQABgQEBZB4AAWS5BgABAgGzBwEAAR0BHAEdGgABiAECAAHPAQIAAYgBGQABgQEFAAGIARkAAYEBBQABiAEZAAGGAQUAAYYBGQAChwEDAAKBARkAAYcBBQABgQG7BgABswcBAgEdHgABiAEfAAGIAR8AAYEBHwABhgEeAAGHAQGBAdmuAQA=")
          }]),
          ruinStoneSmall2: km("ruinStoneSmall2", {
            x: 11,
            y: 8,
            z: 12
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("AgACAgGzBwEdAgACAhcAAYgBAbMHAR0DAAGzBwEdAYgBAbMHFgABiAECIgMAARwBIgGIAQGzBxYAAocBBQABIgGBARcAAYYBBwABhgEfAAGBAdYGAAECBgABHQIAAbMHAS4UAAGzBwEcCQABhwEUAAEiAcwBCQABhwEUAAEiCgABgQGUBwABAgEAAR0IAAECFAABHQGzBwkAAYcBFAABswe/BwABswcEAAEd/gcAAbMHAQACHfsHAAMCAc8BAgIBswcZAAGzBwMdAbMHAYgBAmQZAAGzBwEcAiIBiAEdAAEingcAArMHAQACAhkAAbMHAYgBAdEMAgABHQGIAQFkGAABswcBiAEDAAGzBwGBAQFkGQABgQEDAAEiAYcBGgABhgEEAAGHARoAAYcB3wYAArMHAgABswcBAhgAAWQBswcBzQEEAAEiAmQXAAEcBQABswe5BwABAgIAAbMHGgACZAEdBQABswcYAAFkAbMHBQABHBkAASKfBwABswcBAh4AAWQCswceAAGzBwEcurcBAA==")
          }]),
          ruinStoneSmall3: km("ruinStoneSmall3", {
            x: 12,
            y: 9,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("BgADAh0AArMHAYgBHQABIgEAAYEBuAcAAQIBAAECAQABAgEdAQABswcYAAGHAQEAArMHAYcBAc0BGgABgQEBAAIiAYgBHQABIgEAAYEBnAcAAQICAAEdAbMHAR0aAAGHAQEcHgABiAEfAAGBAR8AAYYB/wYAAQIBswcCAAGzBxoAAWQBswcfAAEiwAcAAgIEAAECFgACZAKzBwEcBAABhwEBiAEXAAGzBwEiBQABhwG6BwABAgEdAwACAhcAAWQCswcEAAGHAQGzBxcAAWQBIgGzBwUAAbMHGQABIgUAASKYBwABAgHNAQGzBwEdAgABswcXAAJkAYEBARwFAAGzBxgAAYEBBgABIhgAAYgBBgABIhgAAYYBBgABIhgAAocBHwABhwHABgABswcCAAGzBwEdAQIXAAFkAbMHAdEMBQACHRcAASIHAAEiFwABIgcAASKZBwACAgIAAbMHAQIYAAFkArMHARwDAAEcAbMHGAABHAEiBQABswcfAAEimAcAAwIDAAGzBwECGAAChwEBgQEEAAGHARkAAocBBAABiAEfAAGBAR8AAYYB/wYAAS4eAAGIAQGHAV8AAYcB9K4BAA==")
          }]),
          ruinStoneSmall4: km("ruinStoneSmall4", {
            x: 9,
            y: 10,
            z: 8
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("AgACAh4AASIBHR4AArMHHgABIp4HAAECHwABHQEcHgABIgHRDB4AASKeBwABAgHMAR4AARwBHR8AAbMHRAABZB4AAWQeAAJkuwYAAQIfAAGIAQMAAYgBGwABiAEDAAGIARsAAYEBAwABiAEBZBoAAYEBAwABgQEBZBoAAYYBAYcBAQABgQEBhgEbAAOHAQGBAQGIAR0AAmSgBgABAh8AAR0CZB0AAR0BZB4AASI8AAFkHwACZOAGAAEcAbMHAWQdAAHOAQEiHwABIpwHAAEuAQACAhwAAbMHAh0BHBwAARwBAAGzBx8AASKbzwEA")
          }]),
          ruinStoneSmall5: km("ruinStoneSmall5", {
            x: 13,
            y: 11,
            z: 13
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("JwABZBsAAd4BAwABlgEbAAHeAQYAAWQfAAFkIAABZNcGAAUCAQADAhUAAbMHAYEBAbMHAYEBA7MHAR0DswcVAAGBAQEdAoEBBB0BgQECHBUAAR0BgQEBHQGBAQEdAoEBA4gBARwBZBMAAd0BAYEBAYgBAQADgQEBiAECgQEBiAEBHRQAAd0BAYgBAwABiAEGgQEaAASBAQKIARoAAogBA4EBAYgBGwABgQEBAAGBAQEAAYEB9QUAAgIBAAMCAQAEAhUAAbMHAhUDDwMVAQ8BswcUAAHdAQEdAwABDwMAAc0BAQABHRQAAd0BAYEBBAABFQQAAR0UAAHdAQGBAQUAARUDAAGIARQAAd0BAYgBBgABDwIAAYEBHQACDwGIAR8AAYEBlQYAAQIBAAQCAQACAgEAAQIUAAFkARwCFQMPAhUBDwEVARwVAAGBAQMAARUFAAGBARUAAeIHBAABDwQAAeIHFQABiAEFAAEPAwABiAEcAAEPAgABgQEcAAG9BwEVAQ8BgQEfAAGBAR8AAYEB9QUAAgIBAAICAwABAhcAAR0BDwEVBA8CFQEPAR0VAAEdCQABHRUAAeIHCQAB4gcVAAGBAQkAAR0fAAGBARsABBUBgQEfAAGIAZUGAAcCAQABAhcAAbMHAw8BFQHMAQEPARUBDwEVAbMHFQABgQEBpAEBAAHeAQEAAQkEAAEdFQAB4gcCAAHeAQEAAQkEAAHiBxUAAYEBAgAB3gEBAAEJBAABgQEYAAHeAQEAAQkEAAGBARgAAd4BAQ8CFQEPARUBDwGIAR8AAYEBHwABgQH2BQACAgEAAwIBAAECAQABAhUAAbMHAQ8BFQMPARUBAAEVAQ8BswcVAAEdAQAB3QECAAGgCAQAAYEBFQABgQEBAAHdAQIAAaAIBAABgQEVAAGBAQEAAd0BBwABiAEXAAHdAQcAAYgBFwAB3QEBDwEVBA8BAAGBARkAAdEMAQABzwEDAAGBAZUGAAMCAgAFAhYAAbMHAQ8DFQEPBBUBHBUAAYEBBAABoAgEAAGzBxUAAYEBCQABHRcAAd0BBwABiAEXAAHdAQcAAYEBFwAB3QEBDwIVAg8CAAGIAR8AAYEBHwABgQH1BQABAgIABAICAAECFgABiAEDFQIPARUBAAEVAQ8BHRUAAR0JAAGIARUAAR0JAAGzBx8AAR0YAAHcAQYAAYEBGAAB3AEGAAGIAR8AAYgBlgYAAwIBAAECAwACAhYAAw8BAAEJAwABFQGzBxoAAQkEAAGzBxoAAQkEAAEdHwABHR8AAYEBHwABgQEfAAGBAR8AAYEB9gUAAQIfAAEVBwABFQGzBx8AAR0fAAGIAR8AAYEBHwABgQEfAAGBAb8GAAECHwABgQEfAAGIAR8AAYEBnwcAAQIfAAEdHwABgQG0nwEA")
          }]),
          ruinStoneSmall6: km("ruinStoneSmall6", {
            x: 11,
            y: 9,
            z: 11
          }, [{
            chunkX: 0,
            chunkY: 0,
            chunkZ: 0,
            rle: (0, Lm.d)("JQAB3gEfAAHeAb4HAAECAQABAhwAAWQBswcBhwEBHRwAAZYBAYEBAYgBAYEBHQABgQEB4gcBiAEdAAGBAQHiBwGBAR4AAYgBAYEBHgABgQG9BgABAgMAAQIZAAHdAQGHAQGBAQEAAhQCswceAAGBAQEdHgABgQEBhgEeAAKBARwAARIBGAGBAQGIAR4AAYEBvQYAAgIBAAECGQABgQEBAAEUAhoBFAGBARgAAd4BBgABhwEYAAHeAQYAAYEBHwABgQEcAAEYAhIBgQEeAAHOAQGHAbcGAAICAgABAgEAAQIBAAICFgABswcBhwECAAEaAxQBGgEdFwABhwEB2wEEAAGgCAEAAYcBFwABgQEB2wEGAAGIAR0AAb0HAQABgQEXAAGBAQIAARIBGAESARgBEgGHAdcGAAECAgADAgEAAgIWAAGzBwGIAQEAARoDFAHOAQEUAbMHHAAB2QEBCwHPAQGIARwAAdkBAQsBAAGGARcAAYEBBQABCwEAAYEBFwABiAECAAISAd4EAhIBhwEfAAGHAbYGAAoCFgABswcBhwEDFAEaAxQBswcBZBYAAYcBBQABoAgBAAGBARcAAYcBBwABgQEXAAGBAQcAAYEBFwABgQECAAEYAxIBGAGHAdgGAAcCGQABhwEBGgIUARoBFAGBAR8AAYEBHwABgQEfAAGBARkAAYcBAQABGAESAhgBgQEZAAGHAQIAAdEMAgABgQG6BgACAgEAAQIbAAGHAQGzBwEaARQBGgKzBx4AAYEBAYgBHgABgQEBhgEeAAKBARoAAYcBAhIBGAGBAQGIARoAAYcBAwABgQG9BgACAhwAAWQBswcBhwEBswcBAAFkHQABgQEeAAHiBwGIAR0AAYEBAeIHAYEBHQABgQEBiAEBgQH+BgAC3AEeAALcAR0AA9wBHQAD3AEdAAPcAdmuAQA=")
          }])
        };
        var lm = Um(4732);

        function Im(mm, Hm, Um) {
          const dm = new Pm.d;
          for (const Am of Um) {
            const mm = dm.get(Am.chunkX, Am.chunkY, Am.chunkZ);
            if (!(0, xm.L)(mm)) throw new Error(`Duplicate chunk at ${Am.chunkX}, ${Am.chunkY}, ${Am.chunkZ}`);
            dm.set(Am.chunkX, Am.chunkY, Am.chunkZ, Am.rle)
          }
          return new Bm.b(mm, {
            x: 0,
            y: 0,
            z: 0
          }, Hm, dm)
        }
        const Nm = {
            dungeonDraugrLarge1: Im("dungeonDraugrLarge1", {
              x: 21,
              y: 14,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Lm.d)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Lm.d)("IAAEHBwABxwZAAEdBxwbAAEdHgACHRwAAR0BAAIdHAAEHZwGAAIcHgAGHBoACBwYAAgcGAACfwEfAR0cAAJ/AYEBAR0cAAJ/AYEBAR0cAAJ/AR8dAAMf/QUABRwbAAccGQAIHBgAAxwBHQQcGAADfwEdHAADfwEdHAADfx0AA38dAAIcAR/9BQAGHBoABxwZAAgcGAADHAEdBBwYAAN/AR0cAAN/AR0cAAN/AR0cAAN/HQACHAEf/QUABhwaAAgcGAAIHBgABBwCHQIcGAADfwIAAx0YAAN/AQAEHRgAA38CwgIDHRgAA38FHRkAARwBHx0ABB0cAAHCAgMdHgACHR8AAR0fAAEd3AQABhwaAAgcGAAIHBgACBwYAAJ/AR8DfwEfAR0YAAJ/AYEBA38BgQEBHRgAAn8BgQEDfwGBAQEdGAACfwEfA38BHwEdGAAHHxkAAn8BHwEdHAACfwGBAQEdHAACfwGBAQEdHAABfwG9BwEfAR0cAAMfAR3cBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/GQAHfwEdGAAHfwEdGAACfwEfAxwBHxkAA38BHRwAA38BHRwAAn8BvQcBHRwAAX8CvQcBHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/GQAHfxkAB38BHRgAAX8BvRMFfwEdGAABfwHJEwEfAQACHAEfAR0YAAN/AR0cAAN/AR0cAAN/AR0cAAJ/Ab0HAR0cAAIcAR8BHdwEAAccGQAIHBgACBwYAAccAR0YAAd/GQAHfwEdGAAHfwHCAhgAB38BHRgAAn8BHAMAAR8BHRgAA38dAAN/AR0cAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAHHAEdGAAHfwEdGAAHfwHCAhgAB38BwgIYAAd/GQACfwEcAwABHwEdGAADfx0AA38dAAN/AcICHAADfwEdHAACHAEfAR3cBAAHHBkACBwYAAgcGAAIHBgABn8BzgEBHRgAB38BwgIYAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfx0AA38BHRwAA38BHRwAAhwBHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/GQAHfxkAAn8BHwMAAR8ZAAN/HQADfwEdHAADfwEdHAADfwEdHgABHwEd3AQABxwZAAgcGAAIHBgACBwYAAd/AR0YAAd/AR0YAAd/AR0YAAd/GQACfwEfAQACHAEfGQADfwEdHAADfwEdHAADfwEdHAADfx8AAR/dBAAHHBkACBwYAAgcGAAIHBgAB38ZAAd/AR0YAAd/AR0YAAF/Ab0TBX8BwgIYAAF/AckTAR8DHAEfGQADfwHCAhwAA38BHRwAA38dAAN/HwABH90EAAccGQAIHBgACBwYAAgcGAAHfxkAB38ZAAd/AR0YAAd/AcICGAACfwEfAxwBHxkAA38BwgIcAAN/AcICHAADfx0AA38eAAEcAR/dBAAGHBoACBwYAAgcGAAIHBgAAn8BHwN/AR8ZAAJ/AYEBA38BgQEZAAJ/AYEBA38BgQEBHRgAAn8BHwN/AR8BHRgABx8ZAAJ/AR8BHRwAAn8BgQEBHRwAAn8BgQEBHRwAAn8BHx0AAx/dBAAGHBoACBwYAAgcGAAIHBgAA38BAALCAgEdGQADfwEAAR0BwgICHRgAA38FHRgAA38CHRwAARwBHz0AAR0CAAEdHAAEHRwAAR0BwgICHRwABB3cBAAGHBoABxwZAAgcGAAIHBgAA38dAAN/AR0cAAN/AR0cAAN/AR0cAAIcAR/9BQAFHBsABxwZAAgcGAAIHBgAA38BHRwAA38BHRwAA38BwgIcAAN/AcICHAACHAEf/QUAAhweAAYcGgAIHBgACBwYAAJ/AR8BHRwAAn8BgQEBHRwAAX8BvQcBgQEBHRwAAr0HAR8BHRwAAx+dBgAEHBwABxwZAAEcAx0EHBgAAsICAh0cAAEdAcICAh0cAAEdAgABHbxeAA==")
            }]),
            dungeonDraugrMedium1: Im("dungeonDraugrMedium1", {
              x: 27,
              y: 14,
              z: 27
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Lm.d)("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")
            }]),
            dungeonDraugrSmall1: Im("dungeonDraugrSmall1", {
              x: 11,
              y: 7,
              z: 11
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Lm.d)("AgAGHBoAAsICBgABHRYAAh0CwgICAAIdAQABHRUABR0BAAMdFwADHQMAAh0BwgIBHRYAAR0FAAEdAsICAR0dAAMdtwYACRwXAAEfB38BHwEdFQABHQGBAQd/AYEBAR0VAAEdAYEBB38BgQEBHRUAAR0BgQEHfwGBAQEdFQABHQGBAQd/AYEBFgABHQUfAhwCHwEdtgYACRwBHRYACX8BHRUAAR0JfwEdFQABHQG9Bwh/AcICFQABHQG9Bwh/AR0VAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYAChwBHRYACX8BHRUAAcICCX8BHRUAAcICCX8BwgIVAAEdAb0HCH8BwgIVAAEdCX8BHRUAAR0BHwIcBQABHwEdtQYABBwDHwMcAR0WAAl/AR0WAAl/FgABwgIJfxYAAR0JfwHCAhYACX8BHRYAAR8BHAYAAR8BHbUGAAQcAx8EHBYABH8B0QwEfxcACX8XAAl/FwAJfxcACX8XAAEfBwABHLYGAAQcAx8EHBUAAR0JfwEdFQABHQl/AR0WAAl/FwAJfxcACX8XAAEfBgACHLYGAAEdCRwBHRUAAR0BzAEIfwHCAhUAAR0JfwEdFQABHQl/FwAJfwEdFgAJfwEdFgABHAQAAxwBHwEdtgYACRwBHRUAAcICCX8BwgIVAAEdCX8WAAEdCX8XAAh/Ab0HAR0WAAl/AR0WAAEfAwAEHAEfAR22BgAJHBYAAR0BHwd/AR8WAAEdAYEBB38BgQEXAAGBAQd/AYEBFwABgQEHfwGBARYAAR0BgQEHfwGBAQEdFQABHQYfARwCHwEdtwYAAx0DHBgABR0FAAEdFQADHQLCAgIAAh0ZAALCAgIABB0cAAIdAcICAR0WAAEdBQABHQLCAhcAAh0FAAMdtq4BAA==")
            }]),
            dungeonMagmaLarge1: Im("dungeonMagmaLarge1", {
              x: 40,
              y: 23,
              z: 40
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Lm.d)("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AdMLAtcDAdMLBdcDAhwFABl/BAAdfwMAHX8CAB9/AQAffwIAHn8CAB5/AgAefwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwYAGn8KABR/xQIAChwG1wMDHATXAwYcAQAJHAHXAwEAAdEDBtMLA9cDBNMLAdcDAQAC1wMLHAHXAxTTCwHXAwocAdcDFNMLAdcDChwB1wMU0wsB1wMLHAbXAwPTCwLXAwHTCwjXAwIcAwAJfwHRDA5/AdEMAn8EABx/BAAcfwQAHn8CAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BgAafwoAB38FAAh/xQIADBwC1wMPHAEAChwB1wMCAAHXAwLTCwzXAw0cAdcDEtMLAdcDCxwB1wMT0wsB1wMLHAHXAxTTCwHXAwscFNcDAhwDABt/BAAcfwQAHH8EAB5/AgAefwIAHn8CAB5/AwAdfwMAHX8DAB1/BAAcfwQAHH8EABx/BQAbfwYAGn8KAAV/CQAGf8UCAB0cAQALHAbXAwUcBdcDDxwB1wMG0wsF1wMF0wsB1wMNHALXAwfTCwPXAwfTCwHXAwwcAdcDEtMLAdcDDRwS1wMDHAMAGn8GABp/BgAafwUAHn8CAB5/AwAdfwMAHX8DAB1/AwAdfwQAHH8EABx/BAAcfwQAHH8FABt/BgALfwMADH8LAAN/CwAFf8UCAB0cAQANHALXAxwcAtcDAtMLAtcDBRwF1wMQHAHXAwTTCwLXAwMcAtcDA9MLAtcDDhwC1wME0wsG1wME0wsC1wMQHATXAwYcBNcDBRwEAA9/BAAEfwkAEH8CAAV/CAAZfwcAHX8DAB1/AwAdfwMAHX8EABx/BAAcfwQAHH8EABx/BAAcfwUADn8CAAt/BQANfwQACn8GAAp/CAAIfxoAA3/GAgAdHAEALRwC1wMdHATXAwccA9cDEhwF1wMFHATXAyUcBQANfxIADn8SAA9/EQAcfwQAHH8EABx/BAAcfwQAHH8EAA9/AgALfwQAD38DAAp/BQANfwQACn8FAA1/BAAKfwUADH8GAAl/BQAMfwYACX8HAAl/CQAHf+ACAA==")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Lm.d)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, Lm.d)("AwAdHAEAnwEcBQAJfwQABBwPAA1/BBwPAA1/BBwPAA1/BBwKfwQAD38DHAp/BAAPfwMcCn8EAA9/AhwBAAp/BQANfwQACn8FAA1/BAAKfwUADX8EAAp/BQANfwQACn8GAAt/BgAJfwYAC38GAAl/BgAKfwcACX8JAAZ/CgAHf+QCABwcAQCfARwGAAF/Ac8BBX8FAAQcDwANfwQcDwANfwQcDwANfwQcCn8FAA1/BBwKfwUADX8EHAp/BQANfwEAAhwBAAp/BQANfwQACn8FAA1/BAAKfwYADH8EAAp/BgALfwUACn8GAAt/BgAJfwcACn8GAAl/CAAIfwcACX8LAAN/DAAEf+YCABwcAgCeARwIAAN/BwAEHBEAC38EHBAADH8EHBAADH8EHAp/BgAMfwQcCn8GAAx/AxwLfwYADH8BAAIcC38HAAt/AwALfwcAC38EAAp/BwALfwQACn8IAAl/BQAKfwgACX8FAAp/CQAHfwcACX8KAAZ/CAAIf4UDABscAgAeHAEAfxwSAAQcEwAHfwIABBwTAAl/BBwSAAp/AxwLfwgACn8DHAt/CAALfwIcC38IAAt/AgALfwgAC38CAAt/CQAKfwIAC38JAAl/AwALfwkACX8DAAt/CgAHfwUACn8LAAN/CQAIfxsAA3+KAwAZHAIAHhwCAH4cLAADfxwACX8XABN/DAAUfwwAFH8MABV/CwAVfwwAFH8MABN/DgAHfwIACX8PAAN/BgAHfxsABH/HAwAdHAIAfhwuAAF/HwAFfxoADn8SAA9/EQAPfxEAD38SAA1/EwANfxQAC38XAAJ/AgADf40EABscAgAeHAIAHhwBAD8cTwAEfxwACX8XAAl/FwAIfxkAB38bAAR/kAUAGhwDAB0cAQAfHAEAHxzAxgEA")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, Lm.d)("BRwbAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AA38dAAN/HQADfx0AA38dAAN/HQACfx4AAn8eAAJ/ngMABBwcAAccGQAIHBgACBwYAAgcGAAIHHgAAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/ngMABBwcAAccGQAHHBkACBwYAAgcGAAIHHgAAX8fAAF/HwACfx4AAn8eAAJ/HgACfx4AAn8eAAJ/HgABfx8AAX+/AwADHB0ABhwaAAccGQAIHBgACBwYAAgceAABfx8AAX8fAAF/HwABfx8AAX8fAAF/HwABf58EAAEcHwAGHBoABxwZAAgcGAAIHBgACBz4BgAFHBsABxwZAAccGQAIHBgACBz4BgACHB4ABBwcAAYcGgAIHBgACByYBwADHB0ABhwaAAYcGgAHHNnGAQA=")
            }])
          },
          sm = {
            treeMapleLarge1: {
              schematic: hm.treeMapleLarge1,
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
              schematic: hm.treeMapleLarge2,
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
              schematic: hm.treeSpectralLarge1,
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
              schematic: hm.treeSpectralLarge2,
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
              schematic: hm.treePineLarge1,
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
              schematic: hm.treePineLarge2,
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
              schematic: hm.treeJungleLarge1,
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
              schematic: hm.treeJungleLarge2,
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
              schematic: hm.treePalmLarge1,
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
              schematic: hm.treePalmLarge2,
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
              schematic: am.rockSnowLarge1,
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
              schematic: am.rockSnowLarge2,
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
              schematic: am.rockSnowLarge3,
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
              schematic: am.rockJungleLarge1,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 2
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 4,
                localZ: 13,
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 2
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 16,
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 2
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 22,
                localY: 4,
                localZ: 9,
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 2
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge2: {
              schematic: am.rockJungleLarge2,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge3: {
              schematic: am.rockJungleLarge3,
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
              schematic: am.rockJungleLarge4,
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
              schematic: am.rockJungleLarge5,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            rockJungleLarge6: {
              schematic: am.rockJungleLarge6,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: []
            },
            ruinSnowSmall1: {
              schematic: Rm.ruinSnowSmall1,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 6,
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 2
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 2,
                localZ: 6,
                mobTypeDistribution: new lm.f([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall2: {
              schematic: Rm.ruinSnowSmall2,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 2
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 9,
                localZ: 8,
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 2
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 2,
                localY: 4,
                localZ: 8,
                mobTypeDistribution: new lm.f([{
                  value: "Frost Golem",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall3: {
              schematic: Rm.ruinSnowSmall3,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 10,
                localY: 7,
                localZ: 5,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 2
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 2,
                localZ: 5,
                mobTypeDistribution: new lm.f([{
                  value: "Frost Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinSnowSmall4: {
              schematic: Rm.ruinSnowSmall4,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 2
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new lm.f([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium1: {
              schematic: Rm.ruinSnowMedium1,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 2
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 4,
                localZ: 21,
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 2
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 6,
                localZ: 8,
                mobTypeDistribution: new lm.f([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowMedium2: {
              schematic: Rm.ruinSnowMedium2,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 6,
                localZ: 3,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 6,
                localZ: 13,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 15,
                localY: 2,
                localZ: 8,
                mobTypeDistribution: new lm.f([{
                  value: "Frost Zombie",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge1: {
              schematic: Rm.ruinSnowLarge1,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 21,
                localY: 20,
                localZ: 27,
                qualityDistribution: new lm.f([{
                  value: xm.e.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 21,
                localY: 20,
                localZ: 14,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinSnowLarge2: {
              schematic: Rm.ruinSnowLarge2,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 27,
                localZ: 2,
                qualityDistribution: new lm.f([{
                  value: xm.e.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 16,
                localY: 25,
                localZ: 9,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Knight",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall1: {
              schematic: Rm.ruinStoneSmall1,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 0,
                localZ: 4,
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 2
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 6,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall2: {
              schematic: Rm.ruinStoneSmall2,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 1,
                localZ: 4,
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 6,
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 2
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall3: {
              schematic: Rm.ruinStoneSmall3,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 0,
                localZ: 4,
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 2
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 1,
                localZ: 4,
                mobTypeDistribution: new lm.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall4: {
              schematic: Rm.ruinStoneSmall4,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 0,
                localZ: 1,
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 2
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 1,
                localY: 2,
                localZ: 2,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall5: {
              schematic: Rm.ruinStoneSmall5,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 7,
                localZ: 7,
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 2
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 6,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 7,
                localZ: 5,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneSmall6: {
              schematic: Rm.ruinStoneSmall6,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 2
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 8,
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 2
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 7,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 7,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium1: {
              schematic: Rm.ruinStoneMedium1,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 2,
                localZ: 5,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 6,
                localY: 9,
                localZ: 13,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium2: {
              schematic: Rm.ruinStoneMedium2,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 16,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 0,
                localZ: 9,
                mobTypeDistribution: new lm.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 7,
                localZ: 10,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium3: {
              schematic: Rm.ruinStoneMedium3,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 5,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 6,
                localZ: 25,
                mobTypeDistribution: new lm.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium4: {
              schematic: Rm.ruinStoneMedium4,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }])
              }, {
                localX: 3,
                localY: 1,
                localZ: 10,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 6,
                localZ: 5,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 6,
                localZ: 19,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium5: {
              schematic: Rm.ruinStoneMedium5,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 1,
                localZ: 4,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium6: {
              schematic: Rm.ruinStoneMedium6,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 3,
                localZ: 20,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 12,
                qualityDistribution: new lm.f([{
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 6,
                localZ: 9,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 13,
                localY: 1,
                localZ: 16,
                mobTypeDistribution: new lm.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium7: {
              schematic: Rm.ruinStoneMedium7,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 18,
                localZ: 9,
                qualityDistribution: new lm.f([{
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 1,
                localZ: 5,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 9,
                localY: 1,
                localZ: 7,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 13,
                localZ: 5,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium8: {
              schematic: Rm.ruinStoneMedium8,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 2
                }])
              }, {
                localX: 6,
                localY: 14,
                localZ: 4,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 2,
                localZ: 2,
                qualityDistribution: new lm.f([{
                  value: xm.e.RARE,
                  weight: 1
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new lm.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 3,
                localZ: 4,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium9: {
              schematic: Rm.ruinStoneMedium9,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 11,
                localY: 2,
                localZ: 11,
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 0,
                localZ: 1,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 2,
                localZ: 3,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 2,
                localZ: 9,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium10: {
              schematic: Rm.ruinStoneMedium10,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 11,
                localZ: 13,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 23,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 19,
                localZ: 23,
                qualityDistribution: new lm.f([{
                  value: xm.e.RARE,
                  weight: 1
                }, {
                  value: xm.e.EPIC,
                  weight: 2
                }, {
                  value: xm.e.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 15,
                localZ: 23,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 2,
                localZ: 20,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 3,
                localZ: 2,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }]
            },
            ruinStoneMedium11: {
              schematic: Rm.ruinStoneMedium11,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 2,
                localY: 11,
                localZ: 14,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 15,
                localZ: 14,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 3,
                localY: 16,
                localZ: 15,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 1,
                localZ: 14,
                mobTypeDistribution: new lm.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge1: {
              schematic: Rm.ruinStoneLarge1,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 2
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 15,
                localY: 13,
                localZ: 11,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 6,
                localY: 22,
                localZ: 19,
                qualityDistribution: new lm.f([{
                  value: xm.e.RARE,
                  weight: 1
                }, {
                  value: xm.e.EPIC,
                  weight: 2
                }, {
                  value: xm.e.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 7,
                localY: 0,
                localZ: 18,
                qualityDistribution: new lm.f([{
                  value: xm.e.RARE,
                  weight: 1
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 8,
                localY: 22,
                localZ: 17,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 14,
                localY: 1,
                localZ: 8,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 16,
                localZ: 14,
                mobTypeDistribution: new lm.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge2: {
              schematic: Rm.ruinStoneLarge2,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 2
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 5,
                localY: 13,
                localZ: 21,
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 2
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 22,
                localZ: 22,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 23,
                localZ: 30,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 20,
                qualityDistribution: new lm.f([{
                  value: xm.e.EPIC,
                  weight: 1
                }, {
                  value: xm.e.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 11,
                localZ: 26,
                qualityDistribution: new lm.f([{
                  value: xm.e.RARE,
                  weight: 1
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 4,
                localY: 25,
                localZ: 26,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 9,
                localY: 16,
                localZ: 24,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 2,
                localZ: 26,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 17,
                localY: 7,
                localZ: 8,
                mobTypeDistribution: new lm.f([{
                  value: "Cave Golem",
                  weight: 1
                }])
              }]
            },
            ruinStoneLarge3: {
              schematic: Rm.ruinStoneLarge3,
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
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 1
                }])
              }, {
                localX: 16,
                localY: 24,
                localZ: 31,
                qualityDistribution: new lm.f([{
                  value: xm.e.EPIC,
                  weight: 1
                }, {
                  value: xm.e.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 13,
                localZ: 5,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 4,
                localY: 15,
                localZ: 20,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 1,
                localZ: 22,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 32,
                localY: 2,
                localZ: 23,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 17,
                localY: 2,
                localZ: 13,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 2,
                localZ: 30,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Zombie",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 15,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 18,
                localY: 15,
                localZ: 25,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 24,
                localZ: 31,
                mobTypeDistribution: new lm.f([{
                  value: "Draugr Skeleton",
                  weight: 1
                }])
              }]
            },
            dungeonDraugrSmall1: {
              schematic: Nm.dungeonDraugrSmall1,
              groundingPoints: "centre",
              groundingRadius: 4,
              clearingRadiusSquared: 0,
              undergroundYInterval: {
                RH: -15,
                kH: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 7,
                localY: 1,
                localZ: 1,
                qualityDistribution: new lm.f([{
                  value: xm.e.COMMON,
                  weight: 1
                }, {
                  value: xm.e.UNCOMMON,
                  weight: 2
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 5,
                localY: 1,
                localZ: 5,
                mobTypeDistribution: new lm.f([{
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
              schematic: Nm.dungeonDraugrMedium1,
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
                RH: -40,
                kH: -97
              },
              yOffset: -2,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 1,
                localZ: 8,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 1,
                localZ: 18,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 13,
                localY: 1,
                localZ: 13,
                mobTypeDistribution: new lm.f([{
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
              schematic: Nm.dungeonDraugrLarge1,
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
                RH: -60,
                kH: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 1,
                localY: 4,
                localZ: 30,
                qualityDistribution: new lm.f([{
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }, {
                  value: xm.e.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 1,
                qualityDistribution: new lm.f([{
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }, {
                  value: xm.e.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 4,
                localZ: 9,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }, {
                localX: 10,
                localY: 4,
                localZ: 38,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 2
                }, {
                  value: xm.e.EPIC,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 10,
                localY: 4,
                localZ: 9,
                mobTypeDistribution: new lm.f([{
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
                mobTypeDistribution: new lm.f([{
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
              schematic: Nm.dungeonMagmaLarge1,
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
                RH: -70,
                kH: -95
              },
              yOffset: -4,
              transformationsEnabled: !0,
              chestLocations: [{
                localX: 6,
                localY: 6,
                localZ: 32,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 33,
                localY: 6,
                localZ: 7,
                qualityDistribution: new lm.f([{
                  value: xm.e.UNCOMMON,
                  weight: 1
                }, {
                  value: xm.e.RARE,
                  weight: 1
                }])
              }, {
                localX: 19,
                localY: 6,
                localZ: 20,
                qualityDistribution: new lm.f([{
                  value: xm.e.EPIC,
                  weight: 2
                }, {
                  value: xm.e.LEGENDARY,
                  weight: 1
                }])
              }, {
                localX: 20,
                localY: 6,
                localZ: 18,
                qualityDistribution: new lm.f([{
                  value: xm.e.EPIC,
                  weight: 2
                }, {
                  value: xm.e.LEGENDARY,
                  weight: 1
                }])
              }],
              spawnerBlockLocations: [{
                localX: 12,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new lm.f([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 12,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new lm.f([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 12,
                mobTypeDistribution: new lm.f([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }, {
                localX: 27,
                localY: 6,
                localZ: 27,
                mobTypeDistribution: new lm.f([{
                  value: "Magma Golem",
                  weight: 1
                }])
              }]
            }
          },
          pm = [{
            FH: "ruinStoneSmall1",
            frequency: .15
          }, {
            FH: "ruinStoneSmall2",
            frequency: .15
          }, {
            FH: "ruinStoneSmall3",
            frequency: .15
          }, {
            FH: "ruinStoneSmall4",
            frequency: .15
          }, {
            FH: "ruinStoneMedium1",
            frequency: .15
          }, {
            FH: "ruinStoneSmall5",
            frequency: .15
          }, {
            FH: "ruinStoneSmall6",
            frequency: .15
          }, {
            FH: "ruinStoneMedium2",
            frequency: .15
          }, {
            FH: "ruinStoneMedium3",
            frequency: .15
          }, {
            FH: "ruinStoneMedium4",
            frequency: .15
          }, {
            FH: "ruinStoneMedium5",
            frequency: .15
          }, {
            FH: "ruinStoneMedium6",
            frequency: .15
          }, {
            FH: "ruinStoneMedium7",
            frequency: .15
          }, {
            FH: "ruinStoneMedium8",
            frequency: .15
          }, {
            FH: "ruinStoneMedium9",
            frequency: .15
          }, {
            FH: "ruinStoneMedium10",
            frequency: .15
          }, {
            FH: "ruinStoneMedium11",
            frequency: .15
          }, {
            FH: "ruinStoneLarge1",
            frequency: .15
          }, {
            FH: "ruinStoneLarge2",
            frequency: .15
          }, {
            FH: "ruinStoneLarge3",
            frequency: .15
          }],
          Mm = [{
            FH: "treeMapleLarge1",
            frequency: 1
          }, {
            FH: "treeMapleLarge2",
            frequency: 1.5
          }],
          Km = {
            ruins: [{
              FH: "ruinStoneSmall1",
              frequency: .3
            }, {
              FH: "ruinStoneSmall2",
              frequency: .3
            }, {
              FH: "ruinStoneSmall3",
              frequency: .3
            }, {
              FH: "ruinStoneSmall4",
              frequency: .3
            }, {
              FH: "ruinStoneMedium1",
              frequency: .3
            }, {
              FH: "ruinStoneSmall5",
              frequency: .3
            }, {
              FH: "ruinStoneSmall6",
              frequency: .3
            }, {
              FH: "ruinStoneMedium2",
              frequency: .3
            }, {
              FH: "ruinStoneMedium3",
              frequency: .3
            }, {
              FH: "ruinStoneMedium4",
              frequency: .3
            }, {
              FH: "ruinStoneMedium5",
              frequency: .3
            }, {
              FH: "ruinStoneMedium6",
              frequency: .3
            }, {
              FH: "ruinStoneMedium7",
              frequency: .3
            }, {
              FH: "ruinStoneMedium8",
              frequency: .3
            }, {
              FH: "ruinStoneMedium9",
              frequency: .3
            }, {
              FH: "ruinStoneMedium10",
              frequency: .3
            }, {
              FH: "ruinStoneMedium11",
              frequency: .3
            }, {
              FH: "ruinStoneLarge1",
              frequency: .3
            }, {
              FH: "ruinStoneLarge2",
              frequency: .3
            }, {
              FH: "ruinStoneLarge3",
              frequency: .3
            }],
            trees: [{
              FH: "treeMapleLarge1",
              frequency: 2
            }, {
              FH: "treeMapleLarge2",
              frequency: 3
            }]
          },
          Qm = {
            ruins: Km.ruins,
            trees: [{
              FH: "treePineLarge1",
              frequency: 5
            }, {
              FH: "treePineLarge2",
              frequency: 5
            }]
          },
          qm = [{
            FH: "dungeonDraugrSmall1",
            frequency: 45
          }, {
            FH: "dungeonDraugrMedium1",
            frequency: 10
          }, {
            FH: "dungeonDraugrLarge1",
            frequency: 10
          }, {
            FH: "dungeonMagmaLarge1",
            frequency: 25
          }],
          cm = pm.map((mm => {
            let {
              FH: Hm
            } = mm;
            return Hm
          }));

        function Xm(mm) {
          for (var Hm = arguments.length, Um = new Array(Hm > 1 ? Hm - 1 : 0), dm = 1; dm < Hm; dm++) Um[dm - 1] = arguments[dm];
          return tm(mm, Um.flat().map((mm => {
            let {
              FH: Hm,
              frequency: Um
            } = mm;
            return {
              prefab: Hm,
              frequency: Um
            }
          })))
        }

        function tm(mm, Hm) {
          let Um = 0;
          for (const dm of Hm) Um += dm.frequency;
          if (Um > 100) throw new Error(`Total frequency of prefabs exceeds 100: ${Um}`);
          return {
            density: mm,
            frequencyParams: {
              noPrefabFrequency: 100 - Um,
              prefabFrequencies: Hm
            }
          }
        }
        class jm {
          constructor(mm, Hm, Um, dm, xm) {
            let {
              oreGenerator: Am
            } = xm, Bm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
            this.minDistanceFromOrigin = 0, this.offsettedHeight = -5, this.topsoilBlockType = void 0, this.lowsoilBlockType = void 0, this.topwaterBlockType = void 0, this.blockMetadata = void 0, this.Bb = void 0, this.treeMinDist = 5, this.hasScatteredLakes = !1, this._heightmapSimplex = void 0, this.worldGenerator = void 0, this.oreGenerator = void 0, this.floraGenerator = void 0, this.maxCactusHeight = 4, this.grassChance = .0225, this.tallGrassChance = .0025, this.cornChance = 0, this.spectralGrassChance = 0, this.pineGrassChance = 0, this.pineFernChance = 0, this.jungleTallGrassChance = 0, this.catnipChance = 0, this.autumnFernChance = 0, this.maxFloraHeight = this.maxCactusHeight, this.flowerPatchDistApart = 35, this.defaultFlowerInsidePatchSpawnChance = .5, this.defaultFlowerPatchRadius = 3, this.poppyChance = 100, this.daisyChance = 100, this.pinkTulipChance = 100, this.cactusChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.bluebellChance = 0, this.alliumChance = 0, this.fallenMapleLeavesChance = 0, this.fallenCherryLeavesChance = 0, this.melonChance = 0, this.watermelonChance = 0, this.pumpkinChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cottonChance = 0, this.chiliPepperChance = 0, this.lavaChiliPepperChance = 0, this.shadowRoseChance = 0, this.fallenPineConeChance = 0, this.mapleTreeChance = 1, this.pineTreeChance = 0, this.plumTreeChance = 0, this.cedarTreeChance = 0, this.aspenTreeChance = 0, this.jungleTreeChance = 0, this.palmTreeChance = 0, this.autumnMapleTreeChance = 0, this.pearTreeChance = 0, this.cherryTreeChance = 0, this.spectralTreeChance = 0, this.mangoTreeChance = 0, this.autumnAspenTreeChance = 0, this.deadTreeChance = 0, this.fallenLogChance = 0, this.waterKept = 1, this.strataDepth = 0, this.maxSurfacePrefabRelief = null, this.key = "base", this.seed = void 0, this.tags = [], this.totalTreeChance = void 0, this.treeChances = void 0, this.prefabDataPerType = void 0, this.Bb = mm, this.blockMetadata = Hm, this.seed = dm, this.topsoilBlockType = Hm["Grass Block"].id, this.lowsoilBlockType = Hm.Dirt.id, this.topwaterBlockType = Hm.Water.id, this.worldGenerator = Um, this.oreGenerator = Am;
            const Pm = Math.ceil(Um.prefabSize / 2),
              Lm = {
                [Dm.j.SURFACE]: Bm,
                [Dm.j.UNDERGROUND]: Xm(Dm.i.MEDIUM, qm)
              };
            this.prefabDataPerType = Object.fromEntries(Object.values(Dm.j).filter((mm => Number.isInteger(mm))).map((mm => Number(mm))).map((mm => {
              const Hm = Lm[mm];
              if (!Hm || 0 === Hm.frequencyParams.prefabFrequencies.length) return [mm, null];
              const {
                density: dm,
                frequencyParams: xm
              } = Hm;
              return [mm, {
                density: dm,
                distribution: new lm.f([...xm.noPrefabFrequency > 0 ? [{
                  weight: xm.noPrefabFrequency,
                  value: null
                }] : [], ...xm.prefabFrequencies.map((mm => {
                  let {
                    prefab: Hm,
                    frequency: dm
                  } = mm;
                  const xm = "string" === typeof Hm ? {
                      ...sm[Hm],
                      name: Hm
                    } : Hm,
                    Am = xm.name;
                  if ("string" !== typeof Hm && Object.hasOwn(sm, Am)) throw new Error(`Prefab definition "${Am}" has a built-in prefab's name`);
                  const Dm = Math.floor(Math.sqrt(xm.clearingRadiusSquared));
                  if (Dm > Pm) throw new Error(`Prefab ${Am} has clearing radius ${Dm} which is greater than the world generator's prefab radius ${Pm}`);
                  if (xm.groundingRadius > Um.maxPrefabGroundingRadius) throw new Error(`Prefab ${Am} has grounding radius ${xm.groundingRadius} which is greater than the world generator's max prefab grounding radius of ${Um.maxPrefabGroundingRadius}`);
                  if ("centre" !== xm.groundingPoints && 0 === xm.groundingPoints.length) throw new Error(`Prefab ${Am} has no grounding points`);
                  const Bm = xm.schematic.dimensions;
                  if (Bm.x > Um.prefabSize || Bm.y > Um.prefabSize || Bm.z > Um.prefabSize) throw new Error(`Prefab ${Am} has dimensions ${JSON.stringify(Bm)} which are too large for the world generator's prefab size of ${Um.prefabSize}`);
                  return {
                    weight: dm,
                    value: {
                      ...xm,
                      dimensionX: Bm.x,
                      dimensionY: Bm.y,
                      dimensionZ: Bm.z
                    }
                  }
                }))])
              }]
            })))
          }
          init() {
            this.floraGenerator = new Am.e(this.blockMetadata, this.Bb, `${this.seed}flora`, this.grassChance, this.tallGrassChance, this.cornChance, this.spectralGrassChance, this.pineGrassChance, this.pineFernChance, this.jungleTallGrassChance, this.catnipChance, this.autumnFernChance, {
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
              treeType: xm.w.Maple,
              chance: this.mapleTreeChance
            }, {
              treeType: xm.w.Pine,
              chance: this.pineTreeChance
            }, {
              treeType: xm.w.Plum,
              chance: this.plumTreeChance
            }, {
              treeType: xm.w.Cedar,
              chance: this.cedarTreeChance
            }, {
              treeType: xm.w.Aspen,
              chance: this.aspenTreeChance
            }, {
              treeType: xm.w.Jungle,
              chance: this.jungleTreeChance
            }, {
              treeType: xm.w.Palm,
              chance: this.palmTreeChance
            }, {
              treeType: xm.w.AutumnMaple,
              chance: this.autumnMapleTreeChance
            }, {
              treeType: xm.w.Pear,
              chance: this.pearTreeChance
            }, {
              treeType: xm.w.Cherry,
              chance: this.cherryTreeChance
            }, {
              treeType: xm.w.Spectral,
              chance: this.spectralTreeChance
            }, {
              treeType: xm.w.Mango,
              chance: this.mangoTreeChance
            }, {
              treeType: xm.w.AutumnAspen,
              chance: this.autumnAspenTreeChance
            }, {
              treeType: xm.w.Dead,
              chance: this.deadTreeChance
            }, {
              treeType: xm.w.FallenLog,
              chance: this.fallenLogChance
            }], this.totalTreeChance = 0;
            for (const {
                chance: mm
              }
              of this.treeChances) this.totalTreeChance += mm
          }
          xzId(mm, Hm) {
            return `${mm}|${Hm}`
          }
          getHeightmapVal(mm, Hm) {
            return this.offsettedHeight + this._heightmapSimplex.getOctaves(mm, Hm)
          }
          carveGround(mm, Hm, Um) {
            return null
          }
          getTopsoilBlock(mm, Hm, Um) {
            return this.topsoilBlockType
          }
          getLowsoilBlockType(mm, Hm, Um, dm) {
            return this.lowsoilBlockType
          }
          getStrataBlock(mm, Hm, Um, dm) {
            return 0
          }
          wastelandTables() {
            return null
          }
          getDryBedBlock(mm, Hm, Um) {
            return this.getTopsoilBlock(mm, Hm, Um)
          }
          getTotalTreeChance() {
            return this.totalTreeChance
          }
          hasPrefabs(mm, Hm) {
            const Um = this.prefabDataPerType[mm];
            return null !== Um && Um.density === Hm
          }
          canPlaceSurfacePrefab(mm, Hm) {
            return !0
          }
          allowsPrefab(mm, Hm, Um, dm, xm) {
            return !0
          }
          getRandomPrefab(mm, Hm, Um) {
            const dm = this.prefabDataPerType[Hm];
            return null === dm || dm.density !== Um ? null : dm.distribution.sample(mm)
          }
        }
        class Zm extends jm {
          constructor(mm, Hm, Um, xm, Am) {
            super(mm, Hm, Um, `${xm}Desert`, Am, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null), this.key = "desert", this.grassChance = 0, this.tallGrassChance = 0, this.cactusChance = 6e-4, this.flowerPatchDistApart = 200, this.chiliPepperChance = 30, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.treeMinDist = null, this.topsoilBlockType = Hm.Sand.id, this.lowsoilBlockType = Hm.Sand.id, this._heightmapSimplex = new dm.i([{
              amplitude: 2,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${xm}DesertBiomeHeightMap`)
          }
        }
        class Cm extends Zm {
          constructor() {
            super(...arguments), this.key = "manyCactusDesert", this.cactusChance = .05
          }
        }
        class nm extends Zm {
          constructor(mm, Hm, Um, Am, Bm) {
            super(mm, Hm, Um, Am, Bm, Xm(Dm.i.VERY_HIGH, [{
              FH: "treePalmLarge1",
              frequency: 45
            }, {
              FH: "treePalmLarge2",
              frequency: 45
            }])), this.key = "oasis", this.hasScatteredLakes = !0, this.maxPrefabDistFromLakeEdge = 18, this.tags.push(xm.c.OASIS), this._heightmapSimplex = new dm.i([{
              amplitude: 1,
              frequency: 1 / 90
            }, {
              amplitude: .5,
              frequency: 1 / 35
            }], `${Am}OasisBiomeHeightMap`)
          }
          canPlaceSurfacePrefab(mm, Hm) {
            return !(this.worldGenerator.getDistToLakeEdge(mm, Hm, this.maxPrefabDistFromLakeEdge) > this.maxPrefabDistFromLakeEdge)
          }
        }
        class om extends Zm {
          constructor(mm, Hm, Um, dm, xm) {
            super(mm, Hm, Um, `${dm}RedDesert`, xm), this.key = "redDesert", this.chiliPepperChance = 30, this.lavaChiliPepperChance = 30, this.topsoilBlockType = Hm["Red Sand"].id, this.lowsoilBlockType = Hm["Red Sand"].id
          }
        }
        class zm extends jm {
          constructor(mm, Hm, Um, Am, Bm) {
            super(mm, Hm, Um, `${Am}Plains`, Bm, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Xm(Dm.i.MEDIUM, pm, Mm)), this.key = "plains", this.grassChance = .162, this.tallGrassChance = .016, this.flowerPatchDistApart = 20, this.forgetMeNotChance = 100, this.whiteTulipChance = 100, this.orangeTulipChance = 100, this.redTulipChance = 100, this.dandelionChance = 100, this.alliumChance = 100, this.watermelonChance = 20, this.cottonChance = 30, this.tags.push(xm.c.PLAINS), this.topsoilBlockType = Hm["Grass Block"].id, this.lowsoilBlockType = Hm.Dirt.id, this.treeMinDist = 75, this._heightmapSimplex = new dm.i([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${Am}PlainsBiomeHeightMap`)
          }
        }
        class Jm extends zm {
          constructor() {
            super(...arguments), this.key = "tallGrassPlains", this.grassChance = .06, this.tallGrassChance = .12
          }
        }
        class um extends zm {
          constructor(mm, Hm, Um, dm, xm) {
            super(mm, Hm, Um, dm, xm, Xm(Dm.i.MEDIUM, [{
              FH: "treeMapleLarge1",
              frequency: 6
            }, {
              FH: "treeMapleLarge2",
              frequency: 9
            }])), this.key = "meadowPlains", this.grassChance = .12, this.tallGrassChance = .24, this.cornChance = 25e-5, this.flowerPatchDistApart = 5
          }
        }
        class Tm extends zm {
          constructor(mm, Hm, Um, dm, xm) {
            super(mm, Hm, Um, dm, xm, Xm(Dm.i.MEDIUM, Mm)), this.key = "snowyPlains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 9e-4, this.tallGrassChance = 1e-4, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 10, this.cottonChance = 0, this.topsoilBlockType = Hm.Snow.id, this.topwaterBlockType = Hm.Ice.id
          }
        }
        class em extends jm {
          constructor(mm, Hm, Um, xm, Am) {
            super(mm, Hm, Um, `${xm}Forest`, Am, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Xm(Dm.i.MEDIUM, Km.ruins, Km.trees)), this.key = "forest", this.mapleTreeChance = 15, this.aspenTreeChance = 1, this.flowerPatchDistApart = 28, this.redMushroomChance = 8, this.brownMushroomChance = 8, this.fatRedMushroomChance = 8, this.fatBrownMushroomChance = 8, this.melonChance = 30, this.topsoilBlockType = Hm["Grass Block"].id, this.lowsoilBlockType = Hm.Dirt.id, this.treeMinDist = 6, this._heightmapSimplex = new dm.i([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${xm}ForestBiomeHeightMap`)
          }
        }
        class Sm extends em {
          constructor() {
            super(...arguments), this.key = "plumForest", this.pumpkinChance = 30, this.melonChance = 0, this.aspenTreeChance = 0, this.plumTreeChance = 1
          }
        }
        class rm extends em {
          constructor() {
            super(...arguments), this.key = "pearForest", this.melonChance = 30, this.aspenTreeChance = 0, this.pearTreeChance = 1
          }
        }
        class gm extends em {
          constructor(mm, Hm, Um, dm, Am) {
            super(mm, Hm, Um, dm, Am, Xm(Dm.i.MEDIUM, Km.ruins)), this.key = "autumnForest", this.flowerPatchDistApart = 13, this.fallenMapleLeavesChance = 800, this.pumpkinChance = 30, this.melonChance = 0, this.autumnFernChance = .01, this.autumnMapleTreeChance = 15, this.autumnAspenTreeChance = 1, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.tags.push(xm.c.AUTUMN)
          }
        }
        class ym extends em {
          constructor(mm, Hm, Um, dm, xm) {
            super(mm, Hm, Um, dm, xm, Xm(Dm.i.HIGH, [{
              FH: "treeJungleLarge1",
              frequency: 20
            }, {
              FH: "treeJungleLarge2",
              frequency: 20
            }, {
              FH: "rockJungleLarge1",
              frequency: 8
            }, {
              FH: "rockJungleLarge2",
              frequency: 8
            }, {
              FH: "rockJungleLarge3",
              frequency: 8
            }, {
              FH: "rockJungleLarge4",
              frequency: 8
            }, {
              FH: "rockJungleLarge5",
              frequency: 8
            }, {
              FH: "rockJungleLarge6",
              frequency: 8
            }])), this.key = "jungleForest", this.minDistanceFromOrigin = 200, this.grassChance = .01, this.tallGrassChance = .02, this.jungleTallGrassChance = .04, this.catnipChance = .02, this.flowerPatchDistApart = 12, this.melonChance = 0, this.fatRedMushroomChance = 12, this.fatBrownMushroomChance = 12, this.aspenTreeChance = 0, this.mapleTreeChance = 0, this.jungleTreeChance = 10, this.palmTreeChance = 2, this.mangoTreeChance = 2, this.topsoilBlockType = Hm["Jungle Grass Block"].id
          }
        }
        class Em extends em {
          constructor(mm, Hm, Um, dm, xm) {
            super(mm, Hm, Um, dm, xm, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Xm(Dm.i.MEDIUM, Qm.ruins, Qm.trees)), this.key = "pineForest", this.minDistanceFromOrigin = 200, this.grassChance = 0, this.tallGrassChance = 0, this.pineGrassChance = .02, this.pineFernChance = .01, this.flowerPatchDistApart = 15, this.melonChance = 0, this.fallenPineConeChance = 250, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.pineTreeChance = 15, this.cedarTreeChance = 1, this.cranberryChance = 1, this.topsoilBlockType = Hm["Pine Grass Block"].id
          }
        }
        class Vm extends Em {
          constructor(mm, Hm, Um, dm, xm) {
            super(mm, Hm, Um, dm, xm), this.key = "snowyPineForest", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cranberryChance = 10, this.fallenPineConeChance = 5, this.pineGrassChance = .004, this.pineFernChance = .001, this.topsoilBlockType = Hm.Snow.id, this.topwaterBlockType = Hm.Ice.id
          }
        }
        class Wm extends em {
          constructor(mm, Hm, Um, dm, xm) {
            super(mm, Hm, Um, `${dm}Blue`, xm), this.key = "bluebellForest", this.bluebellChance = 10, this.melonChance = 0, this.flowerPatchDistApart = 12, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class Om extends em {
          constructor(mm, Hm, Um, dm, xm) {
            super(mm, Hm, Um, dm, xm, Xm(Dm.i.MEDIUM, Km.trees)), this.key = "cherryForest", this.mapleTreeChance = 1, this.aspenTreeChance = 1, this.cherryTreeChance = 15, this.flowerPatchDistApart = 12, this.defaultFlowerInsidePatchSpawnChance = .4, this.defaultFlowerPatchRadius = 10, this.fallenCherryLeavesChance = 500, this.melonChance = 0, this.poppyChance = 0, this.daisyChance = 50, this.pinkTulipChance = 150, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.brownMushroomChance = 0
          }
        }
        class fm extends jm {
          constructor(mm, Hm, Um, xm, Am) {
            super(mm, Hm, Um, `${xm}RollingHills`, Am), this.key = "rollingHills", this.riceChance = 30, this.topsoilBlockType = Hm["Grass Block"].id, this.treeMinDist = 25, this.offsettedHeight = 20, this._heightmapSimplex = new dm.i([{
              amplitude: 20,
              frequency: .005
            }, {
              amplitude: 4,
              frequency: 1 / 70
            }], `${xm}RollingHillsBiomeHeightMap`)
          }
        }
        class Gm extends jm {
          constructor(mm, Hm, Um, xm, Am) {
            super(mm, Hm, Um, `${xm}SnowyMountains`, Am), this.key = "snowyMountains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.ridgedNoiseAmplitude = void 0, this.ridgedNoiseOctave1 = void 0, this.ridgedNoiseOctave2 = void 0, this.nonRidgedNoise = void 0, this.treeMinDist = 50, this.offsettedHeight = 0, this.ridgedNoiseOctave1 = new dm.i([{
              amplitude: 80,
              frequency: .005
            }], `${xm}SnowyMountainsBiomeRidgedNoise`), this.ridgedNoiseOctave2 = new dm.i([{
              amplitude: 20,
              frequency: 1 / 120
            }], `${xm}SnowyMountainsBiomeRidgedNoiseOctave2`), this.nonRidgedNoise = new dm.i([{
              amplitude: 8,
              frequency: 1 / 120
            }], `${xm}SnowyMountainsBiomeNonRidgedNoise`), this.ridgedNoiseAmplitude = (0, dm.E)(this.ridgedNoiseOctave1) + (0, dm.E)(this.ridgedNoiseOctave2)
          }
          getHeightmapVal(mm, Hm) {
            const Um = this.ridgedNoiseAmplitude - Math.abs(this.ridgedNoiseOctave1.getOctaves(mm, Hm)) - Math.abs(this.ridgedNoiseOctave2.getOctaves(mm, Hm));
            return this.offsettedHeight + Um + this.nonRidgedNoise.getOctaves(mm, Hm)
          }
          getTopsoilBlock(mm, Hm, Um) {
            return Hm > 80 ? this.blockMetadata.Snow.id : Hm > 60 ? this.blockMetadata.Stone.id : this.blockMetadata["Grass Block"].id
          }
          getLowsoilBlockType(mm, Hm, Um, dm) {
            return Hm > 85 && Hm >= dm - 2 ? this.blockMetadata.Snow.id : Hm > 57 ? this.blockMetadata.Stone.id : Hm > 53 ? this.blockMetadata["Rocky Dirt"].id : this.blockMetadata.Dirt.id
          }
        }
        class wm extends zm {
          constructor(mm, Hm, Um, xm, Am) {
            super(mm, Hm, Um, xm, Am, Xm(Dm.i.HIGH, [{
              FH: "treeSpectralLarge1",
              frequency: 4
            }, {
              FH: "treeSpectralLarge2",
              frequency: 4
            }, {
              FH: "rockSnowLarge1",
              frequency: 18
            }, {
              FH: "rockSnowLarge2",
              frequency: 18
            }, {
              FH: "rockSnowLarge3",
              frequency: 18
            }, {
              FH: "ruinSnowSmall1",
              frequency: 4
            }, {
              FH: "ruinSnowSmall2",
              frequency: 4
            }, {
              FH: "ruinSnowSmall3",
              frequency: 4
            }, {
              FH: "ruinSnowSmall4",
              frequency: 4
            }, {
              FH: "ruinSnowMedium1",
              frequency: 4
            }, {
              FH: "ruinSnowMedium2",
              frequency: 4
            }, {
              FH: "ruinSnowLarge1",
              frequency: 3
            }, {
              FH: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsPlains", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.mapleTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .02, this.spectralTreeChance = 1, this.shadowRoseChance = 8, this.topsoilBlockType = Hm["Packed Snow"].id, this.lowsoilBlockType = Hm.Snow.id, this.topwaterBlockType = Hm.Ice.id, this._heightmapSimplex = new dm.i([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${xm}FrozenBadlandsPlainsHeightMap`)
          }
        }
        class Ym extends em {
          constructor(mm, Hm, Um, xm, Am) {
            super(mm, Hm, Um, xm, Am, Xm(Dm.i.HIGH, [{
              FH: "treeSpectralLarge1",
              frequency: 8
            }, {
              FH: "treeSpectralLarge2",
              frequency: 8
            }, {
              FH: "rockSnowLarge1",
              frequency: 4
            }, {
              FH: "rockSnowLarge2",
              frequency: 4
            }, {
              FH: "rockSnowLarge3",
              frequency: 4
            }, {
              FH: "ruinSnowSmall1",
              frequency: 6
            }, {
              FH: "ruinSnowSmall2",
              frequency: 6
            }, {
              FH: "ruinSnowSmall3",
              frequency: 6
            }, {
              FH: "ruinSnowSmall4",
              frequency: 6
            }, {
              FH: "ruinSnowMedium1",
              frequency: 4
            }, {
              FH: "ruinSnowMedium2",
              frequency: 4
            }, {
              FH: "ruinSnowLarge1",
              frequency: 3
            }, {
              FH: "ruinSnowLarge2",
              frequency: 3
            }])), this.key = "frozenBadlandsForest", this.minDistanceFromOrigin = 400, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTulipChance = 0, this.redTulipChance = 0, this.dandelionChance = 0, this.alliumChance = 0, this.watermelonChance = 0, this.riceChance = 0, this.cranberryChance = 0, this.cottonChance = 0, this.melonChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance = 0, this.brownMushroomChance = 0, this.fatBrownMushroomChance = 0, this.mapleTreeChance = 0, this.aspenTreeChance = 0, this.flowerPatchDistApart = 35, this.spectralGrassChance = .08, this.spectralTreeChance = 8, this.shadowRoseChance = 8, this.topsoilBlockType = Hm["Packed Snow"].id, this.lowsoilBlockType = Hm.Snow.id, this.topwaterBlockType = Hm.Ice.id, this.treeMinDist = 7, this._heightmapSimplex = new dm.i([{
              amplitude: 3,
              frequency: 1 / 70
            }, {
              amplitude: 1,
              frequency: 1 / 30
            }], `${xm}FrozenBadlandsForestHeightMap`)
          }
        }
        class im extends jm {
          constructor(mm, Hm, Um, Am, Dm, Bm) {
            super(mm, Hm, Um, `${Am}Custom_${Bm.TH}_${Bm.eH}`, Dm), this.key = "custom", this.grassChance = 0, this.tallGrassChance = 0, this.mapleTreeChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.flowerPatchDistApart = null, this.treeMinDist = null, this.topsoilBlockType = (0, xm.F)(Bm.TH, Hm), this.lowsoilBlockType = (0, xm.F)(Bm.eH, Hm), this._heightmapSimplex = new dm.i([{
              amplitude: 4,
              frequency: 1 / 70
            }, {
              amplitude: 2,
              frequency: 1 / 30
            }], `${Am}CustomBiomeHeightMap`)
          }
        }
      },
      66944: (mm, Hm, Um) => {
        Um.d(Hm, {
          b: () => Fm,
          c: () => Rm,
          g: () => km,
          k: () => bm
        });
        var dm = Um(66892),
          xm = Um(66905),
          Am = Um(66842),
          Dm = Um(469),
          Bm = Um(66833),
          Pm = Um(4732),
          Lm = Um(66883);
        class Fm {
          constructor(mm, Hm, Um, xm, Dm, Pm) {
            this.biomePointGen = void 0, this.biomeOffsetSimplex = void 0, this.biomeOffsetBound = void 0, this.veryHighSurfacePrefabCells = new WeakMap, this.baseBiome = void 0, this.biomesTotalFrequency = void 0, this.JH = void 0, this.anyStrata = void 0, this.biomeFrequencies = void 0, this.seed = void 0, this.blockMetadata = void 0, this.Bb = void 0, this.mostRecentlyAccessedPtForBiome = [0, 0], this.mostRecentlyAccessedBiome = void 0, this.biomesByPoint = new Map, this.mostRecentlyAccessedModifierPt = [0, 0], this.mostRecentlyAccessedModifier = void 0, this.lastBiomeOffsetAtX = NaN, this.lastBiomeOffsetAtZ = NaN, this.lastBiomeOffsets = [0, 0], this.lastScatteredLakeCellX = NaN, this.lastScatteredLakeCellZ = NaN, this.lastScatteredLakeCellResult = !1, this.seed = Um, this.blockMetadata = Dm, this.Bb = xm, this.biomePointGen = new Bm.c("biome", 150, !1, !0, Um, 3, xm), this.biomeOffsetSimplex = new Am.i([{
              amplitude: 1,
              frequency: .2
            }, {
              amplitude: 5,
              frequency: 1 / 70
            }], `${Um}BiomeOffsetSimplex`), this.biomeOffsetBound = Math.ceil((0, Am.E)(this.biomeOffsetSimplex)), this.baseBiome = new dm.j(xm, Dm, mm, Um, {
              oreGenerator: Hm
            }), this.baseBiome.init(), this.JH = Pm, this.anyStrata = Pm.some((mm => {
              let {
                biome: Hm
              } = mm;
              return Hm.strataDepth > 0
            })), this.biomesTotalFrequency = 0, this.biomeFrequencies = new Array(this.JH.length);
            for (let dm = 0; dm < this.JH.length; dm++) {
              const mm = this.JH[dm],
                {
                  biome: Hm,
                  frequency: Um,
                  altBiome: xm
                } = mm;
              if (this.biomeFrequencies[dm] = Um, null !== xm) {
                if (xm.init(), xm.minDistanceFromOrigin > 0) throw new Error(`Alt Biomes cannot have non-zero minDistanceFromOrigin: biomeId = ${dm}`);
                let mm = !1;
                for (let Hm = 0; Hm < this.JH.length; Hm++)
                  if (this.JH[Hm].biome === xm) {
                    mm = !0;
                    break
                  } if (!mm) throw new Error(`Alt Biome not found in list of biomes: biomeId = ${dm}`)
              } else if (Hm.minDistanceFromOrigin > 0) throw new Error(`Biome has non-zero minDistanceFromOrigin, but no altBiome: biomeId = ${dm}`);
              this.biomesTotalFrequency += Um, Hm.init()
            }
          }
          generate(mm, Hm) {
            const [Um, dm] = this.getBiomeOffsets(mm, Hm), xm = this.biomePointGen.getKClosestPointsWithWeights(mm + Um, Hm + dm, 60), Am = [];
            for (let Dm = 0; Dm < xm.length; Dm++) {
              const mm = xm[Dm],
                {
                  biome: Hm,
                  biomeId: Um
                } = this.getBiomeForBiomePoint(mm.pt),
                dm = {
                  weight: mm.weight,
                  biome: Hm,
                  biomeId: Um,
                  biomeModifiers: null
                };
              0 === Dm && (dm.biomeModifiers = this.getBiomeModifiersForBiomePoint(mm.pt)), Am.push(dm)
            }
            return Am
          }
          getBiome(mm, Hm) {
            const [Um, dm] = this.getBiomeOffsets(mm, Hm), xm = this.biomePointGen.getClosestPoint(mm + Um, Hm + dm);
            return this.getBiomeForBiomePoint(xm)
          }
          regionMayHaveScatteredLakes(mm, Hm) {
            const Um = this.biomePointGen.gridSize;
            if (mm >= this.lastScatteredLakeCellX * Um + this.biomeOffsetBound && mm < (this.lastScatteredLakeCellX + 1) * Um - this.biomeOffsetBound && Hm >= this.lastScatteredLakeCellZ * Um + this.biomeOffsetBound && Hm < (this.lastScatteredLakeCellZ + 1) * Um - this.biomeOffsetBound) return this.lastScatteredLakeCellResult;
            const [dm, xm] = this.getBiomeOffsets(mm, Hm), Am = mm + dm, Dm = Hm + xm, Bm = this.biomePointGen.getCellCoordFromGlobalCoord(Am, Dm), Pm = Bm[0], Lm = Bm[1];
            if (Pm === this.lastScatteredLakeCellX && Lm === this.lastScatteredLakeCellZ) return this.lastScatteredLakeCellResult;
            let Fm = !1;
            for (const hm of this.biomePointGen.getPointsAroundPoint(Am, Dm))
              if (this.getBiomeForBiomePoint(hm).biome.hasScatteredLakes) {
                Fm = !0;
                break
              } return this.lastScatteredLakeCellX = Pm, this.lastScatteredLakeCellZ = Lm, this.lastScatteredLakeCellResult = Fm, Fm
          }
          regionMayHaveVeryHighSurfacePrefabs(mm, Hm, Um, dm) {
            const Am = this.biomePointGen.gridSize,
              Dm = Math.floor((mm - this.biomeOffsetBound) / Am),
              Bm = Math.floor((Hm - this.biomeOffsetBound) / Am),
              Pm = Math.floor((Um + this.biomeOffsetBound) / Am),
              Lm = Math.floor((dm + this.biomeOffsetBound) / Am);
            for (let Fm = Dm; Fm <= Pm; Fm++)
              for (let mm = Bm; mm <= Lm; mm++) {
                const Hm = this.biomePointGen.getPointsAroundPoint(Fm * Am, mm * Am);
                let Um = this.veryHighSurfacePrefabCells.get(Hm);
                if (void 0 === Um) {
                  Um = !1;
                  for (const mm of Hm)
                    if (this.getBiomeForBiomePoint(mm).biome.hasPrefabs(xm.j.SURFACE, xm.i.VERY_HIGH)) {
                      Um = !0;
                      break
                    } this.veryHighSurfacePrefabCells.set(Hm, Um)
                }
                if (Um) return !0
              }
            return !1
          }
          getBiomeOffsets(mm, Hm) {
            if (mm === this.lastBiomeOffsetAtX && Hm === this.lastBiomeOffsetAtZ) return this.lastBiomeOffsets;
            const Um = Math.floor(this.biomeOffsetSimplex.getOctaves(mm, Hm)),
              dm = Math.floor(this.biomeOffsetSimplex.getOctaves(mm + 500, Hm + 860));
            return this.lastBiomeOffsetAtX = mm, this.lastBiomeOffsetAtZ = Hm, this.lastBiomeOffsets[0] = Um, this.lastBiomeOffsets[1] = dm, this.lastBiomeOffsets
          }
          getBiomeForBiomePoint(mm) {
            if (this.mostRecentlyAccessedBiome && mm[0] === this.mostRecentlyAccessedPtForBiome[0] && mm[1] === this.mostRecentlyAccessedPtForBiome[1]) return this.mostRecentlyAccessedBiome;
            const Hm = (0, Lm.h)(mm[0], mm[1]);
            let Um = this.biomesByPoint.get(Hm);
            return void 0 === Um && (Um = this.pickBiomeForBiomePoint(mm), this.biomesByPoint.size >= 1024 && this.biomesByPoint.clear(), this.biomesByPoint.set(Hm, Um)), this.mostRecentlyAccessedBiome = Um, this.mostRecentlyAccessedPtForBiome[0] = mm[0], this.mostRecentlyAccessedPtForBiome[1] = mm[1], Um
          }
          pickBiomeForBiomePoint(mm) {
            const Hm = Math.max(Math.abs(mm[0]), Math.abs(mm[1])),
              Um = new Pm.i(`${mm[0]}|${mm[1]}|${this.seed}`);
            let dm = am(this.biomeFrequencies, this.biomesTotalFrequency, Um),
              xm = this.JH[dm].biome;
            if (Hm < xm.minDistanceFromOrigin) {
              xm = this.JH[dm].altBiome;
              for (let mm = 0; mm < this.JH.length; mm++)
                if (this.JH[mm].biome === xm) {
                  dm = mm;
                  break
                }
            }
            return {
              biome: xm,
              biomeId: dm
            }
          }
          getBiomeModifiersForBiomePoint(mm) {
            if (this.mostRecentlyAccessedModifier && mm[0] === this.mostRecentlyAccessedModifierPt[0] && mm[1] === this.mostRecentlyAccessedModifierPt[1]) return this.mostRecentlyAccessedModifier;
            const {
              biomeId: Hm
            } = this.getBiomeForBiomePoint(mm), {
              SH: Um,
              stoneFrequencies: dm,
              stonesTotalFrequency: xm
            } = this.JH[Hm], Am = {
              stoneTypeId: Um[am(dm, xm, new Pm.i(`${mm[0]}|${mm[1]}|${this.seed}Modifiers`))].stoneId
            };
            return this.mostRecentlyAccessedModifier = Am, this.mostRecentlyAccessedModifierPt[0] = mm[0], this.mostRecentlyAccessedModifierPt[1] = mm[1], Am
          }
          getBiomeInfoForChunkFill(mm, Hm, Um) {
            const dm = {
              biomeIds: new Am.h(this.Bb, [mm, Hm]),
              stoneTypeIds: new Am.h(this.Bb, [mm, Hm])
            };
            for (let xm = mm; xm < mm + this.Bb; xm++)
              for (let mm = Hm; mm < Hm + this.Bb; mm++) dm.biomeIds.set(xm, mm, Um.biomeId(xm, mm)), dm.stoneTypeIds.set(xm, mm, Um.stoneTypeId(xm, mm));
            return dm
          }
          getBiomeFromId(mm) {
            return this.JH[mm].biome
          }
        }

        function hm(mm) {
          let Hm = 0;
          const Um = [];
          for (const dm of mm) Hm += dm.frequency, Um.push(dm.frequency);
          return {
            SH: mm,
            stoneFrequencies: Um,
            stonesTotalFrequency: Hm
          }
        }

        function bm(mm) {
          return hm(function(mm) {
            return [{
              stoneId: mm.Stone.id,
              frequency: 100
            }, {
              stoneId: mm.Andesite.id,
              frequency: 4
            }, {
              stoneId: mm.Diorite.id,
              frequency: 2
            }, {
              stoneId: mm.Granite.id,
              frequency: 1
            }]
          }(mm))
        }

        function am(mm, Hm, Um) {
          const dm = Um.next() * Hm;
          let xm = 0,
            Am = 0;
          for (; xm <= dm;) xm += mm[Am], Am++;
          return Am - 1
        }

        function km(mm) {
          let {
            Bb: Hm,
            blockMetadata: Um,
            worldGenerator: xm,
            seed: Am,
            biomeOpts: Dm
          } = mm;
          const Bm = new dm.s(Hm, Um, xm, Am, Dm),
            Pm = new dm.E(Hm, Um, xm, Am, Dm),
            Lm = new dm.H(Hm, Um, xm, Am, Dm),
            Fm = new dm.S(Hm, Um, xm, Am, Dm),
            hm = new dm.L(Hm, Um, xm, Am, Dm),
            am = new dm.v(Hm, Um, xm, Am, Dm),
            km = new dm.O(Hm, Um, xm, Am, Dm),
            Rm = new dm.I(Hm, Um, xm, Am, Dm),
            lm = new dm.J(Hm, Um, xm, Am, Dm),
            Im = new dm.bb(Hm, Um, xm, Am, Dm),
            Nm = new dm.C(Hm, Um, xm, Am, Dm),
            sm = new dm.b(Hm, Um, xm, Am, Dm),
            pm = new dm.W(Hm, Um, xm, Am, Dm),
            Mm = new dm.Z(Hm, Um, xm, Am, Dm),
            Km = new dm.k(Hm, Um, xm, Am, Dm),
            Qm = new dm.n(Hm, Um, xm, Am, Dm),
            qm = new dm.cb(Hm, Um, xm, Am, Dm),
            cm = new dm.fb(Hm, Um, xm, Am, Dm),
            Xm = new dm.G(Hm, Um, xm, Am, Dm),
            tm = new dm.z(Hm, Um, xm, Am, Dm),
            jm = new dm.x(Hm, Um, xm, Am, Dm),
            Zm = bm(Um);
          return [{
            biome: Nm,
            frequency: 2,
            altBiome: am
          }, {
            biome: Bm,
            frequency: 23,
            altBiome: null
          }, {
            biome: Lm,
            frequency: 8,
            altBiome: null
          }, {
            biome: tm,
            frequency: 2,
            altBiome: hm
          }, {
            biome: Pm,
            frequency: 1,
            altBiome: null
          }, {
            biome: Fm,
            frequency: 4,
            altBiome: null
          }, {
            biome: Nm,
            frequency: 6,
            altBiome: am
          }, {
            biome: hm,
            frequency: 62,
            altBiome: null
          }, {
            biome: tm,
            frequency: 2,
            altBiome: hm
          }, {
            biome: Xm,
            frequency: 4,
            altBiome: null
          }, {
            biome: cm,
            frequency: 2,
            altBiome: null
          }, {
            biome: qm,
            frequency: 4,
            altBiome: null
          }, {
            biome: am,
            frequency: 16,
            altBiome: null
          }, {
            biome: Qm,
            frequency: 4,
            altBiome: null
          }, {
            biome: Rm,
            frequency: 6,
            altBiome: null
          }, {
            biome: sm,
            frequency: 6,
            altBiome: null
          }, {
            biome: km,
            frequency: 24,
            altBiome: null
          }, {
            biome: jm,
            frequency: 2,
            altBiome: am
          }, {
            biome: Qm,
            frequency: 2,
            altBiome: null
          }, {
            biome: Nm,
            frequency: 4,
            altBiome: am
          }, {
            biome: lm,
            frequency: 12,
            altBiome: am
          }, {
            biome: jm,
            frequency: 2,
            altBiome: am
          }, {
            biome: Im,
            frequency: 2,
            altBiome: am
          }, {
            biome: pm,
            frequency: 32,
            altBiome: null
          }, {
            biome: Mm,
            frequency: 16,
            altBiome: null
          }, {
            biome: Km,
            frequency: 4,
            altBiome: null
          }].map((mm => ({
            ...mm,
            ...Zm
          })))
        }

        function Rm(mm, Hm) {
          let {
            Bb: Um,
            blockMetadata: xm,
            worldGenerator: Am,
            seed: Bm,
            biomeOpts: Pm
          } = Hm;
          if (0 === mm.length) throw new Error("buildCustomBiomes requires at least one custom biome");
          return mm.map((mm => {
            const Hm = new dm.q(Um, xm, Am, Bm, Pm, mm),
              Lm = mm.SH.map((mm => ({
                stoneId: (0, Dm.F)(mm.blockName, xm),
                frequency: mm.frequency
              })));
            return {
              biome: Hm,
              frequency: mm.frequency,
              altBiome: null,
              ...hm(Lm)
            }
          }))
        }
      },
      66936: (mm, Hm, Um) => {
        Um.d(Hm, {
          d: () => Im
        });
        var dm = Um(66905),
          xm = Um(66842),
          Am = Um(2238),
          Dm = Um.n(Am),
          Bm = Um(469),
          Pm = Um(66792),
          Lm = Um.n(Pm),
          Fm = Um(44039),
          hm = Um(66912),
          bm = Um(66914),
          am = Um(66923);

        function km(mm, Hm, Um) {
          const dm = new bm.d;
          for (const xm of Um) {
            const mm = dm.get(xm.chunkX, xm.chunkY, xm.chunkZ);
            if (!(0, Bm.L)(mm)) throw new Error(`Duplicate chunk at ${xm.chunkX}, ${xm.chunkY}, ${xm.chunkZ}`);
            dm.set(xm.chunkX, xm.chunkY, xm.chunkZ, xm.rle)
          }
          return new hm.b(mm, {
            x: 0,
            y: 0,
            z: 0
          }, Hm, dm)
        }
        const Rm = {
            platformStone: km("platformStone", {
              x: 41,
              y: 14,
              z: 41
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, am.d)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, am.d)("gBgABIEBAYgBGwAEgQEBHRsABIEBAYgBGwABiAEEgQEcAAEdAx/7BgAEAgKBARoABAIBgQEBiAEaAAQCAoEBGgAEBAKBARwAApYBAh/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR0AAZYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHwABH/oGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBHAAB1QgCAAEfHAAB1gjdBgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAApYBAQABH/oGAAUCAYEBGgAFAgGBARoABQIBHRoABQQBgQEfAAEf+gYABQIBgQEaAAUCAYEBGgAFAgGIARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAHVCAEfHgAB1gjbBgAFAgGBARoABQIBiAEaAAUCAYEBGgAFBAGBAR4AAZYBAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgKBARkABQICgQEZAAUCAYEBAR0ZAAUEAYEBAYgBHQADgQEdAAMfHQADHB0AAxwdAAEcAh0dAAId2gUABQICgQEZAAUCAoEBGQAFAgKBARkABB8BAgKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHQEcHgACHboFAAUcBIEBFwAFHAOBAQEfFwAFHAKBAQEfGAAFHAKBAR0AA4EBHQADHx0AAxwdAAMcHQACHAEdHQABHAIdHQACHboFAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAGHAEiGQAGHJoHAAkcFwAHHAEiGAAGHAEiGQAGHJoHAAkcFwAIHBgABxwZAAYcmgcACRwXAAgcGAAHHBkABhyaBwAJHBcACBwYAAYcASIZAAYcmgcACRwXAAgcGAAGHAEiGQADHAIiARyaBwAFHASBARcABRwDgQEBHxcABRwCgQEBHxgAASIBHAIiARwCgQEdAAKBAQGIAR0AAx8dAAMcHQABHQIcHQACHQEcHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAQfAQICgQEdAAOBAR0AAx8dAAMcHQABHQIcHgABHAEdHgACHdkFAAUCAoEBGQAFAgKBARkABQICgQEZAAUEAoEBHQADgQEdAAMfHQADHB0AAh0BHB4AAh35BQAFAgEdGgAFAgGIARoABQIBgQEaAAUEAYEBHgAB1QgBHx4AAdYI2wYABQIBiAEaAAUCAYEBGgAFAgGBARoABQQBgQEeAAGWAQEf+gYABQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBARoAApYBAwABHfoGAAUCAYEBGgAFAgGBARoABQIBgQEaAAUEAYEBGgAB1QgBlgEDAAEfGgAB1gjfBgA=")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, am.d)("AwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwCIgEcAR8GBAMAAR8BlgEHAAGWAQ4AAZYB5wYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBCwQBHwYcAiIBHAEfBgQDAAEfAdUIAZYBBQABlgECAAGWAQ0AAZYBBwAB1gjeBgABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYEBDAIJHAcCAwABgQELBAEfBhwBIgIcAR8GBAMAAR0BlgECAAGWAQYAAZYB9AYAAYEBDAIJHAcCAwABgQEMAgkcBwIDAAGBAQwCCRwHAgMAAYgBCwQBHwkcAR8GBA0AAZYBAdUICwABlgETAAHWCNQGAAKBAQsCCRwHAgMAAoEBCwIJHAcCAwACgQELAgkcBwIDAAEdAYgBCgQBAgEcASIHHAECBgQGAAKWAQMAAZYBAQAB1QgDgQEHAAOBAQHVCAGWARAAAdYIAx8HAAMfAdYIEgADHAcAAxwTAAMdBwADHBUAAR0HAAMcHQABHAIdHQACHaoFAA2BAQccCIEBBAAHgQEBiAEFgQEHHAiBAQQABoEBAYgBAR0FgQEHHAiBAQQAAR0BiAELgQECIgUcCIEBBwABHQYfA4EBBwADgQEFHw4AAx8HAAMfEwADHAcAAxwTAAEdAhwHAAMcEwABHQEcAR0HAAIcAR0UAAIdBwABHQEcAR0dAAIdtAUAA4EBBxwDgQETAAOBAQccAoEBAYgBEwADgQECIgIcAiIBHAKBAQEdEwADgQEHAAKBAQGIARMAAYgBAoEBBwADgQETAAMfBwADHxMAAxwHAAMcEwADHAcAAxwTAAIdARwHAAMdFAACHQcAAR3XBQABgQEHHAGBARcAAYEBBBwBIgIcAYEBFwABHwcAAR+3BwABgQEHHAGBARcAAR8HAAEfx78BAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, am.d)("BQIBgQEaAAUCAYEBGgAFAgGBARoABQQBgQEaAAGWAQQAAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYEBGgAFBAGBAR8AAR/6BgAFAgGBARoABQIBgQEaAAUCAYgBGgAFBAGBARwAA5YBAR/6BgAEAgKBARoABAIBgQEBiAEaAAQCAYEBAR0aAAQEAoEBGwABlgEB1QgBlgECHxwAAdYI3QYABYEBGwAFgQEbAAOBAQGIAQEdGwAEgQEBiAEbAAUf+9YBAA==")
            }]),
            smp2SpawnHub: km("smp2SpawnHub", {
              x: 64,
              y: 24,
              z: 64
            }, [{
              chunkX: 0,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, am.d)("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")
            }, {
              chunkX: 0,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, am.d)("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")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 0,
              rle: (0, am.d)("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AgEAGwQBHwMCDgABlwGxBwABBB8CAQAXBAgCCQABlgEOAASBAQGIAQMcGAABiAECgQEBiAEBHRsABR+bAwAFHxsAAYEBAQABgQEBAAGBARsAAYgBAQABgQEBAAGBAQGIAQEdAYgBGAABHQQAAYEBGgABHQGIAQKBAQEAA4EBGwABgQEfAAWBAYACAAEEHwIBABcECAICAAGWAQUAAZYBAwABlwEKAAGWAQWBAQMcGAAFgQEDHBgAAR8DgQEBHxwAAxwdAAMcHQACHAEdHQACHB4AAhwBHR0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARsAAYEBARwBgQEBHASBARgAAYEBBBwBgQECHBgAAYgBA4EBARwDgQEbAAGBAQQcGwAFgQGAAgACBB4CAgAWBAgCGAAFgQEDHBgABYEBAxwYAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGwAIgQEYAAiBARgACIEBGwAFgQEbAAWBAYACAAIEHgICABYECAIWAAGWAQEABYEBAxwYAAGIAQSBAQMcGAABHwOBAQEfHAADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQABHQIcHgACHB0AAR0CHB0AAxwdAAMcHQADHBwAAR8DHAEfGwABiAEBHAGBAQEcAYEBGwABgQEBHAGBAQEcBIEBGAABgQEEHAGBAQIcGAAEgQEBHAOBARsAAYEBBBwbAAGIAQSBAYACAAMEDAIGBAsCAwAMBAYAAwQIAhgAAYgBA4EBAYgBAxwYAAEdAYgBA4EBGwAFH5sDAAUfGwABHQEAAYEBAQABgQEbAAGIAQEAAYEBAQAEgQEYAAGBAQQAAYEBGgAEgQEBAAKBAQGIARsAAYgBHwABHQGIAQOBAYACAAcEBQIKBAoCBwAFBAoACgTABwAgBOAHAA==")
            }, {
              chunkX: 1,
              chunkY: 0,
              chunkZ: 1,
              rle: (0, am.d)("HwIBBB4CAQQBAAQcFQAFHAIAAxwXAAEdAhz8AwAFgQEcAAEcAYEBARwcAAEdA4EBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAUcAgADHBcAAxz8AwAFgQEcAAEcAYEBARwcAAGIAQOBAQEdHAABHAGBAQEcHAAFgQGCAgAfAgEEHgIBBAEABBwVAAQcAR0CAAEdAhwXAAIcAR38AwAFgQEbAAWBARsABIEBAYgBHAABHAGBAQEcHAAFgQGCAgAfAgEEBgIMHwEdAwIBHQIfBQIBBAEAAh0CHBUAAYgBA4EBAR0bAASBAQGIARsABR+bAwAFHxsABYEBGwAFgQEcAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAASBAQGIAYICAB8CAQQGAgEfDAQCAgQEBQIBBBoABIEBAYgBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxwAARwBgQEBHB0AARwBgQEBHB0AARwBgQEBHBwABYEBGwAEgQEBiAEbAAOBAQGIAQEdggIAHwIBBAYCAR8MBAICBAQFAgEEGgAFgQEbAAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHBwAAR8DHAEfGwAFgQEbAAWBARwAARwBgQEBHBwABYEBwgIAHgICBAMCBB8MBAICBAQEAgGBARsAAYgBBIEBGwAFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAEdAhweAAIcHQABHQIcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8cAAEcAYEBARwdAAEcAYEBARwdAAEcAYEBARwcAAGIAQSBAcICAB4CAgQDAgEfDwQCAgQEBAIBgQENAAGWAQ0AAR0BiAEDgQEbAAGIAQOBAQGIARsABR+bAwAFHxsABIEBAR0bAAWBARsAAYgBBIEBGwABHQGIAQOBAcICAB4CAgQDAgEfDwQCAgkEHQABlgGkBwAeAgIEAwIBHw8EAgIJBMIHAB4CAgQDAgEfDwQCAgkECwABmwG2BwAeAgIEAwIBHw8EAgIJBAwAAZsBBAABlgGwBwAeAgIEAwIBHw8EAgIJBAkAAZYBuAcAHwIBBAMCAR8PBAICCgQHAAGWARYAAZYBogcAHwIBBAMCAR8PBAICCgQdAAGWAaMHAB8CAQQDAgEfDwQCAgoEwQcAHwIBBAMCAR0PBAICCgQPAAIwsAcAHwIBBAMCAR8PBAICCgQPAAIwsAcAHwIBBAMCAR0OBAMCCgQbAAGdAaUHAB4CAgQVAgkEGwABnQEBAAGdAaQHAB4CAgQUAgoEwgcAHgICBAQCCAQGAgwEwgcAHQIDBAMCAR0ZBA4AARkGEwEZGAABGQYAARkYAAEZBgABGRcAAdUQARkGAAEZAdMQFgAB4RACNAQAAjQB3xAYAAY0jgYAHQIDBAMCAR8IBAYCCwQOAAETBgABEwGWAVYAAZ0RCAABmxEWAAGpEQI3BAACNwGnERgABjeOBgAcAgQEAwIBHwgEBgIKBA8AARMGAAETVwAB1RAIAAHTEBYAAeEQAjQEAAI0Ad8QGAAGNI4GABsCBQQIAgQEBgIJBAUAAxwBHQGIAQOBAQMAARMGAAETEAABiAEDgQEBiAEbAAUfIgABnREIAAGbERYAAakRAjcEAAI3AacRGAAGN7ECAAUfGwABgQEBAAGBAQEAAR0YAASBAQEAAYEBAQABgQEaAAGBAQQAAYEBGAABiAEBHQGIAQEABIEBHAABiAEbAAOBAQGIAQEdmwIAGwIFBAgCEwQFAAMcBYEBAwABGQYTARkNAAMcBYEBAwABGQYAARkQAAEfA4EBAR8DAAEZBgABGREAAxwDAAHVEAEZBgABGQHTEBAAAxwDAAHhEAI0BAACNAHfEBAAAxwFAAY0EgADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHAABHwMcAR8bAAGBAQEcAYEBARwBgQEYAASBAQEcAYEBARwBgQEYAAIcAYEBBBwBgQEYAAOBAQEcBIEBGAAEHAGBARsABIEBAYgBmwIAGwIFBAgCEwQFAAMcBYEBBAABlgELAAGWAQcAAxwFgQEbAAEfA4EBAR8cAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsABYEBGAAIgQEYAAiBARgACIEBGAAFgQEbAAWBAZsCABoCBgQIAhIEBgADHASBAQGIAREAAZYBBgADHAWBARsAAR8DgQEBHxwAAxwdAAMcHQADHB0AAhwBHR0AAhweAAIcAR0dAAMcHQADHB0AAxwdAAMcHQADHB0AAxwcAAEfAxwBHxsAAYEBARwBgQEBHAGBARgABIEBARwBgQEBHAGBARgAAhwBgQEEHAGBARgAA4EBARwDgQEBiAEYAAQcAYEBGwAFgQGbAgAYAggECAIQBAgAAxwBiAECgQEBiAEBHRsABIEBAYgBGwAFH5sDAAUfGwABgQEBAAGBAQEAAYEBGAAEgQEBAAGBAQEAAYEBGgABgQEEAAGIARgAAR0BiAEBgQEBAAKBAQGIAQEdHAABgQEbAAWBAZsCAAoCBAQGAhYEBAAGBAgAAZwBCAABlgG6BwAgBBsAAZwBxAcA")
            }])
          },
          lm = [];
        class Im {
          constructor(mm, Hm) {
            this.Bb = Hm, this.chunkToFixedPointPrefabs = void 0;
            const Um = {},
              dm = Hm + sm;
            for (const {
                FH: xm,
                x: Am,
                y: Dm,
                z: Bm
              }
              of mm) {
              const mm = Rm[xm];
              if (void 0 === mm) throw new Error(`Fixed-point prefab "${xm}" has not been inlined into the build using the BloxdSchematicInliner tool.`);
              const {
                dimensions: Pm
              } = mm, Lm = Pm.x, Fm = Pm.y, hm = Pm.z, bm = Am - (Lm >> 1), am = Bm - (hm >> 1), km = bm + Lm - 1, lm = am + hm - 1, Im = {
                schematic: mm,
                bottomLeftX: bm,
                bottomLeftZ: am,
                floorY: Dm,
                ceilingY: Dm + Fm - 1,
                topRightX: km,
                topRightZ: lm
              }, Nm = bm - dm, sm = km + dm, pm = am - dm, Mm = lm + dm, Km = Math.floor(Nm / Hm) * Hm, Qm = Math.floor(pm / Hm) * Hm;
              for (let dm = Km; dm <= sm; dm += Hm)
                for (let mm = Qm; mm <= Mm; mm += Hm) {
                  const Hm = this.getKeyForChunk(dm, mm);
                  Um[Hm] ??= [], Um[Hm].push(Im)
                }
            }
            this.chunkToFixedPointPrefabs = Um
          }
          fixedPointPrefabsForChunk(mm, Hm) {
            var Um;
            return null !== (Um = this.chunkToFixedPointPrefabs[this.getKeyForChunk(mm, Hm)]) && void 0 !== Um ? Um : lm
          }
          getFixedPointPrefabInfoForChunk(mm, Hm) {
            const Um = this.getKeyForChunk(mm, Hm),
              Am = this.chunkToFixedPointPrefabs[Um];
            if (void 0 === Am) return {
              fixedPointPrefabsForChunk: lm,
              nearestFixedPrefabInfoForChunk: null
            };
            const Dm = new Nm(Am);
            return {
              fixedPointPrefabsForChunk: Am,
              nearestFixedPrefabInfoForChunk: xm.q.create(this.Bb, [mm, Hm], dm.g.NumFields, Dm)
            }
          }
          static smoothHeightmapForFixedPointPrefab(mm, Hm, Um, xm) {
            if (null === xm) return null;
            const Am = xm.getOrGenerate(mm, Hm, dm.g.DistanceToNearestFixedPrefab);
            if (Am > sm) return null;
            let Dm = Am / sm;
            Dm *= Dm;
            const Bm = xm.getOrGenerate(mm, Hm, dm.g.HeightOfNearestFixedPrefab);
            return Math.floor(Um * Dm + (1 - Dm) * Bm)
          }
          static isNearFixedPointPrefab(mm, Hm, Um) {
            if (null === Um) return !1;
            return Um.getOrGenerate(mm, Hm, dm.g.DistanceToNearestFixedPrefab) <= sm
          }
          static isWithinFixedPointPrefab(mm, Hm, Um) {
            if (null === Um) return !1;
            return 0 === Um.getOrGenerate(mm, Hm, dm.g.DistanceToNearestFixedPrefab)
          }
          static getBlockFromFixedPointPrefab(mm, Hm, Um, dm, xm) {
            const {
              bottomLeftX: Am,
              bottomLeftZ: Dm,
              floorY: Bm,
              ceilingY: Pm,
              topRightX: Lm,
              topRightZ: Fm
            } = dm;
            if (mm < Am || Lm < mm || Hm < Bm || Pm < Hm || Um < Dm || Fm < Um) return 0;
            const hm = mm - Am,
              bm = Hm - Bm,
              am = Um - Dm;
            return xm.get(hm, bm, am)
          }
          getKeyForChunk(mm, Hm) {
            return `${mm}|${Hm}`
          }
          static getDecodedPrefabSchematic(mm) {
            const Hm = mm.name,
              Um = Im.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.get(Hm);
            if (!(0, Bm.L)(Um)) return Um;
            const {
              dimensions: dm
            } = mm, xm = Lm()(new Uint16Array(dm.x * dm.y * dm.z), [dm.x, dm.y, dm.z]);
            for (let Am = 0; Am < dm.x; Am += Bm.z)
              for (let Hm = 0; Hm < dm.y; Hm += Bm.z)
                for (let Um = 0; Um < dm.z; Um += Bm.z) {
                  const Dm = Lm()(new Uint16Array(Bm.z * Bm.z * Bm.z), [Bm.z, Bm.z, Bm.z]),
                    Pm = mm.getRLEChunk((0, Bm.Q)(Am), (0, Bm.Q)(Hm), (0, Bm.Q)(Um));
                  Fm.decode(Pm, Dm.data);
                  const hm = Math.min(Bm.z, dm.x - Am),
                    bm = Math.min(Bm.z, dm.y - Hm),
                    am = Math.min(Bm.z, dm.z - Um);
                  for (let mm = 0; mm < hm; mm++)
                    for (let dm = 0; dm < bm; dm++)
                      for (let Bm = 0; Bm < am; Bm++) {
                        const Pm = Dm.get(mm, dm, Bm),
                          Lm = Am + mm,
                          Fm = Hm + dm,
                          hm = Um + Bm;
                        xm.set(Lm, Fm, hm, Pm)
                      }
                }
            return Im.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE.set(Hm, xm), xm
          }
        }
        Im.DECODED_FIXED_POINT_PREFAB_SCHEMATIC_CACHE = new(Dm())({
          max: 100,
          ttl: 6e4,
          updateAgeOnGet: !0
        });
        class Nm {
          constructor(mm) {
            this.fixedPointPrefabsForChunk = mm
          }
          generateAndSet(mm, Hm, Um) {
            let xm = sm + 1,
              Am = 0;
            for (const dm of this.fixedPointPrefabsForChunk) {
              const {
                bottomLeftX: Um,
                bottomLeftZ: Dm,
                topRightX: Bm,
                topRightZ: Pm
              } = dm, Lm = Math.max(Um - mm, 0, mm - Bm) + Math.max(Dm - Hm, 0, Hm - Pm);
              Lm < xm && (xm = Lm, Am = dm.floorY)
            }
            Um.set(mm, Hm, dm.g.DistanceToNearestFixedPrefab, xm), Um.set(mm, Hm, dm.g.HeightOfNearestFixedPrefab, Am)
          }
        }
        const sm = 12
      },
      66901: (mm, Hm, Um) => {
        Um.d(Hm, {
          e: () => Dm
        });
        var dm = Um(66842),
          xm = Um(66833),
          Am = Um(4732);
        class Dm {
          constructor(mm, Hm, Um, dm, Dm, Bm, Pm, Lm, Fm, hm, bm, am, km, Rm) {
            let {
              cactusChance: lm,
              maxCactusHeight: Im
            } = km;
            this.columnRandom = new Am.i(""), this.flowerPatchRandom = new Am.i(""), this.cactusRandom = new Am.i(""), this.blockMetadata = void 0, this.seed = void 0, this.grassChance = void 0, this.tallGrassChance = void 0, this.cornChance = void 0, this.spectralGrassChance = void 0, this.pineGrassChance = void 0, this.pineFernChance = void 0, this.jungleTallGrassChance = void 0, this.catnipChance = void 0, this.autumnFernChance = void 0, this.cactusChance = void 0, this.maxCactusHeight = void 0, this.doFlowerGen = void 0, this.flowerInfos = void 0, this.totalFlowerPatchChance = void 0, this.flowerPatchPointGen = void 0, this.Bb = void 0, this.maxPatchRadius = void 0, this.grassId = void 0, this.tallGrassId = void 0, this.tallGrassTopId = void 0, this.cornSeedsId = void 0, this.cornPlantId = void 0, this.spectralGrassId = void 0, this.pineGrassId = void 0, this.pineFernId = void 0, this.jungleTallGrassId = void 0, this.jungleTallGrassTopId = void 0, this.catnipId = void 0, this.autumnFernId = void 0, this.cactusId = void 0, this.fatCactusId = void 0, this.blockMetadata = mm, this.seed = Um, this.grassChance = dm, this.tallGrassChance = Dm, this.cornChance = Bm, this.spectralGrassChance = Pm, this.pineGrassChance = Lm, this.pineFernChance = Fm, this.jungleTallGrassChance = hm, this.catnipChance = bm, this.autumnFernChance = am, this.cactusChance = lm, this.maxCactusHeight = Im, this.Bb = Hm, this.flowerInfos = [{
              flower: "Dandelion",
              patchChance: Rm.dandelionChance,
              insidePatchSpawnChance: Rm.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Rm.defaultFlowerPatchRadius
            }, {
              flower: "Poppy",
              patchChance: Rm.poppyChance,
              insidePatchSpawnChance: Rm.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Rm.defaultFlowerPatchRadius
            }, {
              flower: "Forget-me-not",
              patchChance: Rm.forgetMeNotChance,
              insidePatchSpawnChance: Rm.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Rm.defaultFlowerPatchRadius
            }, {
              flower: "Red Tulip",
              patchChance: Rm.redTulipChance,
              insidePatchSpawnChance: Rm.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Rm.defaultFlowerPatchRadius
            }, {
              flower: "Pink Tulip",
              patchChance: Rm.pinkTulipChance,
              insidePatchSpawnChance: Rm.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Rm.defaultFlowerPatchRadius
            }, {
              flower: "White Tulip",
              patchChance: Rm.whiteTulipChance,
              insidePatchSpawnChance: Rm.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Rm.defaultFlowerPatchRadius
            }, {
              flower: "Orange Tulip",
              patchChance: Rm.orangeTulipChance,
              insidePatchSpawnChance: Rm.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Rm.defaultFlowerPatchRadius
            }, {
              flower: "Daisy",
              patchChance: Rm.daisyChance,
              insidePatchSpawnChance: Rm.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Rm.defaultFlowerPatchRadius
            }, {
              flower: "Allium",
              patchChance: Rm.alliumChance,
              insidePatchSpawnChance: Rm.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Rm.defaultFlowerPatchRadius
            }, {
              flower: "Shadow Rose",
              patchChance: Rm.shadowRoseChance,
              insidePatchSpawnChance: Rm.defaultFlowerInsidePatchSpawnChance,
              patchRadius: Rm.defaultFlowerPatchRadius
            }, {
              flower: "Bluebell",
              patchChance: Rm.bluebellChance,
              insidePatchSpawnChance: .85,
              patchRadius: 8
            }, {
              flower: "Fallen Maple Leaves",
              patchChance: Rm.fallenMapleLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fallen Cherry Leaves",
              patchChance: Rm.fallenCherryLeavesChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Melon",
              patchChance: Rm.melonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Watermelon",
              patchChance: Rm.watermelonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Pumpkin",
              patchChance: Rm.pumpkinChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Rice|FreshlyGrown",
              patchChance: Rm.riceChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cranberries_stage2",
              patchChance: Rm.cranberryChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Red Mushroom",
              patchChance: Rm.redMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Brown Mushroom",
              patchChance: Rm.brownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Red Mushroom",
              patchChance: Rm.fatRedMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Fat Brown Mushroom",
              patchChance: Rm.fatBrownMushroomChance,
              insidePatchSpawnChance: .5,
              patchRadius: 2
            }, {
              flower: "Cotton_stage3",
              patchChance: Rm.cottonChance,
              insidePatchSpawnChance: .5,
              patchRadius: 3
            }, {
              flower: "Chili Pepper Plant|FreshlyGrown",
              patchChance: Rm.chiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Chili Pepper Plant|Lava|FreshlyGrown",
              patchChance: Rm.lavaChiliPepperChance,
              insidePatchSpawnChance: .2,
              patchRadius: 5
            }, {
              flower: "Fallen Pine Cone",
              patchChance: Rm.fallenPineConeChance,
              insidePatchSpawnChance: .4,
              patchRadius: 3
            }], this.maxPatchRadius = 0;
            for (const {
                patchRadius: xm
              }
              of this.flowerInfos) this.maxPatchRadius = Math.max(this.maxPatchRadius, xm);
            this.totalFlowerPatchChance = 0;
            for (const {
                patchChance: xm
              }
              of this.flowerInfos) this.totalFlowerPatchChance += xm;
            this.doFlowerGen = null !== Rm.flowerPatchDistApart, this.doFlowerGen && (this.flowerPatchPointGen = new xm.c("flwrPtch", Rm.flowerPatchDistApart, !1, !0, Um, 4, Hm)), this.grassId = mm.Grass.id, this.tallGrassId = mm["Tall Grass"].id, this.tallGrassTopId = mm["Tall Grass|Top"].id, this.cornSeedsId = mm["Corn Seeds|FreshlyGrown"].id, this.cornPlantId = mm["Corn Plant|FreshlyGrown"].id, this.spectralGrassId = mm["Spectral Grass"].id, this.pineGrassId = mm["Pine Grass"].id, this.pineFernId = mm["Pine Fern"].id, this.jungleTallGrassId = mm["Jungle Tall Grass"].id, this.jungleTallGrassTopId = mm["Jungle Tall Grass|Top"].id, this.catnipId = mm.Catnip.id, this.autumnFernId = mm["Autumn Fern"].id, this.cactusId = mm.Cactus.id, this.fatCactusId = mm["Fat Cactus"].id
          }
          addBiomeFloraToColumn(mm, Hm, Um, xm, Am, Dm, Bm) {
            if (Bm + 3 >= Am && Bm + 1 < Am + this.Bb) {
              const Pm = this.columnRandom;
              Pm.reseed(`${xm}${Dm}${this.seed}flora`);
              const Lm = Pm.next();
              if (Lm < this.grassChance) {
                const dm = Bm + 1 - Am;
                0 <= dm && dm < this.Bb && mm.set(xm - Hm, dm, Dm - Um, this.grassId)
              } else {
                if (Lm < this.grassChance + this.tallGrassChance) {
                  {
                    const dm = Bm + 1 - Am;
                    0 <= dm && dm < this.Bb && mm.set(xm - Hm, dm, Dm - Um, this.tallGrassId)
                  } {
                    const dm = Bm + 2 - Am;
                    0 <= dm && dm < this.Bb && mm.set(xm - Hm, dm, Dm - Um, this.tallGrassTopId)
                  }
                  return
                }
                if (Lm < this.grassChance + this.tallGrassChance + this.cornChance) {
                  {
                    const dm = Bm + 1 - Am;
                    0 <= dm && dm < this.Bb && mm.set(xm - Hm, dm, Dm - Um, this.cornSeedsId)
                  } {
                    const dm = Bm + 2 - Am;
                    0 <= dm && dm < this.Bb && mm.set(xm - Hm, dm, Dm - Um, this.cornPlantId)
                  } {
                    const dm = Bm + 3 - Am;
                    0 <= dm && dm < this.Bb && mm.set(xm - Hm, dm, Dm - Um, this.cornPlantId)
                  }
                  return
                }
                if (Lm < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance) {
                  const dm = Bm + 1 - Am;
                  0 <= dm && dm < this.Bb && mm.set(xm - Hm, dm, Dm - Um, this.spectralGrassId)
                } else if (Lm < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance) {
                  const dm = Bm + 1 - Am;
                  0 <= dm && dm < this.Bb && mm.set(xm - Hm, dm, Dm - Um, this.pineGrassId)
                } else if (Lm < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance) {
                  const dm = Bm + 1 - Am;
                  0 <= dm && dm < this.Bb && mm.set(xm - Hm, dm, Dm - Um, this.pineFernId)
                } else {
                  if (Lm < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance) {
                    {
                      const dm = Bm + 1 - Am;
                      0 <= dm && dm < this.Bb && mm.set(xm - Hm, dm, Dm - Um, this.jungleTallGrassId)
                    } {
                      const dm = Bm + 2 - Am;
                      0 <= dm && dm < this.Bb && mm.set(xm - Hm, dm, Dm - Um, this.jungleTallGrassTopId)
                    }
                    return
                  }
                  if (Lm < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance) {
                    const dm = Bm + 1 - Am;
                    0 <= dm && dm < this.Bb && mm.set(xm - Hm, dm, Dm - Um, this.catnipId)
                  } else if (Lm < this.grassChance + this.tallGrassChance + this.cornChance + this.spectralGrassChance + this.pineGrassChance + this.pineFernChance + this.jungleTallGrassChance + this.catnipChance + this.autumnFernChance) {
                    const dm = Bm + 1 - Am;
                    0 <= dm && dm < this.Bb && mm.set(xm - Hm, dm, Dm - Um, this.autumnFernId)
                  }
                }
              }
              if (this.doFlowerGen && this.totalFlowerPatchChance > 0 && Bm + 1 >= Am) {
                const Lm = this.flowerPatchPointGen.getClosestPoint(xm, Dm),
                  Fm = (0, dm.I)(Lm, xm, Dm);
                if (Fm < this.maxPatchRadius) {
                  const dm = this.flowerPatchRandom;
                  dm.reseed(`${Lm[0]}${Lm[1]}${this.seed}flowerpatch`);
                  const hm = Math.floor(dm.next() * this.totalFlowerPatchChance);
                  let bm = 0,
                    am = 0;
                  for (; bm <= hm;) bm += this.flowerInfos[am].patchChance, am++;
                  const km = this.flowerInfos[am - 1];
                  if (Fm < km.patchRadius && Pm.next() < km.insidePatchSpawnChance) {
                    const dm = km.flower;
                    mm.set(xm - Hm, Bm + 1 - Am, Dm - Um, this.blockMetadata[dm].id)
                  }
                }
              }
            }
            if (0 !== this.cactusChance) {
              const dm = this.cactusRandom;
              dm.reseed(`${xm}${Dm}${this.seed}cactus`);
              const Pm = dm.next();
              if (Pm < this.cactusChance) {
                const Lm = Math.floor(dm.next() * (this.maxCactusHeight - 1)) + 1,
                  Fm = Math.min(Bm + Lm + 1, Am + this.Bb),
                  hm = Pm < this.cactusChance * (2 / 3);
                for (let dm = Math.max(Bm + 1, Am); dm < Fm; dm++) mm.set(xm - Hm, dm - Am, Dm - Um, hm ? this.fatCactusId : this.cactusId)
              }
            }
          }
        }
      },
      66929: (mm, Hm, Um) => {
        Um.d(Hm, {
          d: () => Fm,
          g: () => Lm,
          k: () => Pm
        });
        var dm = Um(66842),
          xm = Um(66905),
          Am = Um(66817),
          Dm = Um(66936),
          Bm = Um(66942);

        function Pm(mm) {
          return new dm.i([{
            amplitude: 11,
            frequency: 1 / 4e3
          }, {
            amplitude: 4,
            frequency: .001
          }], `${mm}GlobalHeightmapOffset`)
        }
        class Lm {
          constructor(mm) {
            this.globalHeightmap = mm
          }
          getNoWaterHeightmapVal(mm, Hm, Um) {
            const dm = mm,
              xm = Hm;
            let Am = 0;
            for (const {
                biome: Bm,
                weight: Pm
              }
              of Um) Am += Bm.getHeightmapVal(dm, xm) * Pm;
            const Dm = this.globalHeightmap.getOctaves(dm, xm);
            return Math.floor(Am) + Math.floor(Dm)
          }
        }
        class Fm {
          constructor(mm, Hm, Um, dm, xm, Am) {
            this.closestBiomesForChunk = mm, this.nearestFixedPrefabInfoForChunk = Hm, this.noWaterHeightmapGenerator = Um, this.heightmapPerturb = dm, this.waterBodyGenerator = xm, this.caveFree = Am
          }
          generateAndSet(mm, Hm, Um) {
            const dm = this.closestBiomesForChunk.getOrGenerate(mm, Hm),
              xm = Math.floor(this.heightmapPerturb.getOctaves(mm, Hm)),
              Dm = Math.floor(this.heightmapPerturb.getOctaves(mm + 200, Hm + 778)),
              Bm = this.waterBodyGenerator.columnMayHaveScatteredLakes(dm, mm, Hm),
              Pm = this.getWithWaterHeightmapVal(mm + xm, Hm + Dm, dm, Bm);
            let {
              groundHeight: Lm,
              waterHeight: Fm,
              cavesAllowedBelowY: hm,
              isLake: bm
            } = Pm;
            const am = dm[0].biome.carveGround(mm, Hm, Lm);
            null !== am && (Lm = am, Fm = Am.s, hm = am - Am.g, bm = 0), this.setHeightmapValuesWithFixedPrefabSmoothing(mm, Hm, xm, Dm, Um, Lm, Fm, hm, bm)
          }
          getWithWaterHeightmapVal(mm, Hm, Um, dm) {
            const xm = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(mm, Hm, Um),
              {
                distFromWater: Dm,
                waterRadius: Bm,
                waterHeight: Pm,
                waterbedHeight: Lm,
                isLake: Fm,
                needOutsideWaterDist: hm
              } = this.waterBodyGenerator.getInfoNeededForWaterGen(mm, Hm, dm);
            let bm = 0,
              am = Am.s,
              km = Am.o,
              Rm = 0;
            const lm = Bm + hm;
            if (Dm <= lm) {
              const mm = Bm + 4,
                Hm = Pm + 2;
              if (Dm <= Bm) {
                let mm = Dm / Bm;
                Fm ? (mm *= mm * mm, bm = Math.floor(Lm + (Pm - Lm) * mm - 2)) : (mm *= mm, bm = Math.floor(Lm + (Pm - Lm) * mm)), am = Pm, Rm = Fm ? 1 : 0;
                const Hm = Um[0].biome.waterKept;
                Hm < 1 && (am = Lm + Math.floor((Pm - Lm) * Hm), bm >= am && (am = Am.s, Rm = Am.k))
              } else if (Dm <= mm) {
                const Um = (Dm - Bm) / (mm - Bm);
                bm = Pm + Math.ceil((Hm - Pm) * Um)
              } else {
                const Um = (Dm - mm) / (lm - mm);
                bm = Hm + Math.ceil((xm - Hm) * Um)
              }
              km = bm - Am.g
            } else bm = xm;
            return {
              groundHeight: bm,
              waterHeight: am,
              cavesAllowedBelowY: km,
              isLake: Rm
            }
          }
          setHeightmapValuesWithFixedPrefabSmoothing(mm, Hm, Um, dm, Bm, Pm, Lm, Fm, hm) {
            const bm = Dm.d.smoothHeightmapForFixedPointPrefab(Math.round(mm + Um / 4), Math.round(Hm + dm / 4), Pm, this.nearestFixedPrefabInfoForChunk);
            null !== bm && Lm > (Pm = bm) && (Lm = Am.s, hm = 0), Bm.set(mm, Hm, xm.e.GroundHeight, Pm), Bm.set(mm, Hm, xm.e.WaterHeight, Lm), Bm.set(mm, Hm, xm.e.CavesAllowedBelowY, Fm), Bm.set(mm, Hm, xm.e.IsLake, hm), this.shouldCurtailCave(mm, Hm, null !== bm) && Bm.set(mm, Hm, xm.e.CavesAllowedBelowY, Pm - Am.g)
          }
          shouldCurtailCave(mm, Hm, Um) {
            return Um || (0, Bm.d)(this.caveFree, mm, Hm)
          }
        }
      },
      66833: (mm, Hm, Um) => {
        Um.d(Hm, {
          c: () => Fm
        });
        var dm = Um(66842),
          xm = Um(66849),
          Am = Um.n(xm),
          Dm = Um(4732),
          Bm = Um(66883),
          Pm = Um(66845);
        const Lm = new Bm.e("point cells", 500, 6e4);
        class Fm {
          constructor(mm, Hm, Um, dm, xm, Am, Dm) {
            let Bm = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              Fm = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              hm = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : void 0;
            if (this.name = mm, this.seed = xm, this.minDist = void 0, this.variableDensitySettings = void 0, this.gridSize = void 0, this.cachedCells = Lm.partition(), this._tempCellCoord = [0, 0], this.useIsPoint = void 0, this.useKthClosestPoint = void 0, this.useJitteredGrid = void 0, this.customCellGap = void 0, this.mostRecentlyAccessedCell = null, this.backend = (0, Pm.eb)(), console.assert(Number.isInteger(Hm)), this.minDist = Hm, this.variableDensitySettings = Bm, this.customCellGap = hm, this.useJitteredGrid = Fm, this.gridSize = Math.floor(Math.sqrt(Am * Math.pow(Hm, 2))), Fm) {
              const mm = this.gridSize % Hm;
              0 !== mm && (this.gridSize += Hm - mm)
            } else {
              const mm = this.gridSize % Dm;
              0 !== mm && (this.gridSize += Dm - mm)
            }
            this.useIsPoint = Um, this.useKthClosestPoint = dm
          }
          assertReachableFromChunkCentre(mm, Hm) {
            const Um = mm / 2 + Hm - 1;
            if (this.gridSize < Um) throw new Error(`PointsGenerator "${this.name}" has gridSize=${this.gridSize} but needs >= ${Um} (chunkSize=${mm}, halfBox=${Hm}). Points near chunk edges would be missed.`)
          }
          isPoint(mm, Hm) {
            const Um = this.getCellCoordFromGlobalCoord(mm, Hm),
              {
                pointsSet: dm
              } = this.getCell(Um[0], Um[1]);
            return !!dm.has((0, Bm.h)(mm, Hm))
          }
          getClosestPoint(mm, Hm) {
            const Um = this.getCellCoordFromGlobalCoord(mm, Hm),
              xm = this.getCell(Um[0], Um[1]),
              Am = this._getPointsSurroundingCell(Um, xm);
            let Dm = [0, 0],
              Bm = 1e4;
            for (const Pm of Am) {
              const Um = (0, dm.O)(Pm, mm, Hm);
              Um < Bm && (Dm = Pm, Bm = Um)
            }
            return Dm
          }
          getKClosestPointsWithWeights(mm, Hm, Um) {
            const dm = this.getCellCoordFromGlobalCoord(mm, Hm),
              xm = this.getCell(dm[0], dm[1]);
            return this._getPointsSurroundingCell(dm, xm), this._getClosestPointsForGeneratedCell(xm, mm, Hm, Um)
          }
          getPointsAroundPoint(mm, Hm) {
            const Um = this.getCellCoordFromGlobalCoord(mm, Hm),
              dm = this.getCell(Um[0], Um[1]);
            return this._getPointsSurroundingCell(Um, dm)
          }
          _getPointsSurroundingCell(mm, Hm) {
            if (!Hm.surroundingPoints) {
              const Am = [...Hm.points];
              for (let Hm = mm[0] - 1; Hm <= mm[0] + 1; Hm++)
                for (let Dm = mm[1] - 1; Dm <= mm[1] + 1; Dm++) dm = Hm, xm = Dm, ((Um = mm)[0] !== dm || Um[1] !== xm) && Am.push(...this.getCell(Hm, Dm).points);
              Hm.surroundingPoints = Am
            }
            var Um, dm, xm;
            return Hm.surroundingPoints
          }
          _getClosestPointsForGeneratedCell(mm, Hm, Um, xm) {
            let Am = [0, 0],
              Dm = 1e5;
            for (const Lm of mm.surroundingPoints) {
              const mm = (0, dm.O)(Lm, Hm, Um);
              mm < Dm && (Am = Lm, Dm = mm)
            }
            const Bm = [{
              pt: Am,
              distDiffFromFirstPt: 0,
              weight: 0
            }];
            let Pm = xm;
            for (let Lm = 0; Lm < mm.surroundingPoints.length; Lm++) {
              const Fm = mm.surroundingPoints[Lm];
              if (Fm[0] === Am[0] && Fm[1] === Am[1]) continue;
              const hm = (0, dm.O)(Fm, Hm, Um) - Dm;
              hm < xm && (Bm.push({
                pt: Fm,
                distDiffFromFirstPt: hm,
                weight: 0
              }), Pm += xm - hm)
            }
            for (const dm of Bm) dm.weight = (xm - dm.distDiffFromFirstPt) / Pm;
            return Bm
          }
          getCellCoordFromGlobalCoord(mm, Hm) {
            return this._tempCellCoord[0] = Math.floor(mm / this.gridSize), this._tempCellCoord[1] = Math.floor(Hm / this.gridSize), this._tempCellCoord
          }
          getCell(mm, Hm) {
            if (this.mostRecentlyAccessedCell && this.mostRecentlyAccessedCell.coord[0] === mm && this.mostRecentlyAccessedCell.coord[1] === Hm) return this.mostRecentlyAccessedCell;
            const Um = this.cachedCells.get(mm, Hm);
            if (Um) return this.mostRecentlyAccessedCell = Um, Um;
            const {
              points: dm,
              pointsSet: xm
            } = this.generateRandomPointsForCell(mm, Hm), Am = {
              coord: [mm, Hm],
              points: dm,
              pointsSet: xm,
              surroundingPoints: null
            };
            return this.cachedCells.set(mm, Hm, Am), this.mostRecentlyAccessedCell = Am, Am
          }
          generateRandomPointsForCell(mm, Hm) {
            const Um = mm * this.gridSize,
              dm = Hm * this.gridSize;
            let xm;
            const Pm = this.useJitteredGrid ? null : this.poissonCell(mm, Hm, Um, dm),
              Lm = null === Pm ? null : this.backendPoints(Pm, Um, dm);
            if (null !== Lm) {
              xm = [];
              for (let mm = 0; mm + 1 < Lm.length; mm += 2) xm.push([Lm[mm], Lm[mm + 1]])
            } else if (null !== Pm) {
              const mm = new Dm.i(Pm.seed),
                Hm = () => mm.next();
              let Bm;
              const {
                shapeSize: Lm,
                variable: Fm
              } = Pm;
              Bm = null === Fm ? new(Am())({
                shape: [Lm, Lm],
                minDistance: this.minDist,
                maxDistance: this.minDist,
                tries: 40
              }, Hm) : new(Am())({
                shape: [Lm, Lm],
                minDistance: Fm.min,
                maxDistance: Fm.max,
                tries: 10,
                distanceFunction: mm => Fm.EB(mm[0], mm[1])
              }, Hm);
              xm = Bm.fill().map((mm => [Math.floor(Um + mm[0]), Math.floor(dm + mm[1])]))
            } else {
              const Am = new Dm.i(`${mm}${Hm}${this.seed}jitter`);
              xm = [];
              const Bm = Um + this.gridSize,
                Pm = dm + this.gridSize;
              for (let mm = Um; mm < Bm; mm += this.minDist)
                for (let Hm = dm; Hm < Pm; Hm += this.minDist) {
                  const Um = mm + Math.floor(Am.next() * this.minDist),
                    dm = Hm + Math.floor(Am.next() * this.minDist);
                  xm.push([Um, dm])
                }
            }
            let Fm;
            if (this.useIsPoint) {
              Fm = new Set;
              for (const mm of xm) Fm.add((0, Bm.h)(mm[0], mm[1]))
            }
            return {
              pointsSet: Fm,
              points: this.useKthClosestPoint ? xm : null
            }
          }
          poissonCell(mm, Hm, Um, dm) {
            const xm = `${mm}${Hm}${this.seed}pts`,
              Am = this.gridSize - (this.customCellGap || this.minDist);
            if (null === this.variableDensitySettings) return {
              seed: xm,
              shapeSize: Am,
              variable: null
            };
            const {
              func: Dm,
              min: Bm,
              max: Pm
            } = this.variableDensitySettings, Lm = Pm - Bm;
            return {
              seed: xm,
              shapeSize: Am,
              variable: {
                min: Bm,
                max: Pm,
                EB: (mm, Hm) => (Dm([mm + Um, Hm + dm]) - Bm) / Lm
              }
            }
          }
          backendPoints(mm, Hm, Um) {
            let {
              seed: dm,
              shapeSize: xm,
              variable: Am
            } = mm;
            const Dm = this.backend;
            return null === Dm ? null : null === Am ? Dm.poissonCell(dm, Hm, Um, xm, this.minDist) : Dm.poissonCellVariable(dm, Hm, Um, xm, Am.min, Am.max, Am.EB)
          }
        }
      },
      66951: (mm, Hm, Um) => {
        Um.r(Hm), Um.d(Hm, {
          WorldGenerator: () => td
        });
        var dm = Um(66842),
          xm = Um(66833),
          Am = Um(66905),
          Dm = Um(66817),
          Bm = Um(44039),
          Pm = Um(469),
          Lm = Um(4732);
        class Fm {
          constructor(mm, Hm, Um, dm) {
            this.Bb = mm, this.pointsGenerator = Hm, this.seed = dm, this.tempChunkCoord = [0, 0], this.chunkSearchRadius = void 0, this.chunkSearchRadius = Math.floor(.5 * Um / this.Bb) + 1
          }
          getChunkCoordFromGlobalCoord(mm, Hm) {
            return this.tempChunkCoord[0] = Math.floor(mm / this.Bb), this.tempChunkCoord[1] = Math.floor(Hm / this.Bb), this.tempChunkCoord
          }
          getSurroundingFeatures(mm, Hm) {
            const Um = this.getChunkCoordFromGlobalCoord(mm, Hm),
              dm = [];
            for (let xm = Um[0] - this.chunkSearchRadius; xm <= Um[0] + this.chunkSearchRadius; xm++)
              for (let mm = Um[1] - this.chunkSearchRadius; mm <= Um[1] + this.chunkSearchRadius; mm++) this.pointsGenerator.isPoint(xm, mm) && dm.push(this.getRandomPointInChunk(xm, mm));
            return dm
          }
          getRandomPointInChunk(mm, Hm) {
            const Um = mm * this.Bb,
              dm = Hm * this.Bb,
              xm = new Lm.i(`${mm}|${Hm}|${this.seed}`);
            return [Um + Math.floor(xm.next() * this.Bb), dm + Math.floor(xm.next() * this.Bb)]
          }
        }
        var hm = Um(66883),
          bm = Um(66845);
        class am {
          constructor(mm, Hm, Um, dm) {
            this.numCaveTypes = mm, this.caveTypeToBlockIds = Hm, this.caveTypePrioritization = Um, this.Bb = dm
          }
        }
        class km extends am {
          constructor(mm, Hm, Um, dm, xm) {
            super(mm, Hm, Um, dm), this.data = xm
          }
          getOrGenerate(mm, Hm, Um, dm) {
            return this.data.getOrGenerate(mm, Hm, Um, dm)
          }
          viewJustInnerChunk() {
            return new Rm(this.numCaveTypes, this.caveTypeToBlockIds, this.caveTypePrioritization, this.Bb, this.data.viewJustInnerChunk())
          }
        }
        class Rm extends am {
          constructor(mm, Hm, Um, dm, xm) {
            super(mm, Hm, Um, dm), this.data = xm
          }
          getOrGenerate(mm, Hm, Um, dm) {
            return this.data.get(mm, Hm, Um, dm)
          }
          int16DataAt(mm, Hm) {
            var Um, dm, xm;
            return null !== (Um = null === (dm = (xm = this.data).int16DataAt) || void 0 === dm ? void 0 : dm.call(xm, mm, Hm)) && void 0 !== Um ? Um : null
          }
        }

        function lm(mm) {
          const Hm = mm.high - mm.low;
          return {
            low: mm.low,
            high: mm.high,
            midpoint: (mm.low + mm.high) / 2,
            width: Hm,
            halfWidth: Hm / 2
          }
        }
        const Im = new Float64Array(2 * Pm.z * Pm.z);
        class Nm {
          constructor(mm, Hm, Um, dm) {
            this.Bb = Hm, this.caveMetadataForChunkCache = void 0, this.native = void 0, this.caveMetadataForChunkCache = new Qm(mm, Hm, Um, dm), this.native = Hm === Pm.z && 16 === this.caveMetadataForChunkCache.numCaveTypes ? (0, bm.V)(mm) : null
          }
          get nativeCaves() {
            return this.native
          }
          static isInCave(mm, Hm, Um, dm) {
            for (let xm = 0; xm < dm.numCaveTypes; xm++) {
              const Dm = dm.getOrGenerate(mm, Um, xm, Am.d.FloorY),
                Bm = dm.getOrGenerate(mm, Um, xm, Am.d.CeilingY);
              if (Dm <= Hm && Hm <= Bm) return !0
            }
            return !1
          }
          static addCavesToChunk(mm, Hm, Um, dm, xm, Bm) {
            const Pm = new Lm.i(`caveBlocks${Hm}|${Um}|${dm}`);
            for (let Lm = Hm; Lm < Hm + Bm.Bb; Lm++)
              for (let Fm = dm; Fm < dm + Bm.Bb; Fm++) {
                const hm = xm.get(Lm, Fm, Am.e.GroundHeight);
                for (const xm of Bm.caveTypePrioritization) {
                  const bm = Bm.getOrGenerate(Lm, Fm, xm, Am.d.FloorY);
                  if (bm === Dm.q) continue;
                  const am = Bm.getOrGenerate(Lm, Fm, xm, Am.d.CeilingY),
                    km = Math.min(am + 1, Um + Bm.Bb, hm + 1),
                    Rm = Bm.caveTypeToBlockIds[xm];
                  for (let xm = Math.max(bm, Um); xm < km; xm++) {
                    const Am = "number" === typeof Rm ? Rm : Rm.sample(Pm);
                    mm.set(Lm - Hm, xm - Um, Fm - dm, Am)
                  }
                }
              }
          }
          getCaveHeightmapVals(mm, Hm, Um) {
            const xm = null === this.native ? null : Nm.nativeChunk(this.native, mm, Hm, Um);
            if (null !== xm) return this.getCaveHeightmapValsFromInner(mm, Hm, Um, xm);
            const Dm = new pm(this.caveMetadataForChunkCache, Um, this.Bb),
              {
                numCaveTypes: Bm,
                caveTypeToBlockId: Pm,
                caveTypePrioritization: Lm
              } = this.caveMetadataForChunkCache,
              Fm = dm.d.create(this.Bb, [mm, Hm], Bm, Am.d.NumFields, Dm);
            return new km(Bm, Pm, Lm, this.Bb, Fm)
          }
          getCaveHeightmapValsFromInner(mm, Hm, Um, xm) {
            const Dm = new pm(this.caveMetadataForChunkCache, Um, this.Bb),
              {
                numCaveTypes: Bm,
                caveTypeToBlockId: Pm,
                caveTypePrioritization: Lm
              } = this.caveMetadataForChunkCache,
              Fm = null === this.native ? Dm : new sm(this.native, Um, Dm),
              hm = dm.d.fromInner(xm, this.Bb, [mm, Hm], Bm, Am.d.NumFields, Fm);
            return new km(Bm, Pm, Lm, this.Bb, hm)
          }
          static nativeChunk(mm, Hm, Um, dm) {
            const xm = Im,
              Dm = Pm.z * Pm.z;
            let Bm = 0;
            for (let Lm = Hm; Lm < Hm + Pm.z; Lm++)
              for (let mm = Um; mm < Um + Pm.z; mm++) xm[Bm] = dm.getOrGenerate(Lm, mm, Am.e.GroundHeight), xm[Dm + Bm] = dm.getOrGenerate(Lm, mm, Am.e.CavesAllowedBelowY), Bm++;
            return mm.chunk(Hm, Um, xm)
          }
        }
        class sm {
          constructor(mm, Hm, Um) {
            this.native = mm, this.heightmapVals = Hm, this.js = Um
          }
          generateAndSet(mm, Hm, Um) {
            const dm = this.heightmapVals.getOrGenerate(mm, Hm, Am.e.GroundHeight),
              xm = this.heightmapVals.getOrGenerate(mm, Hm, Am.e.CavesAllowedBelowY),
              Dm = this.native.column(mm, Hm, dm, xm);
            if (null !== Dm)
              for (let Bm = 0; Bm < 16; Bm++) Um.set(mm, Hm, Bm, Am.d.FloorY, Dm[2 * Bm]), Um.set(mm, Hm, Bm, Am.d.CeilingY, Dm[2 * Bm + 1]);
            else this.js.generateAndSet(mm, Hm, Um)
          }
        }
        class pm {
          constructor(mm, Hm, Um) {
            if (this.caveMetadataForChunkCache = mm, this.heightmapVals = Hm, this.caveGeneratorsPerChunk = [], Um !== Pm.z) throw new Error(`Cave generation is not supported for chunk sizes other than ${Pm.z}`)
          }
          generateAndSet(mm, Hm, Um) {
            const dm = (0, Pm.Q)(mm),
              xm = (0, Pm.Q)(Hm);
            this.getOrCreateCaveGeneratorForChunk(dm, xm).generateAndSet(mm, Hm, Um)
          }
          getOrCreateCaveGeneratorForChunk(mm, Hm) {
            return void 0 === this.caveGeneratorsPerChunk[mm] && (this.caveGeneratorsPerChunk[mm] = []), void 0 === this.caveGeneratorsPerChunk[mm][Hm] && (this.caveGeneratorsPerChunk[mm][Hm] = this.caveMetadataForChunkCache.getOrCreateCaveGeneratorForChunk(mm, Hm, this.heightmapVals)), this.caveGeneratorsPerChunk[mm][Hm]
          }
        }
        class Mm {
          constructor(mm, Hm, Um, dm, xm, Am) {
            this.heightmapVals = mm, this.spaghettiCaveMetadataForChunk = Hm, this.pitCaveMetadataForChunk = Um, this.ravineCaveMetadataForChunk = dm, this.sphereCaveMetadataForChunk = xm, this.numCaveTypes = Am
          }
          generateAndSet(mm, Hm, Um) {
            this.setDefaultCaves(mm, Hm, Um), this.generateAndSetSpaghettiCaves(mm, Hm, Um), this.generateAndSetPitCaves(mm, Hm, Um), this.generateAndSetRavineCaves(mm, Hm, Um), this.generateAndSetSphereCaves(mm, Hm, Um), this.removeCavesNearWater(mm, Hm, Um)
          }
          setDefaultCaves(mm, Hm, Um) {
            for (let dm = 0; dm < this.numCaveTypes; dm++) Um.set(mm, Hm, dm, Am.d.FloorY, Dm.q), Um.set(mm, Hm, dm, Am.d.CeilingY, Dm.q)
          }
          generateAndSetSpaghettiCaves(mm, Hm, Um) {
            for (const dm of this.spaghettiCaveMetadataForChunk) {
              const xm = dm.caveEdgeNoiseGenerator.getOctaves(mm, Hm);
              if (xm >= Mm.SPAGHETTI_CAVE_EDGE_CUTOFF) continue;
              const Bm = dm.caveHeightNoiseGenerator.getOctaves(mm, Hm);
              if (Bm === Dm.d) continue;
              if (!(dm.caveHeightThreshold.low < Bm && Bm < dm.caveHeightThreshold.high)) continue;
              let Pm;
              {
                let mm = 1 - Math.abs(Bm - dm.caveHeightThreshold.midpoint) / dm.caveHeightThreshold.halfWidth;
                mm = Math.min(dm.caveHeightPercentageUpperBound, mm), Pm = dm.caveHeightMax * mm
              }
              xm > 0 && (Pm *= (Mm.SPAGHETTI_CAVE_EDGE_CUTOFF - xm) / Mm.SPAGHETTI_CAVE_EDGE_CUTOFF);
              const Lm = dm.caveXZPerturbNoiseGenerator.getOctaves(mm, Hm),
                Fm = dm.caveXZPerturbNoiseGenerator.getOctaves(mm + 980, Hm - 370),
                hm = dm.caveYPerturbNoiseGenerator.getOctaves(mm + Lm, Hm + Fm),
                bm = Math.floor(dm.caveCentreY + hm - Pm);
              let am = Math.floor(dm.caveCentreY + hm + Pm);
              am + 1 === this.heightmapVals.getOrGenerate(mm, Hm, Am.e.GroundHeight) && am++, Um.set(mm, Hm, dm.caveType, Am.d.FloorY, bm), Um.set(mm, Hm, dm.caveType, Am.d.CeilingY, am)
            }
          }
          generateAndSetPitCaves(mm, Hm, Um) {
            for (const dm of this.pitCaveMetadataForChunk) {
              const xm = dm.pitMinX,
                Dm = dm.pitMaxX,
                Bm = dm.pitMinZ,
                Pm = dm.pitMaxZ;
              if (mm < dm.reachMinX || mm > dm.reachMaxX || Hm < dm.reachMinZ || Hm > dm.reachMaxZ) continue;
              const Lm = mm + dm.pitXZPerturbNoiseGenerator.getOctaves(mm, Hm),
                Fm = Hm + dm.pitXZPerturbNoiseGenerator.getOctaves(mm + 430, Hm - 330);
              if (Lm < xm || Lm > Dm || Fm < Bm || Fm > Pm) continue;
              const hm = null === dm.pitHeightPerturbNoiseGenerator,
                bm = dm.pitFloorYPerturbNoiseGenerator.getOctaves(mm, Hm),
                am = hm ? 0 : dm.pitHeightPerturbNoiseGenerator.getOctaves(mm, Hm);
              let km = dm.pitFloorY + bm,
                Rm = dm.pitFloorY + dm.pitHeight + am;
              const lm = 4,
                Im = Math.min(Lm - xm, Dm - Lm),
                Nm = Math.min(Fm - Bm, Pm - Fm),
                sm = Math.min(Im, Nm);
              if (sm < lm) {
                const Um = 1 - sm / lm;
                km += (5 + dm.pitMidpointYPerturbNoiseGenerator.getOctaves(mm, Hm)) * Um, hm || (Rm -= (Rm - km) * Um)
              }
              km = Math.floor(km), Rm = Math.floor(Rm), (hm || Rm + 1 === this.heightmapVals.getOrGenerate(mm, Hm, Am.e.GroundHeight)) && Rm++;
              let pm = dm.caveType;
              null !== dm.wallType && (Im <= .9 || Nm <= .9) ? pm = dm.wallType : dm.pitCeilingThickness > 0 && (Rm -= dm.pitCeilingThickness, Um.set(mm, Hm, dm.ceilingType, Am.d.FloorY, Rm), Um.set(mm, Hm, dm.ceilingType, Am.d.CeilingY, Rm + dm.pitCeilingThickness)), Um.set(mm, Hm, pm, Am.d.FloorY, km), Um.set(mm, Hm, pm, Am.d.CeilingY, Rm)
            }
          }
          generateAndSetRavineCaves(mm, Hm, Um) {
            for (const xm of this.ravineCaveMetadataForChunk) {
              const Dm = xm.ravineCentre,
                Bm = xm.ravineWidth,
                Pm = xm.ravineLength,
                Lm = mm - Dm[0],
                Fm = Hm - Dm[1];
              if (Lm * Lm + Fm * Fm > xm.reachDistanceSquared) continue;
              if (Math.abs(Lm * xm.axisNormalX + Fm * xm.axisNormalZ) > xm.reachFromAxis) continue;
              const hm = mm + xm.ravineXZPerturbNoiseGenerator.getOctaves(mm, Hm),
                bm = Hm + xm.ravineXZPerturbNoiseGenerator.getOctaves(mm + 430, Hm - 330),
                am = (0, dm.O)(Dm, hm, bm);
              if (am > Pm) continue;
              const km = [hm, bm],
                Rm = Dm,
                lm = [Dm[0] + xm.ravineDirection[0], Dm[1] + xm.ravineDirection[1]],
                Im = (0, dm.x)(km, Rm, lm),
                Nm = Bm * (1 - am / Pm);
              if (Im > Nm) continue;
              const sm = xm.ravineYPerturbNoiseGenerator.getOctaves(mm, Hm);
              let pm = xm.ravineFloorY + sm,
                Mm = xm.ravineFloorY + xm.ravineHeight + sm;
              const Km = 3,
                Qm = Nm - Im;
              if (Qm < Km) {
                const mm = 1 - Qm / Km;
                pm += xm.ravineHeight * mm
              }
              pm = Math.floor(pm), Mm = Math.floor(Mm), Mm + 1 === this.heightmapVals.getOrGenerate(mm, Hm, Am.e.GroundHeight) && Mm++, Um.set(mm, Hm, xm.caveType, Am.d.FloorY, pm), Um.set(mm, Hm, xm.caveType, Am.d.CeilingY, Mm)
            }
          }
          generateAndSetSphereCaves(mm, Hm, Um) {
            for (const dm of this.sphereCaveMetadataForChunk) {
              const xm = mm - dm.sphereCentreX,
                Dm = Hm - dm.sphereCentreZ;
              if (xm * xm + Dm * Dm > dm.reachDistanceSquared) continue;
              const Bm = mm + dm.sphereXZPerturbNoiseGenerator.getOctaves(mm, Hm),
                Pm = Hm + dm.sphereXZPerturbNoiseGenerator.getOctaves(mm + 430, Hm - 330),
                Lm = dm.sphereCentreX - Bm,
                Fm = dm.sphereCentreZ - Pm,
                hm = Lm * Lm + Fm * Fm;
              if (hm > dm.sphereRadiusSquared) continue;
              const bm = Math.sqrt(dm.sphereRadiusSquared - hm),
                am = Math.floor(dm.sphereCentreY - bm);
              let km = Math.floor(dm.sphereCentreY + bm);
              km + 1 === this.heightmapVals.getOrGenerate(mm, Hm, Am.e.GroundHeight) && km++, Um.set(mm, Hm, dm.caveType, Am.d.FloorY, am), Um.set(mm, Hm, dm.caveType, Am.d.CeilingY, km)
            }
          }
          removeCavesNearWater(mm, Hm, Um) {
            const dm = this.heightmapVals.getOrGenerate(mm, Hm, Am.e.CavesAllowedBelowY);
            if (dm !== Dm.o)
              for (let xm = 0; xm < this.numCaveTypes; xm++) {
                if (Um.get(mm, Hm, xm, Am.d.CeilingY) <= dm) continue;
                Um.get(mm, Hm, xm, Am.d.FloorY) <= dm ? Um.set(mm, Hm, xm, Am.d.CeilingY, dm) : (Um.set(mm, Hm, xm, Am.d.FloorY, Dm.q), Um.set(mm, Hm, xm, Am.d.CeilingY, Dm.q))
              }
          }
        }
        Mm.SPAGHETTI_CAVE_EDGE_CUTOFF = .08;
        const Km = new hm.e("cave chunk metadata", 100, 6e4);
        class Qm {
          constructor(mm, Hm, Um, Am) {
            this.seed = mm, this.spaghettiCaveMetadata = void 0, this.pitCaveMetadata = void 0, this.ravineCaveMetadata = void 0, this.sphereCaveMetadata = void 0, this.numCaveTypes = void 0, this.caveTypeToBlockId = void 0, this.caveTypePrioritization = void 0, this.perChunkCache = Km.partition();
            let Dm = 0;
            const Bm = [],
              hm = [];
            {
              const {
                spaghettiCaveMetadata: Hm,
                nextCaveType: Um
              } = function(mm, Hm) {
                const Um = {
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
                  xm = [...[{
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
                  }].map((mm => ({
                    ...Um,
                    ...mm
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
                  Am = [];
                for (let Dm = 0; Dm < xm.length; Dm++) {
                  const Um = xm[Dm];
                  let Bm = 0;
                  for (const mm of Um.caveYPerturbNoiseParams) Bm += mm.amplitude;
                  for (let xm = 0; xm < Um.count; xm++) Am.push({
                    caveType: Hm++,
                    caveEdgeNoiseGenerator: new dm.i(Um.caveEdgeNoiseParams, `${mm}CaveCutoff${Dm}${xm}`),
                    caveHeightNoiseGenerator: new dm.m(Um.caveHeightNoiseParams, Um.caveHeightNoiseThresholdParams, `${mm}Cave${Dm}${xm}`),
                    caveHeightThreshold: lm(Um.caveHeightNoiseThresholdParams),
                    caveHeightMax: Um.caveHeightMax,
                    caveHeightPercentageUpperBound: Um.caveHeightPercentageUpperBound,
                    caveXZPerturbNoiseGenerator: new dm.i(Um.caveXZPerturbNoiseParams, `${mm}CaveHeightPerturb${Dm}${xm}`),
                    caveYPerturbNoiseGenerator: new dm.i(Um.caveYPerturbNoiseParams, `${mm}CaveHeightNoise${Dm}${xm}`),
                    caveCentreY: Um.caveCentreYMin + Bm
                  })
                }
                return {
                  spaghettiCaveMetadata: Am,
                  nextCaveType: Hm
                }
              }(mm, Dm);
              this.spaghettiCaveMetadata = Hm, Dm = Um
            } {
              const {
                pitCaveMetadata: bm,
                nextCaveType: am
              } = function(mm, Hm, Um, Am, Dm, Bm, hm) {
                const bm = [{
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
                    fillBlockId: (0, Pm.F)(Am, Um),
                    wallBlockIds: new Lm.f([{
                      value: Um.Stone.id,
                      weight: 3
                    }, {
                      value: Um["Compressed Messy Stone"].id,
                      weight: 5
                    }, {
                      value: Um.Magma.id,
                      weight: 1
                    }]),
                    ceilingParams: {
                      blockIds: 0,
                      minThickness: 2,
                      maxThickness: 5
                    },
                    numChunksBetweenPits: 2
                  }],
                  am = [];
                for (const Pm of bm) {
                  let Um = 0;
                  for (const mm of Pm.pitXZPerturbNoiseParams) Um += mm.amplitude;
                  for (let Am = 0; Am < Pm.count; Am++) {
                    const Am = am.length,
                      bm = new dm.i(Pm.pitXZPerturbNoiseParams, `${mm}DistPitPerturb${Am}`),
                      km = `${mm}PitGen${Am}`,
                      Rm = new xm.c("cavePit", Pm.numChunksBetweenPits, !0, !1, km, 100, Hm),
                      lm = new Fm(Hm, Rm, Pm.pitMaxWidth + 2 * Um, km);
                    console.assert(lm.chunkSearchRadius <= Pm.numChunksBetweenPits / 2, `Cannot have overlapping cave features (pits), ${lm.chunkSearchRadius} ${Pm.numChunksBetweenPits/2}`);
                    const Im = new Lm.m(Pm.pitMinWidth, Pm.pitMaxWidth),
                      Nm = new Lm.m(Pm.pitMinFloorY, Pm.pitMaxFloorY),
                      sm = new Lm.m(Pm.pitMinHeight, Pm.pitMaxHeight),
                      pm = new dm.i(Pm.pitFloorYPerturbNoiseParams, `${mm}yPitPerturb${Am}`);
                    let Mm = null;
                    null !== Pm.pitHeightPerturbNoiseParams && (Mm = new dm.i(Pm.pitHeightPerturbNoiseParams, `${mm}heightPitPerturb${Am}`));
                    const Km = new dm.i(Pm.pitMidpointNoiseParams, `${mm}edgesPitPerturb${Am}`),
                      Qm = Dm++;
                    Bm[Qm] = Pm.fillBlockId;
                    let qm = null;
                    null !== Pm.wallBlockIds && (qm = Dm++, Bm[qm] = Pm.wallBlockIds);
                    let cm = null,
                      Xm = null;
                    null !== Pm.ceilingParams && (cm = Dm++, Xm = new Lm.m(Pm.ceilingParams.minThickness, Pm.ceilingParams.maxThickness), Bm[cm] = Pm.ceilingParams.blockIds), void 0 !== Pm.priority && (hm[Qm] = Pm.priority, null !== qm && (hm[qm] = Pm.priority), null !== cm && (hm[cm] = Pm.priority)), am.push({
                      caveType: Qm,
                      wallType: qm,
                      ceilingType: cm,
                      pitCeilingThicknessDistribution: Xm,
                      pitPointGenerator: lm,
                      pitXZPerturbNoiseGenerator: bm,
                      pitWidthDistribution: Im,
                      pitLengthDistribution: Im,
                      pitFloorYDistribution: Nm,
                      pitHeightDistribution: sm,
                      pitFloorYPerturbNoiseGenerator: pm,
                      pitHeightPerturbNoiseGenerator: Mm,
                      pitMidpointYPerturbNoiseGenerator: Km
                    })
                  }
                }
                return {
                  pitCaveMetadata: am,
                  nextCaveType: Dm
                }
              }(mm, Hm, Um, Am, Dm, Bm, hm);
              this.pitCaveMetadata = bm, Dm = am
            } {
              const {
                ravineCaveMetadata: Um,
                nextCaveType: Am
              } = function(mm, Hm, Um) {
                const Am = {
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
                  Dm = [];
                for (let Bm = 0; Bm < Am.count; Bm++) {
                  const Pm = Am,
                    hm = new dm.i(Pm.ravineXZPerturbNoiseParams, `${mm}DistRavPerturb${Bm}`);
                  let bm = 0;
                  for (const mm of Pm.ravineXZPerturbNoiseParams) bm += mm.amplitude;
                  const am = new dm.i(Pm.ravineYPerturbNoiseParams, `${mm}yRavinePerturb${Bm}`),
                    km = `${mm}RavineGen${Bm}`,
                    Rm = new xm.c("caveRav", Pm.numChunksBetweenRavines, !0, !1, km, 100, Hm),
                    lm = new Fm(Hm, Rm, Math.max(Pm.ravineMaxLength, Pm.ravineMaxWidth) + 2 * bm, km);
                  console.assert(lm.chunkSearchRadius <= Pm.numChunksBetweenRavines / 2, `Cannot have overlapping cave features (ravines), ${lm.chunkSearchRadius} ${Pm.numChunksBetweenRavines/2}`);
                  const Im = new Lm.m(Pm.ravineMinWidth, Pm.ravineMaxWidth),
                    Nm = new Lm.m(Pm.ravineMinLength, Pm.ravineMaxLength),
                    sm = new Lm.m(Pm.ravineMinFloorY, Pm.ravineMaxFloorY, !0),
                    pm = new Lm.m(Pm.ravineMinHeight, Pm.ravineMaxHeight),
                    Mm = new Lm.o(-1, 1);
                  Dm.push({
                    caveType: Um++,
                    ravinePointGenerator: lm,
                    ravineXZPerturbNoiseGenerator: hm,
                    ravineYPerturbNoiseGenerator: am,
                    ravineWidthDistribution: Im,
                    ravineLengthDistribution: Nm,
                    ravineFloorYDistribution: sm,
                    ravineHeightDistribution: pm,
                    ravineXZDirectionDistribution: Mm
                  })
                }
                return {
                  ravineCaveMetadata: Dm,
                  nextCaveType: Um
                }
              }(mm, Hm, Dm);
              this.ravineCaveMetadata = Um, Dm = Am
            } {
              const {
                sphereCaveMetadata: Um,
                nextCaveType: Am
              } = function(mm, Hm, Um) {
                const Am = {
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
                  Dm = [];
                for (let Bm = 0; Bm < Am.count; Bm++) {
                  const Pm = Am,
                    hm = new dm.i(Pm.sphereXZPerturbNoiseParams, `${mm}DistSpherePerturb${Bm}`);
                  let bm = 0;
                  for (const mm of Pm.sphereXZPerturbNoiseParams) bm += mm.amplitude;
                  const am = `${mm}SphereGen${Bm}`,
                    km = new xm.c("caveSph", Pm.numChunksBetweenSpheres, !0, !1, am, 100, Hm),
                    Rm = new Fm(Hm, km, 2 * (Pm.sphereMaxRadius + bm), am);
                  console.assert(Rm.chunkSearchRadius <= Pm.numChunksBetweenSpheres / 2, `Cannot have overlapping cave features (spheres), ${Rm.chunkSearchRadius} ${Pm.numChunksBetweenSpheres/2}`);
                  const lm = new Lm.m(Pm.sphereMinRadius, Pm.sphereMaxRadius, !0),
                    Im = new Lm.m(Pm.sphereMinCentreY, Pm.sphereMaxCentreY);
                  Dm.push({
                    caveType: Um,
                    spherePointGenerator: Rm,
                    sphereXZPerturbNoiseGenerator: hm,
                    sphereRadiusDistribution: lm,
                    sphereCentreYDistribution: Im
                  })
                }
                return {
                  sphereCaveMetadata: Dm,
                  nextCaveType: Um
                }
              }(mm, Hm, Dm);
              this.sphereCaveMetadata = Um, Dm = Am
            }
            this.numCaveTypes = Dm;
            for (let dm = 0; dm < this.numCaveTypes; dm++) void 0 === Bm[dm] && (Bm[dm] = 0), void 0 === hm[dm] && (hm[dm] = 0);
            this.caveTypeToBlockId = Bm, this.caveTypePrioritization = hm.map(((mm, Hm) => ({
              caveType: Hm,
              priority: mm
            }))).sort(((mm, Hm) => mm.priority - Hm.priority)).map((mm => {
              let {
                caveType: Hm
              } = mm;
              return Hm
            }))
          }
          getOrCreateCaveGeneratorForChunk(mm, Hm, Um) {
            const dm = this.getOrBuildCaveMetadataForChunk(mm, Hm);
            return new Mm(Um, dm.spaghettiCaveMetadataForChunk, dm.pitCaveMetadataForChunk, dm.ravineCaveMetadataForChunk, dm.sphereCaveMetadataForChunk, this.numCaveTypes)
          }
          getOrBuildCaveMetadataForChunk(mm, Hm) {
            const Um = this.perChunkCache.get(mm, Hm);
            if (!(0, Pm.L)(Um)) return Um;
            const dm = [(0, Pm.x)(mm), (0, Pm.x)(Hm)],
              xm = {
                spaghettiCaveMetadataForChunk: this.spaghettiCaveMetadata,
                pitCaveMetadataForChunk: this.buildPitCaveMetadataForChunk(dm),
                ravineCaveMetadataForChunk: this.buildRavineCaveMetadataForChunk(dm),
                sphereCaveMetadataForChunk: this.buildSphereCaveMetadataForChunk(dm)
              };
            return this.perChunkCache.set(mm, Hm, xm), xm
          }
          buildPitCaveMetadataForChunk(mm) {
            const Hm = [];
            for (let xm = 0; xm < this.pitCaveMetadata.length; xm++) {
              const Am = this.pitCaveMetadata[xm],
                Dm = Am.pitPointGenerator.getSurroundingFeatures(mm[0], mm[1]);
              for (const mm of Dm) {
                var Um, dm;
                const Dm = mm[0],
                  Bm = mm[1],
                  Pm = new Lm.i(`pit${Dm}|${Bm}|${xm}${this.seed}`),
                  Fm = Am.pitWidthDistribution.sample(Pm) >> 1,
                  hm = Am.pitLengthDistribution.sample(Pm) >> 1,
                  bm = Dm - Fm,
                  am = Dm + Fm,
                  km = Bm - hm,
                  Rm = Bm + hm,
                  lm = Am.pitXZPerturbNoiseGenerator.maxMagnitude(),
                  Im = Am.pitFloorYDistribution.sample(Pm),
                  Nm = Am.pitHeightDistribution.sample(Pm),
                  sm = null !== (Um = null === (dm = Am.pitCeilingThicknessDistribution) || void 0 === dm ? void 0 : dm.sample(Pm)) && void 0 !== Um ? Um : 0;
                Hm.push({
                  caveType: Am.caveType,
                  wallType: Am.wallType,
                  ceilingType: Am.ceilingType,
                  pitCeilingThickness: sm,
                  pitMinX: bm,
                  pitMaxX: am,
                  pitMinZ: km,
                  pitMaxZ: Rm,
                  reachMinX: bm - lm,
                  reachMaxX: am + lm,
                  reachMinZ: km - lm,
                  reachMaxZ: Rm + lm,
                  pitFloorY: Im,
                  pitHeight: Nm,
                  pitXZPerturbNoiseGenerator: Am.pitXZPerturbNoiseGenerator,
                  pitFloorYPerturbNoiseGenerator: Am.pitFloorYPerturbNoiseGenerator,
                  pitHeightPerturbNoiseGenerator: Am.pitHeightPerturbNoiseGenerator,
                  pitMidpointYPerturbNoiseGenerator: Am.pitMidpointYPerturbNoiseGenerator
                })
              }
            }
            return Hm
          }
          buildRavineCaveMetadataForChunk(mm) {
            const Hm = [];
            for (let Um = 0; Um < this.ravineCaveMetadata.length; Um++) {
              const xm = this.ravineCaveMetadata[Um],
                Am = xm.ravinePointGenerator.getSurroundingFeatures(mm[0], mm[1]);
              for (const mm of Am) {
                const Am = mm[0],
                  Dm = mm[1],
                  Bm = new Lm.i(`rav${Am}|${Dm}|${Um}${this.seed}`),
                  Pm = xm.ravineWidthDistribution.sample(Bm),
                  Fm = xm.ravineLengthDistribution.sample(Bm),
                  hm = xm.ravineFloorYDistribution.sample(Bm),
                  bm = xm.ravineHeightDistribution.sample(Bm),
                  am = [xm.ravineXZDirectionDistribution.sample(Bm), xm.ravineXZDirectionDistribution.sample(Bm)];
                (0, dm.L)(am);
                const km = Math.SQRT2 * xm.ravineXZPerturbNoiseGenerator.maxMagnitude(),
                  Rm = Fm + km,
                  lm = Math.hypot(am[0], am[1]);
                Hm.push({
                  caveType: xm.caveType,
                  ravineCentre: mm,
                  ravineWidth: Pm,
                  ravineLength: Fm,
                  ravineFloorY: hm,
                  ravineHeight: bm,
                  ravineDirection: am,
                  reachDistanceSquared: Rm * Rm,
                  axisNormalX: -am[1] / lm,
                  axisNormalZ: am[0] / lm,
                  reachFromAxis: Math.max(Pm, 0) + km,
                  ravineXZPerturbNoiseGenerator: xm.ravineXZPerturbNoiseGenerator,
                  ravineYPerturbNoiseGenerator: xm.ravineYPerturbNoiseGenerator
                })
              }
            }
            return Hm
          }
          buildSphereCaveMetadataForChunk(mm) {
            const Hm = [];
            for (let Um = 0; Um < this.sphereCaveMetadata.length; Um++) {
              const dm = this.sphereCaveMetadata[Um],
                xm = dm.spherePointGenerator.getSurroundingFeatures(mm[0], mm[1]);
              for (const mm of xm) {
                const xm = mm[0],
                  Am = mm[1],
                  Dm = new Lm.i(`sph${xm}|${Am}|${Um}${this.seed}`),
                  Bm = dm.sphereRadiusDistribution.sample(Dm),
                  Pm = Bm * Bm,
                  Fm = dm.sphereCentreYDistribution.sample(Dm),
                  hm = Bm + Math.SQRT2 * dm.sphereXZPerturbNoiseGenerator.maxMagnitude();
                Hm.push({
                  caveType: dm.caveType,
                  sphereRadiusSquared: Pm,
                  sphereCentreX: xm,
                  sphereCentreY: Fm,
                  sphereCentreZ: Am,
                  reachDistanceSquared: hm * hm,
                  sphereXZPerturbNoiseGenerator: dm.sphereXZPerturbNoiseGenerator
                })
              }
            }
            return Hm
          }
        }
        var qm = Um(445),
          cm = Um(66914);
        class Xm {
          constructor(mm) {
            this.itemMetadata = mm
          }
          getPossibleEnchantmentsForItem(mm) {
            var Hm, Um;
            if (!Object.hasOwn(this.itemMetadata, mm)) return [];
            const dm = this.itemMetadata[mm].name;
            return null !== (Hm = null !== (Um = tm[dm]) && void 0 !== Um ? Um : tm[dm.slice(dm.lastIndexOf(" ") + 1)]) && void 0 !== Hm ? Hm : []
          }
          chooseRandomEnchantmentAttributes(mm, Hm, Um, dm) {
            const xm = [...Um],
              Am = {
                enchantments: {},
                enchantmentTier: Hm,
                id: dm
              },
              Dm = jm[Hm];
            for (let Pm = 0; Pm < Dm; Pm++) {
              var Bm;
              if (0 === xm.length) {
                console.warn("Ran out of enchantments to choose from");
                break
              }
              const {
                enchantments: Hm
              } = Am, Um = xm[Math.floor(mm.next() * xm.length)];
              Hm[Um] = (null !== (Bm = Hm[Um]) && void 0 !== Bm ? Bm : 0) + 1, Hm[Um] >= Zm && xm.splice(xm.indexOf(Um), 1)
            }
            return Am
          }
        }
        const tm = {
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
          jm = {
            "Tier 1": 1,
            "Tier 2": 2,
            "Tier 3": 3,
            "Tier 4": 4,
            "Tier 5": 5
          },
          Zm = 3;
        const Cm = [0, 90, 180, 270],
          nm = /^(meta\|rot\d)\|([lrud]+)$/,
          om = "nesw",
          zm = /^meta\|([nesw]*)\|?(Stacked)?$/,
          Jm = ["nx", "px", "ny", "py", "nz", "pz"],
          um = [
            [-1, 0, 0],
            [1, 0, 0],
            [0, -1, 0],
            [0, 1, 0],
            [0, 0, -1],
            [0, 0, 1]
          ],
          Tm = /^meta\|conn\|([a-z_]+)$/;

        function em(mm, Hm, Um) {
          const dm = new Set(mm.split("_").map((mm => {
            const [dm, xm, Am] = um[Jm.indexOf(mm)];
            let [Dm, Bm] = [dm, Am];
            Um && ([Dm, Bm] = [Bm, Dm]);
            for (let Um = 0; Um < Hm; Um++)[Dm, Bm] = [-Bm, Dm];
            return um.findIndex((mm => mm[0] === Dm && mm[1] === xm && mm[2] === Bm))
          })));
          return Jm.filter(((mm, Hm) => dm.has(Hm))).join("_")
        }
        const Sm = /^(meta\|rot\d(?:\|Up|\|Down)?)\|conn\|([a-z_]+)$/,
          rm = /(?:^| )Glass Pane$/,
          gm = /^Patterned .+ Glass Pane$/,
          ym = /^meta\|([xz])(?:\|([a-z_]+))?$/,
          Em = /^meta\|arms\|([a-z_]+)(?:\|([xz]))?$/,
          Vm = {
            x: "ny_py_nz_pz",
            z: "nx_px_ny_py"
          };

        function Wm(mm) {
          const Hm = mm.split("_").filter((mm => !mm.endsWith("y")));
          return 2 !== Hm.length ? void 0 : Hm[0][0] === Hm[1][0] ? "z" : "x"
        }
        const Om = function(mm) {
          const Hm = new WeakMap;
          return (Um, dm) => {
            let xm = Hm.get(Um);
            return void 0 === xm && (xm = mm(Um, dm), Hm.set(Um, xm)), xm
          }
        }((mm => new fm(mm)));
        class fm {
          constructor(mm) {
            this.blockMetadata = mm, this.blockIdMappings = new Map, this.maxBlockId = void 0;
            const Hm = new Set(Object.keys(mm).map((Hm => mm[Hm].id)));
            Hm.add(0), this.maxBlockId = Math.max(...Hm)
          }
          static
          for (mm) {
            return Om(mm)
          }
          getBlockIdMapping(mm, Hm) {
            const Um = this.getBlockIdMappingKey(mm, Hm);
            let dm = this.blockIdMappings.get(Um);
            return void 0 === dm && Cm.includes(mm) && (dm = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, mm, Hm), this.blockIdMappings.set(Um, dm)), dm
          }
          turnBlockId(mm, Hm, Um) {
            return this.mapBlockId(this.blockMetadata[mm], Hm, this.getRotationMapping(Hm, Um), Um)
          }
          getBlockIdMappingKey(mm, Hm) {
            return `r${mm}|m${Number(Hm)}`
          }
          createBlockIdMapping(mm, Hm, Um, dm) {
            const xm = new Uint16Array(Hm + 1),
              Am = this.getRotationMapping(Um, dm);
            for (const Dm in mm) {
              const Hm = mm[Dm];
              xm[Hm.id] = this.mapBlockId(Hm, Um, Am, dm)
            }
            return xm
          }
          getRotationMapping(mm, Hm) {
            const Um = Math.round(mm / 90),
              dm = new Uint8Array(4);
            for (let xm = 0; xm < 4; xm++) dm[xm] = (4 + xm - Um) % 4;
            if (Hm) {
              let mm = dm[0];
              dm[0] = dm[1], dm[1] = mm, mm = dm[2], dm[2] = dm[3], dm[3] = mm
            }
            return dm
          }
          mapBlockId(mm, Hm, Um, dm) {
            var xm, Am, Dm, Bm;
            const {
              blockMetadata: Pm
            } = this, Lm = Math.round(Hm / 90), {
              id: Fm,
              meta: hm
            } = mm, {
              rot: bm,
              rootName: am,
              metaStr: km
            } = hm;
            let Rm;
            const [, lm, Im] = null !== (xm = zm.exec(km)) && void 0 !== xm ? xm : [], Nm = !0 === (null === (Am = Pm[am]) || void 0 === Am ? void 0 : Am.connectedTexture) ? null === (Dm = Tm.exec(km)) || void 0 === Dm ? void 0 : Dm[1] : void 0, sm = !0 === (null === (Bm = Pm[am]) || void 0 === Bm ? void 0 : Bm.connectedTexture) ? Sm.exec(km) : null;
            if (null !== sm) {
              var pm, Mm, Km;
              const [, mm, xm] = sm, Am = `${am}|${mm}`, Dm = Pm[am], Bm = null !== (pm = Pm[Am]) && void 0 !== pm ? pm : Dm.rootMetaDesc === Am ? Dm : void 0, hm = void 0 === Bm ? void 0 : Pm[this.mapBlockId(Bm, Hm, Um, dm)], bm = null === hm || void 0 === hm ? void 0 : hm.name;
              Rm = null !== (Mm = null === (Km = Pm[`${void 0===bm||bm.includes("|meta|")?bm:`${bm}|meta|rot1`}|conn|${em(xm,Lm,dm)}`]) || void 0 === Km ? void 0 : Km.id) && void 0 !== Mm ? Mm : Fm
            } else if (rm.test(am)) {
              var Qm, qm;
              Rm = null !== (Qm = null === (qm = Pm[function(mm, Hm, Um, dm) {
                var xm, Am;
                const Dm = mm => (Number(dm) + Um) % 2 === 0 ? mm : "x" === mm ? "z" : "x",
                  [, Bm, Pm] = null !== (xm = Em.exec(Hm)) && void 0 !== xm ? xm : [];
                if (void 0 !== Bm) {
                  const Hm = em(Bm, Um, dm),
                    xm = null !== Pm && void 0 !== Pm ? Pm : Wm(Bm),
                    Am = xm && Dm(xm);
                  return `${mm}|meta|arms|${Hm}${Am===Wm(Hm)?"":`|${Am}`}`
                }
                const [, Lm = "z", Fm] = null !== (Am = ym.exec(Hm)) && void 0 !== Am ? Am : [], hm = Dm(Lm);
                if (gm.test(mm)) return "z" === hm ? mm : `${mm}|meta|x`;
                const bm = null !== Fm && void 0 !== Fm ? Fm : Vm[Lm],
                  am = "none" === bm ? "" : em(bm, Um, dm);
                return "z" === hm && am === Vm.z ? mm : `${mm}|meta|${hm}|${""===am?"none":am}`
              }(am, km, Lm, dm)]) || void 0 === qm ? void 0 : qm.id) && void 0 !== Qm ? Qm : Fm
            } else if (void 0 !== Nm) {
              var cm, Xm;
              Rm = null !== (cm = null === (Xm = Pm[`${am}|meta|conn|${em(Nm,Lm,dm)}`]) || void 0 === Xm ? void 0 : Xm.id) && void 0 !== cm ? cm : Fm
            } else if (void 0 !== lm) {
              var tm, jm;
              Rm = null !== (tm = null === (jm = Pm[`${am}|meta|${[om.split("").filter(((mm,Hm)=>lm.split("").some((mm=>{const Um=om.indexOf(mm);return((dm?3-Um:Um)+Lm)%4===Hm})))).join(""),Im].filter(Boolean).join("|")}`]) || void 0 === jm ? void 0 : jm.id) && void 0 !== tm ? tm : Fm
            } else if (null === bm) Rm = Fm;
            else {
              var Zm, Cm, Jm;
              const mm = Um[bm - 1] + 1;
              let Hm = km.replace(`rot${bm}`, `rot${mm}`);
              dm && hm.stairsCorner && (Hm = Hm.replace(/(Left|Right)$/, (mm => "Left" === mm ? "Right" : "Left"))), dm && "Chest" === am && (Hm = Hm.replace(/\|(left|right)$/, ((mm, Hm) => "left" === Hm ? "|right" : "|left"))), dm && "door" === (null === (Zm = Pm[am]) || void 0 === Zm ? void 0 : Zm.model) && (Hm = Hm.endsWith("|right") ? Hm.slice(0, -6) : `${Hm}|right`);
              const xm = nm.exec(Hm);
              if (dm && null !== xm) {
                const mm = "lrud".split("").filter((mm => xm[2].includes("l" === mm ? "r" : "r" === mm ? "l" : mm)));
                Hm = `${xm[1]}|${mm.join("")}`
              }
              const Am = `${am}|${Hm}`;
              if (Rm = null !== (Cm = null === (Jm = Pm[Am]) || void 0 === Jm ? void 0 : Jm.id) && void 0 !== Cm ? Cm : null, null === Rm) {
                const mm = Pm[am];
                Rm = mm.rootMetaDesc === Am ? mm.id : Fm
              }
            }
            return Rm
          }
        }
        var Gm = Um(66792),
          wm = Um.n(Gm);
        let Ym = (mm, Hm, Um) => {
            let dm = (2 << Math.log(mm.length - 1) / Math.LN2) - 1,
              xm = -~(1.6 * dm * Hm / mm.length);
            return function() {
              let Am = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hm,
                Dm = "";
              for (;;) {
                let Hm = Um(xm),
                  Bm = 0 | xm;
                for (; Bm--;)
                  if (Dm += mm[Hm[Bm] & dm] || "", Dm.length === Am) return Dm
              }
            }
          },
          im = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";
        var mH = Um(66936),
          HH = Um(66831),
          UH = Um(66944);
        const dH = [0, -1, 0],
          xH = [0, 1, 0],
          AH = [-1, 0, 0],
          DH = [1, 0, 0],
          BH = [0, 0, -1],
          PH = [0, 0, 1];

        function LH(mm, Hm) {
          const {
            XH: Um,
            nH: dm,
            shallowClusterY: xm,
            deepClusterY: Am
          } = mm;
          if (void 0 === dm || void 0 === xm || void 0 === Am) return Um;
          return Um + (dm - Um) * Math.max(0, Math.min(1, (xm - Hm) / (xm - Am)))
        }

        function FH(mm, Hm, Um) {
          const dm = [];
          return Um.qH && dm.push({
            offset: dH,
            XP: mm[Hm].id
          }), Um.cH && dm.push({
            offset: AH,
            XP: mm[`${Hm}|meta|rot2|side`].id
          }, {
            offset: DH,
            XP: mm[`${Hm}|meta|rot4|side`].id
          }, {
            offset: BH,
            XP: mm[`${Hm}|meta|rot1|side`].id
          }, {
            offset: PH,
            XP: mm[`${Hm}|meta|rot3|side`].id
          }), Um.vH && dm.push({
            offset: xH,
            XP: mm[`${Hm}|meta|rot1|top`].id
          }), dm
        }

        function hH(mm, Hm) {
          return null === Hm ? function(mm) {
            return [{
              seedPrefix: "crystal",
              anchorOptions: FH(mm, "Crystal", {
                qH: !0,
                cH: !0,
                vH: !0
              }),
              clusterBoxSize: 4,
              tH: .8,
              jH: 0,
              XH: .12,
              nH: .25,
              shallowClusterY: -20,
              deepClusterY: -85
            }, {
              seedPrefix: "mushroom",
              anchorOptions: FH(mm, "Glowing Mushroom", {
                qH: !0,
                cH: !0,
                vH: !1
              }),
              clusterBoxSize: 4,
              tH: .7,
              jH: 2,
              XH: .58
            }]
          }(mm) : Hm.map((Hm => function(mm, Hm) {
            const Um = Hm.ZH;
            return {
              seedPrefix: Hm.blockName,
              anchorOptions: FH(mm, Hm.blockName, {
                qH: Hm.qH,
                cH: Hm.cH,
                vH: Hm.vH
              }),
              clusterBoxSize: 4,
              tH: Hm.tH,
              jH: Hm.jH,
              XH: Hm.XH,
              nH: null === Um || void 0 === Um ? void 0 : Um.nH,
              shallowClusterY: null === Um || void 0 === Um ? void 0 : Um.oH,
              deepClusterY: null === Um || void 0 === Um ? void 0 : Um.zH
            }
          }(mm, Hm)))
        }

        function bH(mm, Hm, Um, dm, xm) {
          for (let Bm = 0; Bm < Um.numCaveTypes; Bm++) {
            if (dm && 0 !== Um.caveTypeToBlockIds[Bm]) continue;
            const Pm = Um.getOrGenerate(mm, Hm, Bm, Am.d.FloorY);
            if (Pm === Dm.q) continue;
            kH(xm, Pm, Um.getOrGenerate(mm, Hm, Bm, Am.d.CeilingY))
          }
        }

        function aH(mm, Hm, Um, dm) {
          const xm = [];
          return bH(mm, Hm, Um, dm, xm), xm
        }

        function kH(mm, Hm, Um) {
          let dm = 0;
          for (; dm < mm.length;) {
            const xm = mm[dm];
            if (Hm > xm.ceilingY) break;
            Um < xm.floorY ? dm++ : (Hm = Math.min(xm.floorY, Hm), Um = Math.max(xm.ceilingY, Um), mm.splice(dm, 1))
          }
          mm.splice(dm, 0, {
            floorY: Hm,
            ceilingY: Um
          })
        }
        class RH {
          constructor(mm) {
            this.caveHeightmapVals = mm
          }
          generate(mm, Hm) {
            return aH(mm, Hm, this.caveHeightmapVals, !1)
          }
        }
        class lH {
          constructor(mm, Hm, Um, dm) {
            this.caveHeightmapVals = mm, this.heightmapVals = Hm, this.surfaceMargin = Um, this.minCaveHeight = dm
          }
          generate(mm, Hm) {
            const Um = aH(mm, Hm, this.caveHeightmapVals, !0);
            if (0 === Um.length) return Um;
            const dm = this.heightmapVals.getOrGenerate(mm, Hm, Am.e.GroundHeight) - this.surfaceMargin,
              {
                minCaveHeight: xm
              } = this,
              Dm = [];
            for (const Am of Um) {
              const mm = Math.min(Am.ceilingY, dm);
              mm - Am.floorY + 1 < xm || Dm.push(mm === Am.ceilingY ? Am : {
                floorY: Am.floorY,
                ceilingY: mm
              })
            }
            return Dm
          }
        }
        class IH {
          constructor(mm, Hm, Um, xm) {
            this.heightmapVals = mm, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new dm.o(new RH(Hm)), this.decoratableCavesCache = new dm.o(new lH(Hm, mm, Um, xm))
          }
          getAllCaves(mm, Hm) {
            return this.allCavesCache.getOrGenerate(mm, Hm)
          }
          getGroundHeight(mm, Hm) {
            return this.heightmapVals.getOrGenerate(mm, Hm, Am.e.GroundHeight)
          }
          getDecoratableCaves(mm, Hm) {
            return this.decoratableCavesCache.getOrGenerate(mm, Hm)
          }
        }

        function NH(mm, Hm, Um, dm) {
          if (Hm > dm.getGroundHeight(mm, Um)) return !1;
          const xm = dm.getAllCaves(mm, Um);
          for (const Am of xm)
            if (Hm >= Am.floorY && Hm <= Am.ceilingY) return !1;
          return !0
        }

        function sH(mm, Hm, Um, dm, xm, Am) {
          let Dm = null;
          const Bm = [];
          for (const Pm of dm) {
            NH(mm + Pm.offset[0], Hm + Pm.offset[1], Um + Pm.offset[2], Am) && (Pm.offset === dH ? Dm = Pm : Bm.push(Pm))
          }
          return null !== Dm ? Dm : 0 === Bm.length ? null : Bm[Math.floor(xm * Bm.length)]
        }
        class pH {
          constructor(mm, Hm, Um) {
            let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            this.Bb = Hm, this.seed = Um, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
            const Am = hH(mm, dm);
            let Dm = 0,
              Bm = 0;
            for (const xm of Am) {
              var Pm;
              if (!Number.isInteger(xm.clusterBoxSize) || xm.clusterBoxSize < 2 || xm.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${xm.seedPrefix}" has invalid clusterBoxSize (${xm.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs at least one cell per axis).`);
              const mm = xm.clusterBoxSize >> 1;
              mm > Dm && (Dm = mm), Bm += Math.max(xm.XH, null !== (Pm = xm.nH) && void 0 !== Pm ? Pm : xm.XH)
            }
            if (Bm > 1) throw new Error(`Cave decoration cluster chances sum to ${Bm} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
            this.pointsGen = new xm.c("caveDeco", 10, !1, !0, Um, 4, Hm, null, !0), this.pointsGen.assertReachableFromChunkCentre(Hm, Dm), this.configs = Am, this.maxHalfBox = Dm
          }
          getDecorationsForChunkColumn(mm, Hm, Um, dm) {
            const xm = [],
              Am = this.Bb,
              Dm = mm + Am,
              Bm = Hm + Am,
              Pm = new IH(Um, dm, 4, 3),
              Lm = mm + (Am >> 1),
              Fm = Hm + (Am >> 1),
              hm = this.pointsGen.getPointsAroundPoint(Lm, Fm),
              bm = this.maxHalfBox;
            for (const am of hm) {
              const Um = am[0],
                dm = am[1];
              Um + bm <= mm || Um - bm >= Dm || dm + bm <= Hm || dm - bm >= Bm || this.collectClusterPlacements(Um, dm, mm, Dm, Hm, Bm, Pm, xm)
            }
            return xm
          }
          static addCaveDecorationsToChunk(mm, Hm, Um, dm, xm, Am) {
            const Dm = Um + xm;
            for (const Bm of Am) Bm.y >= Um && Bm.y < Dm && mm.set(Bm.x - Hm, Bm.y - Um, Bm.z - dm, Bm.XP)
          }
          collectClusterPlacements(mm, Hm, Um, dm, xm, Am, Dm, Bm) {
            const Pm = Dm.getDecoratableCaves(mm, Hm);
            if (0 === Pm.length) return;
            const Fm = new Lm.i(`${this.seed}|${mm}|${Hm}|cluster`),
              hm = Fm.next(),
              bm = Fm.next(),
              am = Fm.next(),
              km = Pm[Math.floor(hm * Pm.length)],
              Rm = km.floorY + Math.floor(bm * (km.ceilingY - km.floorY + 1));
            let lm = 0,
              Im = null;
            for (const Lm of this.configs)
              if (lm += LH(Lm, Rm), am < lm) {
                Im = Lm;
                break
              } if (null === Im) return;
            const Nm = [];
            if (this.scatterClusterCells(mm, Rm, Hm, Im, Dm, Fm, Nm), !(Nm.length < Im.jH))
              for (const Lm of Nm) Lm.x >= Um && Lm.x < dm && Lm.z >= xm && Lm.z < Am && Bm.push(Lm)
          }
          scatterClusterCells(mm, Hm, Um, dm, xm, Am, Dm) {
            const {
              clusterBoxSize: Bm,
              tH: Pm,
              anchorOptions: Lm
            } = dm, Fm = Bm >> 1, hm = mm - Fm, bm = Hm - Fm, am = Um - Fm;
            for (let km = 0; km < Fm; km++)
              for (let mm = 0; mm < Fm; mm++)
                for (let Hm = 0; Hm < Fm; Hm++) {
                  const Um = Am.next(),
                    dm = Am.next(),
                    Bm = Am.next();
                  if (Um >= Pm) continue;
                  const Fm = Math.floor(8 * dm),
                    Rm = hm + 2 * km + (1 & Fm),
                    lm = bm + 2 * mm + (Fm >> 1 & 1),
                    Im = am + 2 * Hm + (Fm >> 2 & 1);
                  if (!MH(Rm, lm, Im, xm)) continue;
                  const Nm = sH(Rm, lm, Im, Lm, Bm, xm);
                  null !== Nm && Dm.push({
                    x: Rm,
                    y: lm,
                    z: Im,
                    XP: Nm.XP
                  })
                }
          }
        }

        function MH(mm, Hm, Um, dm) {
          const xm = dm.getDecoratableCaves(mm, Um);
          for (const Am of xm)
            if (Hm >= Am.floorY && Hm <= Am.ceilingY) return !0;
          return !1
        }
        var KH = Um(66901),
          QH = Um(66824);
        const qH = [{
          blockName: "Moonstone Ore",
          radius: 2,
          EH: 40,
          kH: -85,
          RH: -85,
          VH: .5
        }, {
          blockName: "Diamond Ore",
          radius: 2,
          EH: 13,
          kH: -100,
          RH: -85,
          VH: .28
        }, {
          blockName: "Gold Ore",
          radius: 2,
          EH: 10,
          kH: -100,
          RH: -75,
          VH: .4
        }, {
          blockName: "Iron Ore",
          radius: 2,
          EH: 5,
          kH: -80,
          RH: 15,
          VH: .5
        }, {
          blockName: "Coal Ore",
          radius: 3,
          EH: 4,
          kH: -60,
          RH: 40,
          VH: .5
        }];
        class cH {
          constructor(mm, Hm, Um, dm) {
            this.seed = Hm, this.Bb = Um, this.gH = void 0, this.gH = dm.map((dm => {
              const Am = new xm.c("ore", dm.EH, !1, !0, `${Hm}${dm.blockName}`, 20, Um, null, !0);
              return Am.assertReachableFromChunkCentre(Um, dm.radius), {
                XP: (0, Pm.F)(dm.blockName, mm),
                radius: dm.radius,
                EH: dm.EH,
                kH: dm.kH,
                RH: dm.RH,
                VH: dm.VH,
                pointGenerator: Am
              }
            }))
          }
          getOreBlocksForChunk(mm, Hm) {
            const Um = [],
              xm = new Lm.i(`${mm}${Hm}${this.seed}oreExists`);
            for (const Am of this.gH) {
              const Dm = Am.pointGenerator.getPointsAroundPoint(mm + this.Bb / 2, Hm + this.Bb / 2),
                Bm = mm + this.Bb + Am.radius,
                Pm = mm - Am.radius - 1,
                Fm = Hm + this.Bb + Am.radius,
                hm = Hm - Am.radius - 1;
              for (const bm of Dm) {
                if (bm[0] >= Bm || bm[0] <= Pm || bm[1] >= Fm || bm[1] <= hm) continue;
                const Dm = new Lm.i(`${bm[0]}${bm[1]}${this.seed}ore`),
                  am = Math.floor(Dm.next() * (Am.RH + 1 - Am.kH)) + Am.kH,
                  km = Math.max(mm, bm[0] - Am.radius),
                  Rm = Math.min(mm + this.Bb - 1, bm[0] + Am.radius),
                  lm = Math.max(Hm, bm[1] - Am.radius),
                  Im = Math.min(Hm + this.Bb - 1, bm[1] + Am.radius);
                for (let mm = km; mm <= Rm; mm++)
                  for (let Hm = lm; Hm <= Im; Hm++) {
                    (0, dm.I)(bm, mm, Hm) > Am.radius || (xm.next() >= Am.VH || Um.push(mm, am, Hm, Am.XP))
                  }
              }
            }
            return new Int32Array(Um)
          }
          addOresToChunk(mm, Hm, Um, dm, xm, Dm, Bm) {
            const Pm = Um + this.Bb,
              Lm = Bm.length;
            for (let Fm = 0; Fm < Lm; Fm += 4) {
              const Lm = Bm[Fm + 1];
              if (Lm < Um || Lm >= Pm) continue;
              const hm = Bm[Fm],
                bm = Bm[Fm + 2];
              if (Lm < Dm.get(hm, bm, Am.e.GroundHeight) - xm) {
                const xm = Bm[Fm + 3];
                mm.set(hm - Hm, Lm - Um, bm - dm, xm)
              }
            }
          }
        }
        class vH {
          constructor() {
            this.blocks = [], this.startY = 0
          }
          set(mm, Hm, Um, dm) {
            return this.blocks.push(mm, this.startY + Hm, Um, dm), dm
          }
        }
        class XH {
          constructor(mm, Hm, Um, dm) {
            this.Bb = mm, this.biomeSelector = Hm, this.seed = Um, this.random = new Lm.i(""), this.lilyPadId = void 0, this.lilyPadId = dm["Lily Pad"].id
          }
          getInfoForChunkColumn(mm, Hm, Um, dm, xm, Bm) {
            const Pm = [],
              Lm = [],
              Fm = [],
              hm = new vH;
            let bm = 1 / 0,
              am = -1 / 0,
              km = !1;
            for (let Rm = mm; Rm < mm + this.Bb; Rm++)
              for (let lm = Hm; lm < Hm + this.Bb; lm++) {
                const Im = this.biomeSelector.getBiomeFromId(xm.biomeIds.get(Rm, lm)),
                  sm = Um.getOrGenerate(Rm, lm, Am.e.GroundHeight),
                  pm = Um.getOrGenerate(Rm, lm, Am.e.WaterHeight);
                bm = Math.min(bm, sm), am = Math.max(am, sm);
                const Mm = Rm - mm,
                  Km = lm - Hm;
                if (pm !== Dm.s) {
                  km = !0, sm < pm && Pm.push(Mm, Km, sm + 1, pm, Im.topwaterBlockType), Im.hasScatteredLakes && 1 === Um.getOrGenerate(Rm, lm, Am.e.IsLake) && (this.random.reseed(`${Rm}|${lm}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(Rm, lm, Um) && Fm.push(Mm, pm + 1, Km, this.lilyPadId));
                  continue
                }
                let Qm = Im.floraGenerator;
                if (Im.hasScatteredLakes && this.isBesideLake(Rm, lm, Um) && (this.random.reseed(`${Rm}|${lm}|${this.seed}oasisShore`), this.random.next() < .85 && (Lm.push(Mm, sm, Km), Qm = this.biomeSelector.baseBiome.floraGenerator)), !Nm.isInCave(Rm, sm, lm, dm) && !mH.d.isWithinFixedPointPrefab(Rm, lm, Bm))
                  for (let Um = sm + 1; Um <= sm + Im.maxFloraHeight; Um += this.Bb) hm.startY = Um, Qm.addBiomeFloraToColumn(hm, mm, Hm, Rm, Um, lm, sm)
              }
            return {
              minTerrainHeight: bm,
              maxTerrainHeight: am,
              hasWater: km,
              water: new Int32Array(Pm),
              banks: new Int32Array(Lm),
              flora: new Int32Array(hm.blocks),
              lilyPads: new Int32Array(Fm)
            }
          }
          static hasFloraAt(mm, Hm, Um, dm) {
            let {
              flora: xm
            } = mm;
            for (let Am = 0; Am < xm.length; Am += 4)
              if (xm[Am] === Hm && xm[Am + 2] === Um && dm.has(xm[Am + 3])) return !0;
            return !1
          }
          isInsideWater(mm, Hm, Um) {
            return Um.getOrGenerate(mm + 1, Hm, Am.e.WaterHeight) !== Dm.s && Um.getOrGenerate(mm - 1, Hm, Am.e.WaterHeight) !== Dm.s && Um.getOrGenerate(mm, Hm + 1, Am.e.WaterHeight) !== Dm.s && Um.getOrGenerate(mm, Hm - 1, Am.e.WaterHeight) !== Dm.s
          }
          isBesideLake(mm, Hm, Um) {
            return this.isLakeWater(mm + 1, Hm, Um) || this.isLakeWater(mm - 1, Hm, Um) || this.isLakeWater(mm, Hm + 1, Um) || this.isLakeWater(mm, Hm - 1, Um)
          }
          isLakeWater(mm, Hm, Um) {
            return Um.getOrGenerate(mm, Hm, Am.e.WaterHeight) !== Dm.s && 1 === Um.getOrGenerate(mm, Hm, Am.e.IsLake)
          }
        }
        const tH = 32,
          jH = ["getPointsAroundPoint", "_getPointsSurroundingCell", "getCell", "getCellCoordFromGlobalCoord", "generateRandomPointsForCell", "getClosestPoint"];

        function ZH(mm) {
          return 65535 & mm
        }

        function CH(mm, Hm, Um) {
          return "object" === typeof mm && null !== mm && mm.constructor === Hm && Um.every((Um => mm[Um] === Hm.prototype[Um]))
        }

        function nH(mm) {
          return 0 | mm
        }

        function oH(mm) {
          const Hm = [];
          for (const Um of mm) {
            const mm = (0, HH.d)(Um);
            if (null === mm) return null;
            Hm.push(mm)
          }
          return Hm
        }

        function zH(mm) {
          if (!CH(mm, xm.c, jH)) return null;
          const Hm = mm,
            Um = (0, HH.d)(Hm.gridSize),
            dm = (0, HH.d)(Hm.minDist);
          return Hm.useJitteredGrid && Hm.useKthClosestPoint && "string" === typeof Hm.seed && null !== Um && null !== dm ? {
            seed: Hm.seed,
            gridSize: Um,
            minDistance: dm
          } : null
        }

        function JH(mm) {
          const Hm = [];
          for (const hm of mm.anchorOptions) {
            const mm = oH([hm.offset[0], hm.offset[1], hm.offset[2], hm.XP]);
            if (null === mm) return null;
            const [Um, dm, xm, Am] = mm;
            Hm.push({
              offset: [Um, dm, xm],
              XP: Am,
              below: hm.offset === dH
            })
          }
          const Um = oH([mm.clusterBoxSize, mm.tH, mm.jH, mm.XH]);
          if (null === Um) return null;
          const [dm, xm, Am, Dm] = Um, {
            nH: Bm,
            shallowClusterY: Pm,
            deepClusterY: Lm
          } = mm;
          let Fm = null;
          if (void 0 !== Bm && void 0 !== Pm && void 0 !== Lm) {
            const mm = oH([Bm, Pm, Lm]);
            if (null === mm) return null;
            Fm = [mm[0], mm[1], mm[2]]
          }
          return {
            anchors: Hm,
            clusterBoxSize: dm,
            tH: xm,
            jH: Am,
            XH: Dm,
            ramp: Fm
          }
        }

        function uH(mm) {
          if (!CH(mm, KH.e, ["addBiomeFloraToColumn"])) return null;
          const Hm = mm,
            Um = oH([Hm.grassChance, Hm.tallGrassChance, Hm.cornChance, Hm.spectralGrassChance, Hm.pineGrassChance, Hm.pineFernChance, Hm.jungleTallGrassChance, Hm.catnipChance, Hm.autumnFernChance]),
            dm = oH([Hm.cactusChance, Hm.maxCactusHeight]),
            Am = function(mm) {
              const Hm = (0, HH.d)(mm.totalFlowerPatchChance);
              if (null === Hm) return;
              if (!mm.doFlowerGen || !(Hm > 0)) return null;
              const Um = mm.flowerPatchPointGen,
                dm = CH(Um, xm.c, jH) ? (0, HH.g)(Um) : null,
                Am = (0, HH.d)(mm.maxPatchRadius);
              if (null === dm || null === Am || !Array.isArray(mm.flowerInfos)) return;
              const Dm = [];
              for (const xm of mm.flowerInfos) {
                var Bm, Pm;
                const Hm = oH([null === xm || void 0 === xm ? void 0 : xm.patchChance, null === xm || void 0 === xm ? void 0 : xm.insidePatchSpawnChance, null === xm || void 0 === xm ? void 0 : xm.patchRadius]),
                  Um = (0, HH.d)(null === (Bm = mm.blockMetadata) || void 0 === Bm || null === (Pm = Bm[null === xm || void 0 === xm ? void 0 : xm.flower]) || void 0 === Pm ? void 0 : Pm.id);
                if (null === Hm || null === Um) return;
                const [dm, Am, Lm] = Hm;
                Dm.push({
                  patchChance: dm,
                  insidePatchSpawnChance: Am,
                  patchRadius: Lm,
                  XP: nH(Um)
                })
              }
              return {
                points: dm,
                flowers: Dm,
                maxPatchRadius: Am,
                totalPatchChance: Hm
              }
            }(Hm);
          if (Hm.Bb !== tH || "string" !== typeof Hm.seed || null === Um || null === dm || void 0 === Am) return null;
          const Dm = [Hm.grassId, Hm.tallGrassId, Hm.tallGrassTopId, Hm.cornSeedsId, Hm.cornPlantId, Hm.spectralGrassId, Hm.pineGrassId, Hm.pineFernId, Hm.jungleTallGrassId, Hm.jungleTallGrassTopId, Hm.catnipId, Hm.autumnFernId, Hm.cactusId, Hm.fatCactusId].map(nH);
          return {
            seed: Hm.seed,
            chances: Um,
            ids: Dm,
            cactusChance: dm[0],
            maxCactusHeight: dm[1],
            flowers: Am
          }
        }

        function TH(mm) {
          const {
            biomeSelector: Hm,
            surfaceGenerator: Um,
            caveDecorationGenerator: dm,
            chunkFiller: xm
          } = mm, Am = xm.oreGenerator;
          if (mm.Bb !== tH || !CH(Hm, UH.b, ["getBiomeFromId"]) || !CH(Um, XH, ["getInfoForChunkColumn", "isInsideWater", "isBesideLake", "isLakeWater"]) || Um.Bb !== tH || Um.biomeSelector !== Hm || "string" !== typeof Um.seed || Am.seed !== Um.seed || dm.seed !== Um.seed) return null;
          const Dm = function(mm) {
              if (!CH(mm, cH, ["getOreBlocksForChunk"]) || mm.Bb !== tH) return null;
              const Hm = [];
              for (const Um of mm.gH) {
                const mm = zH(Um.pointGenerator),
                  dm = oH([Um.radius, Um.kH, Um.RH, Um.VH]);
                if (null === mm || null === dm) return null;
                const [xm, Am, Dm, Bm] = dm;
                Hm.push({
                  XP: nH(Um.XP),
                  radius: xm,
                  kH: Am,
                  RH: Dm,
                  VH: Bm,
                  points: mm
                })
              }
              return Hm
            }(Am),
            Bm = function(mm, Hm) {
              if (!CH(mm, pH, ["getDecorationsForChunkColumn", "collectClusterPlacements", "scatterClusterCells"]) || mm.Bb !== tH) return null;
              const Um = zH(mm.pointsGen),
                dm = (0, HH.d)(mm.maxHalfBox),
                {
                  numCaveTypes: xm,
                  caveTypeToBlockId: Am
                } = Hm.caveMetadataForChunkCache;
              if (null === Um || null === dm || 16 !== xm) return null;
              const Dm = [];
              for (const Pm of mm.configs) {
                const mm = JH(Pm);
                if (null === mm) return null;
                Dm.push(mm)
              }
              const Bm = [];
              for (let Pm = 0; Pm < 16; Pm++) Bm.push(0 === Am[Pm]);
              return {
                points: Um,
                configs: Dm,
                maxHalfBox: dm,
                air: Bm
              }
            }(dm, mm.caveGenerator);
          if (null === Dm || null === Bm) return null;
          const Pm = [],
            Lm = [],
            Fm = mm => {
              let Hm = Pm.indexOf(mm);
              if (-1 === Hm) {
                const Um = uH(mm);
                if (null === Um) return -1;
                Hm = Pm.length, Pm.push(mm), Lm.push(Um)
              }
              return Hm
            },
            hm = Fm(Hm.baseBiome.floraGenerator);
          if (-1 === hm) return null;
          const bm = [];
          for (const {
              biome: am
            }
            of Hm.JH) {
            const mm = am.wastelandTables(),
              Hm = null === mm ? Fm(am.floraGenerator) : (0, QH.j)(mm),
              Um = (0, HH.d)(am.maxFloraHeight);
            if (am.oreGenerator !== Am || -1 === Hm || null === Hm || null === Um) return null;
            bm.push({
              topwaterBlock: nH(am.topwaterBlockType),
              hasScatteredLakes: Boolean(am.hasScatteredLakes),
              maxFloraHeight: Um,
              flora: Hm
            })
          }
          return {
            seed: Um.seed,
            gH: Dm,
            KH: Bm,
            floras: Lm,
            JH: bm,
            baseFlora: hm,
            lilyPadId: nH(Um.lilyPadId)
          }
        }
        var eH = Um(66892);
        let SH = null;
        class rH {
          constructor(mm, Hm, Um, Am, Dm, Bm, Pm, Lm) {
            this.biomeSelector = mm, this.noWaterHeightmapGenerator = Hm, this.hydrology = Um, this.lakeRadiusNoiseModifier = Am, this.seed = Dm, this.needOutsideWaterDist = Pm, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, this.pointGenerator = void 0, this.lakes = void 0, this.lakeRadiusNoiseAmplitude = void 0, SH || (SH = new hm.e("scattered lakes", Lm ? 4e3 : 500, 6e4)), this.lakes = SH.partition(), this.pointGenerator = new xm.c("oasisLake", this.distApart, !1, !0, `${Dm}oasisLake`, 6, Bm), this.lakeRadiusNoiseAmplitude = (0, dm.E)(Am)
          }
          getWaterGenInfo(mm, Hm, Um) {
            const xm = this.maxRadius + Um,
              Am = xm * xm;
            let Dm, Bm = null,
              Pm = 0,
              Lm = 0,
              Fm = 1e4;
            for (const hm of this.pointGenerator.getPointsAroundPoint(mm, Hm)) {
              if ((0, dm.Q)(hm, mm, Hm) > Am) continue;
              const Um = this.getLakeAtOrigin(hm);
              if (null === Um) continue;
              void 0 === Dm && (Dm = this.lakeRadiusNoiseModifier.getOctaves(mm, Hm) + this.lakeRadiusNoiseAmplitude);
              const xm = (0, dm.O)(Um.origin, mm, Hm),
                bm = Dm * (Um.radius / this.maxRadius),
                am = Um.radius - bm,
                km = xm - am;
              km >= Fm || (Fm = km, Bm = Um, Pm = xm, Lm = am)
            }
            return null === Bm ? null : {
              distFromWater: Pm,
              waterRadius: Lm,
              waterHeight: Bm.waterHeight,
              waterbedHeight: Bm.bedHeight,
              isLake: !0,
              needOutsideWaterDist: this.needOutsideWaterDist
            }
          }
          getLakeAtOrigin(mm) {
            const Hm = this.lakes.get(mm[0], mm[1]);
            if (!(0, Pm.L)(Hm)) return Hm.lake;
            const Um = this.buildLake(mm);
            return this.lakes.set(mm[0], mm[1], {
              lake: Um
            }), Um
          }
          buildLake(mm) {
            const Hm = this.biomeSelector.generate(mm[0], mm[1]);
            if (!Hm[0].biome.hasScatteredLakes) return null;
            const {
              minRadius: Um,
              maxRadius: dm,
              minGapFromHydrologyWater: xm
            } = this, Am = new Lm.i(`${mm[0]}|${mm[1]}${this.seed}oasisLake`), Dm = this.hydrology.getHydrologyWaterGenInfo(mm[0], mm[1]), Bm = Math.floor(Dm.distFromWater - Dm.waterRadius - xm);
            if (Bm < Um) return null;
            const Pm = Math.min(Um + Math.floor(Am.next() * (dm - Um + 1)), Bm),
              Fm = Math.floor(this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(mm[0], mm[1], Hm) - 7);
            return {
              origin: [mm[0], mm[1]],
              radius: Pm,
              waterHeight: Fm,
              bedHeight: Math.floor(Fm - (4 + .35 * Pm))
            }
          }
        }
        class gH {
          constructor() {
            this.hasLake = !1, this.lakeCreationHasBeenAttempted = !1, this.lakeWaterHeight = 0, this.lakeRadius = 0, this.lakeBedHeight = 0
          }
        }
        let yH = null;
        class EH {
          constructor(mm, Hm, Um, xm, Am, Dm, Bm, Pm) {
            this.biomeSelector = mm, this.noWaterHeightmapGenerator = Hm, this.needOutsideWaterBodyDist = Dm, this.IH = Pm, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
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
            }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, yH || (yH = new hm.e("water cells", Bm ? 800 : 60, 6e4)), this.waterBodyInfos = yH.partition();
            const Lm = Math.max(this.lakeSettings.maxRadius, this.maxRiverSettings.width / 2 + this.widthOffset) + Dm + Am;
            this.cellCenterMaxOffset = this.gridSize / 2 - Lm, this.seed = Um, this.lakeRadiusNoiseModifier = new dm.i([{
              amplitude: 10,
              frequency: 1 / 55
            }, {
              amplitude: 4,
              frequency: .04
            }], `${Um}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, dm.E)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new rH(mm, Hm, this, this.lakeRadiusNoiseModifier, Um, xm, Dm, Bm)
          }
          getInfoNeededForWaterGen(mm, Hm) {
            let Um = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (!this.IH) return WH(this.needOutsideWaterBodyDist);
            const dm = this.getHydrologyWaterGenInfo(mm, Hm);
            if (!Um) return dm;
            const xm = this.scatteredLakes.getWaterGenInfo(mm, Hm, this.needOutsideWaterBodyDist);
            return null === xm || VH(dm) <= VH(xm) ? dm : xm
          }
          columnMayHaveScatteredLakes(mm, Hm, Um) {
            for (const {
                biome: dm
              }
              of mm)
              if (dm.hasScatteredLakes) return !0;
            return this.biomeSelector.regionMayHaveScatteredLakes(Hm, Um)
          }
          getDistToScatteredLakeEdge(mm, Hm, Um) {
            const dm = this.scatteredLakes.getWaterGenInfo(mm, Hm, Um);
            return null === dm ? 1e4 : VH(dm)
          }
          getHydrologyWaterGenInfo(mm, Hm) {
            const Um = [mm, Hm],
              xm = this.getWaterInfo(mm, Hm, !0);
            let Am = 1e4,
              Dm = 0,
              Bm = 0,
              Pm = 0,
              Lm = 0,
              Fm = 0,
              hm = 0;
            if (xm.downhill) {
              const {
                EB: mm,
                fracAlong: Hm,
                lineSegmentLength: bm
              } = (0, dm.A)(Um, xm.origin, xm.downhill.origin);
              Dm = Math.floor(mm);
              let am = xm.incomingFlux;
              if (am += Hm * xm.selfFlux, Pm = Math.min(1, am / this.maxRiverSettings.atFlux), Bm = Math.max(1, Math.ceil(Pm * this.maxRiverSettings.width)), Am = Dm - Bm / 2, Fm = xm.originNoWaterHeight + -3, xm.downhill.lakeInfo.hasLake) {
                hm = xm.downhill.lakeInfo.lakeWaterHeight;
                const mm = bm - xm.downhill.lakeInfo.lakeRadius,
                  Um = bm * Hm;
                Lm = Math.min(1, Um / mm)
              } else hm = xm.downhill.originNoWaterHeight + -3, Lm = Hm
            }
            for (const bm of xm.uphills) {
              const {
                EB: mm,
                fracAlong: Hm,
                lineSegmentLength: am
              } = (0, dm.A)(Um, bm.origin, xm.origin), km = Math.floor(mm);
              let Rm = bm.incomingFlux;
              Rm += Hm * bm.selfFlux;
              const lm = Math.min(1, Rm / this.maxRiverSettings.atFlux),
                Im = Math.max(1, Math.ceil(lm * this.maxRiverSettings.width)),
                Nm = km - Im / 2;
              if (Nm < Am)
                if (Am = Nm, Dm = km, Pm = lm, Bm = Im, Fm = bm.originNoWaterHeight + -3, xm.lakeInfo.hasLake) {
                  hm = xm.lakeInfo.lakeWaterHeight;
                  const mm = am - xm.lakeInfo.lakeRadius,
                    Um = am * Hm;
                  Lm = Math.min(1, Um / mm)
                } else hm = xm.originNoWaterHeight + -3, Lm = Hm
            }
            if (1e4 !== Am) {
              let Um = 1e4,
                bm = 0;
              if (xm.lakeInfo.hasLake) {
                const Am = xm.lakeInfo;
                let Dm = this.lakeRadiusNoiseModifier.getOctaves(mm, Hm);
                Dm += this.lakeRadiusNoiseAmplitude;
                Dm *= Am.lakeRadius / this.lakeSettings.maxRadius, bm = Am.lakeRadius - Dm, Um = (0, dm.O)(xm.origin, mm, Hm) - bm
              }
              const am = Math.floor(hm + (Fm - hm) * (1 - Lm)),
                km = am - (Math.ceil(10 * Pm) + 2);
              if (Am < Um) {
                return {
                  distFromWater: Dm,
                  waterRadius: (Bm + this.widthOffset) / 2,
                  waterHeight: am,
                  waterbedHeight: km,
                  isLake: !1,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              } {
                const Um = (0, dm.O)(xm.origin, mm, Hm),
                  Am = xm.lakeInfo;
                return {
                  distFromWater: Um,
                  waterRadius: bm,
                  waterHeight: Am.lakeWaterHeight,
                  waterbedHeight: Am.lakeBedHeight,
                  isLake: !0,
                  needOutsideWaterDist: this.needOutsideWaterBodyDist
                }
              }
            }
            return WH(this.needOutsideWaterBodyDist)
          }
          getWaterInfo(mm, Hm, Um) {
            const dm = Math.floor(mm / this.gridSize),
              xm = Math.floor(Hm / this.gridSize),
              Am = this.getCellInfo(dm, xm);
            if (Am.uphills || this.fillInUphillInfo(dm, xm, Am), Am.downhill || Am.lakeInfo.lakeCreationHasBeenAttempted || (this.fillInLakeInfo(Am), Am.lakeInfo.lakeCreationHasBeenAttempted = !0), Um && Am.downhill) {
              const mm = this.getWaterInfo(Am.downhill.origin[0], Am.downhill.origin[1], !1);
              Am.downhill.lakeInfo = mm.lakeInfo
            }
            return Am
          }
          getCellInfo(mm, Hm) {
            if (mm === this.lastReadInfo.cellX && Hm === this.lastReadInfo.cellZ) return this.lastReadInfo.info;
            const Um = this.waterBodyInfos.get(mm, Hm);
            if (!(0, Pm.L)(Um)) return this.lastReadInfo.cellX = mm, this.lastReadInfo.cellZ = Hm, this.lastReadInfo.info = Um, Um;
            const dm = this.getCellOrigin(mm, Hm),
              xm = this.biomeSelector.generate(dm[0], dm[1]),
              Am = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(dm[0], dm[1], xm),
              Dm = {
                origin: dm,
                originNoWaterHeight: Am,
                downhill: this.getDownhillFromCell(mm, Hm, Am),
                uphills: null,
                incomingFlux: null,
                selfFlux: this.getRainfall(dm[0], dm[1]),
                lakeInfo: new gH
              };
            return this.lastReadInfo.cellX = mm, this.lastReadInfo.cellZ = Hm, this.lastReadInfo.info = Dm, this.waterBodyInfos.set(mm, Hm, Dm), Dm
          }
          fillInUphillInfo(mm, Hm, Um) {
            const dm = this.getUphillsFromCell(mm, Hm);
            let xm = 0;
            for (const {
                incomingFlux: Am,
                selfFlux: Dm
              }
              of dm) xm += Am + Dm;
            Um.uphills = dm, Um.incomingFlux = xm
          }
          getUphillsFromCell(mm, Hm) {
            const Um = [];
            for (let Am = -1; Am <= 1; Am++)
              for (let Dm = -1; Dm <= 1; Dm++) {
                var dm, xm;
                const Bm = mm + Am,
                  Pm = Hm + Dm,
                  Lm = Math.abs(Am) + Math.abs(Dm);
                if (2 === Lm || 0 === Lm) continue;
                const Fm = this.getCellInfo(Bm, Pm);
                (null === (dm = Fm.downhill) || void 0 === dm ? void 0 : dm.cell[0]) === mm && (null === (xm = Fm.downhill) || void 0 === xm ? void 0 : xm.cell[1]) === Hm && (Fm.uphills || this.fillInUphillInfo(Bm, Pm, Fm), Um.push({
                  incomingFlux: Fm.incomingFlux,
                  selfFlux: Fm.selfFlux,
                  origin: Fm.origin,
                  originNoWaterHeight: Fm.originNoWaterHeight
                }))
              }
            return Um
          }
          getDownhillFromCell(mm, Hm, Um) {
            const dm = {
              cell: [0, 0],
              origin: null,
              originNoWaterHeight: 0,
              lakeInfo: new gH
            };
            let xm = -1;
            for (let Am = -1; Am <= 1; Am++)
              for (let Dm = -1; Dm <= 1; Dm++) {
                const Bm = mm + Am,
                  Pm = Hm + Dm,
                  Lm = Math.abs(Am) + Math.abs(Dm);
                if (2 === Lm || 0 === Lm) continue;
                const Fm = this.getCellOrigin(Bm, Pm),
                  hm = this.biomeSelector.generate(Fm[0], Fm[1]),
                  bm = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(Fm[0], Fm[1], hm),
                  am = Um - bm;
                am > 0 && am > xm && (xm = am, dm.cell[0] = Bm, dm.cell[1] = Pm, dm.origin = Fm, dm.originNoWaterHeight = bm)
              }
            return -1 !== xm ? dm : null
          }
          getCellOrigin(mm, Hm) {
            const Um = mm * this.gridSize + this.gridSize / 2,
              dm = Hm * this.gridSize + this.gridSize / 2,
              xm = new Lm.i(`${mm}${Hm}${this.seed}riverCell`);
            return [Um + Math.floor(xm.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset), dm + Math.floor(xm.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset)]
          }
          fillInLakeInfo(mm) {
            const Hm = mm.lakeInfo,
              Um = mm.incomingFlux + mm.selfFlux;
            if (Um < this.lakeSettings.noLakeFluxCutoff) return;
            Hm.hasLake = !0;
            const dm = Um / this.lakeSettings.maxRadiusAtFlux,
              xm = this.lakeSettings.minRadius + Math.ceil(dm * (this.lakeSettings.maxRadius - this.lakeSettings.minRadius));
            Hm.lakeRadius = xm, Hm.lakeWaterHeight = Math.floor(mm.originNoWaterHeight - 7);
            const Am = 4 + .35 * xm;
            Hm.lakeBedHeight = Math.floor(Hm.lakeWaterHeight - Am)
          }
          getRainfall(mm, Hm) {
            return 100
          }
        }

        function VH(mm) {
          let {
            distFromWater: Hm,
            waterRadius: Um
          } = mm;
          return Hm - Um
        }

        function WH(mm) {
          return {
            distFromWater: 1e4,
            waterRadius: 0,
            waterHeight: 0,
            waterbedHeight: 0,
            isLake: !1,
            needOutsideWaterDist: mm
          }
        }
        const OH = [0, 90, 180, 270];

        function fH(mm) {
          var Hm;
          return null === mm ? null : null !== (Hm = (0, HH.d)(mm)) && void 0 !== Hm ? Hm : void 0
        }

        function GH(mm) {
          if (!CH(mm, Lm.f, ["sample"])) return null;
          const Hm = mm.distribution;
          if (!Array.isArray(Hm) || 0 === Hm.length) return null;
          const Um = [],
            dm = [];
          for (const xm of Hm) {
            const mm = (0, HH.d)(xm.cumulativeProbability);
            if (null === mm) return null;
            Um.push(mm), dm.push(xm.value)
          }
          return {
            spec: {
              cumulative: Um
            },
            values: dm
          }
        }

        function wH(mm, Hm) {
          if (!Array.isArray(mm)) return null;
          const Um = [];
          for (const dm of mm) {
            const mm = (0, HH.d)(dm.localX),
              xm = (0, HH.d)(dm.localY),
              Am = (0, HH.d)(dm.localZ),
              Dm = GH(dm[Hm]);
            if (null === mm || null === xm || null === Am || null === Dm) return null;
            Um.push({
              local: [mm, xm, Am],
              EB: Dm.spec
            })
          }
          return Um
        }

        function YH(mm, Hm) {
          if (null === mm) return null;
          if ("object" !== typeof mm || void 0 === mm) return;
          const {
            density: Um,
            distribution: dm
          } = mm, xm = (0, HH.d)(Um), Am = GH(dm);
          if (null === xm || null === Am) return;
          const Dm = [];
          for (const Bm of Am.values) {
            const mm = null === Bm ? -1 : Hm(Bm);
            if (-2 === mm) return;
            Dm.push(mm)
          }
          return {
            density: xm,
            EB: Am.spec,
            prefabs: Dm
          }
        }

        function iH(mm) {
          var Hm, Um, dm;
          const {
            biomeSelector: Dm,
            treeGenerator: Bm,
            prefabGenerator: Lm
          } = mm, Fm = Lm, hm = Bm;
          if (32 !== mm.Bb || 32 !== Fm.Bb || !CH(mm, td, ["getDistToLakeEdge"]) || !CH(mm.waterBodyGenerator, EH, ["getDistToScatteredLakeEdge"]) || !CH(Lm, oU, ["getPrefabsForChunk", "prefabRandomAt", "getPrefabGroundingInfo", "getSurfaceGroundingInfoFromGroundingPoints", "getCaveGroundingInfoFromGroundingPoints", "prefabAtPoint"]) || !CH(Dm, UH.b, ["getBiome", "regionMayHaveVeryHighSurfacePrefabs", "getBiomeForBiomePoint", "getBiomeOffsets", "getBiomeFromId"]) || "string" !== typeof Fm.seed) return null;
          const am = Fm.seed,
            km = (0, HH.d)(Fm.prefabRadius),
            Rm = GH(DU),
            lm = GH(BU);
          if (null === km || null === Rm || null === lm || !Rm.values.every((mm => OH.includes(mm))) || !lm.values.every((mm => "boolean" === typeof mm))) return null;
          const Im = [],
            Nm = Fm.prefabCentrePointGeneratorPerDensityPerType;
          for (const xm in Nm) {
            const mm = Nm[xm];
            for (const Hm in mm) {
              const Um = mm[Hm];
              if (null === Um) continue;
              const dm = zH(Um);
              if (null === dm) return null;
              Im.push({
                prefabType: Number(xm),
                density: Number(Hm),
                points: dm
              })
            }
          }
          const sm = [],
            pm = [],
            Mm = mm => {
              let Hm = sm.indexOf(mm);
              if (-1 === Hm) {
                const Um = "object" === typeof mm && null !== mm ? function(mm) {
                  const Hm = [(0, HH.d)(mm.dimensionX), (0, HH.d)(mm.dimensionY), (0, HH.d)(mm.dimensionZ)],
                    Um = (0, HH.d)(mm.groundingRadius),
                    dm = (0, HH.d)(mm.yOffset),
                    xm = (0, HH.d)(mm.clearingRadiusSquared);
                  if (Hm.includes(null) || null === Um || null === dm || null === xm) return null;
                  const Am = "centre" === mm.groundingPoints,
                    Dm = [];
                  if (!Am) {
                    if (!Array.isArray(mm.groundingPoints)) return null;
                    for (const Hm of mm.groundingPoints) {
                      const mm = (0, HH.d)(Hm.localX),
                        Um = (0, HH.d)(Hm.localZ);
                      if (null === mm || null === Um) return null;
                      Dm.push([mm, Um])
                    }
                  }
                  const Bm = mm.undergroundYInterval;
                  let Pm = null;
                  if (null !== Bm) {
                    if ("object" !== typeof Bm || void 0 === Bm) return null;
                    const {
                      kH: mm,
                      RH: Hm
                    } = Bm, Um = (0, HH.d)(mm), dm = (0, HH.d)(Hm);
                    if (null === Um || null === dm) return null;
                    Pm = [Um, dm]
                  }
                  const Lm = wH(mm.chestLocations, "qualityDistribution"),
                    Fm = wH(mm.spawnerBlockLocations, "mobTypeDistribution");
                  return null === Lm || null === Fm ? null : {
                    dims: Hm,
                    centreGrounding: Am,
                    groundingPoints: Dm,
                    groundingRadius: Um,
                    underground: Pm,
                    yOffset: dm,
                    transformations: Boolean(mm.transformationsEnabled),
                    clearingRadiusSq: xm,
                    chests: Lm,
                    spawners: Fm
                  }
                }(mm) : null;
                if (null === Um) return -2;
                Hm = sm.length, sm.push(mm), pm.push(Um)
              }
              return Hm
            };
          let Km = !0;
          const Qm = CH(Bm, VU, ["getTreesForChunk", "getRandTreeInfo"]) && hm.seed === am ? function(mm) {
              const Hm = mm.variableDensitySettings;
              if (!CH(mm, xm.c, [...jH, "isPoint", "poissonCell", "backendPoints"]) || mm.useJitteredGrid || !mm.useIsPoint || null === Hm || "string" !== typeof mm.seed) return null;
              const Um = (0, HH.d)(mm.gridSize),
                dm = (0, HH.d)(mm.minDist),
                Am = (0, HH.d)(mm.gridSize - (mm.customCellGap || mm.minDist)),
                Dm = (0, HH.d)(Hm.min),
                Bm = (0, HH.d)(Hm.max);
              return null === Um || null === dm || null === Am || null === Dm || null === Bm ? null : {
                cells: {
                  seed: mm.seed,
                  gridSize: Um,
                  minDistance: dm,
                  shapeSize: Am
                },
                min: Dm,
                max: Bm
              }
            }(hm.treePointGen) : null,
            qm = (0, HH.d)(hm.maxTreeRadius);
          null !== Qm && null !== qm || (Km = !1);
          const cm = null !== (Hm = null === Qm || void 0 === Qm ? void 0 : Qm.max) && void 0 !== Hm ? Hm : 0,
            Xm = function(mm) {
              const Hm = (0, HH.d)(mm.minTreeHeight),
                Um = (0, HH.d)(mm.maxTreeHeight);
              if (null === Hm || null === Um || "object" !== typeof mm.treeInfos || null === mm.treeInfos) return null;
              const dm = {};
              for (const xm of Object.keys(mm.treeInfos)) {
                const Am = mm.treeInfos[xm],
                  Dm = Number(xm);
                if (void 0 === Am || !Number.isInteger(Dm) || Dm < 0 || Dm > 255) return null;
                const Bm = void 0 === Am.minHeight || null === Am.minHeight ? Hm : (0, HH.d)(Am.minHeight),
                  Pm = void 0 === Am.maxHeight || null === Am.maxHeight ? Um : (0, HH.d)(Am.maxHeight),
                  Lm = (0, HH.d)(Am.vineProbability);
                if (null === Bm || null === Pm || null === Lm) return null;
                dm[Dm] = {
                  minHeight: Bm,
                  maxHeight: Pm,
                  vineProbability: Lm
                }
              }
              return dm
            }(hm);
          null === Xm && (Km = !1);
          const tm = [];
          for (const {
              biome: xm
            }
            of Dm.JH) {
            const Hm = (0, QH.e)(xm);
            if (xm.getRandomPrefab !== eH.j.prototype.getRandomPrefab || xm.hasPrefabs !== eH.j.prototype.hasPrefabs || !Hm && xm.allowsPrefab !== eH.j.prototype.allowsPrefab) return null;
            let Um = null;
            if (xm.canPlaceSurfacePrefab !== eH.j.prototype.canPlaceSurfacePrefab) {
              const Hm = xm;
              if (Um = (0, HH.d)(Hm.maxPrefabDistFromLakeEdge), !(xm instanceof eH.H) || xm.canPlaceSurfacePrefab !== eH.H.prototype.canPlaceSurfacePrefab || Hm.worldGenerator !== mm || null === Um) return null
            }
            const dm = xm.prefabDataPerType,
              Dm = YH(dm[Am.j.SURFACE], Mm),
              Bm = YH(dm[Am.j.UNDERGROUND], Mm),
              Pm = fH(xm.maxSurfacePrefabRelief);
            if (void 0 === Dm || void 0 === Bm || void 0 === Pm) return null;
            const Lm = fH(xm.treeMinDist),
              Fm = [];
            let hm = 0;
            if (void 0 !== Lm && xm.getTotalTreeChance === eH.j.prototype.getTotalTreeChance && Array.isArray(xm.treeChances)) {
              const mm = (0, HH.d)(xm.getTotalTreeChance());
              hm = null !== mm && void 0 !== mm ? mm : 0;
              for (const Hm of xm.treeChances) {
                const mm = (0, HH.d)(Hm.treeType),
                  Um = (0, HH.d)(Hm.chance);
                if (null === mm || null === Um || null !== Xm && void 0 === Xm[mm]) {
                  Km = !1;
                  break
                }
                Fm.push([mm, Um])
              }
              null === Lm || null !== mm && Number.isFinite(mm) && mm > 0 || (Km = !1)
            } else Km = !1;
            tm.push({
              tables: [Dm, Bm],
              lakeEdgeMax: Um,
              maxRelief: Pm,
              clearsSinkholes: Hm,
              treeMinDist: null !== Lm && void 0 !== Lm ? Lm : null,
              densityDist: (null !== Lm && void 0 !== Lm ? Lm : 0) || cm,
              treeChances: Fm,
              totalTreeChance: hm
            })
          }
          const jm = {
              seed: am,
              prefabRadius: km,
              zC: Im,
              rotation: Rm.spec,
              mirror: lm.spec,
              rotationValues: Rm.values,
              mirrorValues: lm.values,
              prefabs: pm,
              JH: tm,
              treePoints: null !== (Um = null === Qm || void 0 === Qm ? void 0 : Qm.cells) && void 0 !== Um ? Um : {
                seed: am,
                gridSize: 128,
                minDistance: 6,
                shapeSize: 126
              },
              treeMin: null !== (dm = null === Qm || void 0 === Qm ? void 0 : Qm.min) && void 0 !== dm ? dm : 0,
              treeMax: cm,
              maxTreeRadius: null !== qm && void 0 !== qm ? qm : 0,
              treeInfos: mU(Xm),
              fallenLogType: Pm.w.FallenLog
            },
            Zm = {
              prefabs: sm,
              rotationValues: Rm.values,
              mirrorValues: lm.values
            };
          return !tm.some((mm => {
            let {
              treeMinDist: Hm
            } = mm;
            return null !== Hm
          })) || null === Qm || Qm.max > Qm.min || (Km = !1), {
            spec: jm,
            live: Zm,
            stages: bm.L | (Km ? bm.O : 0)
          }
        }

        function mU(mm) {
          const Hm = [];
          if (null === mm) return Hm;
          const Um = Math.max(-1, ...Object.keys(mm).map(Number));
          for (let xm = 0; xm <= Um; xm++) {
            var dm;
            Hm.push(null !== (dm = mm[xm]) && void 0 !== dm ? dm : {
              minHeight: 0,
              maxHeight: 0,
              vineProbability: 0
            })
          }
          return Hm
        }

        function HU(mm) {
          return JSON.stringify(mm).slice(1, -1)
        }

        function UU(mm) {
          if (!CH(mm, Lm.m, ["sample"])) return null;
          const Hm = mm.uniformRealDistribution;
          if (!CH(Hm, Lm.o, ["sample"])) return null;
          const {
            multiplier: Um,
            offset: dm
          } = Hm, xm = (0, HH.d)(Um), Am = (0, HH.d)(dm);
          return null !== xm && null !== Am && Number.isFinite(xm) && Number.isFinite(Am) ? {
            multiplier: xm,
            offset: Am
          } : null
        }

        function dU(mm, Hm) {
          if ("object" !== typeof mm || null === mm) return null;
          const {
            name: Um,
            amountDistribution: dm,
            attributesDistribution: xm
          } = mm;
          if ("string" !== typeof Um) return null;
          const Am = null === dm ? null : UU(dm);
          if (null !== dm && null === Am) return null;
          let Dm = null;
          if (null !== xm) {
            if (!CH(xm, bU, ["sample"])) return null;
            const mm = xm.mobType;
            if ("string" !== typeof mm) return null;
            Dm = HU(mm)
          }
          const Bm = Hm.getPossibleEnchantmentsForItem(Um);
          return Array.isArray(Bm) && new Set(Bm).size === Bm.length && Bm.every((mm => "string" === typeof mm && ! function(mm) {
            return /^(0|[1-9][0-9]*)$/.test(mm) && Number(mm) < 2 ** 32 - 1
          }(mm))) ? {
            name: HU(Um),
            amount: Am,
            mob: Dm,
            perks: Bm.map(HU)
          } : null
        }

        function xU(mm, Hm) {
          if (!CH(mm, aU, ["sample", "getEnchantmentAttributesForItem"])) return null;
          const {
            itemCategoryDistributions: Um,
            shouldEnchantDistribution: dm,
            enchantmentTier: xm
          } = mm;
          if (!Array.isArray(Um) || !CH(dm, Lm.c, ["sample"]) || "string" !== typeof xm) return null;
          const Am = (0, HH.d)(dm.probability),
            Dm = Object.hasOwn(jm, xm) ? (0, HH.d)(jm[xm]) : null;
          if (null === Am || null === Dm) return null;
          const Bm = [];
          for (const Pm of Um) {
            const mm = UU(Pm.numItemsDistribution),
              Um = GH(Pm.itemDistribution);
            if (null === mm || null === Um) return null;
            const dm = [];
            for (const xm of Um.values) {
              const mm = dU(xm, Hm);
              if (null === mm) return null;
              dm.push(mm)
            }
            Bm.push({
              numItems: mm,
              EB: Um.spec,
              items: dm
            })
          }
          return {
            categories: Bm,
            enchantProbability: Am,
            tier: HU(xm),
            enchantments: Dm
          }
        }

        function AU() {
          const mm = FU();
          if (void 0 === mm || !CH(mm, Xm, ["getPossibleEnchantmentsForItem", "chooseRandomEnchantmentAttributes"]) || 3 !== Zm || ! function() {
              let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ym;
              const Hm = [],
                Um = Uint8Array.from({
                  length: 34
                }, ((mm, Hm) => 7 * Hm + 3)),
                dm = mm(im, 21, (mm => (Hm.push(mm), Um.slice(0, mm))))();
              let xm = "";
              for (let Am = 33; Am >= 13; Am--) xm += im[63 & Um[Am]];
              return 1 === Hm.length && 34 === Hm[0] && dm === xm
            }()) return null;
          const Hm = [];
          for (const dm of [Pm.e.COMMON, Pm.e.UNCOMMON, Pm.e.RARE, Pm.e.EPIC, Pm.e.LEGENDARY]) {
            if (dm !== Hm.length) return null;
            const Um = xU(ZU[dm], mm);
            if (null === Um) return null;
            Hm.push(Um)
          }
          const Um = GH(hU);
          return null !== Um && Um.values.every((mm => "string" === typeof mm)) ? {
            slots: Pm.i,
            qualities: Hm,
            adjectives: Um.spec,
            adjectiveNames: Um.values.map(HU),
            alphabet: im
          } : null
        }
        const DU = new Lm.f([{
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
          BU = new Lm.f([{
            value: !1,
            weight: 1
          }, {
            value: !0,
            weight: 1
          }]);
        let PU, LU = function(mm) {
          return mm[mm.GUARANTEED_AIR = -1] = "GUARANTEED_AIR", mm
        }({});

        function FU() {
          return PU
        }
        const hU = new Lm.f(["Powerful", "Legendary", "Majestic", "Fearless", "Celestial", "Mythic", "Epic", "Ethereal", "Omniscient", "Omnipotent", "Arcane", "Enigmatic", "Formidable", "Indomitable", "Luminous", "Ferocious", "Astral", "Unyielding", "Celestine", "Ascendant", "Otherworldly", "Runic", "Fabled", "Primordial", "Cosmic", "Enkindled"].map((mm => ({
          value: mm,
          weight: 1
        }))));
        class bU {
          constructor(mm) {
            this.mobType = mm
          }
          sample(mm) {
            const Hm = `${hU.sample(mm)} ${this.mobType}`;
            return {
              customDisplayName: Hm,
              customAttributes: {
                mobSettings: {
                  name: Hm
                }
              }
            }
          }
        }
        class aU {
          constructor(mm) {
            this.itemCategoryDistributions = void 0, this.shouldEnchantDistribution = void 0, this.enchantmentTier = void 0;
            const Hm = [];
            for (const dm of mm.itemCategories) {
              const mm = new Lm.m(dm.minItems, dm.maxItems + 1),
                xm = [];
              for (const Hm of dm.items) {
                var Um;
                const mm = Hm.amount ? new Lm.m(Hm.amount.min, Hm.amount.max + 1) : null,
                  dm = null !== (Um = Hm.itemAttributesDistribution) && void 0 !== Um ? Um : null;
                xm.push({
                  weight: Hm.frequency,
                  value: {
                    name: Hm.name,
                    amountDistribution: mm,
                    attributesDistribution: dm
                  }
                })
              }
              const Am = new Lm.f(xm);
              Hm.push({
                numItemsDistribution: mm,
                itemDistribution: Am
              })
            }
            this.itemCategoryDistributions = Hm, this.shouldEnchantDistribution = new Lm.c(mm.enchantmentProbability), this.enchantmentTier = mm.enchantmentTier
          }
          sample(mm, Hm) {
            const Um = Array(Pm.i).fill(null);
            let dm = 0;
            for (const Pm of this.itemCategoryDistributions) {
              const Lm = Pm.numItemsDistribution.sample(mm);
              for (let bm = 0; bm < Lm; bm++, dm++) {
                var xm, Am, Dm, Bm, Fm, hm;
                const Lm = Pm.itemDistribution.sample(mm),
                  bm = Lm.name,
                  am = null !== (xm = null === (Am = Lm.amountDistribution) || void 0 === Am ? void 0 : Am.sample(mm)) && void 0 !== xm ? xm : null,
                  km = null !== (Dm = null === (Bm = Lm.attributesDistribution) || void 0 === Bm ? void 0 : Bm.sample(mm)) && void 0 !== Dm ? Dm : {},
                  Rm = null !== (Fm = this.getEnchantmentAttributesForItem(mm, Hm, bm)) && void 0 !== Fm ? Fm : {};
                Um[dm] = {
                  name: bm,
                  amount: am,
                  attributes: {
                    ...km,
                    customAttributes: {
                      ...null !== (hm = km.customAttributes) && void 0 !== hm ? hm : {},
                      ...Rm
                    }
                  }
                }
              }
            }
            return (0, Lm.s)(Um, mm), Um
          }
          getEnchantmentAttributesForItem(mm, Hm, Um) {
            if (!this.shouldEnchantDistribution.sample(mm)) return null;
            const dm = PU.getPossibleEnchantmentsForItem(Um);
            return 0 === dm.length ? null : PU.chooseRandomEnchantmentAttributes(mm, this.enchantmentTier, dm, Hm())
          }
        }

        function kU(mm, Hm) {
          let Um = 0;
          for (const Am of mm) Um += Am.frequency;
          const dm = Hm / Um,
            xm = [];
          for (const Am of mm) xm.push({
            ...Am,
            frequency: Am.frequency * dm
          });
          return xm
        }
        var RU = function(mm) {
          return mm.WOOD = "Wood", mm.STONE = "Stone", mm.IRON = "Iron", mm.GOLD = "Gold", mm.DIAMOND = "Diamond", mm
        }(RU || {});
        const lU = {
            name: "Coal",
            frequency: 1,
            amount: {
              min: 5,
              max: 15
            }
          },
          IU = {
            name: "Iron Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          NU = {
            name: "Gold Bar",
            frequency: 2,
            amount: {
              min: 3,
              max: 6
            }
          },
          sU = {
            name: "Diamond",
            frequency: 1,
            amount: {
              min: 2,
              max: 4
            }
          },
          pU = {
            name: "Spirit Saddle",
            frequency: .5,
            amount: null
          };

        function MU(mm) {
          return kU([{
            name: "Aura XP Potion",
            frequency: 4,
            amount: null
          }, {
            name: "Aura XP Potion II",
            frequency: 1,
            amount: null
          }], mm)
        }

        function KU(mm) {
          return kU([...kU([{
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
          }], 4), ...kU([{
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
          }], 2), ...kU([{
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
          }], 1), ...kU([{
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
          }], 2)], mm)
        }

        function QU(mm) {
          const Hm = {
              min: 2,
              max: 4
            },
            Um = [{
              name: "Carrot",
              frequency: 1,
              amount: Hm
            }, {
              name: "Raw Potato",
              frequency: 1,
              amount: Hm
            }, {
              name: "Beetroot",
              frequency: 1,
              amount: Hm
            }];
          return kU([...kU([{
            name: "Apple",
            frequency: 1,
            amount: Hm
          }, {
            name: "Bowl of Rice",
            frequency: 1,
            amount: null
          }, {
            name: "Bread",
            frequency: 1,
            amount: Hm
          }, {
            name: "Cherry",
            frequency: 1,
            amount: Hm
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
            amount: Hm
          }, {
            name: "Plum",
            frequency: 1,
            amount: Hm
          }, {
            name: "Pumpkin Pie",
            frequency: 1,
            amount: Hm
          }], 2), ...kU(Um, 1)], mm)
        }

        function qU(mm) {
          return kU([{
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
          }], mm)
        }

        function cU(mm) {
          const Hm = [
              ["White Concrete", "Orange Concrete", "Magenta Concrete", "Light Blue Concrete", "Yellow Concrete", "Lime Concrete", "Pink Concrete", "Gray Concrete", "Light Gray Concrete", "Cyan Concrete", "Purple Concrete", "Blue Concrete", "Brown Concrete", "Green Concrete", "Red Concrete", "Black Concrete"],
              ["Green Glass", "White Glass", "Light Gray Glass", "Gray Glass", "Black Glass", "Brown Glass", "Red Glass", "Orange Glass", "Yellow Glass", "Lime Glass", "Cyan Glass", "Light Blue Glass", "Blue Glass", "Purple Glass", "Magenta Glass", "Pink Glass"],
              ["Patterned Green Glass", "Patterned White Glass", "Patterned Light Gray Glass", "Patterned Gray Glass", "Patterned Black Glass", "Patterned Brown Glass", "Patterned Red Glass", "Patterned Orange Glass", "Patterned Yellow Glass", "Patterned Lime Glass", "Patterned Cyan Glass", "Patterned Light Blue Glass", "Patterned Blue Glass", "Patterned Purple Glass", "Patterned Magenta Glass", "Patterned Pink Glass"],
              ["White Baked Clay", "Orange Baked Clay", "Magenta Baked Clay", "Light Blue Baked Clay", "Yellow Baked Clay", "Lime Baked Clay", "Pink Baked Clay", "Gray Baked Clay", "Light Gray Baked Clay", "Cyan Baked Clay", "Purple Baked Clay", "Blue Baked Clay", "Brown Baked Clay", "Green Baked Clay", "Red Baked Clay", "Black Baked Clay"],
              ["White Ceramic", "Orange Ceramic", "Magenta Ceramic", "Light Blue Ceramic", "Yellow Ceramic", "Lime Ceramic", "Pink Ceramic", "Gray Ceramic", "Light Gray Ceramic", "Cyan Ceramic", "Purple Ceramic", "Blue Ceramic", "Brown Ceramic", "Green Ceramic", "Red Ceramic", "Black Ceramic"],
              ["Stone Bricks", "Engraved Stone", "Mossy Stone Bricks", "Cracked Stone Bricks", "Mossy Messy Stone", "Compressed Messy Stone", "Extra Compressed Messy Stone", "Smooth Sandstone", "Engraved Sandstone", "Marked Sandstone", "Sandstone Bricks", "Smooth Red Sandstone", "Engraved Red Sandstone", "Marked Red Sandstone", "Red Sandstone Bricks", "Engraved Diorite", "Diorite Bricks", "Engraved Andesite", "Andesite Bricks", "Engraved Granite", "Granite Bricks", "Ice Bricks", "Dark Red Stone", "Dark Red Brick"],
              ["White Chalk", "Orange Chalk", "Magenta Chalk", "Light Blue Chalk", "Yellow Chalk", "Lime Chalk", "Pink Chalk", "Gray Chalk", "Light Gray Chalk", "Cyan Chalk", "Purple Chalk", "Blue Chalk", "Brown Chalk", "Green Chalk", "Red Chalk", "Black Chalk"]
            ],
            Um = [];
          for (const Am of Hm) {
            const mm = [];
            for (const Hm of Am) mm.push({
              name: Hm,
              frequency: 1,
              amount: {
                min: 10,
                max: 25
              }
            });
            Um.push(...kU(mm, 1))
          }
          const dm = ["Super Compressed Messy Stone", "Hyper Compressed Messy Stone", "Ultra Compressed Messy Stone"],
            xm = [];
          for (const Am of dm) xm.push({
            name: Am,
            frequency: 1,
            amount: {
              min: 1,
              max: 1
            }
          });
          return [...kU(Um, .999 * mm), ...kU(xm, .001 * mm)]
        }

        function vU(mm, Hm) {
          return kU([{
            name: `${mm} Pickaxe`,
            frequency: 1,
            amount: null
          }, {
            name: `${mm} Axe`,
            frequency: .9,
            amount: null
          }, {
            name: `${mm} Spade`,
            frequency: .7,
            amount: null
          }, {
            name: `${mm} Hoe`,
            frequency: .2,
            amount: null
          }], Hm)
        }

        function XU(mm, Hm) {
          if (Hm < 0 || Hm > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${Hm}`);
          const Um = [{
              name: "Arrow",
              frequency: 1 - Hm,
              amount: {
                min: 15,
                max: 25
              }
            }],
            dm = ["Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Instant Damage"],
            xm = [];
          for (const Am of dm) xm.push({
            name: Am,
            frequency: 1,
            amount: {
              min: 10,
              max: 15
            }
          });
          return Um.push(...kU(xm, Hm)), kU(Um, mm)
        }

        function tU(mm, Hm) {
          return kU([{
            name: `${mm} Sword`,
            frequency: .75,
            amount: null
          }, {
            name: `${mm} Bow`,
            frequency: .6,
            amount: null
          }, {
            name: `${mm} Crossbow`,
            frequency: .15,
            amount: null
          }, ...XU(1, {
            [RU.WOOD]: .05,
            [RU.STONE]: .1,
            [RU.IRON]: .3,
            [RU.GOLD]: .5,
            [RU.DIAMOND]: .7
          } [mm])], Hm)
        }

        function jU(mm, Hm) {
          if (mm === RU.STONE) throw new Error(`${mm} armour is not supported`);
          const Um = [{
              name: `${mm} Helmet`,
              frequency: 1,
              amount: null
            }, {
              name: `${mm} Chestplate`,
              frequency: 1,
              amount: null
            }, {
              name: `${mm} Gauntlets`,
              frequency: 1,
              amount: null
            }, {
              name: `${mm} Leggings`,
              frequency: 1,
              amount: null
            }, {
              name: `${mm} Boots`,
              frequency: 1,
              amount: null
            }],
            dm = [...tU(mm, 1), ...kU(Um, 1.5)];
          return kU(dm, Hm)
        }
        const ZU = {
          [Pm.e.COMMON]: new aU({
            enchantmentTier: "Tier 1",
            enchantmentProbability: 1,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: MU(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: KU(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: QU(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: qU(1)
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...vU(RU.WOOD, 1), ...vU(RU.STONE, 1), ...jU(RU.WOOD, 1), ...tU(RU.STONE, 1)]
            }, {
              minItems: 1,
              maxItems: 2,
              items: [lU]
            }]
          }),
          [Pm.e.UNCOMMON]: new aU({
            enchantmentTier: "Tier 2",
            enchantmentProbability: .9,
            itemCategories: [{
              minItems: 1,
              maxItems: 2,
              items: MU(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: KU(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: QU(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...qU(2), ...cU(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...vU(RU.STONE, 1), ...vU(RU.IRON, 1), ...tU(RU.STONE, 1), ...jU(RU.IRON, 1)]
            }, {
              minItems: 2,
              maxItems: 3,
              items: [lU, IU]
            }]
          }),
          [Pm.e.RARE]: new aU({
            enchantmentTier: "Tier 3",
            enchantmentProbability: .75,
            itemCategories: [{
              minItems: 2,
              maxItems: 3,
              items: MU(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: KU(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: QU(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: [...cU(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...vU(RU.IRON, 1), ...vU(RU.GOLD, 1), ...jU(RU.IRON, 1), ...jU(RU.GOLD, 1)]
            }, {
              minItems: 2,
              maxItems: 4,
              items: [lU, IU, NU, pU]
            }]
          }),
          [Pm.e.EPIC]: new aU({
            enchantmentTier: "Tier 4",
            enchantmentProbability: .6,
            itemCategories: [{
              minItems: 3,
              maxItems: 4,
              items: MU(1)
            }, {
              minItems: 1,
              maxItems: 2,
              items: KU(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: QU(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...cU(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...vU(RU.GOLD, 1), ...vU(RU.DIAMOND, 1), ...jU(RU.GOLD, 1), ...jU(RU.DIAMOND, 1), ...kU([{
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
              items: [NU, sU, pU]
            }]
          }),
          [Pm.e.LEGENDARY]: new aU({
            enchantmentTier: "Tier 5",
            enchantmentProbability: .5,
            itemCategories: [{
              minItems: 4,
              maxItems: 5,
              items: MU(1)
            }, {
              minItems: 2,
              maxItems: 3,
              items: [...cU(1)]
            }, {
              minItems: 3,
              maxItems: 4,
              items: [...vU(RU.DIAMOND, 1), ...jU(RU.DIAMOND, 2), ...kU([{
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
              items: [NU, sU, {
                name: "Moonstone",
                frequency: 1,
                amount: {
                  min: 2,
                  max: 4
                }
              }, pU]
            }, {
              minItems: 1,
              maxItems: 1,
              items: (CU = 1, kU([{
                name: "Caught Mob Spirit_Golem Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new bU("Spirit Golem")
              }, {
                name: "Caught Mob Spirit_Wolf Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new bU("Spirit Wolf")
              }, {
                name: "Caught Mob Spirit_Bear Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new bU("Spirit Bear")
              }, {
                name: "Caught Mob Spirit_Stag Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new bU("Spirit Stag")
              }, {
                name: "Caught Mob Spirit_Gorilla Default",
                frequency: 1,
                amount: null,
                itemAttributesDistribution: new bU("Spirit Gorilla")
              }], CU))
            }, {
              minItems: 2,
              maxItems: 3,
              items: function(mm) {
                return kU([{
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
                }], mm)
              }(1)
            }]
          })
        };
        var CU;
        class nU {
          constructor(mm, Hm, Um, dm, xm, Am, Dm) {
            this.lootChestBlockId = mm, this.seed = Hm, this.x = Um, this.y = dm, this.z = xm, this.chestQuality = Am, this.nativeLoot = Dm, this.lootChestInventoryDistribution = void 0, this.lootChestInventoryDistribution = ZU[Am]
          }
          getBlockId() {
            return this.lootChestBlockId
          }
          generate() {
            var mm, Hm;
            return {
              data: {
                persisted: {
                  chestStr: null !== (mm = null === (Hm = this.nativeLoot) || void 0 === Hm ? void 0 : Hm.chest(this.x, this.y, this.z, this.chestQuality)) && void 0 !== mm ? mm : this.jsChestStr(),
                  lootQuality: this.chestQuality
                }
              },
              persisted: !0
            }
          }
          jsChestStr() {
            const mm = `${this.seed}|${this.x}|${this.y}|${this.z}`,
              Hm = new Lm.i(`${mm}|lootChestIds`),
              Um = Ym(im, 21, (mm => Uint8Array.from({
                length: mm
              }, (() => Math.floor(256 * Hm.next()))))),
              dm = this.lootChestInventoryDistribution.sample(new Lm.i(`${mm}|lootChest`), Um);
            return (0, Pm.D)(dm)
          }
        }
        class oU {
          constructor(mm) {
            this.seed = void 0, this.Bb = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.nativeLoot = void 0, this.prefabCentrePointGeneratorPerDensityPerType = void 0;
            const {
              seed: Hm,
              Bb: Um,
              blockMetadata: dm,
              itemMetadata: Dm,
              prefabSize: Bm,
              typeSettings: Pm
            } = mm;
            oU.BLOCK_ID_MAPPINGS || (oU.BLOCK_ID_MAPPINGS = new fm(dm)), PU || (PU = new Xm(Dm)), this.seed = Hm, this.Bb = Um, this.nativeLoot = bm.A ? (0, bm.Y)((() => function(mm) {
              const Hm = AU();
              return null === Hm ? null : {
                seed: mm,
                ...Hm
              }
            }(Hm))) : null, this.invisibleSolidBlockId = dm["Invisible Solid"].id, this.emptySpawnerBlockId = dm["Empty Spawner Block"].id, this.chestToLootChestBlockId = new qm.e({
              [dm.Chest.id]: dm["Loot Chest"].id,
              [dm["Chest|meta|rot2"].id]: dm["Loot Chest|meta|rot2"].id,
              [dm["Chest|meta|rot3"].id]: dm["Loot Chest|meta|rot3"].id,
              [dm["Chest|meta|rot4"].id]: dm["Loot Chest|meta|rot4"].id
            }, "number");
            const Lm = {};
            for (const xm of Am.m) Lm[xm] = dm[`${xm} Spawner Block`].id;
            this.mobTypeToSpawnerBlockId = Lm, this.defaultSpawnerBlockId = this.mobTypeToSpawnerBlockId[oU.DEFAULT_MOB_TYPE], this.prefabRadius = Math.ceil(Bm / 2);
            const Fm = {};
            for (const Am in Pm) {
              const mm = Number(Am);
              Fm[mm] = {};
              const {
                densitySettings: dm
              } = Pm[mm];
              for (const Am in dm) {
                const Dm = Number(Am),
                  Bm = dm[Dm];
                let Pm = null;
                if (null !== Bm) {
                  const dm = Math.ceil(400 / Bm.minDistanceBetweenPrefabs);
                  Pm = new xm.c(`prefab|${mm}|${Dm}`, Bm.minDistanceBetweenPrefabs, !1, !0, Hm, dm, Um, null, !0)
                }
                Fm[mm][Dm] = Pm
              }
            }
            this.prefabCentrePointGeneratorPerDensityPerType = Fm
          }
          static isWithinPrefabClearing(mm, Hm, Um) {
            for (const dm of Um) {
              if ((mm - dm.centreX) ** 2 + (Hm - dm.centreZ) ** 2 < dm.prefab.clearingRadiusSquared) return !0
            }
            return !1
          }
          prefabRandomAt(mm, Hm) {
            return new Lm.i(`${mm}|${Hm}|${this.seed}|prefabGenerator`)
          }
          getLootPrefabCentres(mm, Hm, Um, dm, xm) {
            const Am = [];
            for (const Dm in this.prefabCentrePointGeneratorPerDensityPerType) {
              const Bm = Number(Dm),
                Pm = this.prefabCentrePointGeneratorPerDensityPerType[Bm];
              for (const Dm in Pm) {
                const Lm = Number(Dm),
                  Fm = Pm[Lm];
                if (null === Fm) continue;
                const hm = Fm.gridSize;
                for (let Dm = Math.floor(mm / hm); Dm <= Math.floor((Um - 1) / hm); Dm++)
                  for (let Pm = Math.floor(Hm / hm); Pm <= Math.floor((dm - 1) / hm); Pm++)
                    for (const [hm, bm] of Fm.getCell(Dm, Pm).points) {
                      if (hm < mm || hm >= Um || bm < Hm || bm >= dm) continue;
                      const Dm = xm.generate(hm, bm)[0].biome.getRandomPrefab(this.prefabRandomAt(hm, bm), Bm, Lm);
                      null !== Dm && Dm.chestLocations.length > 0 && Am.push({
                        x: hm,
                        z: bm,
                        prefab: Dm
                      })
                    }
              }
            }
            return Am
          }
          getPrefabsForChunk(mm, Hm, Um, dm, xm, Dm, Bm) {
            const Pm = [],
              Lm = this.Bb >> 1,
              Fm = mm - this.prefabRadius,
              hm = mm + this.Bb + this.prefabRadius,
              bm = Hm - this.prefabRadius,
              am = Hm + this.Bb + this.prefabRadius;
            for (const km in this.prefabCentrePointGeneratorPerDensityPerType) {
              const Rm = Number(km),
                lm = this.prefabCentrePointGeneratorPerDensityPerType[Rm];
              for (const km in lm) {
                const Im = Number(km),
                  Nm = lm[Im];
                if (null === Nm) continue;
                if (Rm === Am.j.SURFACE && Im === Am.i.VERY_HIGH && !Bm.regionMayHaveVeryHighSurfacePrefabs(Fm, bm, hm, am)) continue;
                const sm = Nm.getPointsAroundPoint(mm + Lm, Hm + Lm);
                for (const mm of sm) {
                  const Hm = mm[0],
                    Bm = mm[1];
                  if (Hm < Fm || Hm >= hm || Bm < bm || Bm >= am) continue;
                  const Lm = dm.biome(Hm, Bm),
                    km = this.prefabRandomAt(Hm, Bm),
                    lm = Lm.getRandomPrefab(km, Rm, Im);
                  if (null === lm) continue;
                  if (Rm === Am.j.SURFACE && !Lm.canPlaceSurfacePrefab(Hm, Bm)) continue;
                  const Nm = lm.transformationsEnabled ? DU.sample(km) : 0,
                    sm = !!lm.transformationsEnabled && BU.sample(km),
                    pm = uU(lm, Hm, Bm, Nm, sm),
                    {
                      anchorY: Mm,
                      isOnSolidGround: Km
                    } = this.getPrefabGroundingInfo(pm, km, Um, xm, Dm);
                  if (!Km) continue;
                  if (Rm === Am.j.SURFACE && null !== Lm.maxSurfacePrefabRelief) {
                    const mm = pm.shouldSwapXZ ? lm.dimensionZ : lm.dimensionX,
                      dm = pm.shouldSwapXZ ? lm.dimensionX : lm.dimensionZ;
                    if (oU.footprintRelief(Hm, Bm, mm, dm, Um) > Lm.maxSurfacePrefabRelief) continue
                  }
                  const Qm = Math.ceil(Math.sqrt(lm.dimensionX * lm.dimensionX + lm.dimensionZ * lm.dimensionZ) / 2);
                  if (!Lm.allowsPrefab(Hm, Bm, Qm, Mm, Mm + lm.dimensionY - 1)) continue;
                  const qm = [];
                  for (const mm of lm.chestLocations) qm.push(mm.qualityDistribution.sample(km));
                  const cm = [];
                  for (const mm of lm.spawnerBlockLocations) cm.push(mm.mobTypeDistribution.sample(km));
                  Pm.push(this.prefabAtPoint(pm, Nm, sm, Mm, qm, cm))
                }
              }
            }
            return Pm
          }
          prefabAtPoint(mm, Hm, Um, dm, xm, Am) {
            const Dm = mm.prefab,
              Bm = new cm.d;
            for (let Fm = 0; Fm < Dm.chestLocations.length; Fm++) {
              const Hm = Dm.chestLocations[Fm],
                Um = eU(mm, Hm.localX, Hm.localZ),
                Am = SU(mm, Hm.localX, Hm.localZ),
                Pm = dm + Hm.localY;
              Bm.set(Um, Pm, Am, xm[Fm])
            }
            const Pm = new cm.d;
            for (let Fm = 0; Fm < Dm.spawnerBlockLocations.length; Fm++) {
              const Hm = Dm.spawnerBlockLocations[Fm],
                Um = eU(mm, Hm.localX, Hm.localZ),
                xm = SU(mm, Hm.localX, Hm.localZ),
                Bm = dm + Hm.localY,
                Lm = this.mobTypeToSpawnerBlockId[Am[Fm]];
              Pm.set(Um, Bm, xm, Lm)
            }
            let Lm = null;
            return (0 !== Hm || Um) && (Lm = oU.BLOCK_ID_MAPPINGS.getBlockIdMapping(Hm, Um)), {
              ...mm,
              anchorY: dm,
              chestLocationToQuality: Bm,
              spawnerBlockLocationToBlockId: Pm,
              blockIdMapping: Lm,
              worldBox: TU(mm, dm)
            }
          }
          static footprintRelief(mm, Hm, Um, dm, xm) {
            let Dm = 1 / 0,
              Bm = -1 / 0;
            const Pm = Um >> 1,
              Lm = dm >> 1;
            for (let Fm = -Pm; Fm <= Pm; Fm += Math.max(1, Pm))
              for (let Um = -Lm; Um <= Lm; Um += Math.max(1, Lm)) {
                const dm = xm.getOrGenerate(mm + Fm, Hm + Um, Am.e.GroundHeight);
                Dm = Math.min(Dm, dm), Bm = Math.max(Bm, dm)
              }
            return Bm - Dm
          }
          getPrefabGroundingInfo(mm, Hm, Um, dm, xm) {
            const Am = mm.prefab,
              Dm = mm.centreX,
              Bm = mm.centreZ,
              Pm = [];
            if ("centre" === Am.groundingPoints) Pm.push([Dm, Bm]);
            else
              for (const hm of Am.groundingPoints) {
                const Hm = eU(mm, hm.localX, hm.localZ),
                  Um = SU(mm, hm.localX, hm.localZ);
                Pm.push([Hm, Um])
              }
            let Lm;
            const Fm = Am.undergroundYInterval;
            if (null !== Fm) {
              const {
                kH: mm,
                RH: Um
              } = Fm;
              Lm = this.getCaveGroundingInfoFromGroundingPoints(Pm, Am.groundingRadius, Hm, mm, Um, dm)
            } else Lm = this.getSurfaceGroundingInfoFromGroundingPoints(Pm, Am.groundingRadius, Um, dm, xm);
            return Lm.anchorY += Am.yOffset, Lm
          }
          getSurfaceGroundingInfoFromGroundingPoints(mm, Hm, Um, dm, xm) {
            let Bm = 1e4;
            for (const Pm of mm) {
              const mm = Pm[0],
                Lm = Pm[1];
              for (let Pm = mm - Hm; Pm < mm + Hm; Pm++)
                for (let mm = Lm - Hm; mm < Lm + Hm; mm++) {
                  if (Um.getOrGenerate(Pm, mm, Am.e.WaterHeight) !== Dm.s) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  const Hm = Um.getOrGenerate(Pm, mm, Am.e.GroundHeight);
                  if (Nm.isInCave(Pm, Hm, mm, dm)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  if (mH.d.isNearFixedPointPrefab(Pm, mm, xm)) return {
                    anchorY: -1e4,
                    isOnSolidGround: !1
                  };
                  Bm = Math.min(Bm, Hm)
                }
            }
            return {
              anchorY: Bm,
              isOnSolidGround: !0
            }
          }
          getCaveGroundingInfoFromGroundingPoints(mm, Hm, Um, dm, xm, Am) {
            const Dm = [];
            for (const Pm of mm) {
              const mm = Pm[0],
                Um = Pm[1];
              for (let dm = mm - Hm; dm < mm + Hm; dm++)
                for (let mm = Um - Hm; mm < Um + Hm; mm++) bH(dm, mm, Am, !1, Dm)
            }

            function Bm(mm, Hm) {
              return Math.floor(Um.next() * (Hm - mm + 1)) + mm
            }
            if (0 === Dm.length) return {
              anchorY: Bm(dm, xm),
              isOnSolidGround: !0
            };
            if (function(mm, Hm, Um) {
                for (let dm = 0; dm < mm.length; dm++) {
                  const xm = mm[dm];
                  (xm.floorY < Hm || xm.floorY > Um) && (mm.splice(dm, 1), dm--)
                }
              }(Dm, dm, xm), 0 === Dm.length) return {
              anchorY: -1e4,
              isOnSolidGround: !1
            };
            return {
              anchorY: Dm[Bm(0, Dm.length - 1)].floorY,
              isOnSolidGround: !0
            }
          }
          specialBlockIds() {
            return [this.invisibleSolidBlockId, this.emptySpawnerBlockId, this.defaultSpawnerBlockId, ...this.chestToLootChestBlockId.entries().flat()]
          }
          isLootChest(mm) {
            return void 0 !== this.chestToLootChestBlockId.reverseGet(mm)
          }
          lootChestData(mm, Hm, Um, dm) {
            return new nU(0, this.seed, mm, Hm, Um, dm, this.nativeLoot).generate()
          }
          getBlockFromPrefabAtPoint(mm, Hm, Um, dm, xm, Am) {
            var Dm, Bm;
            let Pm = this.getPrefabBlock(mm, Hm, Um, dm, xm);
            if (0 === Pm) return Pm;
            var Lm;
            if (Pm === this.emptySpawnerBlockId && (Pm = null !== (Lm = dm.spawnerBlockLocationToBlockId.get(mm, Hm, Um)) && void 0 !== Lm ? Lm : this.defaultSpawnerBlockId), Pm < 0) return Pm;
            if (Pm = null !== (Dm = null === (Bm = dm.blockIdMapping) || void 0 === Bm ? void 0 : Bm[Pm]) && void 0 !== Dm ? Dm : Pm, this.isLootChest(Pm)) {
              var Fm;
              const xm = null !== (Fm = dm.chestLocationToQuality.get(mm, Hm, Um)) && void 0 !== Fm ? Fm : oU.DEFAULT_CHEST_QUALITY,
                Dm = new nU(Pm, this.seed, mm, Hm, Um, xm, this.nativeLoot);
              Am.set(mm, Hm, Um, Dm)
            }
            return Pm
          }
          getPrefabBlock(mm, Hm, Um, dm, xm) {
            const Am = dm.prefab,
              Dm = Hm - dm.anchorY;
            if (Dm < 0 || Dm >= Am.dimensionY) return 0;
            const Bm = function(mm, Hm, Um) {
                if (mm.shouldSwapXZ) return JU(mm, Um);
                return zU(mm, Hm)
              }(dm, mm, Um),
              Pm = function(mm, Hm, Um) {
                if (mm.shouldSwapXZ) return zU(mm, Hm);
                return JU(mm, Um)
              }(dm, mm, Um);
            return Bm < 0 || Bm >= Am.dimensionX || Pm < 0 || Pm >= Am.dimensionZ ? 0 : xm.get(Bm, Dm, Pm)
          }
          getDecodedPrefabSchematic(mm) {
            const Hm = oU.DECODED_PREFAB_SCHEMATIC_CACHE.get(mm.schematic);
            if (void 0 !== Hm) return Hm;
            const {
              dimensionX: Um,
              dimensionY: dm,
              dimensionZ: xm
            } = mm, Am = wm()(new Int32Array(Um * dm * xm), [Um, dm, xm]), Dm = new cm.d;
            for (const Bm of mm.chestLocations) Dm.set(Bm.localX, Bm.localY, Bm.localZ, !0);
            const Lm = new cm.d;
            for (const Bm of mm.spawnerBlockLocations) Lm.set(Bm.localX, Bm.localY, Bm.localZ, !0);
            for (let Fm = 0; Fm < Um; Fm += Pm.z)
              for (let Hm = 0; Hm < dm; Hm += Pm.z)
                for (let hm = 0; hm < xm; hm += Pm.z) {
                  const bm = wm()(new Uint16Array(Pm.z * Pm.z * Pm.z), [Pm.z, Pm.z, Pm.z]),
                    am = mm.schematic.getRLEChunk((0, Pm.Q)(Fm), (0, Pm.Q)(Hm), (0, Pm.Q)(hm));
                  Bm.decode(am, bm.data);
                  const km = Math.min(Pm.z, Um - Fm),
                    Rm = Math.min(Pm.z, dm - Hm),
                    lm = Math.min(Pm.z, xm - hm);
                  for (let Um = 0; Um < km; Um++)
                    for (let dm = 0; dm < Rm; dm++)
                      for (let xm = 0; xm < lm; xm++) {
                        let Bm = bm.get(Um, dm, xm);
                        const Pm = Fm + Um,
                          am = Hm + dm,
                          km = hm + xm;
                        if (this.invisibleSolidBlockId === Bm) Bm = LU.GUARANTEED_AIR;
                        else if (this.emptySpawnerBlockId === Bm) Lm.get(Pm, am, km) || console.error(`Empty spawner block found in prefab ${mm.schematic.name} at (${Pm}, ${am}, ${km}) with no mob type specified. Defaulting to "${oU.DEFAULT_MOB_TYPE}" mob type.`);
                        else {
                          const Hm = this.chestToLootChestBlockId.get(Bm);
                          void 0 !== Hm && (Dm.get(Pm, am, km) || console.error(`Chest found in prefab ${mm.schematic.name} at (${Pm}, ${am}, ${km}) with no quality specified. Defaulting to "${oU.DEFAULT_CHEST_QUALITY}" quality.`), Bm = Hm)
                        }
                        Am.set(Pm, am, km, Bm)
                      }
                }
            return oU.DECODED_PREFAB_SCHEMATIC_CACHE.set(mm.schematic, Am), Am
          }
        }

        function zU(mm, Hm) {
          let Um = Hm - mm.anchorX;
          return null !== mm.xRotationOffset && (Um = mm.xRotationOffset - Um), Um
        }

        function JU(mm, Hm) {
          let Um = Hm - mm.anchorZ;
          return null !== mm.zRotationOffset && (Um = mm.zRotationOffset - Um), Um
        }

        function uU(mm, Hm, Um, dm, xm) {
          let Am = null,
            Dm = null,
            Bm = xm;
          switch (dm) {
            case 0:
              break;
            case 90:
              Am = mm.dimensionX - 1, Bm = !Bm;
              break;
            case 180:
              Am = mm.dimensionX - 1, Dm = mm.dimensionZ - 1;
              break;
            case 270:
              Dm = mm.dimensionZ - 1, Bm = !Bm;
              break;
            default:
              console.error(`Invalid prefab rotation: ${dm}`)
          }
          return {
            centreX: Hm,
            centreZ: Um,
            anchorX: Hm - (mm.dimensionX >> 1),
            anchorZ: Um - (mm.dimensionZ >> 1),
            prefab: mm,
            xRotationOffset: Am,
            zRotationOffset: Dm,
            shouldSwapXZ: Bm
          }
        }

        function TU(mm, Hm) {
          const {
            prefab: Um
          } = mm, dm = Um.dimensionX - 1, xm = Um.dimensionZ - 1, Am = eU(mm, 0, 0), Dm = eU(mm, dm, xm), Bm = SU(mm, 0, 0), Pm = SU(mm, dm, xm);
          return {
            minX: Math.min(Am, Dm),
            maxX: Math.max(Am, Dm),
            kH: Hm,
            RH: Hm + Um.dimensionY - 1,
            minZ: Math.min(Bm, Pm),
            maxZ: Math.max(Bm, Pm)
          }
        }

        function eU(mm, Hm, Um) {
          return function(mm, Hm) {
            null !== mm.xRotationOffset && (Hm = mm.xRotationOffset - Hm);
            return Hm + mm.anchorX
          }(mm, mm.shouldSwapXZ ? Um : Hm)
        }

        function SU(mm, Hm, Um) {
          return function(mm, Hm) {
            null !== mm.zRotationOffset && (Hm = mm.zRotationOffset - Hm);
            return Hm + mm.anchorZ
          }(mm, mm.shouldSwapXZ ? Hm : Um)
        }
        oU.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, oU.BLOCK_ID_MAPPINGS = void 0, oU.DEFAULT_MOB_TYPE = "Draugr Zombie", oU.DEFAULT_CHEST_QUALITY = Pm.e.COMMON;
        var rU = function(mm) {
            return mm[mm.STANDARD = 0] = "STANDARD", mm[mm.FRILLED = 1] = "FRILLED", mm[mm.TALL = 2] = "TALL", mm[mm.FLAT = 3] = "FLAT", mm[mm.DROOPY = 4] = "DROOPY", mm
          }(rU || {}),
          gU = function(mm) {
            return mm[mm.TOP = 0] = "TOP", mm[mm.UPPER_MIDDLE = 1] = "UPPER_MIDDLE", mm[mm.MIDDLE = 2] = "MIDDLE", mm[mm.LOWER_MIDDLE = 3] = "LOWER_MIDDLE", mm[mm.BOTTOM = 4] = "BOTTOM", mm
          }(gU || {}),
          yU = function(mm) {
            return mm[mm.CIRCLE = 0] = "CIRCLE", mm[mm.DIAMOND = 1] = "DIAMOND", mm
          }(yU || {}),
          EU = function(mm) {
            return mm[mm.ALWAYS = 0] = "ALWAYS", mm[mm.SOMETIMES = 1] = "SOMETIMES", mm[mm.NEVER = 2] = "NEVER", mm
          }(EU || {});
        class VU {
          static initCanopyGenerationSchemaByShape(mm, Hm, Um, dm) {
            return this.initCanopyGenerationSchemaByFunction(Um, ((Um, xm) => {
              const Am = dm === yU.CIRCLE ? Math.sqrt(Um * Um + xm * xm) : Math.max(Math.abs(Um - xm), Math.abs(Um + xm));
              return Am < mm ? EU.ALWAYS : Am < Hm ? EU.SOMETIMES : EU.NEVER
            }))
          }
          static initCanopyGenerationSchemaByFunction(mm, Hm) {
            const Um = new dm.h(2 * mm + 1, [-mm, -mm]);
            for (let dm = -mm; dm <= mm; dm++)
              for (let xm = -mm; xm <= mm; xm++) {
                const mm = Hm(dm, xm);
                Um.set(dm, xm, mm)
              }
            return Um
          }
          constructor(mm, Hm, Um, dm, Am) {
            this.Bb = Um, this.seed = dm, this.blockMetadata = Am, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
            const Dm = 1 / 30;
            if (this.treeInfos = {
                [Pm.w.Maple]: {
                  trunkBlockId: Am["Maple Log"].id,
                  trunkBaseId: Am["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: Am["Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Am["Fruity Maple Leaves"].id,
                  canopyType: rU.STANDARD,
                  vineProbability: Dm
                },
                [Pm.w.Pine]: {
                  trunkBlockId: Am["Pine Log"].id,
                  trunkBaseId: Am["Pine Log|TreeBase|Pine"].id,
                  canopyLeavesId: Am["Pine Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Am["Pine Cone Leaves"].id,
                  canopyType: rU.FRILLED,
                  vineProbability: 0,
                  minHeight: 5,
                  maxHeight: 7
                },
                [Pm.w.Plum]: {
                  trunkBlockId: Am["Plum Log"].id,
                  trunkBaseId: Am["Plum Log|TreeBase|Plum"].id,
                  canopyLeavesId: Am["Plum Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Am["Fruity Plum Leaves"].id,
                  canopyType: rU.STANDARD,
                  vineProbability: Dm
                },
                [Pm.w.Cedar]: {
                  trunkBlockId: Am["Cedar Log"].id,
                  trunkBaseId: Am["Cedar Log|TreeBase|Cedar"].id,
                  canopyLeavesId: Am["Cedar Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: rU.STANDARD,
                  vineProbability: Dm
                },
                [Pm.w.Aspen]: {
                  trunkBlockId: Am["Aspen Log"].id,
                  trunkBaseId: Am["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: Am["Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: rU.FRILLED,
                  vineProbability: Dm,
                  minHeight: 5,
                  maxHeight: 6
                },
                [Pm.w.Jungle]: {
                  trunkBlockId: Am["Jungle Log"].id,
                  trunkBaseId: Am["Jungle Log|TreeBase|Jungle"].id,
                  canopyLeavesId: Am["Jungle Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: rU.FLAT,
                  vineProbability: .5,
                  minHeight: 2,
                  maxHeight: 7
                },
                [Pm.w.Palm]: {
                  trunkBlockId: Am["Palm Log"].id,
                  trunkBaseId: Am["Palm Log|TreeBase|Palm"].id,
                  canopyLeavesId: Am["Palm Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Am["Fruity Palm Leaves"].id,
                  canopyType: rU.DROOPY,
                  vineProbability: 1 / 3,
                  minHeight: 4,
                  maxHeight: 6
                },
                [Pm.w.AutumnMaple]: {
                  trunkBlockId: Am["Maple Log"].id,
                  trunkBaseId: Am["Maple Log|TreeBase|Maple"].id,
                  canopyLeavesId: Am["Autumn Maple Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: rU.STANDARD,
                  vineProbability: Dm
                },
                [Pm.w.Pear]: {
                  trunkBlockId: Am["Pear Log"].id,
                  trunkBaseId: Am["Pear Log|TreeBase|Pear"].id,
                  canopyLeavesId: Am["Pear Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Am["Fruity Pear Leaves"].id,
                  canopyType: rU.TALL,
                  vineProbability: Dm,
                  minHeight: 3,
                  maxHeight: 5
                },
                [Pm.w.Cherry]: {
                  trunkBlockId: Am["Cherry Log"].id,
                  trunkBaseId: Am["Cherry Log|TreeBase|Cherry"].id,
                  canopyLeavesId: Am["Cherry Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Am["Fruity Cherry Leaves"].id,
                  canopyType: rU.DROOPY,
                  vineProbability: 0,
                  minHeight: 4,
                  maxHeight: 6
                },
                [Pm.w.Spectral]: {
                  trunkBlockId: Am["Spectral Log"].id,
                  trunkBaseId: Am["Spectral Log|TreeBase|Spectral"].id,
                  canopyLeavesId: Am["Spectral Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: rU.STANDARD,
                  vineProbability: 0
                },
                [Pm.w.Mango]: {
                  trunkBlockId: Am["Mango Log"].id,
                  trunkBaseId: Am["Mango Log|TreeBase|Mango"].id,
                  canopyLeavesId: Am["Mango Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: Am["Fruity Mango Leaves"].id,
                  canopyType: rU.TALL,
                  vineProbability: .2,
                  minHeight: 3,
                  maxHeight: 6
                },
                [Pm.w.AutumnAspen]: {
                  trunkBlockId: Am["Aspen Log"].id,
                  trunkBaseId: Am["Aspen Log|TreeBase|Aspen"].id,
                  canopyLeavesId: Am["Autumn Aspen Leaves|TreeCanopy"].id,
                  canopyLeavesWithDropId: null,
                  canopyType: rU.FRILLED,
                  vineProbability: Dm,
                  minHeight: 5,
                  maxHeight: 6
                },
                [Pm.w.Dead]: {
                  trunkBlockId: Am["Barkless Maple Log"].id,
                  trunkBaseId: Am["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: rU.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 7
                },
                [Pm.w.FallenLog]: {
                  trunkBlockId: Am["Barkless Maple Log"].id,
                  trunkBaseId: Am["Barkless Maple Log"].id,
                  canopyLeavesId: 0,
                  canopyLeavesWithDropId: null,
                  canopyType: rU.STANDARD,
                  vineProbability: 0,
                  minHeight: 3,
                  maxHeight: 6
                }
              }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((mm => Am[mm].id)), this.maxTreeRadius = mm.maxTreeRadius, this.Bb <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk size");
            if (this.Bb <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
            this.canopyInfos = {
              [rU.STANDARD]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [gU.TOP]: VU.initCanopyGenerationSchemaByShape(.2, 1.1, 2, yU.CIRCLE),
                  [gU.UPPER_MIDDLE]: null,
                  [gU.MIDDLE]: VU.initCanopyGenerationSchemaByShape(1.2, 1.7, 2, yU.CIRCLE),
                  [gU.LOWER_MIDDLE]: null,
                  [gU.BOTTOM]: VU.initCanopyGenerationSchemaByShape(2.8, 3, 2, yU.CIRCLE)
                }
              },
              [rU.FRILLED]: {
                canopyBottomOffset: -3,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [gU.TOP]: VU.initCanopyGenerationSchemaByShape(.1, .1, 2, yU.CIRCLE),
                  [gU.UPPER_MIDDLE]: VU.initCanopyGenerationSchemaByShape(2, 2, 2, yU.DIAMOND),
                  [gU.MIDDLE]: null,
                  [gU.LOWER_MIDDLE]: VU.initCanopyGenerationSchemaByShape(3, 3, 2, yU.DIAMOND),
                  [gU.BOTTOM]: VU.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, yU.CIRCLE)
                }
              },
              [rU.TALL]: {
                canopyBottomOffset: -1,
                canopyTopOffset: 2,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [gU.TOP]: VU.initCanopyGenerationSchemaByShape(.8, 2, 2, yU.DIAMOND),
                  [gU.UPPER_MIDDLE]: VU.initCanopyGenerationSchemaByShape(1.7, 1.7, 2, yU.CIRCLE),
                  [gU.MIDDLE]: null,
                  [gU.LOWER_MIDDLE]: VU.initCanopyGenerationSchemaByShape(1.7, 2.2, 2, yU.CIRCLE),
                  [gU.BOTTOM]: VU.initCanopyGenerationSchemaByShape(2.8, 2.8, 2, yU.CIRCLE)
                }
              },
              [rU.FLAT]: {
                canopyBottomOffset: 0,
                canopyTopOffset: 1,
                radius: 3,
                canopyLevelToGenerationSchema: {
                  [gU.TOP]: VU.initCanopyGenerationSchemaByShape(2.2, 2.5, 3, yU.CIRCLE),
                  [gU.UPPER_MIDDLE]: VU.initCanopyGenerationSchemaByFunction(3, ((mm, Hm) => {
                    if (Math.sqrt(mm * mm + Hm * Hm) > 3.2) return EU.NEVER;
                    const Um = Math.abs(mm),
                      dm = Math.abs(Hm);
                    return 1 === Um && 3 === dm || 3 === Um && 1 === dm ? EU.SOMETIMES : EU.ALWAYS
                  })),
                  [gU.MIDDLE]: null,
                  [gU.LOWER_MIDDLE]: null,
                  [gU.BOTTOM]: null
                }
              },
              [rU.DROOPY]: {
                canopyBottomOffset: -2,
                canopyTopOffset: 1,
                radius: 2,
                canopyLevelToGenerationSchema: {
                  [gU.TOP]: VU.initCanopyGenerationSchemaByShape(2, 2, 2, yU.CIRCLE),
                  [gU.UPPER_MIDDLE]: VU.initCanopyGenerationSchemaByShape(2.2, 2.8, 2, yU.CIRCLE),
                  [gU.MIDDLE]: null,
                  [gU.LOWER_MIDDLE]: VU.initCanopyGenerationSchemaByFunction(2, ((mm, Hm) => 2 === Math.abs(mm) && 2 === Math.abs(Hm) ? EU.SOMETIMES : EU.ALWAYS)),
                  [gU.BOTTOM]: VU.initCanopyGenerationSchemaByFunction(2, ((mm, Hm) => {
                    const Um = Math.abs(mm),
                      dm = Math.abs(Hm);
                    return 2 === Um && 2 === dm || 0 === Um && 1 === dm || 1 === Um && 0 === dm ? EU.ALWAYS : EU.NEVER
                  }))
                }
              }
            };
            for (const xm in this.canopyInfos) {
              const mm = this.canopyInfos[xm];
              if (mm.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${mm.radius} for canopy type "${xm}" is larger than tree radius ${this.maxTreeRadius}`)
            }
            let Bm = 1e5,
              Lm = 0;
            for (const xm of mm.biomeSelector.JH) xm.biome.treeMinDist && (Bm = Math.min(Bm, xm.biome.treeMinDist), Lm = Math.max(Lm, xm.biome.treeMinDist));
            this.treePointGen = new xm.c("tree", 6, !0, !1, dm, 300, Um, {
              func: mm => Hm.getBiome(mm[0], mm[1]).biome.treeMinDist || Lm,
              min: Bm,
              max: Lm
            }, !1, 2)
          }
          getTreesForChunk(mm, Hm, Um, dm, xm, Bm, Fm) {
            const hm = [];
            for (let bm = mm - this.maxTreeRadius; bm < mm + this.Bb + this.maxTreeRadius; bm++)
              for (let mm = Hm - this.maxTreeRadius; mm < Hm + this.Bb + this.maxTreeRadius; mm++) {
                if (!this.treePointGen.isPoint(bm, mm)) continue;
                const Hm = dm.biome(bm, mm);
                if (null !== Hm.treeMinDist) {
                  if (Hm.getTotalTreeChance() <= 0 && console.error("Biome", Hm, "has 0 total tree chance"), Um.getOrGenerate(bm, mm, Am.e.WaterHeight) !== Dm.s) continue;
                  const dm = Um.getOrGenerate(bm, mm, Am.e.GroundHeight);
                  if (Nm.isInCave(bm, dm, mm, xm)) continue;
                  if (oU.isWithinPrefabClearing(bm, mm, Bm)) continue;
                  if (mH.d.isNearFixedPointPrefab(bm, mm, Fm)) continue;
                  const am = new Lm.i(`${bm}${mm}${this.seed}treeHeight`),
                    km = VU.getTreeTypeFromBiome(Hm, am);
                  let {
                    height: Rm,
                    vineDir: lm
                  } = this.getRandTreeInfo(am, km);
                  if (km === Pm.w.FallenLog) {
                    lm = am.next() < .5 ? 0 : 1;
                    for (let Hm = -1; Hm < Rm - 1; Hm++) {
                      if (Um.getOrGenerate(0 === lm ? bm + Hm : bm, 0 === lm ? mm : mm + Hm, Am.e.GroundHeight) !== dm) {
                        Rm = 1;
                        break
                      }
                    }
                  }
                  hm.push({
                    treeX: bm,
                    treeZ: mm,
                    trunkBase: dm + 1,
                    height: Rm,
                    vineDir: lm,
                    treeType: km
                  })
                }
              }
            return hm
          }
          getRandTreeInfo(mm, Hm) {
            var Um, dm;
            const xm = this.treeInfos[Hm],
              Am = null !== (Um = xm.minHeight) && void 0 !== Um ? Um : this.minTreeHeight,
              Dm = null !== (dm = xm.maxHeight) && void 0 !== dm ? dm : this.maxTreeHeight;
            return {
              height: Math.floor(mm.next() * (Dm - Am)) + Am,
              vineDir: mm.next() < xm.vineProbability ? Math.floor(4 * mm.next()) : -1
            }
          }
          static getTreeTypeFromBiome(mm, Hm) {
            const Um = Math.floor(Hm.next() * mm.getTotalTreeChance());
            let dm = 0,
              xm = 0;
            for (; dm <= Um;) dm += mm.treeChances[xm].chance, xm++;
            return mm.treeChances[xm - 1].treeType
          }
          addTreesToChunk(mm, Hm, Um, dm, xm) {
            for (const Am of xm) {
              const xm = new Lm.i(`${Am.treeX}|${Am.treeZ}|${Am.trunkBase}|tree`);
              if (Am.treeType === Pm.w.Dead || Am.treeType === Pm.w.FallenLog) {
                this.addDeadTreeToChunk(mm, Hm, Um, dm, Am, xm);
                continue
              }
              const Dm = this.addTreeCanopyToChunk(mm, Hm, Um, dm, Am, xm);
              this.addTreeTrunkToChunk(mm, Hm, Um, dm, Am, Dm)
            }
          }
          addDeadTreeToChunk(mm, Hm, Um, dm, xm, Am) {
            const Dm = this.deadWoodIds[Math.floor(Am.next() * this.deadWoodIds.length)],
              {
                treeX: Bm,
                treeZ: Lm,
                trunkBase: Fm,
                height: hm
              } = xm,
              bm = (xm, Am, Bm) => {
                xm >= Hm && xm < Hm + this.Bb && Am >= Um && Am < Um + this.Bb && Bm >= dm && Bm < dm + this.Bb && mm.set(xm - Hm, Am - Um, Bm - dm, Dm)
              };
            if (xm.treeType === Pm.w.FallenLog) {
              if (hm <= 1) return void bm(Bm, Fm, Lm);
              for (let mm = -1; mm < hm - 1; mm++) bm(0 === xm.vineDir ? Bm + mm : Bm, Fm, 0 === xm.vineDir ? Lm : Lm + mm);
              return
            }
            for (let Pm = Fm; Pm < Fm + hm; Pm++) bm(Bm, Pm, Lm);
            const am = hm <= 3 ? 1 : 1 + Math.floor(3 * Am.next()),
              km = Fm + (hm >> 1);
            for (let Pm = 0; Pm < am; Pm++) {
              const mm = km + Math.floor(Am.next() * (Fm + hm - km)),
                Hm = Math.floor(4 * Am.next()),
                Um = 0 === Hm ? 1 : 1 === Hm ? -1 : 0,
                dm = 2 === Hm ? 1 : 3 === Hm ? -1 : 0;
              bm(Bm + Um, mm, Lm + dm), Am.next() < .5 && bm(Bm + 2 * Um, mm + (Am.next() < .6 ? 1 : 0), Lm + 2 * dm)
            }
            Am.next() < .35 && bm(Bm, Fm + hm, Lm)
          }
          addTreeCanopyToChunk(mm, Hm, Um, dm, xm, Am) {
            const Dm = xm.treeX,
              Bm = xm.treeZ,
              Pm = xm.trunkBase,
              Lm = Pm + xm.height - 1,
              Fm = this.treeInfos[xm.treeType],
              hm = this.canopyInfos[Fm.canopyType],
              bm = Pm + xm.height + hm.canopyBottomOffset,
              am = Pm + xm.height + hm.canopyTopOffset,
              km = Math.max(bm, Um),
              Rm = Math.min(am, Um + this.Bb - 1);
            if (Rm < km) return bm;
            const lm = Math.max(Dm - hm.radius, Hm),
              Im = Math.min(Dm + hm.radius, Hm + this.Bb - 1);
            if (lm > Im) return bm;
            const Nm = Math.max(Bm - hm.radius, dm),
              sm = Math.min(Bm + hm.radius, dm + this.Bb - 1);
            if (Nm > sm) return bm;
            const pm = Fm.canopyLeavesId,
              Mm = Fm.canopyLeavesWithDropId;
            return Fm.canopyType === rU.FRILLED ? this.addFrilledCanopyToChunk(mm, Hm, Um, dm, Dm, Bm, lm, Im, Nm, sm, Lm, pm, Mm, km, Rm, am, hm.canopyLevelToGenerationSchema, Am) : Fm.canopyType === rU.TALL || Fm.canopyType === rU.DROOPY ? this.addTallOrDroopyCanopyToChunk(mm, Hm, Um, dm, Dm, Bm, lm, Im, Nm, sm, Lm, pm, Mm, km, Rm, am, hm.canopyLevelToGenerationSchema, Am) : Fm.canopyType === rU.FLAT ? this.addFlatCanopyToChunk(mm, Hm, Um, dm, Dm, Bm, lm, Im, Nm, sm, Lm, pm, Mm, km, Rm, am, hm.canopyLevelToGenerationSchema, Am) : this.addStandardCanopyToChunk(mm, Hm, Um, dm, Dm, Bm, lm, Im, Nm, sm, Lm, pm, Mm, km, Rm, am, hm.canopyLevelToGenerationSchema, Am), bm
          }
          addStandardCanopyToChunk(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm, bm, am, km, Rm, lm, Im) {
            for (let Nm = Dm; Nm <= Bm; Nm++) {
              const Dm = Nm - xm;
              for (let xm = am; xm <= km; xm++) {
                let Bm;
                Bm = xm === Rm ? gU.TOP : xm === Rm - 1 ? gU.MIDDLE : gU.BOTTOM;
                const am = lm[Bm];
                for (let km = Pm; km <= Lm; km++) {
                  const Bm = km - Am;
                  this.applyCanopyGenerationSchema(mm, Hm, Um, dm, Nm, xm, km, Fm, hm, bm, Dm, Bm, am, Im)
                }
              }
            }
          }
          addFrilledCanopyToChunk(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm, bm, am, km, Rm, lm, Im) {
            const Nm = Im.next() < .7;
            for (let sm = Dm; sm <= Bm; sm++) {
              const Dm = sm - xm;
              for (let xm = am; xm <= km; xm++) {
                const Bm = Rm - xm;
                let am;
                if (0 === Bm) am = gU.TOP;
                else if (2 === Bm) {
                  if (!Nm) continue;
                  am = gU.LOWER_MIDDLE
                } else am = 4 === Bm ? gU.BOTTOM : gU.UPPER_MIDDLE;
                const km = lm[am];
                for (let Rm = Pm; Rm <= Lm; Rm++) {
                  const Bm = Rm - Am;
                  this.applyCanopyGenerationSchema(mm, Hm, Um, dm, sm, xm, Rm, Fm, hm, bm, Dm, Bm, km, Im)
                }
              }
            }
          }
          addTallOrDroopyCanopyToChunk(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm, bm, am, km, Rm, lm, Im) {
            for (let Nm = Dm; Nm <= Bm; Nm++) {
              const Dm = Nm - xm;
              for (let xm = am; xm <= km; xm++) {
                let Bm;
                Bm = xm === Rm ? gU.TOP : xm === Rm - 1 ? gU.UPPER_MIDDLE : xm === Rm - 2 ? gU.LOWER_MIDDLE : gU.BOTTOM;
                const am = lm[Bm];
                for (let km = Pm; km <= Lm; km++) {
                  const Bm = km - Am;
                  this.applyCanopyGenerationSchema(mm, Hm, Um, dm, Nm, xm, km, Fm, hm, bm, Dm, Bm, am, Im)
                }
              }
            }
          }
          addFlatCanopyToChunk(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm, bm, am, km, Rm, lm, Im) {
            for (let Nm = Dm; Nm <= Bm; Nm++) {
              const Dm = Nm - xm;
              for (let xm = am; xm <= km; xm++) {
                let Bm;
                xm === Rm ? Bm = gU.TOP : xm === Rm - 1 && (Bm = gU.UPPER_MIDDLE);
                const am = lm[Bm];
                for (let km = Pm; km <= Lm; km++) {
                  const Bm = km - Am;
                  this.applyCanopyGenerationSchema(mm, Hm, Um, dm, Nm, xm, km, Fm, hm, bm, Dm, Bm, am, Im)
                }
              }
            }
          }
          applyCanopyGenerationSchema(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm, bm, am) {
            if (Am <= Bm && 0 === Fm && 0 === hm) return;
            let km;
            const Rm = bm.get(Fm, hm);
            if (Rm === EU.ALWAYS) km = Pm;
            else {
              if (Rm === EU.NEVER) return;
              if (Rm !== EU.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${Rm}`);
              if (!(am.next() < .8)) return;
              km = Pm
            }
            null !== Lm && am.next() < 1 / 15 && (km = Lm), mm.set(xm - Hm, Am - Um, Dm - dm, km)
          }
          addTreeTrunkToChunk(mm, Hm, Um, dm, xm, Am) {
            const Dm = Hm + this.Bb,
              Bm = Um + this.Bb,
              Pm = dm + this.Bb,
              Lm = xm.treeX,
              Fm = xm.trunkBase,
              hm = xm.treeZ,
              bm = this.treeInfos[xm.treeType],
              am = Hm <= Lm && Lm < Dm && dm <= hm && hm < Pm,
              km = Um <= Fm && Fm < Bm,
              Rm = Math.max(Fm + 1, Um),
              lm = Math.min(Fm + xm.height, Bm) - 1;
            if (Am = Math.min(Am, Bm), am) {
              km && mm.set(Lm - Hm, Fm - Um, hm - dm, bm.trunkBaseId);
              for (let xm = Rm; xm <= lm; xm++) mm.set(Lm - Hm, xm - Um, hm - dm, bm.trunkBlockId)
            }
            const Im = xm.vineDir;
            if (-1 === Im) return;
            let Nm, sm = 0,
              pm = 0;
            0 === Im ? (sm = -1, Nm = this.blockMetadata["Vines|meta|rot4"].id) : 1 === Im ? (pm = 1, Nm = this.blockMetadata.Vines.id) : 2 === Im ? (sm = 1, Nm = this.blockMetadata["Vines|meta|rot2"].id) : 3 === Im && (pm = -1, Nm = this.blockMetadata["Vines|meta|rot3"].id);
            const Mm = Lm + sm,
              Km = hm + pm;
            if (!(Mm < Hm || Mm >= Dm || Km < dm || Km >= Pm)) {
              km && mm.set(Mm - Hm, Fm - Um, Km - dm, Nm);
              for (let xm = Rm; xm < Am; xm++) mm.set(Mm - Hm, xm - Um, Km - dm, Nm)
            }
          }
          getAllBlocksForTree(mm) {
            const Hm = this.Bb >> 1,
              Um = mm.treeX - Hm,
              dm = mm.trunkBase,
              xm = mm.treeZ - Hm,
              Am = [],
              Dm = new WU(Am, Um, dm, xm);
            return this.addTreesToChunk(Dm, Um, dm, xm, [mm]), Am
          }
        }
        class WU {
          constructor(mm, Hm, Um, dm) {
            this.treeBlocks = mm, this.startX = Hm, this.startY = Um, this.startZ = dm
          }
          set(mm, Hm, Um, dm) {
            this.treeBlocks.push({
              x: mm + this.startX,
              y: Hm + this.startY,
              z: Um + this.startZ,
              id: dm
            })
          }
        }
        class OU {
          constructor(mm, Hm, Um, dm, Am, Dm, Bm, Pm) {
            this.prefabGenerator = dm, this.seed = void 0, this.Bb = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.nativeFill = null, this.bedrockId = void 0, this.spanWaterId = void 0, this.stillWaterId = void 0, this.sandId = void 0, this.clayId = void 0, this.chalkId = void 0, this.grassBlockId = void 0, this.dirtId = void 0, this.seed = Bm, this.Bb = mm, this.biomeSelector = Hm, this.treeGenerator = Um, this.blockMetadata = Am, this.oreGenerator = Dm, this.bedrockId = Am.Bedrock.id, this.stillWaterId = Am.Water.id, this.spanWaterId = Pm ? Am["River Water"].id : this.stillWaterId, this.sandId = Am.Sand.id, this.clayId = Am.Clay.id, this.chalkId = Am.Chalk.id, this.grassBlockId = Am["Grass Block"].id, this.dirtId = Am.Dirt.id, this.riverbedFeatureGenerator = new xm.c("clay", 50, !1, !0, Bm, 4, mm, null, !0)
          }
          fillChunk(mm, Hm, Um, dm, xm) {
            var Am, Bm;
            if (Um + this.Bb <= Dm.v.bedrockLevel) return {
              specialBlocks: []
            };
            const Pm = null !== (Am = null === (Bm = this.nativeFill) || void 0 === Bm ? void 0 : Bm.fill(mm, Hm, Um, dm, xm)) && void 0 !== Am ? Am : "none";
            if ("object" === typeof Pm) return {
              specialBlocks: Pm
            };
            "none" === Pm && this.fillBaseJs(mm, Hm, Um, dm, xm);
            const Lm = new cm.d;
            this.fillPrefabsJs(mm, Hm, Um, dm, xm.chunkPrefabs, Lm), this.fillOverlaysJs(mm, Hm, Um, dm, xm), this.fillFixedPointPrefabsJs(mm, Hm, Um, dm, xm.fixedPointPrefabsForChunk);
            const Fm = [];
            for (const Dm of Lm) {
              const xm = Dm.val;
              if (mm.get(Dm.x - Hm, Dm.y - Um, Dm.z - dm) !== xm.getBlockId()) continue;
              const Am = xm.generate(),
                Bm = [Dm.x, Dm.y, Dm.z];
              Fm.push({
                pos: Bm,
                ...Am
              })
            }
            return {
              specialBlocks: Fm
            }
          }
          fillBaseJs(mm, Hm, Um, dm, xm) {
            const {
              heightmapVals: Bm,
              caveHeightmapVals: Pm,
              chunkOres: Lm,
              biomeInfos: Fm,
              caveDecorations: hm,
              surface: bm
            } = xm, am = bm.minTerrainHeight, km = bm.maxTerrainHeight;
            if (km >= Um && am < Um + this.Bb)
              for (let lm = Hm; lm < Hm + this.Bb; lm++)
                for (let xm = dm; xm < dm + this.Bb; xm++) {
                  const Pm = Fm.biomeIds.get(lm, xm),
                    Lm = this.biomeSelector.getBiomeFromId(Pm),
                    hm = Bm.get(lm, xm, Am.e.GroundHeight);
                  if (hm >= Um && hm < Um + this.Bb) {
                    const Pm = Bm.get(lm, xm, Am.e.IsLake) === Dm.k ? Lm.getDryBedBlock(lm, hm, xm) : Lm.getTopsoilBlock(lm, hm, xm);
                    mm.set(lm - Hm, hm - Um, xm - dm, Pm)
                  }
                }
            if (km + 1 >= Um && am - 4 < Um + this.Bb)
              for (let Dm = Hm; Dm < Hm + this.Bb; Dm++)
                for (let xm = dm; xm < dm + this.Bb; xm++) {
                  const Pm = Fm.biomeIds.get(Dm, xm),
                    Lm = this.biomeSelector.getBiomeFromId(Pm),
                    hm = Bm.get(Dm, xm, Am.e.GroundHeight),
                    bm = Math.min(hm, Um + this.Bb);
                  for (let Am = Math.max(hm - 4, Um); Am < bm; Am++) mm.set(Dm - Hm, Am - Um, xm - dm, Lm.getLowsoilBlockType(Dm, Am, xm, hm))
                }
            const Rm = bm.banks;
            for (let Am = 0; Am < Rm.length; Am += 3) {
              const Hm = Rm[Am],
                dm = Rm[Am + 1] - Um,
                xm = Rm[Am + 2];
              for (let Um = Math.max(dm - 4, 0); Um < Math.min(dm, this.Bb); Um++) mm.set(Hm, Um, xm, this.dirtId);
              dm >= 0 && dm < this.Bb && mm.set(Hm, dm, xm, this.grassBlockId)
            }
            if (km - 4 >= Um) {
              const xm = this.biomeSelector.anyStrata;
              for (let Dm = Hm; Dm < Hm + this.Bb; Dm++)
                for (let Pm = dm; Pm < dm + this.Bb; Pm++) {
                  const Lm = Fm.stoneTypeIds.get(Dm, Pm),
                    hm = Bm.get(Dm, Pm, Am.e.GroundHeight),
                    bm = Math.min(hm - 4, Um + this.Bb),
                    am = xm ? this.biomeSelector.getBiomeFromId(Fm.biomeIds.get(Dm, Pm)) : null,
                    km = null !== am && am.strataDepth > 0 ? hm - 4 - am.strataDepth : bm;
                  for (let xm = Um; xm < bm; xm++) {
                    const Am = xm >= km ? am.getStrataBlock(Dm, xm, Pm, hm) : 0;
                    mm.set(Dm - Hm, xm - Um, Pm - dm, 0 !== Am ? Am : Lm)
                  }
                }
            }
            if (km - 4 >= Um && this.oreGenerator.addOresToChunk(mm, Hm, Um, dm, 4, Bm, Lm), km >= Um && (Nm.addCavesToChunk(mm, Hm, Um, dm, Bm, Pm), pH.addCaveDecorationsToChunk(mm, Hm, Um, dm, this.Bb, hm)), Dm.v.bedrockLevel >= Um && Dm.v.bedrockLevel < Um + this.Bb)
              for (let Am = Hm; Am < Hm + this.Bb; Am++)
                for (let xm = dm; xm < dm + this.Bb; xm++) mm.set(Am - Hm, Dm.v.bedrockLevel - Um, xm - dm, this.bedrockId);
            this.addSurfaceBlocks(mm, Um, bm.flora)
          }
          fillPrefabsJs(mm, Hm, Um, dm, xm, Am) {
            for (const Dm of xm) {
              const xm = Dm.worldBox,
                Bm = Math.min(Hm + this.Bb - 1, xm.maxX),
                Pm = Math.min(Um + this.Bb - 1, xm.RH),
                Lm = Math.min(dm + this.Bb - 1, xm.maxZ),
                Fm = this.prefabGenerator.getDecodedPrefabSchematic(Dm.prefab);
              for (let hm = Math.max(Hm, xm.minX); hm <= Bm; hm++)
                for (let Bm = Math.max(Um, xm.kH); Bm <= Pm; Bm++)
                  for (let Pm = Math.max(dm, xm.minZ); Pm <= Lm; Pm++) {
                    const xm = this.prefabGenerator.getBlockFromPrefabAtPoint(hm, Bm, Pm, Dm, Fm, Am);
                    0 !== xm && mm.set(hm - Hm, Bm - Um, Pm - dm, xm === LU.GUARANTEED_AIR ? 0 : xm)
                  }
            }
          }
          fillOverlaysJs(mm, Hm, Um, xm, Bm) {
            const {
              heightmapVals: Pm,
              treesForChunk: Fm,
              biomeInfos: hm,
              surface: bm
            } = Bm, am = bm.minTerrainHeight, km = bm.maxTerrainHeight, Rm = bm.hasWater;
            km + this.treeGenerator.maxTreeHeight >= Um && this.treeGenerator.addTreesToChunk(mm, Hm, Um, xm, Fm);
            const lm = bm.water;
            for (let dm = 0; dm < lm.length; dm += 5) {
              const Hm = lm[dm],
                xm = lm[dm + 1],
                Am = lm[dm + 2] - Um,
                Dm = lm[dm + 3] - Um;
              for (let Um = Math.max(Am, 0); Um < Math.min(Dm, this.Bb); Um++) mm.set(Hm, Um, xm, this.spanWaterId);
              if (Dm >= 0 && Dm < this.Bb) {
                const Um = lm[dm + 4];
                mm.set(Hm, Dm, xm, Um === this.stillWaterId ? this.spanWaterId : Um)
              }
            }
            let Im, Nm, sm;
            if (this.addSurfaceBlocks(mm, Um, bm.lilyPads), Rm && km >= Um && am < Um + this.Bb)
              for (let pm = Hm; pm < Hm + this.Bb; pm++)
                for (let Bm = xm; Bm < xm + this.Bb; Bm++) {
                  const Fm = Pm.get(pm, Bm, Am.e.WaterHeight),
                    bm = Pm.get(pm, Bm, Am.e.GroundHeight);
                  if (Fm !== Dm.s && bm >= Um && bm < Um + this.Bb)
                    if (Fm === bm) mm.set(pm - Hm, bm - Um, Bm - xm, this.sandId);
                    else {
                      const Am = this.riverbedFeatureGenerator.getClosestPoint(pm, Bm);
                      if ((0, dm.Q)(Am, pm, Bm) < 100) Im === Am[0] && Nm === Am[1] || (Im = Am[0], Nm = Am[1], sm = new Lm.i(`${this.seed}${Im}${Nm}`).next() < .3 ? this.chalkId : this.clayId), mm.set(pm - Hm, bm - Um, Bm - xm, sm), bm - 1 >= Um && mm.set(pm - Hm, bm - 1 - Um, Bm - xm, sm), bm - 2 >= Um && mm.set(pm - Hm, bm - 2 - Um, Bm - xm, sm);
                      else {
                        const dm = hm.biomeIds.get(pm, Bm),
                          Am = this.biomeSelector.getBiomeFromId(dm);
                        mm.set(pm - Hm, bm - Um, Bm - xm, Am.getLowsoilBlockType(pm, bm, Bm, bm))
                      }
                    }
                }
          }
          fillFixedPointPrefabsJs(mm, Hm, Um, dm, xm) {
            for (const Am of xm) {
              const xm = mH.d.getDecodedPrefabSchematic(Am.schematic);
              for (let Dm = Hm; Dm < Hm + this.Bb; Dm++)
                for (let Bm = Um; Bm < Um + this.Bb; Bm++)
                  for (let Pm = dm; Pm < dm + this.Bb; Pm++) {
                    const Lm = mH.d.getBlockFromFixedPointPrefab(Dm, Bm, Pm, Am, xm);
                    0 !== Lm && mm.set(Dm - Hm, Bm - Um, Pm - dm, Lm)
                  }
            }
          }
          addSurfaceBlocks(mm, Hm, Um) {
            for (let dm = 0; dm < Um.length; dm += 4) {
              const xm = Um[dm + 1] - Hm;
              xm >= 0 && xm < this.Bb && mm.set(Um[dm], xm, Um[dm + 2], Um[dm + 3])
            }
          }
        }
        var fU = Um(66929);
        class GU {
          constructor(mm) {
            this.closest = mm
          }
          biome(mm, Hm) {
            return this.closest.getOrGenerate(mm, Hm)[0].biome
          }
          biomeId(mm, Hm) {
            return this.closest.getOrGenerate(mm, Hm)[0].biomeId
          }
          stoneTypeId(mm, Hm) {
            return this.closest.getOrGenerate(mm, Hm)[0].biomeModifiers.stoneTypeId
          }
        }
        class wU {
          constructor(mm, Hm, Um, dm, xm) {
            this.native = mm, this.chunkX = Hm, this.chunkZ = Um, this.fixed = dm, this.caveFree = xm, this.columns = []
          }
          get(mm, Hm) {
            const Um = this.columns[mm] ??= [];
            let dm = Um[Hm];
            if (void 0 === dm) {
              const xm = this.native.column(this.chunkX, this.chunkZ, mm, Hm, this.fixed, this.caveFree);
              dm = null === xm ? null : Float64Array.from(xm), Um[Hm] = dm
            }
            return dm
          }
        }
        const YU = Am.e.NumFields,
          iU = Am.e.NumFields + 1;
        class md {
          constructor(mm, Hm) {
            this.outer = mm, this.makeJs = Hm, this.js = null
          }
          generateAndSet(mm, Hm, Um) {
            const dm = this.outer.get(mm, Hm);
            if (null === dm) return this.js ??= this.makeJs(), void this.js.generateAndSet(mm, Hm, Um);
            Um.set(mm, Hm, Am.e.GroundHeight, dm[Am.e.GroundHeight]), Um.set(mm, Hm, Am.e.WaterHeight, dm[Am.e.WaterHeight]), Um.set(mm, Hm, Am.e.CavesAllowedBelowY, dm[Am.e.CavesAllowedBelowY]), Um.set(mm, Hm, Am.e.IsLake, dm[Am.e.IsLake])
          }
        }
        class Hd {
          constructor(mm, Hm, Um, dm, xm, Am, Dm, Bm) {
            this.biomeSelector = mm, this.chunkX = Hm, this.chunkZ = Um, this.Bb = dm, this.biomeIds = xm, this.stoneIds = Am, this.outer = Dm, this.js = Bm
          }
          inner(mm, Hm) {
            return mm >= this.chunkX && mm < this.chunkX + this.Bb && Hm >= this.chunkZ && Hm < this.chunkZ + this.Bb
          }
          biome(mm, Hm) {
            if (this.inner(mm, Hm)) return this.biomeSelector.getBiomeFromId(this.biomeIds.get(mm, Hm));
            const Um = this.outer.get(mm, Hm);
            return null === Um ? this.js.getOrGenerate(mm, Hm)[0].biome : this.biomeSelector.getBiomeFromId(Um[YU])
          }
          biomeId(mm, Hm) {
            if (this.inner(mm, Hm)) return this.biomeIds.get(mm, Hm);
            const Um = this.outer.get(mm, Hm);
            return null === Um ? this.js.getOrGenerate(mm, Hm)[0].biomeId : Um[YU]
          }
          stoneTypeId(mm, Hm) {
            if (this.inner(mm, Hm)) return this.stoneIds.get(mm, Hm);
            const Um = this.outer.get(mm, Hm);
            return null === Um ? this.js.getOrGenerate(mm, Hm)[0].biomeModifiers.stoneTypeId : Um[iU]
          }
        }
        class Ud {
          constructor(mm, Hm) {
            this.native = mm, this.parts = Hm
          }
          make(mm, Hm) {
            const {
              parts: Um
            } = this, xm = Um.fixedPointPrefabTracker.fixedPointPrefabsForChunk(mm, Hm);
            if (xm.length > bm.v) return null;
            const Dm = Um.caveFreeCentre(mm, Hm),
              Bm = this.native.chunk(mm, Hm, xm, Dm);
            if (null === Bm) return null;
            const Pm = Bm.heightmap.slice(),
              Lm = new dm.h(Um.Bb, [mm, Hm], Bm.biomeIds.slice()),
              Fm = new dm.h(Um.Bb, [mm, Hm], Bm.stoneIds.slice()),
              hm = null === Bm.NH ? null : Bm.NH.slice(),
              am = (this.native.hasSurface ? bm.I : 0) | (null === this.native.placement ? 0 : bm.E & this.native.placement.stages),
              km = null !== hm && 0 !== am ? this.native.surface(mm, Hm, am) : null,
              {
                nearestFixedPrefabInfoForChunk: Rm,
                fixedPointPrefabsForChunk: lm
              } = Um.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(mm, Hm),
              Im = new wU(this.native, mm, Hm, xm, Dm),
              Nm = new dm.o(Um.biomeSelector),
              sm = new md(Im, (() => Um.heightmapGenerator(Nm, Rm, Dm))),
              pm = dm.q.fromInner(Pm, Um.Bb, [mm, Hm], Am.e.NumFields, sm),
              Mm = null === hm ? Um.caveGenerator.getCaveHeightmapVals(mm, Hm, pm) : Um.caveGenerator.getCaveHeightmapValsFromInner(mm, Hm, pm, hm);
            return {
              mainBiomes: new Hd(Um.biomeSelector, mm, Hm, Um.Bb, Lm, Fm, Im, Nm),
              nearestFixedPrefabInfoForChunk: Rm,
              fixedPointPrefabsForChunk: lm,
              heightmapVals: pm,
              caveHeightmapVals: Mm,
              biomeInfos: () => ({
                biomeIds: Lm,
                stoneTypeIds: Fm
              }),
              native: km
            }
          }
        }

        function dd(mm) {
          for (const Hm in mm)
            if (null === (0, HH.d)(mm[Hm])) return null;
          return mm
        }

        function xd(mm, Hm) {
          if (null === Hm && mm.carveGround !== eH.j.prototype.carveGround) return null;
          let Um = null;
          if (null !== Hm) {
            const dm = (0, QH.g)(mm, Hm);
            Um = null === dm ? null : {
              kind: "wasteland",
              tables: dm
            }
          } else if (mm.getHeightmapVal === eH.j.prototype.getHeightmapVal) {
            const Hm = (0, HH.e)(mm._heightmapSimplex);
            Um = null === Hm ? null : {
              kind: "octaves",
              octaves: Hm
            }
          } else if (mm instanceof eH.Z && mm.getHeightmapVal === eH.Z.prototype.getHeightmapVal) {
            const Hm = (0, HH.d)(mm.ridgedNoiseAmplitude),
              dm = (0, HH.e)(mm.ridgedNoiseOctave1),
              xm = (0, HH.e)(mm.ridgedNoiseOctave2),
              Am = (0, HH.e)(mm.nonRidgedNoise);
            null !== Hm && null !== dm && null !== xm && null !== Am && (Um = {
              kind: "snowyMountains",
              ridgedAmplitude: Hm,
              ridged1: dm,
              ridged2: xm,
              nonRidged: Am
            })
          }
          const dm = (0, HH.d)(mm.offsettedHeight),
            xm = (0, HH.d)(mm.minDistanceFromOrigin),
            Am = (0, HH.d)(mm.waterKept);
          return null === Um || null === dm || null === xm || null === Am ? null : {
            height: Um,
            offsettedHeight: dm,
            hasScatteredLakes: Boolean(mm.hasScatteredLakes),
            minDistanceFromOrigin: xm,
            waterKept: Am
          }
        }

        function Ad(mm) {
          const {
            biomeSelector: Hm,
            noWaterHeightmapGenerator: Um,
            waterBodyGenerator: dm
          } = mm;
          if (32 !== mm.Bb || Hm.constructor !== UH.b || 32 !== Hm.Bb || Um.getNoWaterHeightmapVal !== fU.g.prototype.getNoWaterHeightmapVal || "string" !== typeof Hm.seed) return null;
          const xm = [],
            Am = [],
            Dm = [];
          let Bm = null;
          const Pm = Hm.JH;
          for (let Nm = 0; Nm < Pm.length; Nm++) {
            const {
              biome: mm,
              altBiome: Um,
              SH: dm,
              stoneFrequencies: Lm
            } = Pm[Nm];
            let Fm = xm.indexOf(mm);
            if (-1 === Fm) {
              const Hm = mm.wastelandTables(),
                Um = xd(mm, Hm);
              if (null === Um) return null;
              if (null !== Hm) {
                if (null !== Bm && Bm !== Hm.shared) return null;
                Bm = Hm.shared
              }
              Fm = xm.length, xm.push(mm), Am.push(Um)
            }
            let hm = -1;
            if (null !== Um && (hm = Pm.findIndex((mm => mm.biome === Um)), -1 === hm)) return null;
            const bm = (0, HH.d)(Hm.biomeFrequencies[Nm]),
              am = (0, HH.d)(Pm[Nm].stonesTotalFrequency),
              km = dm.map((mm => {
                let {
                  stoneId: Hm
                } = mm;
                return (0, HH.d)(Hm)
              })),
              Rm = Lm.map(HH.d);
            if (null === bm || null === am || km.length !== Rm.length || [...km, ...Rm].some((mm => null === mm))) return null;
            Dm.push({
              biome: Fm,
              frequency: bm,
              altEntry: hm,
              stoneIds: km,
              stoneFrequencies: Rm,
              stonesTotalFrequency: am
            })
          }
          const Lm = null === Bm ? null : (0, QH.l)(Bm, Hm.blockMetadata),
            Fm = (0, HH.g)(Hm.biomePointGen),
            hm = (0, HH.e)(Hm.biomeOffsetSimplex),
            bm = (0, HH.e)(Um.globalHeightmap),
            am = (0, HH.e)(mm.heightmapPerturb),
            km = function(mm) {
              const Hm = (0, HH.e)(mm.lakeRadiusNoiseModifier),
                Um = dd({
                  gridSize: mm.gridSize,
                  cellCenterMaxOffset: mm.cellCenterMaxOffset,
                  riverMaxWidth: mm.maxRiverSettings.width,
                  riverMaxWidthAtFlux: mm.maxRiverSettings.atFlux,
                  lakeMinRadius: mm.lakeSettings.minRadius,
                  lakeMaxRadius: mm.lakeSettings.maxRadius,
                  lakeMaxRadiusAtFlux: mm.lakeSettings.maxRadiusAtFlux,
                  noLakeFluxCutoff: mm.lakeSettings.noLakeFluxCutoff,
                  widthOffset: mm.widthOffset,
                  needOutsideWaterDist: mm.needOutsideWaterBodyDist,
                  lakeRadiusNoiseAmplitude: mm.lakeRadiusNoiseAmplitude
                });
              if (mm.constructor !== EH || null === Hm || "string" !== typeof mm.seed || null === Um) return null;
              const {
                lakeRadiusNoiseAmplitude: dm,
                ...xm
              } = Um;
              return {
                seed: mm.seed,
                ...xm,
                lakeRadiusNoise: Hm,
                lakeRadiusNoiseAmplitude: dm
              }
            }(dm),
            Rm = function(mm) {
              const Hm = (0, HH.g)(mm.pointGenerator),
                Um = (0, HH.e)(mm.lakeRadiusNoiseModifier),
                dm = dd({
                  minRadius: mm.minRadius,
                  maxRadius: mm.maxRadius,
                  minGapFromHydrologyWater: mm.minGapFromHydrologyWater,
                  needOutsideWaterDist: mm.needOutsideWaterDist,
                  lakeRadiusNoiseAmplitude: mm.lakeRadiusNoiseAmplitude
                });
              if (mm.constructor !== rH || null === Hm || null === Um || "string" !== typeof mm.seed || null === dm) return null;
              const {
                lakeRadiusNoiseAmplitude: xm,
                ...Am
              } = dm;
              return {
                seed: mm.seed,
                points: Hm,
                ...Am,
                lakeRadiusNoise: Um,
                lakeRadiusNoiseAmplitude: xm
              }
            }(dm.scatteredLakes),
            lm = (0, HH.d)(Hm.biomesTotalFrequency),
            Im = (0, HH.d)(Hm.biomeOffsetBound);
          return null === Fm || null === hm || null === bm || null === am || null === km || null === Rm || null === lm || null === Im || null !== Bm && null === Lm ? null : {
            seed: Hm.seed,
            JH: Am,
            entries: Dm,
            biomesTotalFrequency: lm,
            biomePoints: Fm,
            biomeOffset: hm,
            biomeOffsetBound: Im,
            globalOffset: bm,
            perturb: am,
            IH: Boolean(dm.IH),
            water: km,
            scatteredLakes: Rm,
            wasteland: Lm
          }
        }
        const Dd = ["Vines|meta|rot4", "Vines", "Vines|meta|rot2", "Vines|meta|rot3"],
          Bd = ["addTreesToChunk", "addDeadTreeToChunk", "addTreeCanopyToChunk", "addTreeTrunkToChunk", "addStandardCanopyToChunk", "addFrilledCanopyToChunk", "addTallOrDroopyCanopyToChunk", "addFlatCanopyToChunk", "applyCanopyGenerationSchema"];

        function Pd(mm) {
          const {
            seed: Hm,
            spanWaterId: Um,
            stillWaterId: dm,
            sandId: xm,
            clayId: Am,
            chalkId: Dm
          } = mm, Bm = function(mm) {
            const Hm = mm;
            if (!CH(mm, VU, Bd) || Hm.Bb !== tH || !Array.isArray(Hm.deadWoodIds)) return null;
            const Um = [];
            for (let Dm = 0; Dm < 5; Dm++) {
              const mm = Hm.canopyInfos[Dm];
              if (void 0 === mm) return null;
              const {
                canopyBottomOffset: xm,
                canopyTopOffset: Am,
                radius: Bm,
                canopyLevelToGenerationSchema: Pm
              } = mm;
              if (![Bm, xm, Am].every(Number.isInteger)) return null;
              const Lm = [];
              for (let Hm = 0; Hm < 5; Hm++) {
                var dm;
                const mm = null !== (dm = Pm[Hm]) && void 0 !== dm ? dm : null,
                  Um = [];
                if (null !== mm)
                  for (let Hm = -Bm; Hm <= Bm; Hm++)
                    for (let dm = -Bm; dm <= Bm; dm++) Um.push(mm.get(Hm, dm));
                Lm.push(null === mm ? null : Um)
              }
              Um.push({
                bottomOffset: xm,
                topOffset: Am,
                radius: Bm,
                levels: Lm
              })
            }
            const xm = [];
            for (const Dm of Object.keys(Hm.treeInfos)) {
              const {
                trunkBlockId: mm,
                trunkBaseId: dm,
                canopyLeavesId: Am,
                canopyLeavesWithDropId: Bm,
                canopyType: Pm
              } = Hm.treeInfos[Dm], Lm = Number(Dm);
              if (!Number.isInteger(Lm) || Lm < 0 || Lm > 255 || !Um[Pm] || void 0 === Bm) return null;
              for (; xm.length <= Lm;) xm.push(null);
              xm[Lm] = {
                trunk: ZH(mm),
                trunkBase: ZH(dm),
                leaves: ZH(Am),
                leavesWithDrop: null === Bm ? null : ZH(Bm),
                canopy: Pm
              }
            }
            const Am = [];
            for (const Dm of Dd) {
              const mm = Hm.blockMetadata[Dm];
              if (void 0 === mm || null === mm) return null;
              Am.push(ZH(mm.id))
            }
            return {
              maxHeight: mm.maxTreeHeight,
              types: xm,
              canopies: Um,
              dead: Pm.w.Dead,
              fallenLog: Pm.w.FallenLog,
              deadWoods: Hm.deadWoodIds.map(ZH),
              vines: Am
            }
          }(mm.treeGenerator), Lm = zH(mm.riverbedFeatureGenerator);
          return null !== Bm && null !== Lm && CH(mm, OU, ["fillOverlaysJs", "fillPrefabsJs", "fillFixedPointPrefabsJs"]) && CH(mm.prefabGenerator, oU, ["getBlockFromPrefabAtPoint", "getPrefabBlock", "getDecodedPrefabSchematic"]) && "string" === typeof Hm && (0 | dm) === dm ? {
            trees: Bm,
            seed: Hm,
            riverbed: Lm,
            spanWater: ZH(Um),
            stillWater: dm,
            sand: ZH(xm),
            clay: ZH(Am),
            chalk: ZH(Dm)
          } : null
        }
        const Ld = new WeakMap;

        function Fd(mm, Hm, Um) {
          let dm = Ld.get(mm);
          void 0 === dm && (dm = new WeakMap, Ld.set(mm, dm));
          let xm = dm.get(Um);
          return void 0 === xm && (xm = new bm.b(mm, (() => {
            const mm = function(mm) {
                const {
                  dimensions: Hm
                } = mm, Um = [], dm = [];
                let xm = 0;
                for (let Dm = 0; Dm < Hm.x; Dm += Pm.z)
                  for (let Am = 0; Am < Hm.y; Am += Pm.z)
                    for (let Bm = 0; Bm < Hm.z; Bm += Pm.z) {
                      const Hm = mm.getRLEChunk((0, Pm.Q)(Dm), (0, Pm.Q)(Am), (0, Pm.Q)(Bm));
                      if (!(Hm instanceof Uint8Array)) return null;
                      Um.push(Hm), xm += Hm.length, dm.push(xm)
                    }
                const Am = new Uint8Array(xm);
                return Um.forEach(((mm, Hm) => {
                  Am.set(mm, dm[Hm] - mm.length)
                })), {
                  bytes: Am,
                  ends: Uint32Array.from(dm)
                }
              }(Um),
              {
                x: dm,
                y: xm,
                z: Am
              } = Um.dimensions;
            return null === mm ? -1 : Hm.addSchematic(dm, xm, Am, mm.bytes, mm.ends)
          })), dm.set(Um, xm)), xm.idNow()
        }
        const hd = new Uint16Array(0),
          bd = "fixed",
          kd = new WeakMap;

        function Rd(mm, Hm) {
          let Um = kd.get(mm);
          void 0 === Um && (Um = new Map, kd.set(mm, Um));
          const dm = Hm.join();
          let xm = Um.get(dm);
          return void 0 === xm && (xm = new WeakMap, Um.set(dm, xm)), xm
        }
        class ld {
          constructor(mm, Hm, Um) {
            var dm;
            this.methods = Hm, this.prefabGenerator = Um, this.shared = null, this.backend = void 0, this.backend = null !== (dm = mm.prefabOwner) && void 0 !== dm ? dm : mm
          }
          lookIndex(mm, Hm) {
            if (null === this.shared) {
              const mm = Uint16Array.from(this.prefabGenerator.specialBlockIds());
              this.shared = {
                special: mm,
                looks: Rd(this.backend, mm)
              }
            }
            const {
              shared: Um
            } = this;
            let dm = Um.looks.get(mm);
            void 0 === dm && (dm = new Map, Um.looks.set(mm, dm));
            let xm = dm.get(Hm);
            if (void 0 === xm) {
              const {
                backend: Am,
                methods: Dm
              } = this, Bm = Hm === bd ? hd : Um.special, Pm = Hm === bd || null === Hm ? hd : Hm;
              xm = new bm.b(Am, (() => {
                const Hm = Fd(Am, Dm, mm);
                return -1 === Hm ? -1 : Dm.addLook(Hm, Bm, Pm)
              })), dm.set(Hm, xm)
            }
            return xm.idNow()
          }
          columnValues(mm, Hm, Um, dm) {
            const xm = [],
              Am = (Um, dm, xm, Am) => Um < mm + tH && dm >= mm && xm < Hm + tH && Am >= Hm;
            for (const Bm of Um) {
              const {
                prefab: mm,
                worldBox: Hm,
                blockIdMapping: Um,
                chestLocationToQuality: dm,
                spawnerBlockLocationToBlockId: Dm
              } = Bm;
              if (!Am(Hm.minX, Hm.maxX, Hm.minZ, Hm.maxZ)) continue;
              const {
                x: Pm,
                y: Lm,
                z: Fm
              } = mm.schematic.dimensions, hm = this.lookIndex(mm.schematic, Um);
              if (-1 === hm || Pm !== mm.dimensionX || Lm !== mm.dimensionY || Fm !== mm.dimensionZ) return null;
              const bm = (Bm.shouldSwapXZ ? 1 : 0) | (null === Bm.xRotationOffset ? 0 : 2) | (null === Bm.zRotationOffset ? 0 : 4);
              xm.push(hm, Hm.minX, Hm.kH, Hm.minZ, bm, dm.getNumItems(), Dm.getNumItems()), dm.forEachUnordered(((mm, Hm, Um, dm) => {
                xm.push(mm, Hm, Um, dm)
              }));
              let am = !1;
              if (Dm.forEachUnordered(((mm, Hm, dm, Am) => {
                  var Dm;
                  const Bm = null !== (Dm = null === Um || void 0 === Um ? void 0 : Um[Am]) && void 0 !== Dm ? Dm : Am;
                  am ||= this.prefabGenerator.isLootChest(Bm), xm.push(mm, Hm, dm, Bm)
                })), am) return null
            }
            for (const {
                schematic: Bm,
                bottomLeftX: Pm,
                bottomLeftZ: Lm,
                floorY: Fm,
                topRightX: hm,
                topRightZ: bm
              }
              of dm) {
              if (!Am(Pm, hm, Lm, bm)) continue;
              const mm = this.lookIndex(Bm, bd);
              if (-1 === mm) return null;
              xm.push(mm, Pm, Fm, Lm, 8, 0, 0)
            }
            const Dm = Int32Array.from(xm);
            return Dm.every(((mm, Hm) => mm === xm[Hm])) ? Dm : null
          }
        }
        const Id = ["getTopsoilBlock", "getLowsoilBlockType", "getDryBedBlock", "getStrataBlock"];

        function Nd(mm) {
          if (!(mm instanceof eH.j)) return null;
          if ((0, QH.e)(mm)) return {
            wasteland: !0
          };
          const Hm = eH.j.prototype;
          if (Id.every((Um => mm[Um] === Hm[Um]))) return {
            snowy: !1,
            topsoil: ZH(mm.topsoilBlockType),
            lowsoil: ZH(mm.lowsoilBlockType)
          };
          const Um = eH.Z.prototype;
          if (mm.getTopsoilBlock !== Um.getTopsoilBlock || mm.getLowsoilBlockType !== Um.getLowsoilBlockType || mm.getDryBedBlock !== Hm.getDryBedBlock || mm.getStrataBlock !== Hm.getStrataBlock) return null;
          const dm = [];
          for (const Fm of ["Snow", "Stone", "Grass Block", "Rocky Dirt", "Dirt"]) {
            var xm;
            const Hm = null === (xm = mm.blockMetadata) || void 0 === xm ? void 0 : xm[Fm];
            if (void 0 === Hm || null === Hm) return null;
            dm.push(ZH(Hm.id))
          }
          const [Am, Dm, Bm, Pm, Lm] = dm;
          return {
            snowy: !0,
            snow: Am,
            stone: Dm,
            grass: Bm,
            rockyDirt: Pm,
            dirt: Lm
          }
        }

        function sd(mm, Hm, Um) {
          return (0 | mm) === mm && (0 | Hm) === Hm && (0 | Um) === Um
        }
        class pd {
          constructor(mm, Hm, Um, dm, xm) {
            this.methods = Hm, this.tables = Um, this.prefabGenerator = dm, this.caveFreeCentre = xm, this.registration = void 0, this.prefabs = void 0, this.isWasteland = void 0, this.prefabs = null === Um.spec.overlays ? null : new ld(mm, Hm, dm), this.isWasteland = Um.spec.JH.some((mm => "wasteland" in mm)), this.registration = new bm.b(mm, (() => Hm.addFill(Um.spec)))
          }
          idNow() {
            return this.registration.idNow()
          }
          get isWhole() {
            return null !== this.prefabs
          }
          prefabValues(mm, Hm, Um, dm) {
            var xm, Am;
            return null !== (xm = null === (Am = this.prefabs) || void 0 === Am ? void 0 : Am.columnValues(mm, Hm, Um, dm)) && void 0 !== xm ? xm : null
          }
          out() {
            return this.methods.fillOut()
          }
          fill(mm, Hm, Um, dm, xm) {
            var Am;
            const Dm = mm.data;
            if (this.isWasteland || !(Dm instanceof Uint16Array) || 32768 !== Dm.length || 0 !== mm.offset || 1024 !== mm.stride[0] || 32 !== mm.stride[1] || 1 !== mm.stride[2] || !sd(Hm, Um, dm)) return "none";
            const {
              methods: Bm
            } = this, Pm = this.registration.idNow(), Lm = this.caveFreeCentre(Hm, dm);
            let Fm = Bm.fillChunk(Pm, Hm, Um, dm, Lm);
            if (Fm === bm.t) {
              const mm = this.prefabValues(Hm, dm, xm.chunkPrefabs, xm.fixedPointPrefabsForChunk),
                Am = function(mm, Hm, Um, dm, xm) {
                  var Am, Dm;
                  const {
                    heightmapVals: Bm,
                    biomeInfos: Pm,
                    caveHeightmapVals: Lm,
                    chunkOres: Fm,
                    caveDecorations: hm,
                    surface: bm,
                    treesForChunk: am
                  } = dm;
                  if (16 !== Lm.numCaveTypes || Lm.Bb !== tH || Lm.caveTypeToBlockIds !== mm.caveTypeToBlockIds || Lm.caveTypePrioritization !== mm.caveTypePrioritization || !(Fm instanceof Int32Array) || !(bm.banks instanceof Int32Array) || !(bm.flora instanceof Int32Array) || !(bm.water instanceof Int32Array) || !(bm.lilyPads instanceof Int32Array)) return null;
                  const km = null !== (Am = null === (Dm = Bm.int16DataAt) || void 0 === Dm ? void 0 : Dm.call(Bm, Hm, Um)) && void 0 !== Am ? Am : null,
                    Rm = Pm.biomeIds.int16DataAt(Hm, Um),
                    lm = Pm.stoneTypeIds.int16DataAt(Hm, Um),
                    Im = Lm.int16DataAt(Hm, Um);
                  if (null === km || null === Rm || null === lm || null === Im) return null;
                  const Nm = new Float64Array(4 * hm.length);
                  hm.forEach(((mm, Hm) => {
                    Nm[4 * Hm] = mm.x, Nm[4 * Hm + 1] = mm.y, Nm[4 * Hm + 2] = mm.z, Nm[4 * Hm + 3] = mm.XP
                  }));
                  const sm = null === xm ? [] : am,
                    pm = new Int32Array(6 * sm.length);
                  let Mm = 0;
                  for (const {
                      treeX: Km,
                      treeZ: Qm,
                      trunkBase: qm,
                      height: cm,
                      vineDir: Xm,
                      treeType: tm
                    }
                    of sm)
                    for (const mm of [Km, Qm, qm, cm, Xm, tm])
                      if (pm[Mm] = mm, pm[Mm++] !== mm) return null;
                  return {
                    heightmap: km,
                    biomeIds: Rm,
                    stoneIds: lm,
                    NH: Im,
                    gH: Fm,
                    KH: Nm,
                    banks: bm.banks,
                    flora: bm.flora,
                    trees: pm,
                    water: bm.water,
                    lilyPads: bm.lilyPads,
                    hasWater: bm.hasWater,
                    prefabs: xm,
                    minTerrainHeight: bm.minTerrainHeight,
                    maxTerrainHeight: bm.maxTerrainHeight
                  }
                }(this.tables, Hm, dm, xm, mm);
              if (null === Am || !Bm.fillColumn(Pm, Hm, dm, Lm, Am)) return "none";
              Fm = Bm.fillChunk(Pm, Hm, Um, dm, Lm)
            }
            if (Fm === bm.g) return [];
            const hm = Fm === bm.k ? "base" : null !== (Am = this.specialBlocksOf(Fm)) && void 0 !== Am ? Am : "none";
            return "none" !== hm && Dm.set(Bm.fillOut()), hm
          }
          specialBlocksOf(mm) {
            return mm === bm.g ? [] : (mm & bm.i) === bm.p ? this.lootChests(mm >> bm.n) : null
          }
          lootChests(mm) {
            if (0 === mm) return [];
            const Hm = this.methods.fillChests(mm).slice();
            return Array.from({
              length: mm
            }, ((mm, Um) => {
              const [dm, xm, Am, Dm] = Hm.subarray(4 * Um);
              return {
                pos: [dm, xm, Am],
                ...this.prefabGenerator.lootChestData(dm, xm, Am, Dm)
              }
            }))
          }
        }

        function Md(mm, Hm, Um) {
          const dm = [];
          let xm = 0;
          for (; xm < mm.length;) {
            if (xm + Qd > mm.length) return null;
            const Am = Hm.prefabs[mm[xm]],
              Dm = mm[xm + 6],
              Bm = mm[xm + 7],
              Pm = xm + Qd + Dm + Bm;
            if (void 0 === Am || Dm !== Am.chestLocations.length || Bm !== Am.spawnerBlockLocations.length || Pm > mm.length) return null;
            const Lm = Am.transformationsEnabled ? Hm.rotationValues[mm[xm + 3]] : 0,
              Fm = !!Am.transformationsEnabled && Hm.mirrorValues[mm[xm + 4]];
            if (void 0 === Lm || void 0 === Fm) return null;
            const hm = [];
            for (let Hm = 0; Hm < Dm; Hm++) {
              const Um = Kd(Am.chestLocations[Hm].qualityDistribution, mm[xm + Qd + Hm]);
              if (void 0 === Um) return null;
              hm.push(Um)
            }
            const bm = [];
            for (let Hm = 0; Hm < Bm; Hm++) {
              const Um = Kd(Am.spawnerBlockLocations[Hm].mobTypeDistribution, mm[xm + Qd + Dm + Hm]);
              if (void 0 === Um) return null;
              bm.push(Um)
            }
            const am = uU(Am, mm[xm + 1], mm[xm + 2], Lm, Fm);
            dm.push(Um.prefabAtPoint(am, Lm, Fm, mm[xm + 5], hm, bm)), xm = Pm
          }
          return dm
        }

        function Kd(mm, Hm) {
          var Um;
          return null === (Um = mm.distribution[Hm]) || void 0 === Um ? void 0 : Um.value
        }
        const Qd = 8,
          qd = 6;
        class cd {
          constructor(mm, Hm, Um, dm, xm, Am) {
            this.methods = mm, this.terrain = Hm, this.fill = Um, this.parts = dm, this.live = xm, this.prefabGenerator = Am
          }
          make(mm, Hm, Um) {
            if (!sd(mm, Hm, Um)) return null;
            const {
              methods: dm,
              parts: xm
            } = this, Am = xm.fixedPointPrefabTracker.fixedPointPrefabsForChunk(mm, Um);
            if (Am.length > bm.v) return null;
            const Dm = this.fill.idNow();
            let Bm = dm.makeChunk(this.terrain.idNow(), Dm, mm, Hm, Um, Am, xm.caveFreeCentre(mm, Um));
            if (Bm === bm.d) {
              const xm = Md(dm.chunkPrefabs(), this.live, this.prefabGenerator),
                Pm = null === xm ? null : this.fill.prefabValues(mm, Um, xm, Am);
              if (null === Pm) return null;
              Bm = dm.finishChunk(Dm, mm, Hm, Um, Pm)
            }
            const Pm = this.fill.specialBlocksOf(Bm);
            return null === Pm ? null : {
              blocks: this.fill.out(),
              specialBlocks: Pm
            }
          }
        }
        var vd = Um(66942);
        let Xd = null;
        class td {
          constructor(mm, Hm, Um, xm, Dm, Bm, Pm, Lm, Fm, am, km) {
            var Rm, lm, Im, sm, pm, Mm, Km, Qm, qm;
            if (this.Bb = mm, this.hashChunkContents = Fm, this.YH = km, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSelector = void 0, this.fixedPointPrefabTracker = void 0, this.noWaterHeightmapGenerator = void 0, this.heightmapPerturb = void 0, this.waterBodyGenerator = void 0, this.needOutsideWaterDist = 15, this.mostRecentlyAccessedChunkColumnPos = [0, 0], this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = void 0, this.chunkFiller = void 0, this.surfaceGenerator = void 0, this.terrainParts = void 0, this.nativeColumnTerrain = void 0, this.nativePlacementLive = void 0, this.nativeChunks = void 0, this.cactusIds = void 0, !Xd) {
              const mm = Dm ? 1750 : 125;
              Xd = new hm.e("chunk columns", mm, 4e4)
            }
            this.chunkColumnInfos = Xd.partition(), this.cactusIds = new Set([Hm.Cactus.id, Hm["Fat Cactus"].id]), this.caveGenerator = new Nm(xm, mm, Hm, null !== (Rm = null === Pm || void 0 === Pm ? void 0 : Pm.NH.pH) && void 0 !== Rm ? Rm : "Lava");
            const cm = new cH(Hm, xm, mm, null !== (lm = null === Pm || void 0 === Pm ? void 0 : Pm.gH) && void 0 !== lm ? lm : [...qH, ...null !== (Im = null === Lm || void 0 === Lm ? void 0 : Lm.wH) && void 0 !== Im ? Im : []]),
              Xm = {
                Bb: mm,
                blockMetadata: Hm,
                worldGenerator: this,
                seed: xm,
                biomeOpts: {
                  oreGenerator: cm
                }
              },
              tm = null !== (sm = null === Pm || void 0 === Pm ? void 0 : Pm.JH) && void 0 !== sm ? sm : null,
              jm = null !== (pm = null === Lm || void 0 === Lm ? void 0 : Lm.buildBiomes) && void 0 !== pm ? pm : null,
              Zm = null !== tm ? (0, UH.c)(tm, Xm) : null !== jm ? this.buildTerrainBiomes(jm, Xm) : (0, UH.g)(Xm);
            this.biomeSelector = new UH.b(this, cm, xm, mm, Hm, Zm), this.treeGenerator = new VU(this, this.biomeSelector, mm, xm, Hm), this.fixedPointPrefabTracker = new mH.d(Bm, mm), this.prefabGenerator = new oU({
              seed: xm,
              Bb: mm,
              blockMetadata: Hm,
              itemMetadata: Um,
              typeSettings: {
                [Am.j.SURFACE]: {
                  densitySettings: {
                    [Am.i.MEDIUM]: {
                      minDistanceBetweenPrefabs: 100
                    },
                    [Am.i.HIGH]: {
                      minDistanceBetweenPrefabs: 50
                    },
                    [Am.i.VERY_HIGH]: {
                      minDistanceBetweenPrefabs: 25
                    }
                  }
                },
                [Am.j.UNDERGROUND]: {
                  densitySettings: {
                    [Am.i.MEDIUM]: {
                      minDistanceBetweenPrefabs: 80
                    },
                    [Am.i.HIGH]: null,
                    [Am.i.VERY_HIGH]: null
                  }
                }
              },
              prefabSize: this.prefabSize
            }), this.noWaterHeightmapGenerator = new fU.g((0, fU.k)(xm)), this.heightmapPerturb = new dm.i([{
              amplitude: 1,
              frequency: 1 / 14
            }, {
              amplitude: 5,
              frequency: 1 / 65
            }, {
              amplitude: 20,
              frequency: .004
            }], `${xm}HeightmapPerturb`);
            let Cm = 0;
            for (const {
                amplitude: dm
              }
              of this.heightmapPerturb.customOctaves) Cm += dm;
            this.waterBodyGenerator = new EH(this.biomeSelector, this.noWaterHeightmapGenerator, xm, mm, Cm, this.needOutsideWaterDist, Dm, null === (Mm = null === Pm || void 0 === Pm ? void 0 : Pm.IH) || void 0 === Mm || Mm), this.caveDecorationGenerator = new pH(Hm, mm, xm, null !== (Km = null === Pm || void 0 === Pm ? void 0 : Pm.NH.KH) && void 0 !== Km ? Km : null), this.surfaceGenerator = new XH(mm, this.biomeSelector, xm, Hm), this.chunkFiller = new OU(mm, this.biomeSelector, this.treeGenerator, this.prefabGenerator, Hm, cm, xm, am), this.terrainParts = {
              Bb: mm,
              biomeSelector: this.biomeSelector,
              caveGenerator: this.caveGenerator,
              fixedPointPrefabTracker: this.fixedPointPrefabTracker,
              closestBiomesForChunk: (mm, Hm) => this.getClosestBiomesForChunk(mm, Hm),
              heightmapGenerator: (mm, Hm, Um) => new fU.d(mm, Hm, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator, Um),
              caveFreeCentre: (Hm, Um) => (0, vd.c)(Hm, Um, mm, this.YH)
            };
            const nm = (0, bm.bb)((() => Ad(this)), this.caveGenerator.nativeCaves, (() => TH(this)), (() => iH(this)));
            this.nativeColumnTerrain = null === nm ? null : new Ud(nm, this.terrainParts), this.nativePlacementLive = null !== (Qm = null === nm || void 0 === nm || null === (qm = nm.placement) || void 0 === qm ? void 0 : qm.live) && void 0 !== Qm ? Qm : null, this.chunkFiller.nativeFill = function(mm, Hm, Um) {
              const dm = (0, bm.eb)(),
                xm = null === dm || void 0 === dm ? void 0 : dm.fill;
              if (!bm.x || void 0 === xm) return null;
              const Am = mm();
              return null === Am ? null : new pd(dm, xm, Am, Hm, Um)
            }((() => function(mm) {
              const {
                biomeSelector: Hm,
                chunkFiller: Um,
                caveGenerator: dm
              } = mm;
              if (mm.Bb !== tH || !CH(Um, OU, ["fillChunk", "fillBaseJs", "addSurfaceBlocks"]) || Um.Bb !== tH || Um.biomeSelector !== Hm || !CH(Hm, UH.b, ["getBiomeFromId"]) || !CH(Um.oreGenerator, cH, ["addOresToChunk"]) || Um.oreGenerator.Bb !== tH) return null;
              const xm = [];
              for (const am of Hm.JH) {
                const mm = Nd(null === am || void 0 === am ? void 0 : am.biome);
                if (null === mm) return null;
                if (am.biome.strataDepth > 0 && !("wasteland" in mm)) return null;
                xm.push(mm)
              }
              const {
                numCaveTypes: Am,
                caveTypeToBlockId: Dm,
                caveTypePrioritization: Bm
              } = dm.caveMetadataForChunkCache;
              if (16 !== Am || !Array.isArray(Dm) || !Array.isArray(Bm)) return null;
              const Pm = [];
              for (const am of Bm) {
                if (!Number.isInteger(am) || am < 0 || am >= 16) return null;
                Pm.push(am)
              }
              const Lm = [];
              for (let am = 0; am < 16; am++) {
                const mm = Dm[am];
                if ("number" === typeof mm) Lm.push({
                  block: ZH(mm)
                });
                else if (Pm.includes(am)) {
                  const Hm = GH(mm);
                  if (null === Hm) return null;
                  Lm.push({
                    EB: Hm.spec,
                    values: Hm.values.map(ZH)
                  })
                } else Lm.push({
                  block: 0
                })
              }
              const {
                bedrockId: Fm,
                dirtId: hm,
                grassBlockId: bm
              } = Um;
              return {
                spec: {
                  JH: xm,
                  NH: Lm,
                  priority: Pm,
                  bedrock: ZH(Fm),
                  dirt: ZH(hm),
                  grass: ZH(bm),
                  overlays: Pd(Um)
                },
                caveTypeToBlockIds: Dm,
                caveTypePrioritization: Bm
              }
            }(this)), this.prefabGenerator, this.terrainParts.caveFreeCentre), this.nativeChunks = function(mm, Hm, Um, dm) {
              var xm, Am;
              const Dm = null === (xm = (0, bm.eb)()) || void 0 === xm ? void 0 : xm.chunk,
                Bm = null !== (Am = null === mm || void 0 === mm ? void 0 : mm.placement) && void 0 !== Am ? Am : null;
              return void 0 !== Dm && null !== mm && mm.hasSurface && null !== Bm && (Bm.stages & bm.E) === bm.E && null !== Hm && Hm.isWhole ? new cd(Dm, mm, Hm, Um, Bm.live, dm) : null
            }(nm, this.chunkFiller.nativeFill, this.terrainParts, this.prefabGenerator)
          }
          setCaveFreeStarts(mm) {
            this.YH = mm, this.mostRecentlyAccessedChunkColumn = null, this.chunkColumnInfos = Xd.partition()
          }
          getChunk(mm, Hm, Um, dm) {
            try {
              var xm;
              const {
                blocks: Am,
                specialBlocks: Dm
              } = null !== (xm = this.nativeChunk(Hm, Um, dm)) && void 0 !== xm ? xm : {
                blocks: mm.data,
                ...this.getChunkInternal(mm, Hm, Um, dm)
              };
              return {
                hash: this.hashChunkContents(Am, JSON.stringify(Dm)),
                specialBlocks: Dm
              }
            } catch (Am) {
              return console.log(Am.stack), void console.error(Am.stack)
            }
          }
          getDistToLakeEdge(mm, Hm, Um) {
            return this.waterBodyGenerator.getDistToScatteredLakeEdge(mm, Hm, Um)
          }
          getOresForChunkColumn(mm, Hm) {
            const Um = this.Bb,
              dm = Math.floor(mm / Um) * Um,
              xm = Math.floor(Hm / Um) * Um,
              Am = Math.floor(Um / 2);
            return this.getClosestBiomesForChunk(dm, xm).getOrGenerate(dm + Am, xm + Am)[0].biome.oreGenerator.getOreBlocksForChunk(dm, xm)
          }
          getGroundColumn(mm, Hm) {
            const Um = Math.floor(mm / this.Bb) * this.Bb,
              dm = Math.floor(Hm / this.Bb) * this.Bb,
              {
                heightmapVals: xm,
                caveHeightmapVals: Dm,
                treesForChunk: Bm,
                chunkPrefabs: Pm,
                surface: Lm
              } = this.getInfoForChunkColumn(Um, dm),
              Fm = xm.get(mm, Hm, Am.e.GroundHeight);
            return {
              lH: Fm,
              hasWater: xm.get(mm, Hm, Am.e.WaterHeight) > Fm,
              hasCaveOpening: Nm.isInCave(mm, Fm, Hm, Dm),
              isOccupied: Bm.some((Um => {
                let {
                  treeX: dm,
                  treeZ: xm
                } = Um;
                return dm === mm && xm === Hm
              })) || Pm.some((Um => {
                let {
                  worldBox: dm
                } = Um;
                return dm.minX <= mm && mm <= dm.maxX && dm.minZ <= Hm && Hm <= dm.maxZ && dm.RH > Fm
              })) || XH.hasFloraAt(Lm, mm - Um, Hm - dm, this.cactusIds)
            }
          }
          buildTerrainBiomes(mm, Hm) {
            const Um = mm({
              ...Hm,
              biomeAt: (mm, Hm) => this.biomeSelector.getBiome(mm, Hm).biome
            });
            if (0 === Um.length) throw new Error("A world-gen terrain must build at least one biome");
            const dm = new Map;
            for (const {
                biome: Am
              }
              of Um) {
              var xm;
              if ((null !== (xm = dm.get(Am.key)) && void 0 !== xm ? xm : Am) !== Am) throw new Error(`A world-gen terrain built two biomes keyed "${Am.key}"`);
              dm.set(Am.key, Am)
            }
            return [...Um]
          }
          getPrefabLootChests(mm, Hm, Um, dm, xm) {
            const Am = new Map;
            for (const Pm of this.prefabGenerator.getLootPrefabCentres(mm, Hm, Um, dm, this.biomeSelector)) {
              var Dm;
              if (void 0 !== xm && Pm.prefab.name !== xm) continue;
              const mm = `${Math.floor(Pm.x/this.Bb)}|${Math.floor(Pm.z/this.Bb)}`,
                Hm = null !== (Dm = Am.get(mm)) && void 0 !== Dm ? Dm : [];
              Hm.push(Pm), Am.set(mm, Hm)
            }
            const Bm = [];
            for (const Pm of Am.values()) {
              const mm = Math.floor(Pm[0].x / this.Bb) * this.Bb,
                Hm = Math.floor(Pm[0].z / this.Bb) * this.Bb,
                {
                  mainBiomes: Um,
                  nearestFixedPrefabInfoForChunk: dm,
                  heightmapVals: xm,
                  caveHeightmapVals: Am
                } = this.getColumnTerrain(mm, Hm),
                Dm = this.prefabGenerator.getPrefabsForChunk(mm, Hm, xm, Um, Am, dm, this.biomeSelector);
              for (const Lm of Dm) {
                if (!Pm.some((mm => mm.x === Lm.centreX && mm.z === Lm.centreZ && mm.prefab === Lm.prefab))) continue;
                const mm = null !== Lm.prefab.undergroundYInterval;
                for (const {
                    x: Hm,
                    y: Um,
                    z: dm
                  }
                  of Lm.chestLocationToQuality.entries()) Bm.push({
                  x: Hm,
                  y: Um,
                  z: dm,
                  underground: mm,
                  FH: Lm.prefab.name
                })
              }
            }
            return Bm
          }
          nativeChunk(mm, Hm, Um) {
            return null === this.nativeChunks || void 0 !== this.chunkColumnInfos.get(mm, Um) ? null : this.nativeChunks.make(mm, Hm, Um)
          }
          getChunkInternal(mm, Hm, Um, dm) {
            return this.chunkFiller.fillChunk(mm, Hm, Um, dm, this.getInfoForChunkColumn(Hm, dm))
          }
          getInfoForChunkColumn(mm, Hm) {
            var Um, dm, xm;
            if (this.mostRecentlyAccessedChunkColumn && this.mostRecentlyAccessedChunkColumnPos[0] === mm && this.mostRecentlyAccessedChunkColumnPos[1] === Hm) return this.mostRecentlyAccessedChunkColumn;
            const Am = this.chunkColumnInfos.get(mm, Hm);
            if (Am) return this.mostRecentlyAccessedChunkColumnPos[0] = mm, this.mostRecentlyAccessedChunkColumnPos[1] = Hm, this.mostRecentlyAccessedChunkColumn = Am, Am;
            const Dm = this.getColumnTerrain(mm, Hm),
              {
                mainBiomes: Bm,
                nearestFixedPrefabInfoForChunk: Pm,
                fixedPointPrefabsForChunk: Lm,
                heightmapVals: Fm,
                caveHeightmapVals: hm,
                native: bm
              } = Dm,
              am = null !== bm && void 0 !== bm && bm.prefabs && null !== this.nativePlacementLive ? Md(bm.prefabs, this.nativePlacementLive, this.prefabGenerator) : null,
              km = null !== am && void 0 !== am ? am : this.prefabGenerator.getPrefabsForChunk(mm, Hm, Fm, Bm, hm, Pm, this.biomeSelector),
              Rm = null !== bm && void 0 !== bm && bm.trees ? function(mm) {
                const Hm = [];
                for (let Um = 0; Um + qd <= mm.length; Um += qd) Hm.push({
                  treeX: mm[Um],
                  treeZ: mm[Um + 1],
                  trunkBase: mm[Um + 2],
                  height: mm[Um + 3],
                  vineDir: mm[Um + 4],
                  treeType: mm[Um + 5]
                });
                return Hm
              }(bm.trees) : this.treeGenerator.getTreesForChunk(mm, Hm, Fm, Bm, hm, km, Pm);
            let lm = null !== (Um = null === bm || void 0 === bm ? void 0 : bm.gH) && void 0 !== Um ? Um : null;
            if (null === lm) {
              lm = Bm.biome(mm + Math.floor(this.Bb / 2), Hm + Math.floor(this.Bb / 2)).oreGenerator.getOreBlocksForChunk(mm, Hm)
            }
            const Im = null !== (dm = null === bm || void 0 === bm ? void 0 : bm.KH) && void 0 !== dm ? dm : this.caveDecorationGenerator.getDecorationsForChunkColumn(mm, Hm, Fm, hm),
              Nm = Dm.biomeInfos(),
              sm = null !== (xm = null === bm || void 0 === bm ? void 0 : bm.surface) && void 0 !== xm ? xm : this.surfaceGenerator.getInfoForChunkColumn(mm, Hm, Fm, hm, Nm, Pm),
              pm = {
                biomeInfos: Nm,
                heightmapVals: Fm.viewJustInnerChunk(),
                caveHeightmapVals: hm.viewJustInnerChunk(),
                treesForChunk: Rm,
                chunkPrefabs: km,
                chunkOres: lm,
                fixedPointPrefabsForChunk: Lm,
                caveDecorations: Im,
                surface: sm
              };
            return this.mostRecentlyAccessedChunkColumnPos[0] = mm, this.mostRecentlyAccessedChunkColumnPos[1] = Hm, this.mostRecentlyAccessedChunkColumn = pm, this.chunkColumnInfos.set(mm, Hm, pm), pm
          }
          getColumnTerrain(mm, Hm) {
            var Um, xm;
            return null !== (Um = null === (xm = this.nativeColumnTerrain) || void 0 === xm ? void 0 : xm.make(mm, Hm)) && void 0 !== Um ? Um : function(mm, Hm, Um) {
              const xm = mm.closestBiomesForChunk(Hm, Um),
                {
                  nearestFixedPrefabInfoForChunk: Dm,
                  fixedPointPrefabsForChunk: Bm
                } = mm.fixedPointPrefabTracker.getFixedPointPrefabInfoForChunk(Hm, Um),
                Pm = mm.heightmapGenerator(xm, Dm, mm.caveFreeCentre(Hm, Um)),
                Lm = dm.q.create(mm.Bb, [Hm, Um], Am.e.NumFields, Pm),
                Fm = mm.caveGenerator.getCaveHeightmapVals(Hm, Um, Lm),
                hm = new GU(xm);
              return {
                mainBiomes: hm,
                nearestFixedPrefabInfoForChunk: Dm,
                fixedPointPrefabsForChunk: Bm,
                heightmapVals: Lm,
                caveHeightmapVals: Fm,
                biomeInfos: () => mm.biomeSelector.getBiomeInfoForChunkFill(Hm, Um, hm),
                native: null
              }
            }(this.terrainParts, mm, Hm)
          }
          getClosestBiomesForChunk(mm, Hm) {
            return dm.u.create(this.Bb, [mm, Hm], this.biomeSelector)
          }
        }
      },
      66942: (mm, Hm, Um) => {
        Um.d(Hm, {
          c: () => Dm,
          d: () => Bm
        });
        const dm = 50,
          xm = {
            x: 0,
            z: 0
          };

        function Am(mm) {
          return 1e3 * Math.round((mm - 300) / 1e3) + 300
        }

        function Dm(mm, Hm, Um, dm) {
          const Dm = mm + Um / 2,
            Bm = Hm + Um / 2,
            Pm = Math.max(Math.abs(Dm), Math.abs(Bm));
          if (null === dm) {
            if (Pm < 5e3) return xm;
            const mm = Am(Dm),
              Hm = Am(Bm);
            return Math.max(Math.abs(mm), Math.abs(Hm)) > 1e4 ? {
              x: mm,
              z: Hm
            } : null
          }
          let Lm = xm,
            Fm = Pm;
          for (const xm of dm) {
            const mm = Math.max(Math.abs(xm.x - Dm), Math.abs(xm.z - Bm));
            mm < Fm && (Lm = xm, Fm = mm)
          }
          return Lm
        }

        function Bm(mm, Hm, Um) {
          return null !== mm && Math.abs(Hm - mm.x) < dm && Math.abs(Um - mm.z) < dm
        }
      },
      66831: (mm, Hm, Um) => {
        Um.d(Hm, {
          d: () => Am,
          e: () => Dm,
          g: () => Bm
        });
        var dm = Um(66833),
          xm = Um(66842);

        function Am(mm) {
          return "number" === typeof mm ? mm : null
        }

        function Dm(mm) {
          if (!(mm instanceof xm.i) || mm.getOctaves !== xm.i.prototype.getOctaves) return null;
          const Hm = [],
            Um = [],
            dm = [],
            Dm = mm.customOctaves;
          for (let xm = 0; xm < Dm.length; xm++) {
            const Bm = Am(Dm[xm].amplitude),
              Pm = Am(Dm[xm].frequency);
            if (null === Bm || null === Pm) return null;
            Hm.push(`${mm.seed}${xm}`), Um.push(Bm), dm.push(Pm)
          }
          return {
            seeds: Hm,
            amplitudes: Um,
            frequencies: dm
          }
        }

        function Bm(mm) {
          if (mm.constructor !== dm.c || mm.useJitteredGrid || null !== mm.variableDensitySettings || !mm.useKthClosestPoint || "string" !== typeof mm.seed) return null;
          const Hm = Am(mm.gridSize - (mm.customCellGap || mm.minDist)),
            Um = Am(mm.gridSize),
            xm = Am(mm.minDist);
          return null === Hm || null === Um || null === xm ? null : {
            seed: mm.seed,
            gridSize: Um,
            minDistance: xm,
            shapeSize: Hm
          }
        }
      },
      66824: (mm, Hm, Um) => {
        Um.d(Hm, {
          c: () => Dm,
          e: () => Lm,
          g: () => hm,
          j: () => bm,
          l: () => am
        });
        var dm = Um(66831);
        const xm = ["dustFlats", "scorchedMesa", "shatteredHighlands", "ruinFields", "saltFlats", "survivorGrove"],
          Am = ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange Baked Clay", "Brown Baked Clay", "Red Baked Clay", "Yellow Baked Clay", "Light Gray Baked Clay", "White Baked Clay", "Copper Ore", "Gold Ore", "Coal Ore", "Iron Ore", "Dead Bush", "Dry Fat Cactus", "Bone Block", "Grass", "Tall Grass", "Tall Grass|Top"],
          Dm = ["deadBush", "rock", "rubble", "dryCactus", "bone", "grass", "tallGrass"],
          Bm = 65535;

        function Pm(mm) {
          return Number.isInteger(mm) && mm >= 0 && mm <= Bm
        }

        function Lm(mm) {
          return null !== mm.wastelandTables()
        }

        function Fm(mm) {
          const Hm = [];
          for (const Um of mm) {
            const mm = (0, dm.e)(Um);
            if (null === mm) return null;
            Hm.push(mm)
          }
          return Hm
        }

        function hm(mm, Hm) {
          const Um = xm.indexOf(Hm.look),
            Am = Fm(Hm.heights),
            {
              lowsoilBlockType: Dm,
              strataDepth: Bm
            } = mm,
            Lm = (0, dm.d)(Hm.canyonCut),
            hm = (0, dm.d)(Hm.outcropChance);
          return -1 !== Um && null !== Am && null !== Lm && null !== hm && Pm(Dm) && Pm(Bm) ? {
            look: Um,
            heights: Am,
            canyonCut: Lm,
            outcropChance: hm,
            lowsoil: Dm,
            strataDepth: Bm
          } : null
        }

        function bm(mm) {
          let {
            floraSalt: Hm,
            floraChances: Um,
            outcropChance: xm
          } = mm;
          const Am = Dm.map((mm => {
            var Hm;
            return null !== (Hm = Um[mm]) && void 0 !== Hm ? Hm : 0
          }));
          return [Hm, xm, ...Am].map(dm.d).includes(null) ? null : {
            salt: 0 | Hm,
            chances: Am,
            outcropChance: xm
          }
        }

        function am(mm, Hm) {
          const Um = Fm([mm.globalHeight, mm.canyon, mm.canyonWarp, mm.canyonMask, mm.patch, mm.fine]),
            xm = Am.map((mm => {
              var Um;
              return null === (Um = Hm[mm]) || void 0 === Um ? void 0 : Um.id
            }));
          if (null === (0, dm.d)(mm.salt) || null === Um || !xm.every(Pm)) return null;
          const [Dm, Bm, Lm, hm, bm, am] = Um;
          return {
            salt: 0 | mm.salt,
            globalHeight: Dm,
            canyon: Bm,
            canyonWarp: Lm,
            canyonMask: hm,
            patch: bm,
            fine: am,
            blocks: xm
          }
        }
      },
      66845: (mm, Hm, Um) => {
        Um.d(Hm, {
          A: () => hm,
          E: () => Fm,
          I: () => Bm,
          L: () => Pm,
          O: () => Lm,
          S: () => Am,
          T: () => xm,
          U: () => Dm,
          V: () => tm,
          Y: () => nm,
          _: () => cm,
          b: () => Qm,
          bb: () => Zm,
          d: () => Im,
          eb: () => Km,
          g: () => Rm,
          i: () => sm,
          ib: () => Mm,
          k: () => lm,
          n: () => Nm,
          p: () => am,
          t: () => km,
          v: () => dm,
          x: () => bm
        });
        const dm = 16,
          xm = 1,
          Am = 2,
          Dm = 4,
          Bm = xm | Am | Dm,
          Pm = 8,
          Lm = 16,
          Fm = Pm | Lm,
          hm = !0,
          bm = !0,
          am = 1,
          km = 2,
          Rm = 4,
          lm = 5,
          Im = 6,
          Nm = 8,
          sm = (1 << Nm) - 1;
        let pm = null;

        function Mm(mm, Hm) {
          const Um = pm;
          pm = mm;
          try {
            return Hm()
          } finally {
            pm = Um
          }
        }

        function Km() {
          return pm
        }
        class Qm {
          constructor(mm, Hm) {
            this.backend = mm, this.add = Hm, this.id = 0, this.generation = 0, this.register()
          }
          idNow() {
            return this.generation !== this.backend.generation.value && this.register(), this.id
          }
          register() {
            const mm = this.backend.generation.value;
            this.id = this.add(), this.generation = mm
          }
        }
        class qm {
          constructor(mm, Hm, Um, dm, xm) {
            this.backend = mm, this.registration = void 0, this.registration = new Qm(mm, (() => void 0 === xm ? mm.addOctaves(Hm, Um, dm) : mm.addThreshold(Hm, Um, dm, xm.remaining, xm.low, xm.high)))
          }
          getOctaves(mm, Hm) {
            return this.backend.octaves(this.registration.idNow(), mm, Hm)
          }
        }

        function cm(mm, Hm, Um) {
          const dm = pm;
          if (null === dm) return null;
          const xm = Hm.map(((Hm, Um) => `${mm}${Um}`)),
            Am = Hm.map((mm => {
              let {
                amplitude: Hm
              } = mm;
              return Hm
            })),
            Dm = Hm.map((mm => {
              let {
                frequency: Hm
              } = mm;
              return Hm
            }));
          return new qm(dm, xm, Am, Dm, Um)
        }
        class Xm {
          constructor(mm, Hm) {
            this.backend = mm, this.registration = void 0, this.registration = new Qm(mm, (() => mm.addCaves(Hm)))
          }
          idNow() {
            return this.registration.idNow()
          }
          chunk(mm, Hm, Um) {
            return this.backend.cavesChunk(this.registration.idNow(), mm, Hm, Um)
          }
          column(mm, Hm, Um, dm) {
            return this.backend.cavesColumn(this.registration.idNow(), mm, Hm, Um, dm)
          }
        }

        function tm(mm) {
          return null === pm ? null : new Xm(pm, mm)
        }
        class jm {
          constructor(mm, Hm, Um, dm, xm) {
            this.backend = mm, this.registration = void 0, this.hasSurface = void 0, this.placement = void 0, this.hasSurface = null !== dm, this.placement = xm, this.registration = new Qm(mm, (() => mm.addTerrain(Hm, null === Um ? null : Um.idNow(), dm, null === xm ? null : xm.spec)))
          }
          idNow() {
            return this.registration.idNow()
          }
          chunk(mm, Hm, Um, dm) {
            return this.backend.terrainChunk(this.registration.idNow(), mm, Hm, Um, dm)
          }
          column(mm, Hm, Um, dm, xm, Am) {
            return this.backend.terrainColumn(this.registration.idNow(), mm, Hm, Um, dm, xm, Am)
          }
          surface(mm, Hm, Um) {
            return this.backend.terrainSurface(this.registration.idNow(), mm, Hm, Um)
          }
        }

        function Zm(mm, Hm, Um, dm) {
          const xm = pm;
          if (null === xm) return null;
          const Am = mm();
          return null === Am ? null : new jm(xm, Am, Hm, null === Hm ? null : Um(), null === Hm ? null : dm())
        }
        class Cm {
          constructor(mm, Hm) {
            this.backend = mm, this.registration = void 0, this.registration = new Qm(mm, (() => mm.addLoot(Hm)))
          }
          chest(mm, Hm, Um, dm) {
            return this.backend.lootChest(this.registration.idNow(), mm, Hm, Um, dm)
          }
        }

        function nm(mm) {
          const Hm = pm;
          if (null === Hm) return null;
          const Um = mm();
          return null === Um ? null : new Cm(Hm, Um)
        }
      },
      66842: (mm, Hm, Um) => {
        Um.d(Hm, {
          d: () => gm,
          h: () => Xm,
          i: () => qm,
          m: () => cm,
          o: () => nm,
          q: () => Tm,
          u: () => Cm,
          x: () => Mm,
          A: () => pm,
          E: () => Qm,
          I: () => lm,
          L: () => Km,
          O: () => sm,
          Q: () => Nm
        });
        var dm = Um(66792),
          xm = Um.n(dm);
        const Am = .5 * (Math.sqrt(3) - 1),
          Dm = (3 - Math.sqrt(3)) / 6,
          Bm = 1 / 3,
          Pm = 1 / 6,
          Lm = (Math.sqrt(5) - 1) / 4,
          Fm = (5 - Math.sqrt(5)) / 20,
          hm = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
          bm = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
        const am = class {
          constructor() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
            const Hm = "function" == typeof mm ? mm : function(mm) {
              let Hm = 0,
                Um = 0,
                dm = 0,
                xm = 1;
              const Am = function() {
                let mm = 4022871197;
                return function(Hm) {
                  Hm = Hm.toString();
                  for (let Um = 0; Um < Hm.length; Um++) {
                    mm += Hm.charCodeAt(Um);
                    let dm = .02519603282416938 * mm;
                    mm = dm >>> 0, dm -= mm, dm *= mm, mm = dm >>> 0, dm -= mm, mm += 4294967296 * dm
                  }
                  return 2.3283064365386963e-10 * (mm >>> 0)
                }
              }();
              Hm = Am(" "), Um = Am(" "), dm = Am(" "), Hm -= Am(mm), Hm < 0 && (Hm += 1);
              Um -= Am(mm), Um < 0 && (Um += 1);
              dm -= Am(mm), dm < 0 && (dm += 1);
              return function() {
                const mm = 2091639 * Hm + 2.3283064365386963e-10 * xm;
                return Hm = Um, Um = dm, dm = mm - (xm = 0 | mm)
              }
            }(mm);
            this.p = function(mm) {
              const Hm = new Uint8Array(256);
              for (let Um = 0; Um < 256; Um++) Hm[Um] = Um;
              for (let Um = 0; Um < 255; Um++) {
                const dm = Um + ~~(mm() * (256 - Um)),
                  xm = Hm[Um];
                Hm[Um] = Hm[dm], Hm[dm] = xm
              }
              return Hm
            }(Hm), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
            for (let Um = 0; Um < 512; Um++) this.perm[Um] = this.p[255 & Um], this.permMod12[Um] = this.perm[Um] % 12
          }
          noise2D(mm, Hm) {
            const Um = this.permMod12,
              dm = this.perm;
            let xm = 0,
              Bm = 0,
              Pm = 0;
            const Lm = (mm + Hm) * Am,
              Fm = Math.floor(mm + Lm),
              bm = Math.floor(Hm + Lm),
              am = (Fm + bm) * Dm,
              km = mm - (Fm - am),
              Rm = Hm - (bm - am);
            let lm, Im;
            km > Rm ? (lm = 1, Im = 0) : (lm = 0, Im = 1);
            const Nm = km - lm + Dm,
              sm = Rm - Im + Dm,
              pm = km - 1 + 2 * Dm,
              Mm = Rm - 1 + 2 * Dm,
              Km = 255 & Fm,
              Qm = 255 & bm;
            let qm = .5 - km * km - Rm * Rm;
            if (qm >= 0) {
              const mm = 3 * Um[Km + dm[Qm]];
              qm *= qm, xm = qm * qm * (hm[mm] * km + hm[mm + 1] * Rm)
            }
            let cm = .5 - Nm * Nm - sm * sm;
            if (cm >= 0) {
              const mm = 3 * Um[Km + lm + dm[Qm + Im]];
              cm *= cm, Bm = cm * cm * (hm[mm] * Nm + hm[mm + 1] * sm)
            }
            let Xm = .5 - pm * pm - Mm * Mm;
            if (Xm >= 0) {
              const mm = 3 * Um[Km + 1 + dm[Qm + 1]];
              Xm *= Xm, Pm = Xm * Xm * (hm[mm] * pm + hm[mm + 1] * Mm)
            }
            return 70 * (xm + Bm + Pm)
          }
          noise3D(mm, Hm, Um) {
            const dm = this.permMod12,
              xm = this.perm;
            let Am, Dm, Lm, Fm;
            const bm = (mm + Hm + Um) * Bm,
              am = Math.floor(mm + bm),
              km = Math.floor(Hm + bm),
              Rm = Math.floor(Um + bm),
              lm = (am + km + Rm) * Pm,
              Im = mm - (am - lm),
              Nm = Hm - (km - lm),
              sm = Um - (Rm - lm);
            let pm, Mm, Km, Qm, qm, cm;
            Im >= Nm ? Nm >= sm ? (pm = 1, Mm = 0, Km = 0, Qm = 1, qm = 1, cm = 0) : Im >= sm ? (pm = 1, Mm = 0, Km = 0, Qm = 1, qm = 0, cm = 1) : (pm = 0, Mm = 0, Km = 1, Qm = 1, qm = 0, cm = 1) : Nm < sm ? (pm = 0, Mm = 0, Km = 1, Qm = 0, qm = 1, cm = 1) : Im < sm ? (pm = 0, Mm = 1, Km = 0, Qm = 0, qm = 1, cm = 1) : (pm = 0, Mm = 1, Km = 0, Qm = 1, qm = 1, cm = 0);
            const Xm = Im - pm + Pm,
              tm = Nm - Mm + Pm,
              jm = sm - Km + Pm,
              Zm = Im - Qm + 2 * Pm,
              Cm = Nm - qm + 2 * Pm,
              nm = sm - cm + 2 * Pm,
              om = Im - 1 + .5,
              zm = Nm - 1 + .5,
              Jm = sm - 1 + .5,
              um = 255 & am,
              Tm = 255 & km,
              em = 255 & Rm;
            let Sm = .6 - Im * Im - Nm * Nm - sm * sm;
            if (Sm < 0) Am = 0;
            else {
              const mm = 3 * dm[um + xm[Tm + xm[em]]];
              Sm *= Sm, Am = Sm * Sm * (hm[mm] * Im + hm[mm + 1] * Nm + hm[mm + 2] * sm)
            }
            let rm = .6 - Xm * Xm - tm * tm - jm * jm;
            if (rm < 0) Dm = 0;
            else {
              const mm = 3 * dm[um + pm + xm[Tm + Mm + xm[em + Km]]];
              rm *= rm, Dm = rm * rm * (hm[mm] * Xm + hm[mm + 1] * tm + hm[mm + 2] * jm)
            }
            let gm = .6 - Zm * Zm - Cm * Cm - nm * nm;
            if (gm < 0) Lm = 0;
            else {
              const mm = 3 * dm[um + Qm + xm[Tm + qm + xm[em + cm]]];
              gm *= gm, Lm = gm * gm * (hm[mm] * Zm + hm[mm + 1] * Cm + hm[mm + 2] * nm)
            }
            let ym = .6 - om * om - zm * zm - Jm * Jm;
            if (ym < 0) Fm = 0;
            else {
              const mm = 3 * dm[um + 1 + xm[Tm + 1 + xm[em + 1]]];
              ym *= ym, Fm = ym * ym * (hm[mm] * om + hm[mm + 1] * zm + hm[mm + 2] * Jm)
            }
            return 32 * (Am + Dm + Lm + Fm)
          }
          noise4D(mm, Hm, Um, dm) {
            const xm = this.perm;
            let Am, Dm, Bm, Pm, hm;
            const am = (mm + Hm + Um + dm) * Lm,
              km = Math.floor(mm + am),
              Rm = Math.floor(Hm + am),
              lm = Math.floor(Um + am),
              Im = Math.floor(dm + am),
              Nm = (km + Rm + lm + Im) * Fm,
              sm = mm - (km - Nm),
              pm = Hm - (Rm - Nm),
              Mm = Um - (lm - Nm),
              Km = dm - (Im - Nm);
            let Qm = 0,
              qm = 0,
              cm = 0,
              Xm = 0;
            sm > pm ? Qm++ : qm++, sm > Mm ? Qm++ : cm++, sm > Km ? Qm++ : Xm++, pm > Mm ? qm++ : cm++, pm > Km ? qm++ : Xm++, Mm > Km ? cm++ : Xm++;
            const tm = Qm >= 3 ? 1 : 0,
              jm = qm >= 3 ? 1 : 0,
              Zm = cm >= 3 ? 1 : 0,
              Cm = Xm >= 3 ? 1 : 0,
              nm = Qm >= 2 ? 1 : 0,
              om = qm >= 2 ? 1 : 0,
              zm = cm >= 2 ? 1 : 0,
              Jm = Xm >= 2 ? 1 : 0,
              um = Qm >= 1 ? 1 : 0,
              Tm = qm >= 1 ? 1 : 0,
              em = cm >= 1 ? 1 : 0,
              Sm = Xm >= 1 ? 1 : 0,
              rm = sm - tm + Fm,
              gm = pm - jm + Fm,
              ym = Mm - Zm + Fm,
              Em = Km - Cm + Fm,
              Vm = sm - nm + 2 * Fm,
              Wm = pm - om + 2 * Fm,
              Om = Mm - zm + 2 * Fm,
              fm = Km - Jm + 2 * Fm,
              Gm = sm - um + 3 * Fm,
              wm = pm - Tm + 3 * Fm,
              Ym = Mm - em + 3 * Fm,
              im = Km - Sm + 3 * Fm,
              mH = sm - 1 + 4 * Fm,
              HH = pm - 1 + 4 * Fm,
              UH = Mm - 1 + 4 * Fm,
              dH = Km - 1 + 4 * Fm,
              xH = 255 & km,
              AH = 255 & Rm,
              DH = 255 & lm,
              BH = 255 & Im;
            let PH = .6 - sm * sm - pm * pm - Mm * Mm - Km * Km;
            if (PH < 0) Am = 0;
            else {
              const mm = xm[xH + xm[AH + xm[DH + xm[BH]]]] % 32 * 4;
              PH *= PH, Am = PH * PH * (bm[mm] * sm + bm[mm + 1] * pm + bm[mm + 2] * Mm + bm[mm + 3] * Km)
            }
            let LH = .6 - rm * rm - gm * gm - ym * ym - Em * Em;
            if (LH < 0) Dm = 0;
            else {
              const mm = xm[xH + tm + xm[AH + jm + xm[DH + Zm + xm[BH + Cm]]]] % 32 * 4;
              LH *= LH, Dm = LH * LH * (bm[mm] * rm + bm[mm + 1] * gm + bm[mm + 2] * ym + bm[mm + 3] * Em)
            }
            let FH = .6 - Vm * Vm - Wm * Wm - Om * Om - fm * fm;
            if (FH < 0) Bm = 0;
            else {
              const mm = xm[xH + nm + xm[AH + om + xm[DH + zm + xm[BH + Jm]]]] % 32 * 4;
              FH *= FH, Bm = FH * FH * (bm[mm] * Vm + bm[mm + 1] * Wm + bm[mm + 2] * Om + bm[mm + 3] * fm)
            }
            let hH = .6 - Gm * Gm - wm * wm - Ym * Ym - im * im;
            if (hH < 0) Pm = 0;
            else {
              const mm = xm[xH + um + xm[AH + Tm + xm[DH + em + xm[BH + Sm]]]] % 32 * 4;
              hH *= hH, Pm = hH * hH * (bm[mm] * Gm + bm[mm + 1] * wm + bm[mm + 2] * Ym + bm[mm + 3] * im)
            }
            let bH = .6 - mH * mH - HH * HH - UH * UH - dH * dH;
            if (bH < 0) hm = 0;
            else {
              const mm = xm[xH + 1 + xm[AH + 1 + xm[DH + 1 + xm[BH + 1]]]] % 32 * 4;
              bH *= bH, hm = bH * bH * (bm[mm] * mH + bm[mm + 1] * HH + bm[mm + 2] * UH + bm[mm + 3] * dH)
            }
            return 27 * (Am + Dm + Bm + Pm + hm)
          }
        };
        var km = Um(66817),
          Rm = Um(66845);

        function lm(mm, Hm, Um) {
          return Math.abs(mm[0] - Hm) + Math.abs(mm[1] - Um)
        }

        function Im(mm, Hm) {
          const Um = mm[0] - Hm[0],
            dm = mm[1] - Hm[1];
          return Um * Um + dm * dm
        }

        function Nm(mm, Hm, Um) {
          const dm = mm[0] - Hm,
            xm = mm[1] - Um;
          return dm * dm + xm * xm
        }

        function sm(mm, Hm, Um) {
          const dm = mm[0] - Hm,
            xm = mm[1] - Um;
          return Math.sqrt(dm * dm + xm * xm)
        }

        function pm(mm, Hm, Um) {
          const dm = Im(Hm, Um),
            xm = ((mm[0] - Hm[0]) * (Um[0] - Hm[0]) + (mm[1] - Hm[1]) * (Um[1] - Hm[1])) / dm;
          let Am, Dm, Bm;
          return xm < 0 ? (Am = Hm[0], Dm = Hm[1], Bm = 0) : xm > 1 ? (Am = Um[0], Dm = Um[1], Bm = 1) : (Am = Hm[0] + xm * (Um[0] - Hm[0]), Dm = Hm[1] + xm * (Um[1] - Hm[1]), Bm = xm), {
            EB: sm(mm, Am, Dm),
            fracAlong: Bm,
            lineSegmentLength: Math.sqrt(dm)
          }
        }

        function Mm(mm, Hm, Um) {
          const dm = Im(Hm, Um),
            xm = ((mm[0] - Hm[0]) * (Um[0] - Hm[0]) + (mm[1] - Hm[1]) * (Um[1] - Hm[1])) / dm;
          return sm(mm, Hm[0] + xm * (Um[0] - Hm[0]), Hm[1] + xm * (Um[1] - Hm[1]))
        }

        function Km(mm) {
          if (Math.abs(mm[0]) < 1e-4) mm[0] = 0, mm[1] = 1;
          else {
            const Hm = Math.sqrt(mm[0] * mm[0] + mm[1] * mm[1]);
            mm[0] = mm[0] / Hm, mm[1] = mm[1] / Hm
          }
        }

        function Qm(mm) {
          let Hm = 0;
          for (const {
              amplitude: Um
            }
            of mm.customOctaves) Hm += Um;
          return Hm
        }
        class qm {
          constructor(mm, Hm) {
            if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== Hm, "Seed must be defined"), this.customOctaves = mm, this.seed = Hm, this.native = (0, Rm._)(Hm, mm), null === this.native)
              for (let Um = 0; Um < mm.length; Um++) this._simplexes.push(new am(`${Hm}${Um}`))
          }
          maxMagnitude() {
            let mm = 1;
            for (const {
                amplitude: Hm
              }
              of this.customOctaves) mm += Math.abs(Hm);
            return mm
          }
          getOctaves(mm, Hm) {
            if (null !== this.native) return this.native.getOctaves(mm, Hm);
            let Um = 0;
            for (let dm = 0; dm < this.customOctaves.length; dm++) {
              const {
                amplitude: xm,
                frequency: Am
              } = this.customOctaves[dm];
              Um += this._simplexes[dm].noise2D(mm * Am, Hm * Am) * xm
            }
            return Um
          }
        }
        class cm {
          constructor(mm, Hm, Um) {
            this.customOctaves = void 0, this._simplexes = [], this.remainingAmplitudes = void 0, this.threshold = void 0, this.native = void 0, console.assert(void 0 !== Um, "Seed must be defined"), this.customOctaves = mm, this.threshold = Hm, this.remainingAmplitudes = new Array(mm.length);
            let dm = 0;
            for (let xm = this.remainingAmplitudes.length - 1; xm >= 0; xm--) dm += this.customOctaves[xm].amplitude, this.remainingAmplitudes[xm] = dm;
            if (this.native = (0, Rm._)(Um, mm, {
                remaining: this.remainingAmplitudes,
                low: Hm.low,
                high: Hm.high
              }), null === this.native)
              for (let xm = 0; xm < mm.length; xm++) this._simplexes.push(new am(`${Um}${xm}`))
          }
          getOctaves(mm, Hm) {
            if (null !== this.native) return this.native.getOctaves(mm, Hm);
            let Um = 0;
            for (let dm = 0; dm < this.customOctaves.length; dm++) {
              if (Um - this.remainingAmplitudes[dm] > this.threshold.high || Um + this.remainingAmplitudes[dm] < this.threshold.low) return km.d;
              const {
                amplitude: xm,
                frequency: Am
              } = this.customOctaves[dm];
              Um += this._simplexes[dm].noise2D(mm * Am, Hm * Am) * xm
            }
            return Um
          }
        }
        class Xm {
          constructor(mm, Hm) {
            let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Int16Array(mm * mm);
            this.chunkBottomLeft = Hm, this.array = void 0, this.array = xm()(Um, [mm, mm])
          }
          set(mm, Hm, Um) {
            this.array.set(mm - this.chunkBottomLeft[0], Hm - this.chunkBottomLeft[1], Um)
          }
          get(mm, Hm) {
            return this.array.get(mm - this.chunkBottomLeft[0], Hm - this.chunkBottomLeft[1])
          }
          int16DataAt(mm, Hm) {
            return this.chunkBottomLeft[0] === mm && this.chunkBottomLeft[1] === Hm ? this.array.data : null
          }
        }
        class tm {
          constructor(mm, Hm, Um, dm) {
            let Am = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Int16Array(mm * mm * Um * dm);
            if (this.chunkBottomLeft = Hm, this.chunkTopRight = void 0, this.array = void 0, Am.length !== mm * mm * Um * dm) throw new Error(`Int16FourDArray data holds ${Am.length} values, not ${mm*mm*Um*dm}`);
            this.chunkTopRight = [this.chunkBottomLeft[0] + mm - 1, this.chunkBottomLeft[1] + mm - 1], this.array = xm()(Am, [mm, mm, Um, dm])
          }
          isInBounds(mm, Hm) {
            return mm >= this.chunkBottomLeft[0] && mm <= this.chunkTopRight[0] && Hm >= this.chunkBottomLeft[1] && Hm <= this.chunkTopRight[1]
          }
          set(mm, Hm, Um, dm, xm) {
            this.array.set(mm - this.chunkBottomLeft[0], Hm - this.chunkBottomLeft[1], Um, dm, xm)
          }
          get(mm, Hm, Um, dm) {
            return this.array.get(mm - this.chunkBottomLeft[0], Hm - this.chunkBottomLeft[1], Um, dm)
          }
          int16DataAt(mm, Hm) {
            return this.chunkBottomLeft[0] === mm && this.chunkBottomLeft[1] === Hm ? this.array.data : null
          }
          fill(mm) {
            for (let Hm = 0; Hm < this.array.shape[0]; Hm++)
              for (let Um = 0; Um < this.array.shape[1]; Um++)
                for (let dm = 0; dm < this.array.shape[2]; dm++)
                  for (let xm = 0; xm < this.array.shape[3]; xm++) this.array.set(Hm, Um, dm, xm, mm)
          }
        }
        class jm {
          constructor(mm, Hm, Um) {
            let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Int16Array(mm * mm * Um);
            this.chunkBottomLeft = Hm, this.chunkTopRight = void 0, this.array = void 0, this.chunkTopRight = [this.chunkBottomLeft[0] + mm - 1, this.chunkBottomLeft[1] + mm - 1], this.array = xm()(dm, [mm, mm, Um])
          }
          isInBounds(mm, Hm) {
            return mm >= this.chunkBottomLeft[0] && mm <= this.chunkTopRight[0] && Hm >= this.chunkBottomLeft[1] && Hm <= this.chunkTopRight[1]
          }
          set(mm, Hm, Um, dm) {
            this.array.set(mm - this.chunkBottomLeft[0], Hm - this.chunkBottomLeft[1], Um, dm)
          }
          get(mm, Hm, Um) {
            return this.array.get(mm - this.chunkBottomLeft[0], Hm - this.chunkBottomLeft[1], Um)
          }
          int16DataAt(mm, Hm) {
            return this.chunkBottomLeft[0] === mm && this.chunkBottomLeft[1] === Hm ? this.array.data : null
          }
        }
        class Zm {
          constructor(mm, Hm) {
            let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.chunkBottomLeft = Hm, this.needOutsideChunkDist = Um, this.chunkTopRight = void 0, this.array = void 0;
            const dm = mm + 2 * Um,
              Am = new Array(dm * dm);
            this.chunkTopRight = [this.chunkBottomLeft[0] + mm - 1, this.chunkBottomLeft[1] + mm - 1], this.array = xm()(Am, [dm, dm])
          }
          isInBounds(mm, Hm) {
            return mm >= this.chunkBottomLeft[0] && mm <= this.chunkTopRight[0] && Hm >= this.chunkBottomLeft[1] && Hm <= this.chunkTopRight[1]
          }
          set(mm, Hm, Um) {
            this.array.set(mm - this.chunkBottomLeft[0] + this.needOutsideChunkDist, Hm - this.chunkBottomLeft[1] + this.needOutsideChunkDist, Um)
          }
          get(mm, Hm) {
            return this.array.get(mm - this.chunkBottomLeft[0] + this.needOutsideChunkDist, Hm - this.chunkBottomLeft[1] + this.needOutsideChunkDist)
          }
        }
        class Cm {
          constructor(mm, Hm) {
            this.innerContiguousArray = mm, this.generator = Hm, this.outerSparseArray = []
          }
          static create(mm, Hm, Um) {
            const dm = new Zm(mm, Hm);
            for (let xm = Hm[0]; xm < Hm[0] + mm; xm++)
              for (let Am = Hm[1]; Am < Hm[1] + mm; Am++) {
                const mm = Um.generate(xm, Am);
                dm.set(xm, Am, mm)
              }
            return new Cm(dm, Um)
          }
          getOrGenerate(mm, Hm) {
            var Um;
            if (this.innerContiguousArray.isInBounds(mm, Hm)) return this.innerContiguousArray.get(mm, Hm);
            let dm = null === (Um = this.outerSparseArray[mm]) || void 0 === Um ? void 0 : Um[Hm];
            return void 0 !== dm || (dm = this.generator.generate(mm, Hm), this.outerSparseArray[mm] || (this.outerSparseArray[mm] = []), this.outerSparseArray[mm][Hm] = dm), dm
          }
        }
        class nm {
          constructor(mm) {
            this.generator = mm, this.cache = new Map
          }
          getOrGenerate(mm, Hm) {
            let Um = this.cache.get(mm);
            if (void 0 !== Um) {
              const mm = Um.get(Hm);
              if (void 0 !== mm) return mm
            } else Um = new Map, this.cache.set(mm, Um);
            const dm = this.generator.generate(mm, Hm);
            return Um.set(Hm, dm), dm
          }
        }
        class om {
          constructor() {
            this.columns = [], this.lastX = NaN, this.lastZ = NaN, this.lastColumn = void 0
          }
          get(mm, Hm) {
            if (mm !== this.lastX || Hm !== this.lastZ) {
              var Um;
              const dm = null === (Um = this.columns[mm]) || void 0 === Um ? void 0 : Um[Hm];
              if (void 0 === dm) return;
              this.keep(mm, Hm, dm)
            }
            return this.lastColumn
          }
          getOrCreate(mm, Hm) {
            return mm === this.lastX && Hm === this.lastZ || this.keep(mm, Hm, (this.columns[mm] ??= [])[Hm] ??= []), this.lastColumn
          }
          keep(mm, Hm, Um) {
            this.lastX = mm, this.lastZ = Hm, this.lastColumn = Um
          }
        }
        class zm {
          constructor() {
            this.columns = new om
          }
          get(mm, Hm, Um) {
            var dm;
            return null === (dm = this.columns.get(mm, Hm)) || void 0 === dm ? void 0 : dm[Um]
          }
          set(mm, Hm, Um, dm) {
            this.columns.getOrCreate(mm, Hm)[Um] = dm
          }
        }
        class Jm {
          constructor(mm, Hm) {
            this.outerSparseArray = mm, this.innerContiguousArray = Hm
          }
          get(mm, Hm, Um) {
            if (this.innerContiguousArray.isInBounds(mm, Hm)) return this.innerContiguousArray.get(mm, Hm, Um);
            const dm = this.outerSparseArray.get(mm, Hm, Um);
            if (void 0 === dm) throw new Error(`Number not found for x=${mm}, z=${Hm}, thirdIndex=${Um}`);
            return dm
          }
          int16DataAt(mm, Hm) {
            return this.innerContiguousArray.int16DataAt(mm, Hm)
          }
        }
        const um = new class {
          get(mm, Hm, Um) {}
        };
        class Tm {
          constructor(mm, Hm) {
            this.innerContiguousArray = mm, this.generator = Hm, this.outerSparseArray = new zm
          }
          static create(mm, Hm, Um, dm) {
            const xm = new jm(mm, Hm, Um);
            for (let Am = Hm[0]; Am < Hm[0] + mm; Am++)
              for (let Um = Hm[1]; Um < Hm[1] + mm; Um++) dm.generateAndSet(Am, Um, xm);
            return new Tm(xm, dm)
          }
          static fromInner(mm, Hm, Um, dm, xm) {
            return new Tm(new jm(Hm, Um, dm, mm), xm)
          }
          getOrGenerate(mm, Hm, Um) {
            if (this.innerContiguousArray.isInBounds(mm, Hm)) return this.innerContiguousArray.get(mm, Hm, Um);
            {
              const dm = this.outerSparseArray.get(mm, Hm, Um);
              if (void 0 !== dm) return dm
            }
            return this.generator.generateAndSet(mm, Hm, this.outerSparseArray), this.outerSparseArray.get(mm, Hm, Um)
          }
          viewJustInnerChunk() {
            return new Jm(um, this.innerContiguousArray)
          }
        }
        class em {
          constructor() {
            this.columns = new om
          }
          get(mm, Hm, Um, dm) {
            var xm, Am;
            return null === (xm = this.columns.get(mm, Hm)) || void 0 === xm || null === (Am = xm[Um]) || void 0 === Am ? void 0 : Am[dm]
          }
          set(mm, Hm, Um, dm, xm) {
            const Am = this.columns.getOrCreate(mm, Hm);
            Am[Um] || (Am[Um] = []), Am[Um][dm] = xm
          }
        }
        class Sm {
          constructor(mm, Hm) {
            this.outerSparseArray = mm, this.innerContiguousArray = Hm
          }
          get(mm, Hm, Um, dm) {
            if (this.innerContiguousArray.isInBounds(mm, Hm)) return this.innerContiguousArray.get(mm, Hm, Um, dm);
            const xm = this.outerSparseArray.get(mm, Hm, Um, dm);
            if (void 0 === xm) throw new Error(`Number not found for x=${mm}, z=${Hm}, thirdIndex=${Um}, fourthIndex=${dm}`);
            return xm
          }
          int16DataAt(mm, Hm) {
            return this.innerContiguousArray.int16DataAt(mm, Hm)
          }
        }
        const rm = new class {
          get(mm, Hm, Um, dm) {}
        };
        class gm {
          constructor(mm, Hm) {
            this.innerContiguousArray = mm, this.generator = Hm, this.outerSparseArray = new em
          }
          static create(mm, Hm, Um, dm, xm) {
            const Am = new tm(mm, Hm, Um, dm);
            for (let Dm = Hm[0]; Dm < Hm[0] + mm; Dm++)
              for (let Um = Hm[1]; Um < Hm[1] + mm; Um++) xm.generateAndSet(Dm, Um, Am);
            return new gm(Am, xm)
          }
          static fromInner(mm, Hm, Um, dm, xm, Am) {
            const Dm = new tm(Hm, Um, dm, xm, mm);
            return new gm(Dm, Am)
          }
          getOrGenerate(mm, Hm, Um, dm) {
            if (this.innerContiguousArray.isInBounds(mm, Hm)) return this.innerContiguousArray.get(mm, Hm, Um, dm);
            {
              const xm = this.outerSparseArray.get(mm, Hm, Um, dm);
              if (void 0 !== xm) return xm
            }
            return this.generator.generateAndSet(mm, Hm, this.outerSparseArray), this.outerSparseArray.get(mm, Hm, Um, dm)
          }
          viewJustInnerChunk() {
            return new Sm(rm, this.innerContiguousArray)
          }
        }
      },
      66817: (mm, Hm, Um) => {
        Um.d(Hm, {
          d: () => Pm,
          g: () => Dm,
          k: () => Lm,
          o: () => Am,
          q: () => Bm,
          s: () => xm,
          v: () => dm
        });
        const dm = {
            seaLevel: 0,
            bedrockLevel: -100
          },
          xm = -1e4,
          Am = 1e4,
          Dm = 15,
          Bm = -1e4,
          Pm = -1e4,
          Lm = 2
      },
      66905: (mm, Hm, Um) => {
        Um.d(Hm, {
          d: () => xm,
          e: () => dm,
          g: () => Pm,
          i: () => Bm,
          j: () => Dm,
          m: () => Am
        });
        let dm = function(mm) {
            return mm[mm.GroundHeight = 0] = "GroundHeight", mm[mm.WaterHeight = 1] = "WaterHeight", mm[mm.CavesAllowedBelowY = 2] = "CavesAllowedBelowY", mm[mm.IsLake = 3] = "IsLake", mm[mm.NumFields = 4] = "NumFields", mm
          }({}),
          xm = function(mm) {
            return mm[mm.FloorY = 0] = "FloorY", mm[mm.CeilingY = 1] = "CeilingY", mm[mm.NumFields = 2] = "NumFields", mm
          }({});
        const Am = ["Cave Golem", "Draugr Zombie", "Draugr Skeleton", "Frost Golem", "Frost Zombie", "Frost Skeleton", "Draugr Knight", "Draugr Huntress", "Magma Golem"];
        let Dm = function(mm) {
            return mm[mm.SURFACE = 0] = "SURFACE", mm[mm.UNDERGROUND = 1] = "UNDERGROUND", mm
          }({}),
          Bm = function(mm) {
            return mm[mm.HIGH = 0] = "HIGH", mm[mm.MEDIUM = 1] = "MEDIUM", mm[mm.VERY_HIGH = 2] = "VERY_HIGH", mm
          }({}),
          Pm = function(mm) {
            return mm[mm.DistanceToNearestFixedPrefab = 0] = "DistanceToNearestFixedPrefab", mm[mm.HeightOfNearestFixedPrefab = 1] = "HeightOfNearestFixedPrefab", mm[mm.NumFields = 2] = "NumFields", mm
          }({})
      },
      4732: (mm, Hm, Um) => {
        Um.d(Hm, {
          c: () => Pm,
          f: () => Am,
          i: () => dm,
          m: () => Bm,
          o: () => Dm,
          s: () => xm
        });
        class dm {
          constructor(mm) {
            this.a = void 0, this.reseed(mm)
          }
          reseed(mm) {
            let Hm = 2166136261;
            for (let Um = 0; Um < mm.length; Um++) Hm = Math.imul(Hm ^ mm.charCodeAt(Um), 16777619);
            this.a = Hm
          }
          next() {
            let mm = this.a += 1831565813;
            return mm = Math.imul(mm ^ mm >>> 15, 1 | mm), mm ^= mm + Math.imul(mm ^ mm >>> 7, 61 | mm), ((mm ^ mm >>> 14) >>> 0) / 4294967296
          }
        }

        function xm(mm, Hm) {
          for (let Um = 0; Um < mm.length; Um++) {
            const dm = Um + Math.floor(Hm.next() * (mm.length - Um));
            [mm[Um], mm[dm]] = [mm[dm], mm[Um]]
          }
          return mm
        }
        class Am {
          constructor(mm) {
            if (this.distribution = void 0, mm.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(mm)}`);
            const Hm = new Set;
            let Um = 0;
            for (const xm of mm) {
              const dm = xm.value;
              if (Hm.has(dm)) throw new Error(`Values must be unique: ${JSON.stringify(mm)}`);
              Hm.add(dm);
              const Am = xm.weight;
              if (Am <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(mm)}`);
              Um += Am
            }
            let dm = 0;
            this.distribution = mm.map((mm => {
              let {
                weight: Hm,
                value: xm
              } = mm;
              return dm += Hm / Um, {
                cumulativeProbability: dm,
                value: xm
              }
            }))
          }
          sample(mm) {
            const Hm = mm.next();
            for (const Um of this.distribution)
              if (Hm < Um.cumulativeProbability) return Um.value;
            return this.distribution[this.distribution.length - 1].value
          }
        }
        class Dm {
          constructor(mm, Hm) {
            let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.offset = void 0, this.multiplier = void 0, mm > Hm) throw new Error(`Min must be less than or equal to Max, but Min=${mm} and Max=${Hm}`);
            Um ? (this.multiplier = mm - Hm, this.offset = Hm) : (this.multiplier = Hm - mm, this.offset = mm)
          }
          sample(mm) {
            return mm.next() * this.multiplier + this.offset
          }
        }
        class Bm {
          constructor(mm, Hm) {
            let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new Dm(mm, Hm, Um), !Number.isInteger(mm) || !Number.isInteger(Hm)) throw new Error(`Min and Max must be integers, but Min=${mm} and Max=${Hm}`)
          }
          sample(mm) {
            const Hm = this.uniformRealDistribution.sample(mm);
            return Math.floor(Hm)
          }
        }
        class Pm {
          constructor(mm) {
            this.probability = mm
          }
          sample(mm) {
            return mm.next() < this.probability
          }
        }
      },
      469: (mm, Hm, Um) => {
        Um.d(Hm, {
          D: () => km,
          F: () => Rm,
          I: () => Pm,
          L: () => Lm,
          Q: () => bm,
          c: () => Bm,
          e: () => Dm,
          i: () => xm,
          w: () => Am,
          x: () => am,
          z: () => Fm
        });
        var dm = Um(478);
        const xm = 36;
        let Am = function(mm) {
            return mm[mm.Maple = 0] = "Maple", mm[mm.Pine = 1] = "Pine", mm[mm.Plum = 2] = "Plum", mm[mm.Cedar = 4] = "Cedar", mm[mm.Aspen = 5] = "Aspen", mm[mm.Jungle = 6] = "Jungle", mm[mm.Palm = 7] = "Palm", mm[mm.AutumnMaple = 8] = "AutumnMaple", mm[mm.Pear = 9] = "Pear", mm[mm.Cherry = 10] = "Cherry", mm[mm.Spectral = 11] = "Spectral", mm[mm.Mango = 12] = "Mango", mm[mm.AutumnAspen = 13] = "AutumnAspen", mm[mm.Dead = 14] = "Dead", mm[mm.FallenLog = 15] = "FallenLog", mm
          }({}),
          Dm = function(mm) {
            return mm[mm.COMMON = 0] = "COMMON", mm[mm.UNCOMMON = 1] = "UNCOMMON", mm[mm.RARE = 2] = "RARE", mm[mm.EPIC = 3] = "EPIC", mm[mm.LEGENDARY = 4] = "LEGENDARY", mm
          }({}),
          Bm = function(mm) {
            return mm[mm.PLAINS = 0] = "PLAINS", mm[mm.AUTUMN = 1] = "AUTUMN", mm[mm.OASIS = 2] = "OASIS", mm
          }({});

        function Pm(mm) {
          return Boolean(mm.treeMinDist && mm.treeMinDist <= 10 && !mm.spectralTreeChance && !mm.pineTreeChance && !mm.jungleTreeChance && !mm.autumnMapleTreeChance)
        }

        function Lm(mm) {
          return void 0 === mm || null === mm
        }
        const Fm = 32,
          hm = 0 | Math.log2(Fm);

        function bm(mm) {
          return mm >> hm
        }

        function am(mm) {
          return mm << hm
        }

        function km(mm) {
          return JSON.stringify(mm)
        }
        km(new Array(xm).fill(null));
        dm.d, Number(atob("NQ==")), Number(atob("MTM="));

        function Rm(mm, Hm) {
          if ("Air" === mm) return 0;
          const Um = Hm[mm];
          return null === Um || void 0 === Um ? void 0 : Um.id
        }
      },
      478: (mm, Hm, Um) => {
        Um.d(Hm, {
          d: () => dm
        });
        const dm = 899
      },
      2238: mm => {
        const Hm = "object" === typeof performance && performance && "function" === typeof performance.now ? performance : Date,
          Um = () => Hm.now(),
          dm = mm => mm === 1 / 0 || (mm => mm && mm === Math.floor(mm) && mm > 0 && isFinite(mm))(mm);
        class xm {
          constructor() {
            let {
              max: mm = 1 / 0,
              ttl: Hm,
              updateAgeOnGet: Um = !1,
              checkAgeOnGet: xm = !1,
              noUpdateTTL: Am = !1,
              dispose: Dm,
              noDisposeOnSet: Bm = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            if (this.expirations = Object.create(null), this.data = new Map, this.expirationMap = new Map, void 0 !== Hm && !dm(Hm)) throw new TypeError("ttl must be positive integer or Infinity if set");
            if (!dm(mm)) throw new TypeError("max must be positive integer or Infinity");
            if (this.ttl = Hm, this.max = mm, this.updateAgeOnGet = !!Um, this.checkAgeOnGet = !!xm, this.noUpdateTTL = !!Am, this.noDisposeOnSet = !!Bm, void 0 !== Dm) {
              if ("function" !== typeof Dm) throw new TypeError("dispose must be function if set");
              this.dispose = Dm
            }
            this.timer = void 0, this.timerExpiration = void 0
          }
          setTimer(mm, Hm) {
            if (this.timerExpiration < mm) return;
            this.timer && clearTimeout(this.timer);
            const dm = setTimeout((() => {
              this.timer = void 0, this.timerExpiration = void 0, this.purgeStale();
              for (const mm in this.expirations) {
                this.setTimer(mm, Math.max(0, mm - Um()));
                break
              }
            }), Hm);
            dm.unref && dm.unref(), this.timerExpiration = mm, this.timer = dm
          }
          cancelTimer() {
            this.timer && (clearTimeout(this.timer), this.timerExpiration = void 0, this.timer = void 0)
          }
          cancelTimers() {
            return process.emitWarning('TTLCache.cancelTimers has been renamed to TTLCache.cancelTimer (no "s"), and will be removed in the next major version update'), this.cancelTimer()
          }
          clear() {
            const mm = this.dispose !== xm.prototype.dispose ? [...this] : [];
            this.data.clear(), this.expirationMap.clear(), this.cancelTimer(), this.expirations = Object.create(null);
            for (const [Hm, Um] of mm) this.dispose(Um, Hm, "delete")
          }
          setTTL(mm) {
            let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.ttl;
            const dm = this.expirationMap.get(mm);
            if (void 0 !== dm) {
              const Hm = this.expirations[dm];
              !Hm || Hm.length <= 1 ? delete this.expirations[dm] : this.expirations[dm] = Hm.filter((Hm => Hm !== mm))
            }
            if (Hm !== 1 / 0) {
              const dm = Math.floor(Um() + Hm);
              this.expirationMap.set(mm, dm), this.expirations[dm] || (this.expirations[dm] = [], this.setTimer(dm, Hm)), this.expirations[dm].push(mm)
            } else this.expirationMap.set(mm, 1 / 0)
          }
          set(mm, Hm) {
            let {
              ttl: Um = this.ttl,
              noUpdateTTL: xm = this.noUpdateTTL,
              noDisposeOnSet: Am = this.noDisposeOnSet
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            if (!dm(Um)) throw new TypeError("ttl must be positive integer or Infinity");
            if (this.expirationMap.has(mm)) {
              xm || this.setTTL(mm, Um);
              const dm = this.data.get(mm);
              dm !== Hm && (this.data.set(mm, Hm), Am || this.dispose(dm, mm, "set"))
            } else this.setTTL(mm, Um), this.data.set(mm, Hm);
            for (; this.size > this.max;) this.purgeToCapacity();
            return this
          }
          has(mm) {
            return this.data.has(mm)
          }
          getRemainingTTL(mm) {
            const Hm = this.expirationMap.get(mm);
            return Hm === 1 / 0 ? Hm : void 0 !== Hm ? Math.max(0, Math.ceil(Hm - Um())) : 0
          }
          get(mm) {
            let {
              updateAgeOnGet: Hm = this.updateAgeOnGet,
              ttl: Um = this.ttl,
              checkAgeOnGet: dm = this.checkAgeOnGet
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const xm = this.data.get(mm);
            if (!dm || 0 !== this.getRemainingTTL(mm)) return Hm && this.setTTL(mm, Um), xm;
            this.delete(mm)
          }
          dispose(mm, Hm) {}
          delete(mm) {
            const Hm = this.expirationMap.get(mm);
            if (void 0 !== Hm) {
              const Um = this.data.get(mm);
              this.data.delete(mm), this.expirationMap.delete(mm);
              const dm = this.expirations[Hm];
              return dm && (dm.length <= 1 ? delete this.expirations[Hm] : this.expirations[Hm] = dm.filter((Hm => Hm !== mm))), this.dispose(Um, mm, "delete"), 0 === this.size && this.cancelTimer(), !0
            }
            return !1
          }
          purgeToCapacity() {
            for (const mm in this.expirations) {
              const Hm = this.expirations[mm];
              if (!(this.size - Hm.length >= this.max)) {
                const mm = this.size - this.max,
                  Um = [];
                for (const dm of Hm.splice(0, mm)) Um.push([dm, this.data.get(dm)]), this.data.delete(dm), this.expirationMap.delete(dm);
                for (const [Hm, dm] of Um) this.dispose(dm, Hm, "evict");
                return
              } {
                delete this.expirations[mm];
                const Um = [];
                for (const mm of Hm) Um.push([mm, this.data.get(mm)]), this.data.delete(mm), this.expirationMap.delete(mm);
                for (const [mm, Hm] of Um) this.dispose(Hm, mm, "evict")
              }
            }
          }
          get size() {
            return this.data.size
          }
          purgeStale() {
            const mm = Math.ceil(Um());
            for (const Hm in this.expirations) {
              if ("Infinity" === Hm || Hm > mm) return;
              const Um = [...this.expirations[Hm] || []],
                dm = [];
              delete this.expirations[Hm];
              for (const mm of Um) dm.push([mm, this.data.get(mm)]), this.data.delete(mm), this.expirationMap.delete(mm);
              for (const [mm, Hm] of dm) this.dispose(Hm, mm, "stale")
            }
            0 === this.size && this.cancelTimer()
          }* entries() {
            for (const mm in this.expirations)
              for (const Hm of this.expirations[mm]) yield [Hm, this.data.get(Hm)]
          }* keys() {
            for (const mm in this.expirations)
              for (const Hm of this.expirations[mm]) yield Hm
          }* values() {
            for (const mm in this.expirations)
              for (const Hm of this.expirations[mm]) yield this.data.get(Hm)
          } [Symbol.iterator]() {
            return this.entries()
          }
        }
        mm.exports = xm
      },
      66795: mm => {
        mm.exports = function(mm) {
          for (var Hm = new Array(mm), Um = 0; Um < mm; ++Um) Hm[Um] = Um;
          return Hm
        }
      },
      66804: mm => {
        function Hm(mm) {
          return !!mm.constructor && "function" === typeof mm.constructor.isBuffer && mm.constructor.isBuffer(mm)
        }
        mm.exports = function(mm) {
          return null != mm && (Hm(mm) || function(mm) {
            return "function" === typeof mm.readFloatLE && "function" === typeof mm.slice && Hm(mm.slice(0, 0))
          }(mm) || !!mm._isBuffer)
        }
      },
      66874: mm => {
        mm.exports = function(mm, Hm) {
          Hm = Hm || 2;
          for (var Um = 2 * (mm = mm || 1) + 1, dm = Math.pow(Um, Hm) - 1, xm = new Array(dm), Am = 0; Am < dm; Am++)
            for (var Dm = xm[Am] = new Array(Hm), Bm = Am < dm / 2 ? Am : Am + 1, Pm = 1; Pm <= Hm; Pm++) {
              var Lm = Bm % Math.pow(Um, Pm);
              Dm[Pm - 1] = Lm / Math.pow(Um, Pm - 1) - mm, Bm -= Lm
            }
          return xm
        }
      },
      66792: (mm, Hm, Um) => {
        var dm = Um(66795),
          xm = Um(66804),
          Am = "undefined" !== typeof Float64Array;

        function Dm(mm, Hm) {
          return mm[0] - Hm[0]
        }

        function Bm() {
          var mm, Hm = this.stride,
            Um = new Array(Hm.length);
          for (mm = 0; mm < Um.length; ++mm) Um[mm] = [Math.abs(Hm[mm]), mm];
          Um.sort(Dm);
          var dm = new Array(Um.length);
          for (mm = 0; mm < dm.length; ++mm) dm[mm] = Um[mm][1];
          return dm
        }

        function Pm(mm, Hm) {
          var Um = ["View", Hm, "d", mm].join("");
          Hm < 0 && (Um = "View_Nil" + mm);
          var xm = "generic" === mm;
          if (-1 === Hm) {
            var Am = "function " + Um + "(a){this.data=a;};var proto=" + Um + ".prototype;proto.dtype='" + mm + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return new " + Um + "(this.data);};proto.get=proto.set=function(){};proto.pick=function(){return null};return function construct_" + Um + "(a){return new " + Um + "(a);}";
            return new Function(Am)()
          }
          if (0 === Hm) {
            Am = "function " + Um + "(a,d) {this.data = a;this.offset = d};var proto=" + Um + ".prototype;proto.dtype='" + mm + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function " + Um + "_copy() {return new " + Um + "(this.data,this.offset)};proto.pick=function " + Um + "_pick(){return TrivialArray(this.data);};proto.valueOf=proto.get=function " + Um + "_get(){return " + (xm ? "this.data.get(this.offset)" : "this.data[this.offset]") + "};proto.set=function " + Um + "_set(v){return " + (xm ? "this.data.set(this.offset,v)" : "this.data[this.offset]=v") + "};return function construct_" + Um + "(a,b,c,d){return new " + Um + "(a,d)}";
            return new Function("TrivialArray", Am)(Lm[mm][0])
          }
          Am = ["'use strict'"];
          var Dm = dm(Hm),
            Pm = Dm.map((function(mm) {
              return "i" + mm
            })),
            Fm = "this.offset+" + Dm.map((function(mm) {
              return "this.stride[" + mm + "]*i" + mm
            })).join("+"),
            hm = Dm.map((function(mm) {
              return "b" + mm
            })).join(","),
            bm = Dm.map((function(mm) {
              return "c" + mm
            })).join(",");
          Am.push("function " + Um + "(a," + hm + "," + bm + ",d){this.data=a", "this.shape=[" + hm + "]", "this.stride=[" + bm + "]", "this.offset=d|0}", "var proto=" + Um + ".prototype", "proto.dtype='" + mm + "'", "proto.dimension=" + Hm), Am.push("Object.defineProperty(proto,'size',{get:function " + Um + "_size(){return " + Dm.map((function(mm) {
            return "this.shape[" + mm + "]"
          })).join("*"), "}})"), 1 === Hm ? Am.push("proto.order=[0]") : (Am.push("Object.defineProperty(proto,'order',{get:"), Hm < 4 ? (Am.push("function " + Um + "_order(){"), 2 === Hm ? Am.push("return (Math.abs(this.stride[0])>Math.abs(this.stride[1]))?[1,0]:[0,1]}})") : 3 === Hm && Am.push("var s0=Math.abs(this.stride[0]),s1=Math.abs(this.stride[1]),s2=Math.abs(this.stride[2]);if(s0>s1){if(s1>s2){return [2,1,0];}else if(s0>s2){return [1,2,0];}else{return [1,0,2];}}else if(s0>s2){return [2,0,1];}else if(s2>s1){return [0,1,2];}else{return [0,2,1];}}})")) : Am.push("ORDER})")), Am.push("proto.set=function " + Um + "_set(" + Pm.join(",") + ",v){"), xm ? Am.push("return this.data.set(" + Fm + ",v)}") : Am.push("return this.data[" + Fm + "]=v}"), Am.push("proto.get=function " + Um + "_get(" + Pm.join(",") + "){"), xm ? Am.push("return this.data.get(" + Fm + ")}") : Am.push("return this.data[" + Fm + "]}"), Am.push("proto.index=function " + Um + "_index(", Pm.join(), "){return " + Fm + "}"), Am.push("proto.hi=function " + Um + "_hi(" + Pm.join(",") + "){return new " + Um + "(this.data," + Dm.map((function(mm) {
            return ["(typeof i", mm, "!=='number'||i", mm, "<0)?this.shape[", mm, "]:i", mm, "|0"].join("")
          })).join(",") + "," + Dm.map((function(mm) {
            return "this.stride[" + mm + "]"
          })).join(",") + ",this.offset)}");
          var am = Dm.map((function(mm) {
              return "a" + mm + "=this.shape[" + mm + "]"
            })),
            km = Dm.map((function(mm) {
              return "c" + mm + "=this.stride[" + mm + "]"
            }));
          Am.push("proto.lo=function " + Um + "_lo(" + Pm.join(",") + "){var b=this.offset,d=0," + am.join(",") + "," + km.join(","));
          for (var Rm = 0; Rm < Hm; ++Rm) Am.push("if(typeof i" + Rm + "==='number'&&i" + Rm + ">=0){d=i" + Rm + "|0;b+=c" + Rm + "*d;a" + Rm + "-=d}");
          Am.push("return new " + Um + "(this.data," + Dm.map((function(mm) {
            return "a" + mm
          })).join(",") + "," + Dm.map((function(mm) {
            return "c" + mm
          })).join(",") + ",b)}"), Am.push("proto.step=function " + Um + "_step(" + Pm.join(",") + "){var " + Dm.map((function(mm) {
            return "a" + mm + "=this.shape[" + mm + "]"
          })).join(",") + "," + Dm.map((function(mm) {
            return "b" + mm + "=this.stride[" + mm + "]"
          })).join(",") + ",c=this.offset,d=0,ceil=Math.ceil");
          for (Rm = 0; Rm < Hm; ++Rm) Am.push("if(typeof i" + Rm + "==='number'){d=i" + Rm + "|0;if(d<0){c+=b" + Rm + "*(a" + Rm + "-1);a" + Rm + "=ceil(-a" + Rm + "/d)}else{a" + Rm + "=ceil(a" + Rm + "/d)}b" + Rm + "*=d}");
          Am.push("return new " + Um + "(this.data," + Dm.map((function(mm) {
            return "a" + mm
          })).join(",") + "," + Dm.map((function(mm) {
            return "b" + mm
          })).join(",") + ",c)}");
          var lm = new Array(Hm),
            Im = new Array(Hm);
          for (Rm = 0; Rm < Hm; ++Rm) lm[Rm] = "a[i" + Rm + "]", Im[Rm] = "b[i" + Rm + "]";
          Am.push("proto.transpose=function " + Um + "_transpose(" + Pm + "){" + Pm.map((function(mm, Hm) {
            return mm + "=(" + mm + "===undefined?" + Hm + ":" + mm + "|0)"
          })).join(";"), "var a=this.shape,b=this.stride;return new " + Um + "(this.data," + lm.join(",") + "," + Im.join(",") + ",this.offset)}"), Am.push("proto.pick=function " + Um + "_pick(" + Pm + "){var a=[],b=[],c=this.offset");
          for (Rm = 0; Rm < Hm; ++Rm) Am.push("if(typeof i" + Rm + "==='number'&&i" + Rm + ">=0){c=(c+this.stride[" + Rm + "]*i" + Rm + ")|0}else{a.push(this.shape[" + Rm + "]);b.push(this.stride[" + Rm + "])}");
          return Am.push("var ctor=CTOR_LIST[a.length+1];return ctor(this.data,a,b,c)}"), Am.push("return function construct_" + Um + "(data,shape,stride,offset){return new " + Um + "(data," + Dm.map((function(mm) {
            return "shape[" + mm + "]"
          })).join(",") + "," + Dm.map((function(mm) {
            return "stride[" + mm + "]"
          })).join(",") + ",offset)}"), new Function("CTOR_LIST", "ORDER", Am.join("\n"))(Lm[mm], Bm)
        }
        var Lm = {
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
        mm.exports = function(mm, Hm, Um, dm) {
          if (void 0 === mm) return (0, Lm.array[0])([]);
          "number" === typeof mm && (mm = [mm]), void 0 === Hm && (Hm = [mm.length]);
          var Dm = Hm.length;
          if (void 0 === Um) {
            Um = new Array(Dm);
            for (var Bm = Dm - 1, Fm = 1; Bm >= 0; --Bm) Um[Bm] = Fm, Fm *= Hm[Bm]
          }
          if (void 0 === dm) {
            dm = 0;
            for (Bm = 0; Bm < Dm; ++Bm) Um[Bm] < 0 && (dm -= (Hm[Bm] - 1) * Um[Bm])
          }
          for (var hm = function(mm) {
              if (xm(mm)) return "buffer";
              if (Am) switch (Object.prototype.toString.call(mm)) {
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
              return Array.isArray(mm) ? "array" : "generic"
            }(mm), bm = Lm[hm]; bm.length <= Dm + 1;) bm.push(Pm(hm, bm.length - 1));
          return (0, bm[Dm + 1])(mm, Hm, Um, dm)
        }
      },
      66853: (mm, Hm, Um) => {
        var dm = Um(66857).integer,
          xm = Um(66861),
          Am = Um(66868);

        function Dm(mm, Hm) {
          for (var Um = 0, dm = 0; dm < mm.length; dm++) Um += Math.pow(mm[dm] - Hm[dm], 2);
          return Um
        }

        function Bm(mm, Hm) {
          if ("function" === typeof mm.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the fixed density implementation with a distanceFunction");
          this.shape = mm.shape, this.minDistance = mm.minDistance, this.maxDistance = mm.maxDistance || 2 * mm.minDistance, this.maxTries = Math.ceil(Math.max(1, mm.tries || 30)), this.rng = Hm || Math.random, this.dimension = this.shape.length, this.squaredMinDistance = this.minDistance * this.minDistance, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.minDistance / Math.sqrt(this.dimension), this.neighbourhood = Am(this.dimension), this.currentPoint = null, this.processList = [], this.samplePoints = [], this.gridShape = [];
          for (var Um = 0; Um < this.dimension; Um++) this.gridShape.push(Math.ceil(this.shape[Um] / this.cellSize));
          this.grid = dm(this.gridShape)
        }
        Bm.prototype.shape = null, Bm.prototype.dimension = null, Bm.prototype.minDistance = null, Bm.prototype.maxDistance = null, Bm.prototype.minDistancePlusEpsilon = null, Bm.prototype.squaredMinDistance = null, Bm.prototype.deltaDistance = null, Bm.prototype.cellSize = null, Bm.prototype.maxTries = null, Bm.prototype.rng = null, Bm.prototype.neighbourhood = null, Bm.prototype.currentPoint = null, Bm.prototype.processList = null, Bm.prototype.samplePoints = null, Bm.prototype.gridShape = null, Bm.prototype.grid = null, Bm.prototype.addRandomPoint = function() {
          for (var mm = new Array(this.dimension), Hm = 0; Hm < this.dimension; Hm++) mm[Hm] = this.rng() * this.shape[Hm];
          return this.directAddPoint(mm)
        }, Bm.prototype.addPoint = function(mm) {
          var Hm, Um = !0;
          if (mm.length === this.dimension)
            for (Hm = 0; Hm < this.dimension && Um; Hm++) Um = mm[Hm] >= 0 && mm[Hm] <= this.shape[Hm];
          else Um = !1;
          return Um ? this.directAddPoint(mm) : null
        }, Bm.prototype.directAddPoint = function(mm) {
          var Hm, Um = 0,
            dm = this.grid.stride;
          for (this.processList.push(mm), this.samplePoints.push(mm), Hm = 0; Hm < this.dimension; Hm++) Um += (mm[Hm] / this.cellSize | 0) * dm[Hm];
          return this.grid.data[Um] = this.samplePoints.length, mm
        }, Bm.prototype.inNeighbourhood = function(mm) {
          var Hm, Um, dm, xm, Am = this.dimension,
            Bm = this.grid.stride;
          for (Hm = 0; Hm < this.neighbourhood.length; Hm++) {
            for (Um = 0, dm = 0; dm < Am; dm++) {
              if ((xm = (mm[dm] / this.cellSize | 0) + this.neighbourhood[Hm][dm]) < 0 || xm >= this.gridShape[dm]) {
                Um = -1;
                break
              }
              Um += xm * Bm[dm]
            }
            if (-1 !== Um && 0 !== this.grid.data[Um] && Dm(mm, this.samplePoints[this.grid.data[Um] - 1]) < this.squaredMinDistance) return !0
          }
          return !1
        }, Bm.prototype.next = function() {
          for (var mm, Hm, Um, dm, Am, Dm, Bm; this.processList.length > 0;) {
            for (null === this.currentPoint && (this.currentPoint = this.processList.shift()), dm = this.currentPoint, mm = 0; mm < this.maxTries; mm++) {
              for (Dm = !0, Um = this.minDistancePlusEpsilon + this.deltaDistance * this.rng(), 2 === this.dimension ? (Hm = this.rng() * Math.PI * 2, Am = [Math.cos(Hm), Math.sin(Hm)]) : Am = xm(this.dimension, this.rng), Bm = 0; Dm && Bm < this.dimension; Bm++) Am[Bm] = dm[Bm] + Am[Bm] * Um, Dm = Am[Bm] >= 0 && Am[Bm] < this.shape[Bm];
              if (Dm && !this.inNeighbourhood(Am)) return this.directAddPoint(Am)
            }
            mm === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, Bm.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, Bm.prototype.getAllPoints = function() {
          return this.samplePoints
        }, Bm.prototype.getAllPointsWithDistance = function() {
          throw new Error("PoissonDiskSampling: getAllPointsWithDistance() is not available in fixed-density implementation")
        }, Bm.prototype.reset = function() {
          var mm = this.grid.data,
            Hm = 0;
          for (Hm = 0; Hm < mm.length; Hm++) mm[Hm] = 0;
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, mm.exports = Bm
      },
      66881: (mm, Hm, Um) => {
        var dm = Um(66857).array,
          xm = Um(66861),
          Am = Um(66868);

        function Dm(mm, Hm) {
          for (var Um = 0, dm = 0; dm < mm.length; dm++) Um += Math.pow(mm[dm] - Hm[dm], 2);
          return Math.sqrt(Um)
        }

        function Bm(mm, Hm) {
          if ("function" !== typeof mm.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the variable density implementation without a distanceFunction");
          this.shape = mm.shape, this.minDistance = mm.minDistance, this.maxDistance = mm.maxDistance || 2 * mm.minDistance, this.maxTries = Math.ceil(Math.max(1, mm.tries || 30)), this.distanceFunction = mm.distanceFunction, this.bias = Math.max(0, Math.min(1, mm.bias || 0)), this.rng = Hm || Math.random, this.dimension = this.shape.length, this.minDistancePlusEpsilon = this.minDistance + 2e-14, this.deltaDistance = Math.max(0, this.maxDistance - this.minDistancePlusEpsilon), this.cellSize = this.maxDistance / Math.sqrt(this.dimension), this.neighbourhood = Am(this.dimension), this.currentPoint = null, this.currentDistance = 0, this.processList = [], this.samplePoints = [], this.sampleDistance = [], this.gridShape = [];
          for (var Um = 0; Um < this.dimension; Um++) this.gridShape.push(Math.ceil(this.shape[Um] / this.cellSize));
          this.grid = dm(this.gridShape)
        }
        Bm.prototype.shape = null, Bm.prototype.dimension = null, Bm.prototype.minDistance = null, Bm.prototype.maxDistance = null, Bm.prototype.minDistancePlusEpsilon = null, Bm.prototype.deltaDistance = null, Bm.prototype.cellSize = null, Bm.prototype.maxTries = null, Bm.prototype.distanceFunction = null, Bm.prototype.bias = null, Bm.prototype.rng = null, Bm.prototype.neighbourhood = null, Bm.prototype.currentPoint = null, Bm.prototype.currentDistance = null, Bm.prototype.processList = null, Bm.prototype.samplePoints = null, Bm.prototype.sampleDistance = null, Bm.prototype.gridShape = null, Bm.prototype.grid = null, Bm.prototype.addRandomPoint = function() {
          for (var mm = new Array(this.dimension), Hm = 0; Hm < this.dimension; Hm++) mm[Hm] = this.rng() * this.shape[Hm];
          return this.directAddPoint(mm)
        }, Bm.prototype.addPoint = function(mm) {
          var Hm, Um = !0;
          if (mm.length === this.dimension)
            for (Hm = 0; Hm < this.dimension && Um; Hm++) Um = mm[Hm] >= 0 && mm[Hm] <= this.shape[Hm];
          else Um = !1;
          return Um ? this.directAddPoint(mm) : null
        }, Bm.prototype.directAddPoint = function(mm) {
          var Hm, Um = 0,
            dm = this.grid.stride,
            xm = this.samplePoints.length;
          for (this.processList.push(xm), this.samplePoints.push(mm), this.sampleDistance.push(this.distanceFunction(mm)), Hm = 0; Hm < this.dimension; Hm++) Um += (mm[Hm] / this.cellSize | 0) * dm[Hm];
          return this.grid.data[Um].push(xm), mm
        }, Bm.prototype.inNeighbourhood = function(mm) {
          var Hm, Um, dm, xm, Am, Bm, Pm = this.dimension,
            Lm = this.grid.stride,
            Fm = this.distanceFunction(mm);
          for (Hm = 0; Hm < this.neighbourhood.length; Hm++) {
            for (Um = 0, dm = 0; dm < Pm; dm++) {
              if ((xm = (mm[dm] / this.cellSize | 0) + this.neighbourhood[Hm][dm]) < 0 || xm >= this.gridShape[dm]) {
                Um = -1;
                break
              }
              Um += xm * Lm[dm]
            }
            if (-1 !== Um && this.grid.data[Um].length > 0)
              for (var hm = 0; hm < this.grid.data[Um].length; hm++) {
                Am = this.samplePoints[this.grid.data[Um][hm]], Bm = this.sampleDistance[this.grid.data[Um][hm]];
                var bm = Math.min(Bm, Fm),
                  am = bm + (Math.max(Bm, Fm) - bm) * this.bias;
                if (Dm(mm, Am) < this.minDistance + this.deltaDistance * am) return !0
              }
          }
          return !1
        }, Bm.prototype.next = function() {
          for (var mm, Hm, Um, dm, Am, Dm, Bm, Pm; this.processList.length > 0;) {
            if (null === this.currentPoint) {
              var Lm = this.processList.shift();
              this.currentPoint = this.samplePoints[Lm], this.currentDistance = this.sampleDistance[Lm]
            }
            for (dm = this.currentPoint, Am = this.currentDistance, mm = 0; mm < this.maxTries; mm++) {
              for (Bm = !0, Um = this.minDistancePlusEpsilon + this.deltaDistance * (Am + (1 - Am) * this.bias), 2 === this.dimension ? (Hm = this.rng() * Math.PI * 2, Dm = [Math.cos(Hm), Math.sin(Hm)]) : Dm = xm(this.dimension, this.rng), Pm = 0; Bm && Pm < this.dimension; Pm++) Dm[Pm] = dm[Pm] + Dm[Pm] * Um, Bm = Dm[Pm] >= 0 && Dm[Pm] < this.shape[Pm];
              if (Bm && !this.inNeighbourhood(Dm)) return this.directAddPoint(Dm)
            }
            mm === this.maxTries && (this.currentPoint = null)
          }
          return null
        }, Bm.prototype.fill = function() {
          for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
          return this.samplePoints
        }, Bm.prototype.getAllPoints = function() {
          return this.samplePoints
        }, Bm.prototype.getAllPointsWithDistance = function() {
          var mm, Hm = new Array(this.samplePoints.length),
            Um = 0,
            dm = 0;
          for (Um = 0; Um < this.samplePoints.length; Um++) {
            for (mm = new Array(this.dimension + 1), dm = 0; dm < this.dimension; dm++) mm[dm] = this.samplePoints[Um][dm];
            mm[this.dimension] = this.sampleDistance[Um], Hm[Um] = mm
          }
          return Hm
        }, Bm.prototype.reset = function() {
          var mm = this.grid.data,
            Hm = 0;
          for (Hm = 0; Hm < mm.length; Hm++) mm[Hm] = [];
          this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
        }, mm.exports = Bm
      },
      66868: (mm, Hm, Um) => {
        var dm = Um(66874);
        var xm = {};
        mm.exports = function(mm) {
          return xm[mm] || (xm[mm] = function(mm) {
            var Hm, Um = dm(2, mm),
              xm = [];
            for (Um = Um.filter((function(Hm) {
                for (var Um = 0, dm = 0; dm < mm; dm++) Um += Math.pow(Math.max(0, Math.abs(Hm[dm]) - 1), 2);
                return Um < mm
              })), Hm = 0; Hm < mm; Hm++) xm.push(0);
            return Um.push(xm), Um.sort((function(Hm, Um) {
              var dm, xm = 0,
                Am = 0;
              for (dm = 0; dm < mm; dm++) xm += Math.pow(Hm[dm], 2), Am += Math.pow(Um[dm], 2);
              return xm < Am ? -1 : xm > Am ? 1 : 0
            })), Um
          }(mm)), xm[mm]
        }
      },
      66849: (mm, Hm, Um) => {
        var dm = Um(66853),
          xm = Um(66881);

        function Am(mm, Hm) {
          this.shape = mm.shape, "function" === typeof mm.distanceFunction ? this.implementation = new xm(mm, Hm) : this.implementation = new dm(mm, Hm)
        }
        Am.prototype.implementation = null, Am.prototype.addRandomPoint = function() {
          return this.implementation.addRandomPoint()
        }, Am.prototype.addPoint = function(mm) {
          return this.implementation.addPoint(mm)
        }, Am.prototype.next = function() {
          return this.implementation.next()
        }, Am.prototype.fill = function() {
          return this.implementation.fill()
        }, Am.prototype.getAllPoints = function() {
          return this.implementation.getAllPoints()
        }, Am.prototype.getAllPointsWithDistance = function() {
          return this.implementation.getAllPointsWithDistance()
        }, Am.prototype.reset = function() {
          this.implementation.reset()
        }, mm.exports = Am
      },
      66861: mm => {
        mm.exports = function(mm, Hm) {
          var Um, dm, xm, Am, Dm, Bm = new Array(mm),
            Pm = Math.floor(mm / 2) << 1,
            Lm = 0;
          for (Dm = 0; Dm < Pm; Dm += 2) Um = -2 * Math.log(Hm()), dm = Math.sqrt(Um), xm = 2 * Math.PI * Hm(), Lm += Um, Bm[Dm] = dm * Math.cos(xm), Bm[Dm + 1] = dm * Math.sin(xm);
          if (mm % 2) {
            var Fm = Math.sqrt(-2 * Math.log(Hm())) * Math.cos(2 * Math.PI * Hm());
            Bm[mm - 1] = Fm, Lm += Math.pow(Fm, 2)
          }
          for (Am = 1 / Math.sqrt(Lm), Dm = 0; Dm < mm; ++Dm) Bm[Dm] *= Am;
          return Bm
        }
      },
      66857: mm => {
        mm.exports = {
          integer: function(mm) {
            var Hm, Um = mm.length,
              dm = 1,
              xm = new Array(Um);
            for (Hm = Um; Hm > 0; Hm--) xm[Hm - 1] = dm, dm *= mm[Hm - 1];
            return {
              stride: xm,
              data: new Uint32Array(dm)
            }
          },
          array: function(mm) {
            var Hm, Um, dm = mm.length,
              xm = 1,
              Am = new Array(dm),
              Dm = [];
            for (Hm = dm; Hm > 0; Hm--) Am[Hm - 1] = xm, xm *= mm[Hm - 1];
            for (Um = 0; Um < xm; Um++) Dm.push([]);
            return {
              stride: Am,
              data: Dm
            }
          }
        }
      },
      44039: (mm, Hm, Um) => {
        var dm = Um(44047);

        function xm(mm) {
          for (var Hm, Um, xm = 0, Am = mm.length, Dm = 0; Dm < mm.length;) {
            for (Hm = mm[Dm], Um = 0; Dm < Am && mm[Dm] === Hm;) ++Dm, ++Um;
            xm += dm.log2(Um) / 7 | 0, xm += dm.log2(Hm >>> 0) / 7 | 0, xm += 2
          }
          return xm
        }
        Hm.size = xm, Hm.encode = function(mm, Hm) {
          Hm || (Hm = new Uint8Array(xm(mm)));
          for (var Um, dm, Am = 0, Dm = Hm.length, Bm = 0; Bm < mm.length;) {
            for (Um = mm[Bm], dm = 0; Bm < mm.length && mm[Bm] === Um;) ++Bm, ++dm;
            for (; Am < Dm && dm >= 128;) Hm[Am++] = 128 + (127 & dm), dm >>>= 7;
            if (Am >= Dm) throw new Error("RLE buffer overflow");
            for (Hm[Am++] = dm, Um >>>= 0; Am < Dm && Um >= 128;) Hm[Am++] = 128 + (127 & Um), Um >>>= 7;
            if (Am >= Dm) throw new Error("RLE buffer overflow");
            Hm[Am++] = Um
          }
          return Hm
        }, Hm.decode = function(mm, Hm) {
          for (var Um, dm, xm, Am, Dm = Hm.length, Bm = mm.length, Pm = 0, Lm = 0; Lm < Bm;) {
            for (Um = 0, dm = 0; Lm < Bm && mm[Lm] >= 128;) Um += (127 & mm[Lm++]) << dm, dm += 7;
            if (Um += mm[Lm++] << dm, Lm >= Bm) throw new Error("RLE buffer underrun");
            if (Pm + Um > Dm) throw new Error("Chunk buffer overflow");
            for (xm = 0, dm = 0; Lm < Bm && mm[Lm] >= 128;) xm += (127 & mm[Lm++]) << dm, dm += 7;
            if (Lm >= Bm) throw new Error("RLE buffer underrun");
            for (xm += mm[Lm++] << dm, Am = 0; Am < Um; ++Am) Hm[Pm++] = xm
          }
          return Hm
        }
      },
      44047: (mm, Hm) => {
        function Um(mm) {
          var Hm = 32;
          return (mm &= -mm) && Hm--, 65535 & mm && (Hm -= 16), 16711935 & mm && (Hm -= 8), 252645135 & mm && (Hm -= 4), 858993459 & mm && (Hm -= 2), 1431655765 & mm && (Hm -= 1), Hm
        }
        Hm.INT_BITS = 32, Hm.INT_MAX = 2147483647, Hm.INT_MIN = -1 << 31, Hm.sign = function(mm) {
          return (mm > 0) - (mm < 0)
        }, Hm.abs = function(mm) {
          var Hm = mm >> 31;
          return (mm ^ Hm) - Hm
        }, Hm.min = function(mm, Hm) {
          return Hm ^ (mm ^ Hm) & -(mm < Hm)
        }, Hm.max = function(mm, Hm) {
          return mm ^ (mm ^ Hm) & -(mm < Hm)
        }, Hm.isPow2 = function(mm) {
          return !(mm & mm - 1) && !!mm
        }, Hm.log2 = function(mm) {
          var Hm, Um;
          return Hm = (mm > 65535) << 4, Hm |= Um = ((mm >>>= Hm) > 255) << 3, Hm |= Um = ((mm >>>= Um) > 15) << 2, (Hm |= Um = ((mm >>>= Um) > 3) << 1) | (mm >>>= Um) >> 1
        }, Hm.log10 = function(mm) {
          return mm >= 1e9 ? 9 : mm >= 1e8 ? 8 : mm >= 1e7 ? 7 : mm >= 1e6 ? 6 : mm >= 1e5 ? 5 : mm >= 1e4 ? 4 : mm >= 1e3 ? 3 : mm >= 100 ? 2 : mm >= 10 ? 1 : 0
        }, Hm.popCount = function(mm) {
          return 16843009 * ((mm = (858993459 & (mm -= mm >>> 1 & 1431655765)) + (mm >>> 2 & 858993459)) + (mm >>> 4) & 252645135) >>> 24
        }, Hm.countTrailingZeros = Um, Hm.nextPow2 = function(mm) {
          return mm += 0 === mm, --mm, mm |= mm >>> 1, mm |= mm >>> 2, mm |= mm >>> 4, mm |= mm >>> 8, (mm |= mm >>> 16) + 1
        }, Hm.prevPow2 = function(mm) {
          return mm |= mm >>> 1, mm |= mm >>> 2, mm |= mm >>> 4, mm |= mm >>> 8, (mm |= mm >>> 16) - (mm >>> 1)
        }, Hm.parity = function(mm) {
          return mm ^= mm >>> 16, mm ^= mm >>> 8, mm ^= mm >>> 4, 27030 >>> (mm &= 15) & 1
        };
        var dm = new Array(256);
        ! function(mm) {
          for (var Hm = 0; Hm < 256; ++Hm) {
            var Um = Hm,
              dm = Hm,
              xm = 7;
            for (Um >>>= 1; Um; Um >>>= 1) dm <<= 1, dm |= 1 & Um, --xm;
            mm[Hm] = dm << xm & 255
          }
        }(dm), Hm.reverse = function(mm) {
          return dm[255 & mm] << 24 | dm[mm >>> 8 & 255] << 16 | dm[mm >>> 16 & 255] << 8 | dm[mm >>> 24 & 255]
        }, Hm.interleave2 = function(mm, Hm) {
          return (mm = 1431655765 & ((mm = 858993459 & ((mm = 252645135 & ((mm = 16711935 & ((mm &= 65535) | mm << 8)) | mm << 4)) | mm << 2)) | mm << 1)) | (Hm = 1431655765 & ((Hm = 858993459 & ((Hm = 252645135 & ((Hm = 16711935 & ((Hm &= 65535) | Hm << 8)) | Hm << 4)) | Hm << 2)) | Hm << 1)) << 1
        }, Hm.deinterleave2 = function(mm, Hm) {
          return (mm = 65535 & ((mm = 16711935 & ((mm = 252645135 & ((mm = 858993459 & ((mm = mm >>> Hm & 1431655765) | mm >>> 1)) | mm >>> 2)) | mm >>> 4)) | mm >>> 16)) << 16 >> 16
        }, Hm.interleave3 = function(mm, Hm, Um) {
          return mm = 1227133513 & ((mm = 3272356035 & ((mm = 251719695 & ((mm = 4278190335 & ((mm &= 1023) | mm << 16)) | mm << 8)) | mm << 4)) | mm << 2), (mm |= (Hm = 1227133513 & ((Hm = 3272356035 & ((Hm = 251719695 & ((Hm = 4278190335 & ((Hm &= 1023) | Hm << 16)) | Hm << 8)) | Hm << 4)) | Hm << 2)) << 1) | (Um = 1227133513 & ((Um = 3272356035 & ((Um = 251719695 & ((Um = 4278190335 & ((Um &= 1023) | Um << 16)) | Um << 8)) | Um << 4)) | Um << 2)) << 2
        }, Hm.deinterleave3 = function(mm, Hm) {
          return (mm = 1023 & ((mm = 4278190335 & ((mm = 251719695 & ((mm = 3272356035 & ((mm = mm >>> Hm & 1227133513) | mm >>> 2)) | mm >>> 4)) | mm >>> 8)) | mm >>> 16)) << 22 >> 22
        }, Hm.nextCombination = function(mm) {
          var Hm = mm | mm - 1;
          return Hm + 1 | (~Hm & -~Hm) - 1 >>> Um(mm) + 1
        }
      },
      776: mm => {
        function Hm(mm) {
          var Hm = new Error("Cannot find module '" + mm + "'");
          throw Hm.code = "MODULE_NOT_FOUND", Hm
        }
        Hm.keys = () => [], Hm.resolve = Hm, Hm.id = 776, mm.exports = Hm
      }
    },
    Hm = {};

  function Um(dm) {
    var xm = Hm[dm];
    if (void 0 !== xm) return xm.exports;
    var Am = Hm[dm] = {
      exports: {}
    };
    return mm[dm](Am, Am.exports, Um), Am.exports
  }
  Um.m = mm, Um.n = mm => {
    var Hm = mm && mm.__esModule ? () => mm.default : () => mm;
    return Um.d(Hm, {
      a: Hm
    }), Hm
  }, Um.d = (mm, Hm) => {
    for (var dm in Hm) Um.o(Hm, dm) && !Um.o(mm, dm) && Object.defineProperty(mm, dm, {
      enumerable: !0,
      get: Hm[dm]
    })
  }, Um.f = {}, Um.e = mm => Promise.all(Object.keys(Um.f).reduce(((Hm, dm) => (Um.f[dm](mm, Hm), Hm)), [])), Um.u = mm => "static/js/sc9uua." + (97 === mm ? "worldgenTables" : mm) + "." + {
    97: "8f8ae93f",
    101: "f2031d2e",
    102: "5225f76d",
    103: "fea528e2",
    104: "702f5ff3",
    105: "781d6d77"
  } [mm] + ".chunk.js", Um.miniCssF = mm => {}, Um.o = (mm, Hm) => Object.prototype.hasOwnProperty.call(mm, Hm), Um.r = mm => {
    "undefined" !== typeof Symbol && Symbol.toStringTag && Object.defineProperty(mm, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty(mm, "__esModule", {
      value: !0
    })
  }, Um.j = 98, Um.p = "/", (() => {
    var mm = Um.u,
      Hm = Um.e,
      dm = {},
      xm = {};
    Um.u = function(Hm) {
      return mm(Hm) + (dm.hasOwnProperty(Hm) ? "?" + dm[Hm] : "")
    }, Um.e = function(Am) {
      return Hm(Am).catch((function(Hm) {
        var Dm = xm.hasOwnProperty(Am) ? xm[Am] : 4;
        if (Dm < 1) {
          var Bm = mm(Am);
          if (Hm.message = "Loading chunk " + Am + " failed after 4 retries.\n(" + Bm + ")", Hm.request = Bm, dm[Am] = "cache-bust=" + Date.now(), setTimeout((function() {
              delete xm[Am]
            }), 0), "CSS_CHUNK_LOAD_FAILED" === Hm.code) {
            var Pm = Um.miniCssF(Am);
            Hm.message = Hm.message.replace("Loading chunk", "Loading CSS chunk").replace(Bm, Pm), Hm.request = Pm, "function" === typeof reportError ? reportError(Hm) : console.error(Hm);
            var Lm = [];
            return Um.f.j(Am, Lm), Promise.all(Lm)
          }
          throw Hm
        }
        return new Promise((function(mm) {
          var Hm = 4 - Dm + 1;
          setTimeout((function() {
            var Hm = "cache-bust=" + Date.now();
            dm[Am] = Hm, xm[Am] = Dm - 1, mm(Um.e(Am))
          }), function(mm) {
            return 500 * Math.pow(2, mm)
          }(Hm))
        }))
      }))
    }
  })(), (() => {
    var mm = {
        98: 0
      },
      Hm = Hm => {
        var dm, xm, Am = Hm.ids,
          Dm = Hm.modules,
          Bm = Hm.runtime,
          Pm = 0;
        for (dm in Dm) Um.o(Dm, dm) && (Um.m[dm] = Dm[dm]);
        for (Bm && Bm(Um); Pm < Am.length; Pm++) xm = Am[Pm], Um.o(mm, xm) && mm[xm] && mm[xm][0](), mm[Am[Pm]] = 0
      };
    Um.f.j = (dm, xm) => {
      var Am = Um.o(mm, dm) ? mm[dm] : void 0;
      if (0 !== Am)
        if (Am) xm.push(Am[1]);
        else {
          var Dm = import("../../" + Um.u(dm)).then(Hm, (Hm => {
            throw 0 !== mm[dm] && (mm[dm] = void 0), Hm
          }));
          Dm = Promise.race([Dm, new Promise((Hm => Am = mm[dm] = [Hm]))]);
          xm.push(Am[1] = Dm)
        }
    }
  })();
  var dm = {};

  function xm(mm, Hm, Um) {
    Hm in mm || Object.defineProperty(mm, Hm, {
      value: Um,
      writable: !0,
      configurable: !0
    })
  }

  function Am(mm) {
    const Hm = Math.trunc(mm) || 0,
      Um = Hm < 0 ? this.length + Hm : Hm;
    return Um < 0 || Um >= this.length ? void 0 : this[Um]
  }

  function Dm(mm, Hm) {
    for (let Um = this.length - 1; Um >= 0; Um--)
      if (mm.call(Hm, this[Um], Um, this)) return Um;
    return -1
  }

  function Bm(mm, Hm) {
    const Um = Dm.call(this, mm, Hm);
    return -1 === Um ? void 0 : this[Um]
  }
  Um.r(dm), Um.d(dm, {
    yb: () => bm,
    Eb: () => am,
    Vb: () => wH,
    MH: () => km,
    default: () => GH,
    initSync: () => fH,
    md: () => Rm,
    Wb: () => lm,
    Ob: () => Im,
    fb: () => Nm,
    Gb: () => sm,
    wb: () => pm,
    Yb: () => Mm,
    ib: () => Km,
    ma: () => Qm,
    Ha: () => qm,
    Ua: () => cm,
    da: () => Xm,
    xa: () => tm,
    Aa: () => jm,
    Da: () => Zm,
    Ba: () => Cm,
    Pa: () => nm,
    La: () => om,
    Fa: () => zm,
    ha: () => Jm,
    ba: () => um,
    aa: () => Tm,
    ka: () => em,
    Ra: () => Sm,
    la: () => rm,
    Ia: () => gm,
    Na: () => ym,
    sa: () => Em,
    pa: () => Vm,
    Ma: () => Wm,
    Ka: () => Om,
    Qa: () => fm,
    qa: () => Gm,
    ca: () => wm,
    va: () => Ym,
    Xa: () => im,
    ta: () => mH,
    ja: () => HH,
    Za: () => UH,
    Ca: () => dH,
    na: () => xH,
    oa: () => AH,
    za: () => DH,
    Ja: () => BH,
    ua: () => PH,
    Ta: () => LH,
    ea: () => FH,
    Sa: () => hH,
    ra: () => bH,
    ga: () => aH
  }), xm(Object, "hasOwn", ((mm, Hm) => Object.prototype.hasOwnProperty.call(mm, Hm)));
  const Pm = Object.getPrototypeOf(Uint8Array.prototype);
  for (const Yd of [Array.prototype, Pm]) xm(Yd, "at", Am), xm(Yd, "findLast", Bm), xm(Yd, "findLastIndex", Dm);
  xm(String.prototype, "at", Am), xm(String.prototype, "toWellFormed", (function() {
    return String(this).replace(/[\uD800-\uDFFF]/gu, "\ufffd")
  }));
  var Lm = Um(66792),
    Fm = Um.n(Lm);

  function hm(mm, Hm, Um) {
    const dm = function(mm) {
      return mm instanceof WebAssembly.RuntimeError ? /unreachable/i.test(mm.message) ? "unreachable" : /out of bounds/i.test(mm.message) ? "out_of_bounds" : "runtime_error" : (mm instanceof RangeError || mm instanceof Error && "InternalError" === mm.name) && /call stack|recursion/i.test(mm.message) ? "stack_overflow" : "js_error"
    }(mm);
    if ("unreachable" !== dm) return {
      kind: dm,
      panic: null,
      refusedBytes: 0
    };
    const xm = Hm(),
      Am = Um();
    return {
      kind: dm,
      panic: Am > 0 ? null : xm,
      refusedBytes: Am
    }
  }
  class bm {
    __destroy_into_raw() {
      this.__wbg_generation !== RH && IH("yb");
      const mm = this.__wbg_ptr;
      return this.__wbg_ptr = 0, NH.unregister(this), mm
    }
    free() {
      if (this.__wbg_generation !== RH) return void(this.__wbg_ptr = 0);
      const mm = this.__destroy_into_raw();
      VH.lj6l(mm, 0)
    }
    encode(mm) {
      this.__wbg_generation !== RH && IH("yb");
      const Hm = JH(mm, VH.JFJ6, VH.OtTl),
        Um = WH;
      VH.yWg1(this.__wbg_ptr, Hm, Um)
    }
    Wa(mm) {
      this.__wbg_generation !== RH && IH("yb");
      const Hm = JH(mm, VH.JFJ6, VH.OtTl),
        Um = WH;
      VH.xXHs(this.__wbg_ptr, Hm, Um)
    }
    Oa() {
      this.__wbg_generation !== RH && IH("yb");
      return VH.YRGa(this.__wbg_ptr) >>> 0
    }
    constructor() {
      const mm = VH.dkV1();
      return this.__wbg_ptr = mm, this.__wbg_generation = RH, NH.register(this, this.__wbg_ptr, this), this
    }
    fa() {
      this.__wbg_generation !== RH && IH("yb");
      return VH.r46a(this.__wbg_ptr) >>> 0
    }
    Ga() {
      this.__wbg_generation !== RH && IH("yb");
      return VH.bLo5(this.__wbg_ptr) >>> 0
    }
    Va() {
      this.__wbg_generation !== RH && IH("yb");
      return VH.Huzg(this.__wbg_ptr) >>> 0
    }
  }
  Symbol.dispose && (bm.prototype[Symbol.dispose] = bm.prototype.free);
  class am {
    __destroy_into_raw() {
      this.__wbg_generation !== RH && IH("Eb");
      const mm = this.__wbg_ptr;
      return this.__wbg_ptr = 0, sH.unregister(this), mm
    }
    free() {
      if (this.__wbg_generation !== RH) return void(this.__wbg_ptr = 0);
      const mm = this.__destroy_into_raw();
      VH.cMwi(mm, 0)
    }
    init(mm) {
      this.__wbg_generation !== RH && IH("Eb");
      return VH.XGCy(this.__wbg_ptr, mm) >>> 0
    }
    wa(mm) {
      this.__wbg_generation !== RH && IH("Eb");
      return VH.rL9d(this.__wbg_ptr, mm) >>> 0
    }
    constructor(mm) {
      const Hm = VH.oNHx(void 0 === (Um = mm) || null === Um ? Number.MAX_SAFE_INTEGER : mm >>> 0);
      var Um;
      return this.__wbg_ptr = Hm, this.__wbg_generation = RH, sH.register(this, this.__wbg_ptr, this), this
    }
    Ya() {
      this.__wbg_generation !== RH && IH("Eb");
      return VH.yVrz(this.__wbg_ptr) >>> 0
    }
    ia() {
      this.__wbg_generation !== RH && IH("Eb");
      return VH.F05n(this.__wbg_ptr) >>> 0
    }
    run(mm) {
      this.__wbg_generation !== RH && IH("Eb");
      return VH.UYw5(this.__wbg_ptr, mm) >>> 0
    }
  }

  function km(mm, Hm) {
    const Um = JH(mm, VH.JFJ6, VH.OtTl),
      dm = WH,
      xm = VH.yB0T(Um, dm, Hm);
    if (xm[1]) throw TH(xm[0])
  }

  function Rm() {
    VH.xt0W()
  }

  function lm() {
    return VH.skP7() >>> 0
  }

  function Im(mm) {
    return 0 !== VH.d9o1(mm)
  }

  function Nm(mm) {
    return 0 !== VH.bzrH(mm)
  }

  function sm(mm) {
    VH.dHXM(mm)
  }

  function pm() {
    return VH.mcGC() >>> 0
  }

  function Mm() {
    return VH.a4mS() >>> 0
  }

  function Km() {
    return 0 !== VH.a1kY()
  }

  function Qm() {
    return VH.fYvk() >>> 0
  }

  function qm() {
    let mm, Hm;
    try {
      const Um = VH.CNRI();
      return mm = Um[0], Hm = Um[1], qH(Um[0], Um[1])
    } finally {
      VH.WK5A(mm, Hm, 1)
    }
  }

  function cm(mm) {
    VH.Avbj(pH(mm))
  }

  function Xm(mm) {
    const Hm = nH(mm, VH.JFJ6),
      Um = WH;
    return VH.jmVL(Hm, Um) >>> 0
  }

  function tm(mm, Hm, Um) {
    return VH.WnUl(mm, Hm, Um) >>> 0
  }

  function jm() {
    return VH.p7u2() >>> 0
  }

  function Zm(mm, Hm, Um, dm, xm) {
    return VH.QpTp(mm, Hm, Um, dm, xm) >>> 0
  }

  function Cm() {
    return VH.w0E5() >>> 0
  }

  function nm() {
    return VH.mgdt() >>> 0
  }

  function om(mm, Hm, Um, dm, xm) {
    const Am = oH(xm, VH.JFJ6),
      Dm = WH;
    return VH.gJtU(mm, Hm, Um, dm, Am, Dm) >>> 0
  }

  function zm(mm, Hm, Um, dm, xm, Am, Dm, Bm) {
    return VH.lxsw(mm, Hm, Um, dm, xm, Am, Dm, Bm) >>> 0
  }

  function Jm() {
    return VH.WCIn() >>> 0
  }

  function um() {
    return VH.ppnZ() >>> 0
  }

  function Tm(mm, Hm) {
    const Um = zH(mm, VH.JFJ6),
      dm = WH,
      xm = nH(Hm, VH.JFJ6),
      Am = WH;
    return VH.GV3o(Um, dm, xm, Am) >>> 0
  }

  function em() {
    return VH.Ua4f() >>> 0
  }

  function Sm(mm, Hm, Um, dm, xm, Am) {
    return VH.BWWN(mm, Hm, Um, dm, xm, Am) >>> 0
  }

  function rm(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm, bm, am, km, Rm, lm, Im, Nm, sm, pm) {
    const Mm = nH(dm, VH.JFJ6),
      Km = WH,
      Qm = nH(xm, VH.JFJ6),
      qm = WH,
      cm = nH(Am, VH.JFJ6),
      Xm = WH,
      tm = nH(Dm, VH.JFJ6),
      jm = WH,
      Zm = oH(Bm, VH.JFJ6),
      Cm = WH,
      nm = zH(Pm, VH.JFJ6),
      om = WH,
      zm = oH(Lm, VH.JFJ6),
      Jm = WH,
      um = oH(Fm, VH.JFJ6),
      Tm = WH,
      em = oH(hm, VH.JFJ6),
      Sm = WH,
      rm = oH(bm, VH.JFJ6),
      gm = WH,
      ym = oH(am, VH.JFJ6),
      Em = WH,
      Vm = oH(Rm, VH.JFJ6),
      Wm = WH;
    return VH.DfSV(mm, Hm, Um, Mm, Km, Qm, qm, cm, Xm, tm, jm, Zm, Cm, nm, om, zm, Jm, um, Tm, em, Sm, rm, gm, ym, Em, km, Vm, Wm, lm, Im, Nm, sm, pm) >>> 0
  }

  function gm(mm, Hm, Um) {
    const dm = nH(Hm, VH.JFJ6),
      xm = WH,
      Am = nH(Um, VH.JFJ6),
      Dm = WH;
    return VH.EZ6Q(mm, dm, xm, Am, Dm)
  }

  function ym() {
    return VH.w0Gq() >>> 0
  }

  function Em(mm, Hm, Um, dm, xm) {
    const Am = function(mm, Hm) {
        const Um = Hm(1 * mm.length, 1) >>> 0;
        return tH().set(mm, Um / 1), WH = mm.length, Um
      }(dm, VH.JFJ6),
      Dm = WH,
      Bm = oH(xm, VH.JFJ6),
      Pm = WH;
    return VH.faV5(mm, Hm, Um, Am, Dm, Bm, Pm)
  }

  function Vm(mm, Hm, Um, dm, xm) {
    const Am = oH(mm, VH.JFJ6),
      Dm = WH,
      Bm = oH(Hm, VH.JFJ6),
      Pm = WH,
      Lm = oH(Um, VH.JFJ6),
      Fm = WH,
      hm = oH(dm, VH.JFJ6),
      bm = WH,
      am = oH(xm, VH.JFJ6),
      km = WH;
    VH.geQ6(Am, Dm, Bm, Pm, Lm, Fm, hm, bm, am, km)
  }

  function Wm(mm, Hm, Um, dm) {
    VH.Z6rj(mm, Hm, Um, dm)
  }

  function Om(mm, Hm) {
    const Um = zH(mm, VH.JFJ6),
      dm = WH,
      xm = nH(Hm, VH.JFJ6),
      Am = WH;
    return VH.CVG6(Um, dm, xm, Am) >>> 0
  }

  function fm(mm, Hm, Um, dm, xm) {
    return VH.tCSg(mm, Hm, Um, dm, xm) >>> 0
  }

  function Gm() {
    return VH.pQ8y() >>> 0
  }

  function wm(mm, Hm, Um, dm) {
    const xm = nH(mm, VH.JFJ6),
      Am = WH,
      Dm = oH(Hm, VH.JFJ6),
      Bm = WH,
      Pm = zH(Um, VH.JFJ6),
      Lm = WH,
      Fm = zH(dm, VH.JFJ6),
      hm = WH;
    return VH.fsXV(xm, Am, Dm, Bm, Pm, Lm, Fm, hm) >>> 0
  }

  function Ym(mm, Hm, Um, dm, xm, Am, Dm) {
    const Bm = nH(mm, VH.JFJ6),
      Pm = WH,
      Lm = oH(Hm, VH.JFJ6),
      Fm = WH,
      hm = zH(Um, VH.JFJ6),
      bm = WH,
      am = zH(dm, VH.JFJ6),
      km = WH,
      Rm = zH(xm, VH.JFJ6),
      lm = WH;
    return VH.ijxJ(Bm, Pm, Lm, Fm, hm, bm, am, km, Rm, lm, Am, Dm) >>> 0
  }

  function im(mm, Hm, Um) {
    return VH.eSyE(mm, Hm, Um)
  }

  function mH() {
    VH.FkOw()
  }

  function HH(mm, Hm, Um, dm, xm) {
    const Am = nH(mm, VH.JFJ6),
      Dm = WH,
      Bm = VH.cDQi(Am, Dm, Hm, Um, dm, xm);
    let Pm;
    return 0 !== Bm[0] && (Pm = MH(Bm[0], Bm[1]).slice(), VH.WK5A(Bm[0], 8 * Bm[1], 8)), Pm
  }

  function UH(mm, Hm, Um, dm, xm, Am, Dm) {
    try {
      const Bm = nH(mm, VH.JFJ6),
        Pm = WH,
        Lm = VH.OOBe(Bm, Pm, Hm, Um, dm, xm, Am, function(mm) {
          if (1 == uH) throw new Error("out of js stack");
          return ZH[--uH] = mm, uH
        }(Dm));
      let Fm;
      return 0 !== Lm[0] && (Fm = MH(Lm[0], Lm[1]).slice(), VH.WK5A(Lm[0], 8 * Lm[1], 8)), Fm
    } finally {
      ZH[uH++] = void 0
    }
  }

  function dH(mm, Hm, Um, dm, xm, Am, Dm) {
    const Bm = zH(mm, VH.JFJ6),
      Pm = WH,
      Lm = nH(Hm, VH.JFJ6),
      Fm = WH,
      hm = zH(dm, VH.JFJ6),
      bm = WH,
      am = nH(xm, VH.JFJ6),
      km = WH,
      Rm = zH(Am, VH.JFJ6),
      lm = WH,
      Im = nH(Dm, VH.JFJ6),
      Nm = WH;
    return VH.R0fM(Bm, Pm, Lm, Fm, Um, hm, bm, am, km, Rm, lm, Im, Nm) >>> 0
  }

  function xH() {
    return VH.XjKa() >>> 0
  }

  function AH() {
    return VH.DrmA() >>> 0
  }

  function DH(mm, Hm, Um, dm, xm, Am) {
    return VH.CzyQ(mm, Hm, Um, dm, xm, Am) >>> 0
  }

  function BH(mm, Hm, Um, dm, xm, Am, Dm, Bm) {
    return VH.qWma(mm, Hm, Um, dm, xm, Am, Dm, Bm) >>> 0
  }

  function PH() {
    return VH.N7sZ() >>> 0
  }

  function LH() {
    return VH.nMi0() >>> 0
  }

  function FH() {
    return VH.EU7B() >>> 0
  }

  function hH() {
    return VH.vpVl() >>> 0
  }

  function bH(mm, Hm, Um, dm) {
    return VH.cm3b(mm, Hm, Um, dm) >>> 0
  }

  function aH() {
    return VH.voCp() >>> 0
  }

  function kH() {
    return {
      __proto__: null,
      jCf4: {
        __proto__: null,
        O4DI: function(mm, Hm) {
          return pH(Error(qH(mm, Hm)))
        },
        RaKW: function(mm, Hm) {
          throw new Error(qH(mm, Hm))
        },
        ZBeK: function(mm, Hm, Um, dm) {
          return jH(mm).call(jH(Hm), Um, dm)
        },
        fV4U: function(mm) {
          jH(mm).call()
        },
        tJbl: function(mm, Hm) {
          console.error(qH(mm, Hm))
        },
        MgK8: function(mm) {
          TH(mm)
        }
      }
    }
  }
  Symbol.dispose && (am.prototype[Symbol.dispose] = am.prototype.free);
  let RH = 0;

  function lH(mm) {
    if ("undefined" === typeof FinalizationRegistry) return {
      register: () => {},
      unregister: () => {}
    };
    const Hm = RH;
    return new FinalizationRegistry((Um => {
      Hm === RH && void 0 !== VH && mm(Um)
    }))
  }

  function IH(mm) {
    throw new Error(`@bloxd/wasm: bloxd_wasm_workers's ${mm} was used after its instance was recycled (__wbg_reset)`)
  }
  let NH = lH((mm => VH.lj6l(mm, 1))),
    sH = lH((mm => VH.cMwi(mm, 1)));

  function pH(mm) {
    CH === ZH.length && ZH.push(ZH.length + 1);
    const Hm = CH;
    return CH = ZH[Hm], ZH[Hm] = mm, Hm
  }

  function MH(mm, Hm) {
    return mm >>>= 0, QH().subarray(mm / 8, mm / 8 + Hm)
  }
  let KH = null;

  function QH() {
    return null !== KH && 0 !== KH.byteLength || (KH = new Float64Array(VH.memory.buffer)), KH
  }

  function qH(mm, Hm) {
    return function(mm, Hm) {
      rH += Hm, rH >= SH && (eH = new TextDecoder("utf-8", {
        ignoreBOM: !0,
        fatal: !0
      }), eH.decode(), rH = Hm);
      return eH.decode(tH().subarray(mm, mm + Hm))
    }(mm >>> 0, Hm)
  }
  let cH = null;
  let vH = null;
  let XH = null;

  function tH() {
    return null !== XH && 0 !== XH.byteLength || (XH = new Uint8Array(VH.memory.buffer)), XH
  }

  function jH(mm) {
    return ZH[mm]
  }
  let ZH = new Array(1024).fill(void 0);
  ZH.push(void 0, null, !0, !1);
  let CH = ZH.length;

  function nH(mm, Hm) {
    const Um = Hm(2 * mm.length, 2) >>> 0;
    return (null !== cH && 0 !== cH.byteLength || (cH = new Uint16Array(VH.memory.buffer)), cH).set(mm, Um / 2), WH = mm.length, Um
  }

  function oH(mm, Hm) {
    const Um = Hm(4 * mm.length, 4) >>> 0;
    return (null !== vH && 0 !== vH.byteLength || (vH = new Uint32Array(VH.memory.buffer)), vH).set(mm, Um / 4), WH = mm.length, Um
  }

  function zH(mm, Hm) {
    const Um = Hm(8 * mm.length, 8) >>> 0;
    return QH().set(mm, Um / 8), WH = mm.length, Um
  }

  function JH(mm, Hm, Um) {
    if (void 0 === Um) {
      const Um = gH.encode(mm),
        dm = Hm(Um.length, 1) >>> 0;
      return tH().subarray(dm, dm + Um.length).set(Um), WH = Um.length, dm
    }
    let dm = mm.length,
      xm = Hm(dm, 1) >>> 0;
    const Am = tH();
    let Dm = 0;
    for (; Dm < dm; Dm++) {
      const Hm = mm.charCodeAt(Dm);
      if (Hm > 127) break;
      Am[xm + Dm] = Hm
    }
    if (Dm !== dm) {
      0 !== Dm && (mm = mm.slice(Dm)), xm = Um(xm, dm, dm = Dm + 3 * mm.length, 1) >>> 0;
      const Hm = tH().subarray(xm + Dm, xm + dm);
      Dm += gH.encodeInto(mm, Hm).written, xm = Um(xm, dm, Dm, 1) >>> 0
    }
    return WH = Dm, xm
  }
  let uH = 1024;

  function TH(mm) {
    const Hm = jH(mm);
    return function(mm) {
      mm < 1028 || (ZH[mm] = CH, CH = mm)
    }(mm), Hm
  }
  let eH = new TextDecoder("utf-8", {
    ignoreBOM: !0,
    fatal: !0
  });
  eH.decode();
  const SH = 2146435072;
  let rH = 0;
  const gH = new TextEncoder;
  "encodeInto" in gH || (gH.encodeInto = function(mm, Hm) {
    const Um = gH.encode(mm);
    return Hm.set(Um), {
      read: mm.length,
      written: Um.length
    }
  });
  let yH, EH, VH, WH = 0;

  function OH(mm, Hm) {
    return EH = mm, VH = mm.exports, yH = Hm, KH = null, cH = null, vH = null, XH = null, VH.pkTT(), VH
  }

  function fH(mm) {
    if (void 0 !== VH) return VH;
    void 0 !== mm && (Object.getPrototypeOf(mm) === Object.prototype ? ({
      module: mm
    } = mm) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
    const Hm = kH();
    mm instanceof WebAssembly.Module || (mm = new WebAssembly.Module(mm));
    return OH(new WebAssembly.Instance(mm, Hm), mm)
  }
  async function GH(mm) {
    if (void 0 !== VH) return VH;
    void 0 !== mm && (Object.getPrototypeOf(mm) === Object.prototype ? ({
      module_or_path: mm
    } = mm) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
    const Hm = kH();
    ("string" === typeof mm || "function" === typeof Request && mm instanceof Request || "function" === typeof URL && mm instanceof URL) && (mm = fetch(mm));
    const {
      instance: Um,
      module: dm
    } = await async function(mm, Hm) {
      if ("function" === typeof Response && mm instanceof Response) {
        if (!mm.ok) throw new Error(`failed to fetch Wasm: ${mm.status} ${mm.statusText} fetching '${mm.url}'`);
        if ("function" === typeof WebAssembly.instantiateStreaming) try {
          return await WebAssembly.instantiateStreaming(mm, Hm)
        } catch (Um) {
          if (! function(mm) {
              switch (mm) {
                case "basic":
                case "cors":
                case "default":
                  return !0
              }
              return !1
            }(mm.type) || "application/wasm" === mm.headers.get("Content-Type")) throw Um;
          console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Um)
        }
        const dm = await mm.arrayBuffer();
        return await WebAssembly.instantiate(dm, Hm)
      } {
        const Um = await WebAssembly.instantiate(mm, Hm);
        return Um instanceof WebAssembly.Instance ? {
          instance: Um,
          module: mm
        } : Um
      }
    }(await mm, Hm);
    return OH(Um, dm)
  }

  function wH() {
    VH = void 0, EH = void 0, KH = null, cH = null, vH = null, XH = null, ZH = new Array(1024).fill(void 0), ZH.push(void 0, null, !0, !1), CH = ZH.length, RH++, NH = lH((mm => VH.lj6l(mm, 1))), sH = lH((mm => VH.cMwi(mm, 1)))
  }
  class YH extends Error {
    retryable;
    constructor(mm, Hm, Um) {
      super(mm, Um), this.retryable = Hm
    }
  }
  class iH extends YH {
    linkAlive;
    constructor(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      super(mm, Hm), this.linkAlive = Um
    }
  }
  class mU extends Error {}
  globalThis.crypto, globalThis.isSecureContext, Reflect.apply, Object.defineProperty, "undefined" === typeof Response || Response.prototype.arrayBuffer, Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get, "undefined" === typeof Response || Response.prototype.clone, "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "body"), "undefined" === typeof Response || Object.getOwnPropertyDescriptor(Response.prototype, "type"), "undefined" === typeof ReadableStream || ReadableStream.prototype.getReader, "undefined" === typeof ReadableStreamDefaultReader || ReadableStreamDefaultReader.prototype.read, Uint8Array.prototype.set, "undefined" === typeof fetch || fetch, "undefined" === typeof WebAssembly || WebAssembly, Array.from({
    length: 256
  }, ((mm, Hm) => Hm.toString(16).padStart(2, "0"))), new Set;
  let HU = "unloaded",
    UU = null,
    dU = null,
    xU = !1,
    AU = null,
    DU = null;
  const BU = new Set;
  new Set;
  let PU = null,
    LU = null,
    FU = null,
    hU = !1,
    bU = 0;

  function aU() {
    return "ready" === HU
  }

  function kU() {
    return HU
  }

  function RU() {
    return null === UU ? "not failed" : `${UU}: ${(mm=dU)instanceof Error?`${mm.name}: ${mm.message}`:String(mm)}`;
    var mm
  }

  function lU() {
    if (!aU()) throw new Error(`Bloxd wasm is not ready (${kU()}): check isBloxdWasmReady() first`);
    return PU
  }

  function IU() {
    return FU
  }

  function NU() {
    if (!DU || 0 === bU) return 0;
    const mm = new Uint32Array(DU.buffer, bU, 1),
      Hm = mm[0] ?? 0;
    return mm[0] = 0, Hm
  }

  function sU() {
    if (!DU) throw new Error("Bloxd wasm has not been instantiated");
    return DU
  }

  function pU(mm, Hm) {
    let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    if (MU()) {
      let xm;
      try {
        xm = mm()
      } catch (dm) {
        return QU(dm, function(mm) {
          return mm instanceof mU ? "integrity" : mm instanceof iH ? "timeout" : mm instanceof YH ? "fetch" : "compile"
        }(dm)), !1
      }
      try {
        KU(Um, Hm, xm, Hm.initSync({
          module: xm
        }))
      } catch (dm) {
        QU(dm, "instantiate")
      }
    }
    return aU()
  }

  function MU() {
    return "unloaded" === HU && (HU = "loading", !0)
  }

  function KU(mm, Hm, Um, dm) {
    LU = mm, PU = Hm, AU = Um, DU = dm.memory;
    const {
      ma: xm
    } = Hm;
    bU = "function" === typeof xm ? xm() : 0, HU = "ready",
      function() {
        if (hU) return;
        hU = !0;
        const mm = console.error;
        console.error = function() {
          for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
          const [xm] = Um;
          "string" === typeof xm && xm.startsWith("panicked at") && (FU = xm, NU()), mm.apply(console, Um)
        }
      }()
  }

  function QU(mm, Hm) {
    HU = "failed", UU = Hm, dU = mm, xU = !1, console.error(`Bloxd wasm failed (${Hm}):`, mm);
    const Um = [...BU];
    BU.clear();
    for (const dm of Um) qU(dm)
  }

  function qU(mm) {
    try {
      mm()
    } catch (Hm) {
      console.error("A Bloxd wasm failure listener threw:", Hm)
    }
  }

  function cU() {
    return function(mm, Hm) {
      if (!aU()) throw new Error(`Bloxd wasm is not ready (${kU()}): check isBloxdWasmReady() first`);
      if (PU !== mm) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${Hm}`)
    }(dm, "the workers' module's exports"), dm
  }
  const vU = ["none", "idle", "now"];

  function XU() {
    const mm = () => lU();
    return {
      memoryBytes: () => sU().buffer.byteLength,
      reserveUpFront: Hm => mm().fb(Hm),
      reserveAhead: Hm => mm().Ob(Hm),
      setCeiling: Hm => {
        mm().Gb(Hm)
      },
      lowWater: () => vU[mm().Wb()] ?? "none",
      stats: () => function(mm) {
        const Hm = new Uint32Array(sU().buffer, mm, 17),
          Um = mm => Hm[mm] ?? 0,
          dm = mm => ({
            upFront: Um(mm),
            ahead: Um(mm + 1),
            onDemandInFrame: Um(mm + 2),
            onDemand: Um(mm + 3)
          });
        return {
          memoryBytes: Um(0),
          initialBytes: Um(1),
          liveBytes: Um(2),
          peakLiveBytes: Um(3),
          headroomBytes: Um(4),
          unusedBytes: Um(5),
          ceilingBytes: Um(6),
          reservesRefused: Um(7),
          grows: dm(8),
          grownBytes: dm(12),
          allocationsRefused: Um(16)
        }
      }(mm().wb()),
      takeBallast: () => mm().Yb(),
      takePressure: () => mm().ib()
    }
  }

  function tU(mm, Hm, Um) {
    return new mm(sU().buffer, Hm, Um)
  }
  class jU {
    type;
    ptr;
    length;
    currentView;
    constructor(mm, Hm, Um) {
      this.type = mm, this.ptr = Hm, this.length = Um, this.currentView = tU(mm, Hm, Um)
    }
    view() {
      return this.currentView.length !== this.length && (this.currentView = tU(this.type, this.ptr, this.length)), this.currentView
    }
  }
  var ZU = Um(66845),
    CU = Um(469);
  const nU = {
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
    oU = new Set(["plains", "meadowPlains", "snowyPlains", "tallGrassPlains", "desert", "manyCactusDesert", "oasis", "redDesert"]);
  var zU = function(mm) {
    return mm[mm.Other = 0] = "Other", mm[mm.Forest = 1] = "Forest", mm[mm.Open = 2] = "Open", mm
  }(zU || {});

  function JU(mm) {
    return (0, CU.I)(mm) ? zU.Forest : oU.has(mm.key) ? zU.Open : zU.Other
  }
  const uU = Math.ceil((nU.searchRadius + nU.surroundingsRadius) / nU.sampleStep),
    TU = 2 * uU + 1;

  function eU(mm) {
    const Hm = Math.floor(mm / nU.sampleStep),
      Um = [];
    for (let dm = -Hm; dm <= Hm; dm++)
      for (let xm = -Hm; xm <= Hm; xm++) {
        const Hm = Math.hypot(dm, xm) * nU.sampleStep;
        Hm <= mm && Um.push({
          i: dm,
          k: xm,
          EB: Hm
        })
      }
    return Um.sort(((mm, Hm) => mm.EB - Hm.EB))
  }

  function SU(mm) {
    return Int32Array.from(mm, (mm => {
      let {
        i: Hm,
        k: Um
      } = mm;
      return Hm * TU + Um
    }))
  }
  let rU = null;

  function gU() {
    return rU ??= function() {
      const mm = eU(nU.maxForestDist);
      return {
        search: eU(nU.searchRadius),
        surroundings: SU(eU(nU.surroundingsRadius)),
        build: SU(eU(nU.buildRadius)),
        nearForest: SU(mm),
        firstFarEnough: mm.findIndex((mm => {
          let {
            EB: Hm
          } = mm;
          return Hm >= nU.minForestDist
        }))
      }
    }(), rU
  }
  class yU {
    constructor(mm, Hm, Um) {
      this.biomeAt = mm, this.pointX = Hm, this.pointZ = Um, this.lands = new Uint8Array(TU * TU).fill(255), this.offsets = gU()
    }
    isOpenBesideForest(mm, Hm) {
      const Um = EU(mm, Hm);
      if (this.landAt(Um) !== zU.Open) return !1;
      const {
        nearForest: dm,
        firstFarEnough: xm
      } = this.offsets;
      for (let Am = 0; Am < dm.length; Am++)
        if (this.landAt(Um + dm[Am]) === zU.Forest) return Am >= xm;
      return !1
    }* hasEnoughOfBothSteps(mm, Hm) {
      const Um = EU(mm, Hm),
        {
          surroundings: dm
        } = this.offsets;
      let xm = 0,
        Am = 0;
      for (let Dm = 0; Dm < dm.length; Dm++) {
        Dm % 64 === 0 && (yield);
        const mm = this.landAt(Um + dm[Dm]);
        mm === zU.Forest ? xm++ : mm === zU.Open && Am++
      }
      return xm / dm.length >= nU.minForestShare && Am / dm.length >= nU.minOpenShare
    }* hasRoomToBuildSteps(mm, Hm, Um) {
      const dm = EU(mm, Hm),
        {
          build: xm
        } = this.offsets;
      let Am = 0;
      for (let Dm = 0; Dm < xm.length; Dm++) this.landAt(dm + xm[Dm]) === zU.Open && (yield, Um(this.worldX(dm + xm[Dm]), this.worldZ(dm + xm[Dm])) && Am++);
      return Am / xm.length >= nU.minBuildShare
    }
    landAt(mm) {
      return 255 === this.lands[mm] && (this.lands[mm] = JU(this.biomeAt(this.worldX(mm), this.worldZ(mm)))), this.lands[mm]
    }
    worldX(mm) {
      return this.pointX + (Math.floor(mm / TU) - uU) * nU.sampleStep
    }
    worldZ(mm) {
      return this.pointZ + (mm % TU - uU) * nU.sampleStep
    }
  }

  function EU(mm, Hm) {
    return (mm + uU) * TU + Hm + uU
  }

  function* VU(mm, Hm, Um) {
    if (!(yield* function*(mm, Hm, Um) {
        const dm = nU.searchRadius + nU.surroundingsRadius;
        let xm = !1,
          Am = !1;
        for (let Dm = -dm; Dm <= dm; Dm += 30) {
          yield;
          for (let Bm = -dm; Bm <= dm; Bm += 30) {
            const dm = JU(mm(Hm + Dm, Um + Bm));
            if (xm ||= dm === zU.Forest, Am ||= dm === zU.Open, xm && Am) return !0
          }
        }
        return !1
      }(mm, Hm, Um))) return null;
    const dm = new yU(mm, Hm, Um);
    return yield* function*(mm, Hm) {
      const {
        sampleStep: Um,
        groundCheckSpacing: dm,
        maxGroundChecks: xm
      } = nU, {
        search: Am
      } = gU(), Dm = [];
      for (let Bm = 0; Bm < Am.length; Bm++) {
        Bm % 8 === 0 && (yield);
        const Pm = Am[Bm];
        if (mm.isOpenBesideForest(Pm.i, Pm.k) && (yield* mm.hasEnoughOfBothSteps(Pm.i, Pm.k)) && !Dm.some((mm => {
            let {
              i: Hm,
              k: xm
            } = mm;
            return Math.hypot(Pm.i - Hm, Pm.k - xm) * Um < dm
          }))) {
          if (yield* Hm(Pm.i, Pm.k)) return [mm.pointX + Pm.i * Um, mm.pointZ + Pm.k * Um];
          if (Dm.push(Pm), Dm.length >= xm) return null
        }
      }
      return null
    }(dm, ((mm, Hm) => dm.hasRoomToBuildSteps(mm, Hm, (() => !0))))
  }
  var WU = function(mm) {
    return mm[mm.Water = 1] = "Water", mm[mm.CaveOpening = 2] = "CaveOpening", mm[mm.Occupied = 4] = "Occupied", mm
  }(WU || {});
  class OU {
    constructor(mm, Hm, dm, xm, Am, Dm, Bm, Pm, Lm) {
      var Fm, hm, bm;
      let am = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : {
        mU: !1
      };
      this.defaultGenerator = void 0, this.layerEntries = void 0;
      const {
        mU: km
      } = am, Rm = null !== (Fm = null === Bm || void 0 === Bm ? void 0 : Bm.YH) && void 0 !== Fm ? Fm : null, {
        WorldGenerator: lm
      } = Um(66951), Im = function(mm, Hm, Um) {
        if (null === mm) return null;
        for (const Bm of mm.wH) md(Bm, Um);
        const dm = mm.terrain;
        if (null === dm) return {
          wH: mm.wH,
          buildBiomes: null
        };
        const xm = Object.hasOwn(Hm, dm.name) ? Hm[dm.name] : void 0;
        if (void 0 === xm) {
          const mm = Object.keys(Hm);
          throw new Error(`Custom world-gen terrain "${dm.name}" is not in this generator's catalogue (${mm.length>0?mm.join(", "):"empty"})`)
        }
        const Am = xm(),
          Dm = function(mm, Hm) {
            if (!Hm.parseOptions) {
              if (null !== mm.GH) throw new Error(`Custom world-gen terrain "${mm.name}" takes no options`);
              return null
            }
            let Um = null;
            if (null !== mm.GH) try {
              Um = JSON.parse(mm.GH)
            } catch (dm) {
              throw new Error(`Custom world-gen terrain "${mm.name}" has invalid optionsJson: ${String(dm)}`, {
                cause: dm
              })
            }
            return Hm.parseOptions(Um)
          }(dm, Am);
        return {
          wH: mm.wH,
          buildBiomes: mm => Am.buildBiomes(mm, Dm)
        }
      }(null !== (hm = null === Bm || void 0 === Bm ? void 0 : Bm.WH) && void 0 !== hm ? hm : null, Pm, Hm);
      this.defaultGenerator = new lm(mm, Hm, dm, xm, Am, Dm, null, Im, Lm, km, Rm);
      const Nm = null !== (bm = null === Bm || void 0 === Bm ? void 0 : Bm.layers) && void 0 !== bm ? bm : [];
      ! function(mm, Hm) {
        for (const dm of mm) fU(dm, Hm);
        const Um = [...mm].sort(((mm, Hm) => mm.kH - Hm.kH));
        for (let dm = 1; dm < Um.length; dm++)
          if (Um[dm].kH < Um[dm - 1].RH) throw new Error(`Custom world-gen layers overlap: [${Um[dm-1].kH}, ${Um[dm-1].RH}) and [${Um[dm].kH}, ${Um[dm].RH})`)
      }(Nm, Hm), this.layerEntries = Nm.map((Um => ({
        layer: Um,
        generator: new lm(mm, Hm, dm, xm, Am, Dm, Um, null, Lm, km, Rm)
      })))
    }
    getChunk(mm, Hm, Um, dm) {
      for (const {
          layer: xm,
          generator: Am
        }
        of this.layerEntries)
        if (Um >= xm.kH && Um < xm.RH) return Am.getChunk(mm, Hm, Um - xm.lH, dm);
      return this.defaultGenerator.getChunk(mm, Hm, Um, dm)
    }
    setCaveFreeStarts(mm) {
      this.defaultGenerator.setCaveFreeStarts(mm);
      for (const {
          generator: Hm
        }
        of this.layerEntries) Hm.setCaveFreeStarts(mm)
    }
    getBiomeSelector() {
      return this.defaultGenerator.biomeSelector
    }
    getPrefabLootChests(mm, Hm, Um, dm, xm) {
      return this.defaultGenerator.getPrefabLootChests(mm, Hm, Um, dm, xm)
    }
    getGroundColumn(mm, Hm) {
      return this.defaultGenerator.getGroundColumn(mm, Hm)
    }
    getGroundColumns(mm, Hm) {
      return function(mm) {
        const Hm = new Int16Array(CU.z * CU.z * 2);
        let Um = 0;
        for (let dm = 0; dm < CU.z; dm++)
          for (let xm = 0; xm < CU.z; xm++) {
            const {
              lH: Am,
              hasWater: Dm,
              hasCaveOpening: Bm,
              isOccupied: Pm
            } = mm(dm, xm);
            Hm[Um++] = Am, Hm[Um++] = (Dm ? WU.Water : 0) | (Bm ? WU.CaveOpening : 0) | (Pm ? WU.Occupied : 0)
          }
        return Hm
      }(((Um, dm) => this.getGroundColumn(mm + Um, Hm + dm)))
    }
    getBiomeForestEdge(mm, Hm) {
      const Um = VU(((mm, Hm) => this.getBiomeSelector().getBiome(mm, Hm).biome), mm, Hm);
      for (;;) {
        const mm = Um.next();
        if (!0 === mm.done) return mm.value
      }
    }
    getTreeGenerator() {
      return this.defaultGenerator.treeGenerator
    }
    getOresForChunkColumn(mm, Hm) {
      return this.defaultGenerator.getOresForChunkColumn(mm, Hm)
    }
  }

  function fU(mm, Hm) {
    if (mm.kH >= mm.RH) throw new Error(`Custom world-gen layer has minY (${mm.kH}) >= maxY (${mm.RH})`);
    if (mm.kH % CU.z !== 0 || mm.RH % CU.z !== 0 || mm.lH % CU.z !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${CU.z}); got minY=${mm.kH}, maxY=${mm.RH}, groundY=${mm.lH}`);
    if (function(mm, Hm) {
        if (void 0 === (0, CU.F)(mm.pH, Hm)) throw new Error(`Custom world-gen caves lavaPitBlock "${mm.pH}" not found in blockMetadata`);
        if (mm.KH)
          for (const Um of mm.KH) GU(Um, Hm)
      }(mm.NH, Hm), 0 === mm.JH.length) throw new Error("Custom world-gen layer must have at least one biome");
    let Um = 0;
    for (const dm of mm.JH) iU(dm, Hm), Um += dm.frequency;
    if (Um <= 0) throw new Error("Custom world-gen layer biome frequencies must sum to > 0");
    for (const dm of mm.gH) md(dm, Hm)
  }

  function GU(mm, Hm) {
    const {
      blockName: Um,
      qH: dm,
      cH: xm,
      vH: Am
    } = mm;
    if (void 0 === (0, CU.F)(Um, Hm)) throw new Error(`Custom world-gen cave decoration blockName "${Um}" not found in blockMetadata`);
    if (!dm && !xm && !Am) throw new Error(`Custom world-gen cave decoration "${Um}" must allow at least one of floor/walls/ceiling anchoring`);
    if (xm)
      for (const Dm of ["meta|rot1|side", "meta|rot2|side", "meta|rot3|side", "meta|rot4|side"]) wU(Um, Dm, Hm);
    if (Am && wU(Um, "meta|rot1|top", Hm), YU(mm.XH, Um, "XH"), YU(mm.tH, Um, "tH"), !Number.isInteger(mm.jH) || mm.jH < 0) throw new Error(`Custom world-gen cave decoration "${Um}" minPlacements must be a non-negative integer, got ${mm.jH}`);
    if (!(0, CU.L)(mm.ZH) && (YU(mm.ZH.nH, Um, "depthRamp.deepClusterChance"), mm.ZH.oH <= mm.ZH.zH)) throw new Error(`Custom world-gen cave decoration "${Um}" deepY must be strictly smaller than shallowY, but ${mm.ZH.oH} <= ${mm.ZH.zH} `)
  }

  function wU(mm, Hm, Um) {
    const dm = `${mm}|${Hm}`;
    if (void 0 === (0, CU.F)(dm, Um)) throw new Error(`Custom world-gen cave decoration "${mm}" is missing directional variant "${dm}" required for wall/ceiling anchoring`)
  }

  function YU(mm, Hm, Um) {
    if (mm < 0 || mm > 1) throw new Error(`Custom world-gen cave decoration "${Hm}" ${Um} must be in [0, 1], got ${mm}`)
  }

  function iU(mm, Hm) {
    if (mm.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${mm.frequency}`);
    if (void 0 === (0, CU.F)(mm.TH, Hm)) throw new Error(`Custom world-gen biome topsoilBlock "${mm.TH}" not found in blockMetadata`);
    if (void 0 === (0, CU.F)(mm.eH, Hm)) throw new Error(`Custom world-gen biome lowsoilBlock "${mm.eH}" not found in blockMetadata`);
    if (0 === mm.SH.length) throw new Error("Custom world-gen biome must have at least one stoneType");
    for (const Um of mm.SH) {
      if (Um.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${Um.frequency}`);
      if (void 0 === (0, CU.F)(Um.blockName, Hm)) throw new Error(`Custom world-gen biome stoneType blockName "${Um.blockName}" not found in blockMetadata`)
    }
  }

  function md(mm, Hm) {
    if (void 0 === (0, CU.F)(mm.blockName, Hm)) throw new Error(`Custom world-gen ore blockName "${mm.blockName}" not found in blockMetadata`);
    if (mm.radius < 0) throw new Error(`Custom world-gen ore "${mm.blockName}" radius must be >= 0, got ${mm.radius}`);
    if (mm.EH <= 0) throw new Error(`Custom world-gen ore "${mm.blockName}" minDistBetweenDeposits must be > 0, got ${mm.EH}`);
    if (mm.kH > mm.RH) throw new Error(`Custom world-gen ore "${mm.blockName}" minY (${mm.kH}) must be <= maxY (${mm.RH})`);
    if (mm.VH < 0 || mm.VH > 1) throw new Error(`Custom world-gen ore "${mm.blockName}" spawnChance must be in [0, 1], got ${mm.VH}`)
  }
  class Hd {
    constructor() {
      this.numbers = [], this.units = []
    }
    f() {
      for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
      for (const dm of Hm) this.numbers.push(dm)
    }
    bool(mm) {
      this.numbers.push(mm ? 1 : 0)
    }
    opt(mm) {
      this.bool(null !== mm), null !== mm && this.f(mm)
    }
    str(mm) {
      this.numbers.push(mm.length);
      for (let Hm = 0; Hm < mm.length; Hm++) this.units.push(mm.charCodeAt(Hm))
    }
    octaves(mm) {
      this.numbers.push(mm.seeds.length), mm.seeds.forEach(((Hm, Um) => {
        this.str(Hm), this.f(mm.amplitudes[Um], mm.frequencies[Um])
      }))
    }
    points(mm) {
      this.str(mm.seed), this.f(mm.gridSize, mm.minDistance, mm.shapeSize)
    }
    jitter(mm) {
      this.str(mm.seed), this.f(mm.gridSize, mm.minDistance)
    }
    EB(mm) {
      this.f(mm.cumulative.length, ...mm.cumulative)
    }
    encoded() {
      return [Float64Array.from(this.numbers), Uint16Array.from(this.units)]
    }
  }
  const Ud = new Int32Array(0);

  function dd(mm, Hm) {
    const Um = new Error(Hm);
    throw mm(Um), Um
  }

  function xd(mm) {
    return Hm => {
      try {
        return Hm()
      } catch (Um) {
        throw mm(Um), Um
      }
    }
  }

  function Ad(mm, Hm, Um) {
    let {
      wasmView: dm,
      WasmBufferView: xm
    } = Hm;
    const Am = mm.Ra;
    let Dm = null;
    const Bm = mm => dd(Um, `world-gen fill has no fill ${mm}`),
      Pm = xd(Um);
    return {
      addFill: Hm => {
        const [Um, dm] = function(mm) {
          const Hm = new Hd;
          Hm.f(mm.JH.length);
          for (const Um of mm.JH) "wasteland" in Um ? Hm.f(2) : "snow" in Um ? Hm.f(1, Um.snow, Um.stone, Um.grass, Um.rockyDirt, Um.dirt) : Hm.f(0, Um.topsoil, Um.lowsoil);
          Hm.f(mm.NH.length);
          for (const Um of mm.NH) "EB" in Um ? (Hm.bool(!0), Hm.EB(Um.EB), Hm.f(...Um.values)) : (Hm.bool(!1), Hm.f(Um.block));
          return Hm.f(mm.priority.length, ...mm.priority), Hm.f(mm.bedrock, mm.dirt, mm.grass), Hm.bool(null !== mm.overlays), null !== mm.overlays && function(mm, Hm) {
            const {
              trees: Um
            } = Hm;
            mm.f(Um.maxHeight, Um.types.length);
            for (const dm of Um.types) mm.bool(null !== dm), null !== dm && (mm.f(dm.trunk, dm.trunkBase, dm.leaves), mm.bool(null !== dm.leavesWithDrop), null !== dm.leavesWithDrop && mm.f(dm.leavesWithDrop), mm.f(dm.canopy));
            for (const {
                bottomOffset: dm,
                topOffset: xm,
                radius: Am,
                levels: Dm
              }
              of Um.canopies) {
              mm.f(dm, xm, Am);
              for (const Hm of Dm) mm.bool(null !== Hm), null !== Hm && mm.f(Hm.length, ...Hm)
            }
            mm.f(Um.dead, Um.fallenLog, Um.deadWoods.length, ...Um.deadWoods, ...Um.vines), mm.str(Hm.seed), mm.jitter(Hm.riverbed), mm.f(Hm.spanWater, Hm.stillWater, Hm.sand, Hm.clay, Hm.chalk)
          }(Hm, mm.overlays), Hm.encoded()
        }(Hm);
        return Pm((() => mm.aa(Um, dm)))
      },
      addSchematic: (Hm, Um, dm, xm, Am) => Pm((() => mm.sa(Hm, Um, dm, xm, Am))),
      addLook: (Hm, Um, dm) => Pm((() => mm.Ia(Hm, Um, dm))),
      fillColumn: (Hm, Um, dm, xm, Am) => {
        const Dm = Pm((() => {
          var Dm, Bm, Pm;
          return mm.la(Hm, Um, dm, Am.heightmap, Am.biomeIds, Am.stoneIds, Am.NH, Am.gH, Am.KH, Am.banks, Am.flora, Am.trees, Am.water, Am.lilyPads, Am.hasWater, null !== (Dm = Am.prefabs) && void 0 !== Dm ? Dm : Ud, null !== Am.prefabs, Am.minTerrainHeight, Am.maxTerrainHeight, null !== (Bm = null === xm || void 0 === xm ? void 0 : xm.x) && void 0 !== Bm ? Bm : NaN, null !== (Pm = null === xm || void 0 === xm ? void 0 : xm.z) && void 0 !== Pm ? Pm : NaN)
        }));
        return 3 === Dm && Bm(Hm), Dm === ZU.p
      },
      fillChunk: (mm, Hm, dm, xm, Dm) => {
        let Pm;
        try {
          var Lm, Fm;
          Pm = Am(mm, Hm, dm, xm, null !== (Lm = null === Dm || void 0 === Dm ? void 0 : Dm.x) && void 0 !== Lm ? Lm : NaN, null !== (Fm = null === Dm || void 0 === Dm ? void 0 : Dm.z) && void 0 !== Fm ? Fm : NaN)
        } catch (hm) {
          throw Um(hm), hm
        }
        return 3 === Pm ? Bm(mm) : Pm
      },
      fillOut: () => Pm((() => (Dm ??= new xm(Uint16Array, mm.Na(), 32768), Dm.view()))),
      fillChests: Hm => Pm((() => dm(Int32Array, mm.ka(), 4 * Hm)))
    }
  }

  function Dd(mm, Hm, Um, dm) {
    let {
      wasmView: xm
    } = Hm;
    const Am = xd(Um),
      Dm = (mm, Hm) => 3 === mm ? dd(Um, `world-gen has no ${Hm}`) : mm;
    return {
      makeChunk: (Hm, Um, xm, Bm, Pm, Lm, Fm) => {
        const hm = Am((() => {
          var Am, Dm;
          return 0 !== Lm.length && dm(Lm), mm.Fa(Hm, Um, xm, Bm, Pm, Lm.length, null !== (Am = null === Fm || void 0 === Fm ? void 0 : Fm.x) && void 0 !== Am ? Am : NaN, null !== (Dm = null === Fm || void 0 === Fm ? void 0 : Fm.z) && void 0 !== Dm ? Dm : NaN)
        }));
        return Dm(hm, `terrain ${Hm} or fill ${Um}`)
      },
      chunkPrefabs: () => Am((() => xm(Float64Array, mm.ba(), mm.ha()).slice())),
      finishChunk: (Hm, Um, dm, xm, Bm) => {
        const Pm = Am((() => mm.La(Hm, Um, dm, xm, Bm)));
        return Dm(Pm, `fill ${Hm}`)
      }
    }
  }

  function Bd(mm, Hm) {
    mm.f(Hm.multiplier, Hm.offset)
  }

  function Pd(mm) {
    const Hm = new Hd;
    return Hm.str(mm.seed),
      function(mm, Hm) {
        mm.f(Hm.slots, Hm.qualities.length);
        for (const Um of Hm.qualities) {
          mm.f(Um.categories.length);
          for (const Hm of Um.categories) {
            Bd(mm, Hm.numItems), mm.EB(Hm.EB), mm.f(Hm.items.length);
            for (const Um of Hm.items) {
              mm.str(Um.name), mm.bool(null !== Um.amount), null !== Um.amount && Bd(mm, Um.amount), mm.bool(null !== Um.mob), null !== Um.mob && mm.str(Um.mob), mm.f(Um.perks.length);
              for (const Hm of Um.perks) mm.str(Hm)
            }
          }
          mm.f(Um.enchantProbability), mm.str(Um.tier), mm.f(Um.enchantments)
        }
        mm.EB(Hm.adjectives), mm.f(Hm.adjectiveNames.length);
        for (const Um of Hm.adjectiveNames) mm.str(Um);
        mm.str(Hm.alphabet)
      }(Hm, mm), Hm.encoded()
  }
  const Ld = new Float64Array(0),
    Fd = new Uint16Array(0);
  const hd = new WeakMap;

  function bd(mm, Hm, Um) {
    var dm;
    const {
      wasmView: xm,
      WasmBufferView: Am
    } = Hm, Dm = mm.Xa, Bm = mm.Da;
    let Pm = null;
    const Lm = () => (Pm ??= {
        heights: new Am(Float64Array, mm.Pa(), 2048),
        chunk: new Am(Int16Array, mm.Aa(), 32768),
        column: new Am(Float64Array, mm.Ba(), 32)
      }, Pm),
      Fm = (mm, Hm) => 1 === mm || 0 !== mm && dd(Um, `world-gen caves has no generator ${Hm}`);
    let hm = null;
    const bm = () => (hm ??= {
        fixed: new Am(Float64Array, mm.Ta(), 5 * ZU.v),
        heightmap: new Am(Int16Array, mm.ea(), 4096),
        biomeIds: new Am(Int16Array, mm.na(), 1024),
        stoneIds: new Am(Int16Array, mm.Sa(), 1024),
        NH: new Am(Int16Array, mm.oa(), 32768),
        column: new Am(Float64Array, mm.ua(), 6)
      }, hm),
      am = (mm, Hm) => {
        if (0 === Hm.length) return;
        const Um = mm.fixed.view();
        Hm.forEach(((mm, Hm) => {
          const dm = 5 * Hm;
          Um[dm] = mm.bottomLeftX, Um[dm + 1] = mm.bottomLeftZ, Um[dm + 2] = mm.topRightX, Um[dm + 3] = mm.topRightZ, Um[dm + 4] = mm.floorY
        }))
      },
      km = mm => dd(Um, `world-gen terrain has no generator ${mm}`),
      Rm = (mm, Hm) => 1 === mm || 3 === mm || 0 === mm ? mm : km(Hm),
      lm = mm.Ja,
      Im = mm.ra;
    let Nm = null,
      sm = null;
    const pm = new TextDecoder,
      Mm = xd(Um),
      Km = mm.ta,
      Qm = null !== (dm = hd.get(Km)) && void 0 !== dm ? dm : {
        value: 0
      };
    return hd.set(Km, Qm), {
      fill: Ad(mm, Hm, Um),
      chunk: Dd(mm, Hm, Um, (mm => {
        am(bm(), mm)
      })),
      generation: Qm,
      reset: () => {
        Qm.value++, Mm((() => {
          Km()
        }))
      },
      addOctaves: (Hm, Um, dm) => {
        const [xm, Am] = Rd(Hm);
        return Mm((() => mm.ca(xm, Am, Float64Array.from(Um), Float64Array.from(dm))))
      },
      addThreshold: (Hm, Um, dm, xm, Am, Dm) => {
        const [Bm, Pm] = Rd(Hm);
        return Mm((() => mm.va(Bm, Pm, Float64Array.from(Um), Float64Array.from(dm), Float64Array.from(xm), Am, Dm)))
      },
      octaves: (mm, Hm, dm) => {
        let xm;
        try {
          xm = Dm(mm, Hm, dm)
        } catch (Am) {
          throw Um(Am), Am
        }
        return xm !== xm && Hm - Hm === 0 && dm - dm === 0 ? dd(Um, `world-gen noise has no octaves ${mm}`) : xm
      },
      poissonCell: (Hm, Um, dm, xm, Am) => {
        var Dm;
        const Bm = kd(Hm);
        return null !== (Dm = Mm((() => mm.ja(Bm, Um, dm, xm, Am)))) && void 0 !== Dm ? Dm : null
      },
      poissonCellVariable: (Hm, Um, dm, xm, Am, Dm, Bm) => {
        const Pm = kd(Hm),
          Lm = {
            threw: !1,
            error: void 0
          },
          Fm = (mm, Hm) => {
            try {
              return Bm(mm, Hm)
            } catch (Um) {
              return Lm.threw = !0, Lm.error = Um, NaN
            }
          },
          hm = Mm((() => mm.Za(Pm, Um, dm, xm, Am, Dm, Fm)));
        if (Lm.threw) throw Lm.error;
        return null !== hm && void 0 !== hm ? hm : null
      },
      addCaves: Hm => {
        const Um = kd(Hm);
        return Mm((() => mm.da(Um)))
      },
      cavesChunk: (Hm, Um, dm, xm) => {
        const Am = Mm((() => (Lm().heights.view().set(xm), mm.xa(Hm, Um, dm))));
        return Fm(Am, Hm) ? Lm().chunk.view().slice() : null
      },
      cavesColumn: (mm, Hm, dm, xm, Am) => {
        let Dm, Pm;
        try {
          Pm = Lm().column, Dm = Bm(mm, Hm, dm, xm, Am)
        } catch (hm) {
          throw Um(hm), hm
        }
        return Fm(Dm, mm) ? Pm.view() : null
      },
      addTerrain: (Hm, Um, dm, xm) => {
        const [Am, Dm] = function(mm) {
          const Hm = new Hd;
          Hm.str(mm.seed), Hm.f(mm.JH.length);
          for (const Am of mm.JH) {
            const {
              height: mm
            } = Am;
            if ("octaves" === mm.kind) Hm.f(0), Hm.octaves(mm.octaves);
            else if ("wasteland" === mm.kind) {
              const {
                tables: Um
              } = mm;
              Hm.f(2, Um.look, Um.heights.length);
              for (const mm of Um.heights) Hm.octaves(mm);
              Hm.f(Um.canyonCut, Um.outcropChance, Um.lowsoil, Um.strataDepth)
            } else Hm.f(1, mm.ridgedAmplitude), Hm.octaves(mm.ridged1), Hm.octaves(mm.ridged2), Hm.octaves(mm.nonRidged);
            Hm.f(Am.offsettedHeight), Hm.bool(Am.hasScatteredLakes), Hm.f(Am.minDistanceFromOrigin, Am.waterKept)
          }
          Hm.f(mm.entries.length);
          for (const Am of mm.entries) Hm.f(Am.biome, Am.frequency, Am.altEntry, Am.stoneIds.length, ...Am.stoneIds, ...Am.stoneFrequencies, Am.stonesTotalFrequency);
          Hm.f(mm.biomesTotalFrequency), Hm.points(mm.biomePoints), Hm.octaves(mm.biomeOffset), Hm.f(mm.biomeOffsetBound), Hm.octaves(mm.globalOffset), Hm.octaves(mm.perturb), Hm.bool(mm.IH);
          const {
            water: Um
          } = mm;
          Hm.str(Um.seed), Hm.f(Um.gridSize, Um.cellCenterMaxOffset, Um.riverMaxWidth, Um.riverMaxWidthAtFlux, Um.lakeMinRadius, Um.lakeMaxRadius, Um.lakeMaxRadiusAtFlux, Um.noLakeFluxCutoff, Um.widthOffset, Um.needOutsideWaterDist), Hm.octaves(Um.lakeRadiusNoise), Hm.f(Um.lakeRadiusNoiseAmplitude);
          const dm = mm.scatteredLakes;
          Hm.str(dm.seed), Hm.points(dm.points), Hm.f(dm.minRadius, dm.maxRadius, dm.minGapFromHydrologyWater, dm.needOutsideWaterDist), Hm.octaves(dm.lakeRadiusNoise), Hm.f(dm.lakeRadiusNoiseAmplitude);
          const {
            wasteland: xm
          } = mm;
          if (Hm.bool(null !== xm), null !== xm) {
            Hm.f(xm.salt);
            for (const mm of [xm.globalHeight, xm.canyon, xm.canyonWarp, xm.canyonMask, xm.patch, xm.fine]) Hm.octaves(mm);
            Hm.f(...xm.blocks)
          }
          return Hm.encoded()
        }(Hm), [Bm, Pm] = null === dm ? [Ld, Fd] : function(mm) {
          const Hm = new Hd;
          Hm.str(mm.seed), Hm.f(mm.gH.length);
          for (const dm of mm.gH) Hm.f(dm.XP, dm.radius, dm.kH, dm.RH, dm.VH), Hm.jitter(dm.points);
          const {
            KH: Um
          } = mm;
          Hm.jitter(Um.points), Hm.f(Um.configs.length);
          for (const dm of Um.configs) {
            Hm.f(dm.anchors.length);
            for (const mm of dm.anchors) Hm.f(...mm.offset, mm.XP), Hm.bool(mm.below);
            Hm.f(dm.clusterBoxSize, dm.tH, dm.jH, dm.XH), Hm.bool(null !== dm.ramp), null !== dm.ramp && Hm.f(...dm.ramp)
          }
          Hm.f(Um.maxHalfBox, Um.air.length);
          for (const dm of Um.air) Hm.bool(dm);
          Hm.f(mm.floras.length);
          for (const dm of mm.floras) {
            Hm.str(dm.seed), Hm.f(...dm.chances, ...dm.ids, dm.cactusChance, dm.maxCactusHeight);
            const {
              flowers: mm
            } = dm;
            if (Hm.bool(null !== mm), null !== mm) {
              Hm.points(mm.points), Hm.f(mm.flowers.length);
              for (const Um of mm.flowers) Hm.f(Um.patchChance, Um.insidePatchSpawnChance, Um.patchRadius, Um.XP);
              Hm.f(mm.maxPatchRadius, mm.totalPatchChance)
            }
          }
          Hm.f(mm.JH.length);
          for (const dm of mm.JH) {
            Hm.f(dm.topwaterBlock), Hm.bool(dm.hasScatteredLakes), Hm.f(dm.maxFloraHeight);
            const {
              flora: mm
            } = dm;
            Hm.bool("number" !== typeof mm), "number" === typeof mm ? Hm.f(mm) : Hm.f(mm.salt, ...mm.chances, mm.outcropChance)
          }
          return Hm.f(mm.baseFlora, mm.lilyPadId), Hm.encoded()
        }(dm), [Lm, Fm] = null === xm ? [Ld, Fd] : function(mm) {
          const Hm = new Hd;
          Hm.str(mm.seed), Hm.f(mm.prefabRadius, mm.zC.length);
          for (const Um of mm.zC) Hm.f(Um.prefabType, Um.density), Hm.jitter(Um.points);
          Hm.EB(mm.rotation), Hm.EB(mm.mirror), Hm.f(mm.rotationValues.length, ...mm.rotationValues), Hm.f(mm.mirrorValues.length);
          for (const Um of mm.mirrorValues) Hm.bool(Um);
          Hm.f(mm.prefabs.length);
          for (const Um of mm.prefabs) {
            Hm.f(...Um.dims), Hm.bool(Um.centreGrounding), Hm.f(Um.groundingPoints.length);
            for (const mm of Um.groundingPoints) Hm.f(...mm);
            Hm.f(Um.groundingRadius), Hm.bool(null !== Um.underground), null !== Um.underground && Hm.f(...Um.underground), Hm.f(Um.yOffset), Hm.bool(Um.transformations), Hm.f(Um.clearingRadiusSq);
            for (const mm of [Um.chests, Um.spawners]) {
              Hm.f(mm.length);
              for (const Um of mm) Hm.f(...Um.local), Hm.EB(Um.EB)
            }
          }
          Hm.f(mm.JH.length);
          for (const Um of mm.JH) {
            for (const mm of Um.tables) Hm.bool(null !== mm), null !== mm && (Hm.f(mm.density), Hm.EB(mm.EB), Hm.f(mm.prefabs.length, ...mm.prefabs));
            Hm.opt(Um.lakeEdgeMax), Hm.opt(Um.maxRelief), Hm.bool(Um.clearsSinkholes), Hm.opt(Um.treeMinDist), Hm.f(Um.densityDist, Um.treeChances.length);
            for (const mm of Um.treeChances) Hm.f(...mm);
            Hm.f(Um.totalTreeChance)
          }
          Hm.points(mm.treePoints), Hm.f(mm.treeMin, mm.treeMax, mm.maxTreeRadius, mm.treeInfos.length);
          for (const Um of mm.treeInfos) Hm.f(Um.minHeight, Um.maxHeight, Um.vineProbability);
          return Hm.f(mm.fallenLogType), Hm.encoded()
        }(xm);
        return Mm((() => mm.Ca(Am, Dm, null !== Um && void 0 !== Um ? Um : 4294967295, Bm, Pm, Lm, Fm)))
      },
      terrainChunk: (Hm, Um, dm, xm, Am) => {
        const Dm = Mm(bm),
          Bm = Mm((() => {
            var Bm, Pm;
            return am(Dm, xm), mm.za(Hm, Um, dm, xm.length, null !== (Bm = null === Am || void 0 === Am ? void 0 : Am.x) && void 0 !== Bm ? Bm : NaN, null !== (Pm = null === Am || void 0 === Am ? void 0 : Am.z) && void 0 !== Pm ? Pm : NaN)
          }));
        return 0 === Rm(Bm, Hm) ? null : {
          heightmap: Dm.heightmap.view(),
          biomeIds: Dm.biomeIds.view(),
          stoneIds: Dm.stoneIds.view(),
          NH: 1 === Bm ? Dm.NH.view() : null
        }
      },
      terrainColumn: (mm, Hm, dm, xm, Am, Dm, Bm) => {
        let Pm, Lm;
        try {
          var Fm, hm;
          const Um = bm();
          Lm = Um.column, am(Um, Dm), Pm = lm(mm, Hm, dm, xm, Am, Dm.length, null !== (Fm = null === Bm || void 0 === Bm ? void 0 : Bm.x) && void 0 !== Fm ? Fm : NaN, null !== (hm = null === Bm || void 0 === Bm ? void 0 : Bm.z) && void 0 !== hm ? hm : NaN)
        } catch (km) {
          throw Um(km), km
        }
        return 1 === Rm(Pm, mm) ? Lm.view() : null
      },
      terrainSurface: (Hm, Um, dm, Dm) => 1 !== ((mm, Hm) => 1 === mm || 0 === mm ? mm : km(Hm))(Mm((() => Im(Hm, Um, dm, Dm))), Hm) ? null : Mm((() => (Nm ??= new Am(Float64Array, mm.ga(), 15), function(mm, Hm, Um) {
        const [dm, xm, Am, Dm, Bm, Pm, Lm, Fm] = Hm, hm = Hm[8], bm = Hm[9], am = 1 === Hm[10], km = mm(Int32Array, dm, Am + Dm + Bm + Pm + Lm);
        let Rm = 0;
        const lm = mm => {
            const Hm = km.slice(Rm, Rm + mm);
            return Rm += mm, Hm
          },
          Im = lm(Am),
          Nm = lm(Dm),
          sm = lm(Bm),
          pm = lm(Pm),
          Mm = lm(Lm);
        let Km = null;
        if (Um & ZU.S) {
          const Hm = mm(Float64Array, xm, Fm);
          Km = [];
          for (let mm = 0; mm + 3 < Hm.length; mm += 4) Km.push({
            x: Hm[mm],
            y: Hm[mm + 1],
            z: Hm[mm + 2],
            XP: Hm[mm + 3]
          })
        }
        const [Qm, qm, cm, Xm] = Hm.subarray(11, 15), tm = 0 === Xm ? null : mm(Float64Array, Qm, qm + cm);
        return {
          gH: Um & ZU.T ? Im : null,
          KH: Km,
          surface: Um & ZU.U ? {
            minTerrainHeight: hm,
            maxTerrainHeight: bm,
            hasWater: am,
            water: Nm,
            banks: sm,
            flora: pm,
            lilyPads: Mm
          } : null,
          prefabs: null !== tm && Xm & ZU.L ? tm.slice(0, qm) : null,
          trees: null !== tm && Xm & ZU.O ? tm.slice(qm, qm + cm) : null
        }
      }(xm, Nm.view(), Dm)))),
      addLoot: Hm => {
        const [Um, dm] = Pd(Hm);
        return Mm((() => mm.Ka(Um, dm)))
      },
      lootChest: (Hm, dm, Dm, Bm, Pm) => {
        let Lm, Fm = null;
        try {
          if (Lm = mm.Qa(Hm, dm, Dm, Bm, Pm), 1 === Lm) {
            sm ??= new Am(Float64Array, mm.qa(), 2);
            const [Hm, Um] = sm.view();
            Fm = pm.decode(xm(Uint8Array, Hm, Um))
          }
        } catch (hm) {
          throw Um(hm), hm
        }
        return 1 === Lm || 0 === Lm ? Fm : dd(Um, `world-gen loot has no generator ${Hm}`)
      }
    }
  }

  function kd(mm) {
    const Hm = new Uint16Array(mm.length);
    return ld(mm, Hm, 0), Hm
  }

  function Rd(mm) {
    let Hm = 0;
    for (const Am of mm) Hm += Am.length;
    const Um = new Uint16Array(Hm),
      dm = new Uint32Array(mm.length);
    let xm = 0;
    return mm.forEach(((mm, Hm) => {
      xm = ld(mm, Um, xm), dm[Hm] = mm.length
    })), [Um, dm]
  }

  function ld(mm, Hm, Um) {
    for (let dm = 0; dm < mm.length; dm++) Hm[Um + dm] = mm.charCodeAt(dm);
    return Um + mm.length
  }
  const Id = "buildAFactory2/wasteland",
    Nd = {
      blockName: "Uranium Ore",
      radius: 2,
      EH: 10,
      kH: -98,
      RH: -78,
      VH: .4
    },
    sd = [{
      blockName: "Copper Ore",
      radius: 2,
      EH: 6,
      kH: -40,
      RH: 20,
      VH: .6
    }, {
      blockName: "Voltite Ore",
      radius: 2,
      EH: 10,
      kH: -75,
      RH: -55,
      VH: .4
    }],
    pd = {
      name: Id,
      GH: null
    };
  const Md = {
    [Id]: () => Um(66809).c
  };
  Math.round(29.999999999999996);
  const Kd = 0,
    Qd = 1,
    qd = 2,
    cd = 32;
  const vd = "1336701983750492191";

  function Xd() {
    {
      if ("undefined" === typeof window) return !1;
      const mm = window.location.hostname;
      return mm.includes("preprod") || mm.includes(vd)
    }
  }
  const td = [8, 11, 15, 16, 17, 18, 19],
    jd = [];
  for (let Yd = 0; Yd <= 30; Yd++) td.includes(Yd) || jd.push(10 * Yd);
  const Zd = jd;
  Zd.filter((mm => 0 !== mm));
  const Cd = function(mm) {
      if (void 0 === mm || "" === mm) return 0;
      const Hm = Number(mm);
      if (!Zd.includes(Hm)) throw new Error(`Invalid port offset "${mm}". Must be one of: ${Zd.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
      return Hm
    }("0"),
    nd = 4500;

  function od(mm, Hm) {
    const Um = {};
    for (const dm of Object.keys(mm)) Um[dm] = mm[dm] + Hm;
    return Um
  }
  const zd = {
      1: 6585,
      2: 6586,
      3: 6587
    },
    Jd = {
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
    ud = {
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
  ! function(mm) {
    const Hm = Xd() ? zd : Jd;
    od(Hm, mm), od(ud, mm)
  }(Cd);
  const Td = {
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
  !0 === Td.offlineMode && (console.log("Booting in offline mode..."), !1 === Td.useLocalDatabase && console.log("useLocalDatabase is false in offline mode. Setting useLocalDatabase to true."), Td.useLocalDatabase = !0, !0 === Td.greenlightChecksEnabled && console.log("greenlightChecksEnabled is true in offline mode. Setting greenlightChecksEnabled to false."), Td.greenlightChecksEnabled = !1, Td.useBillingSandbox = !0);
  const ed = 10,
    Sd = 3,
    rd = (Td.greenlightChecksEnabled, Td.greenlightChecksEnabled, {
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
  const gd = new Set;
  for (const Yd in rd) {
    const mm = rd[Yd].code;
    if (gd.has(mm)) throw new Error(`Duplicate leave code: ${mm}`);
    gd.add(mm)
  }! function() {
    const mm = Ed(ed + 1, Sd + 1);
    let Hm = mm;
    for (; yd(Hm) < mm;) Hm++
  }();

  function yd(mm) {
    return mm - Math.floor(mm / 6)
  }

  function Ed(mm, Hm) {
    const Um = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && Hm >= 2 && mm >= 2.5,
      dm = Math.max(mm, Hm);
    let xm = 0;
    for (let Am = -dm; Am <= dm; Am++)
      for (let Dm = -dm; Dm <= dm; Dm++)
        for (let Bm = -dm; Bm <= dm; Bm++) Vd(mm, Hm, Am, Um && 1 === Math.abs(Dm) ? 0 : Dm, Bm) && xm++;
    return xm
  }

  function Vd(mm, Hm, Um, dm, xm) {
    const Am = Um * Um + xm * xm;
    return mm === Hm ? Am + dm * dm <= mm * mm : mm > Hm ? Math.abs(dm) <= Hm && Am + dm * dm <= mm * mm : Am <= mm * mm && Am + dm * dm <= Hm * Hm
  }
  const Wd = 65536;
  ! function(mm) {
    const Hm = 6815744 + (Um = mm, Math.floor(33554432 * Um / 6144)) + 135680 * mm;
    var Um;
    Math.ceil((85983232 + Hm) / Wd)
  }(6144);
  const Od = 67108864;
  const fd = "the block and item tables did not load";

  function Gd(mm) {
    return function(mm) {
      return pU((() => mm), dm)
    }(mm)
  }
  const wd = globalThis.WorkerGlobalScope;
  if (void 0 !== wd && globalThis instanceof wd) {
    const mm = Promise.all([Um.e(102), Um.e(104), Um.e(103), Um.e(105), Um.e(101), Um.e(97)]).then((() => Um(68758))).then((mm => {
      let {
        worldGenMetadata: Hm
      } = mm;
      return Hm
    }));
    mm.catch((() => {})),
      function(mm, Hm) {
        let {
          initWasm: Um = Gd,
          terrains: dm,
          loadTables: xm,
          now: Am,
          loadNoise: Dm = cU
        } = Hm, Bm = 0, Pm = null, Lm = null, bm = null, am = null, km = new Uint16Array(0), Rm = !1, lm = null;
        const Im = mm => (lm ??= function(mm) {
            return {
              ...hm(mm, IU, NU),
              memoryBytes: sU().buffer.byteLength
            }
          }(mm), lm),
          Nm = function(mm, Hm, Um) {
            let dm = 0,
              xm = -1,
              Am = !1;
            const Dm = () => {
              if (Am) return;
              let Dm;
              dm = 0;
              try {
                Dm = mm.stats()
              } catch (Bm) {
                return Am = !0, void Um(Bm)
              }
              xm = Dm.memoryBytes, Hm(Dm)
            };
            return {
              now: Dm,
              afterJob: () => {
                dm++, (dm >= 64 || mm.memoryBytes() !== xm) && Dm()
              }
            }
          }(XU(), (Hm => {
            mm.postMessage({
              type: "memory",
              stats: Hm
            })
          }), (Hm => {
            Lm = null, mm.postMessage({
              type: "lost",
              reason: `its memory stats trapped (${String(Hm)})`,
              trap: Im(Hm)
            })
          })),
          sm = (mm, Hm) => {
            if (!Lm) throw new Error("no encoder");
            try {
              var Um, dm;
              if (mm !== km && mm === (null === (Um = bm) || void 0 === Um || null === (dm = Um.fill) || void 0 === dm ? void 0 : dm.fillOut())) Lm.Wa(Hm);
              else {
                const Um = Lm.Va();
                new Uint16Array(sU().buffer, Um, mm.length).set(mm), Lm.encode(Hm)
              }
              const xm = function(mm) {
                return String.fromCharCode(...new Uint8Array(sU().buffer, mm.Oa(), 32))
              }(Lm);
              return Rm = !0, xm
            } catch (xm) {
              throw Im(xm), xm
            }
          };
        mm.onmessage = Hm => {
          let {
            data: hm
          } = Hm;
          switch (hm.type) {
            case "start":
              Bm = hm.Bb, km = new Uint16Array(Bm * Bm * Bm),
                function(Hm) {
                  if (32 === Bm)
                    if (Um(Hm)) {
                      try {
                        XU().setCeiling(Od)
                      } catch (dm) {
                        return void mm.postMessage({
                          type: "lost",
                          reason: `the memory ceiling was not set (${String(dm)})`
                        })
                      }
                      try {
                        bm = bd(Dm(), {
                          wasmView: tU,
                          WasmBufferView: jU
                        }, Im)
                      } catch (dm) {
                        return void mm.postMessage({
                          type: "lost",
                          reason: `world-gen noise did not start (${String(dm)})`
                        })
                      }
                      try {
                        Lm = new(cU().yb)
                      } catch (dm) {
                        return void mm.postMessage({
                          type: "lost",
                          reason: `GeneratedChunkEncoder did not start (${String(dm)})`
                        })
                      }
                      xm().then((Hm => {
                        Pm = Hm, mm.postMessage({
                          type: "started"
                        }), Nm.now()
                      }), (Hm => {
                        mm.postMessage({
                          type: "lost",
                          reason: `${fd} (${String(Hm)})`
                        })
                      }))
                    } else mm.postMessage({
                      type: "lost",
                      reason: `wasm did not start (${RU()})`
                    });
                  else mm.postMessage({
                    type: "lost",
                    reason: `chunk size ${Bm} is not the encoder's 32`
                  })
                }(hm.module);
              break;
            case "seed": {
              const {
                settings: mm
              } = hm;
              if (am = null, null === mm) break;
              if (null === Pm || null === bm) throw new Error("a map's seed before the worker started");
              try {
                bm.reset();
                const Hm = Pm;
                am = (0, ZU.ib)(bm, (() => new OU(Bm, Hm.blockMetadata, Hm.itemMetadata, mm.BH, !1, mm.PH, mm.hH, dm, sm, {
                  mU: mm.mU
                })))
              } catch (pm) {
                console.error("[bloxd-wasm-client] the map's world generator did not start", pm)
              }
              break
            }
            case "generate":
              ! function(Hm, Um, dm, xm, Dm) {
                var Pm;
                if (null !== lm || !Lm) return void mm.postMessage({
                  type: "result",
                  ticket: Hm,
                  status: qd,
                  workerUs: 0,
                  bytes: Dm,
                  len: 0,
                  trap: null !== (Pm = lm) && void 0 !== Pm ? Pm : Im(new Error("no encoder"))
                }, [Dm]);
                Rm = !1;
                const hm = Am();
                let sm = !1;
                if (am && bm) {
                  km.fill(0);
                  const mm = am;
                  sm = void 0 !== (0, ZU.ib)(bm, (() => mm.getChunk(Fm()(km, [Bm, Bm, Bm]), Um, dm, xm)))
                }
                const Mm = (Km = hm, Qm = Am(), Math.min(4294967295, Math.max(0, Math.round(1e3 * (Qm - Km)))));
                var Km, Qm;
                let qm = null;
                if (null === lm && sm && Rm) try {
                  qm = function(mm, Hm) {
                    const Um = mm.fa(),
                      dm = cd + Um,
                      xm = Hm.byteLength >= dm ? Hm : new ArrayBuffer(dm),
                      Am = sU().buffer,
                      Dm = new Uint8Array(xm, 0, dm);
                    return Dm.set(new Uint8Array(Am, mm.Oa(), cd)), Dm.set(new Uint8Array(Am, mm.Ga(), Um), cd), {
                      bytes: xm,
                      len: dm
                    }
                  }(Lm, Dm)
                } catch (pm) {
                  Im(pm)
                }
                null !== lm ? (Lm = null, mm.postMessage({
                  type: "result",
                  ticket: Hm,
                  status: qd,
                  workerUs: Mm,
                  bytes: Dm,
                  len: 0,
                  trap: lm
                }, [Dm])) : null === qm ? mm.postMessage({
                  type: "result",
                  ticket: Hm,
                  status: Qd,
                  workerUs: Mm,
                  bytes: Dm,
                  len: 0
                }, [Dm]) : qm.bytes === Dm ? mm.postMessage({
                  type: "result",
                  ticket: Hm,
                  status: Kd,
                  workerUs: Mm,
                  bytes: Dm,
                  len: qm.len
                }, [Dm]) : mm.postMessage({
                  type: "result",
                  ticket: Hm,
                  status: Kd,
                  workerUs: Mm,
                  bytes: qm.bytes,
                  len: qm.len,
                  spare: Dm
                }, [qm.bytes, Dm]), null === lm && Nm.afterJob()
              }(hm.ticket, hm.x, hm.y, hm.z, hm.bytes)
          }
        }
      }(globalThis, {
        terrains: Md,
        loadTables: () => mm,
        now: () => performance.now()
      })
  }
})();