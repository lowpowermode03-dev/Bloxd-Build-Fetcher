export const id = 208;
export const ids = [208];
export const modules = {
  11086: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => jm,
      e: () => Zm,
      h: () => cm,
      i: () => qm
    });
    var dm = Um(6449);
    const xm = 8,
      Am = 3,
      Dm = 1,
      Bm = 2,
      Pm = 4,
      Lm = 8,
      Fm = 16,
      hm = 32,
      bm = 64,
      am = 128,
      km = 256,
      Rm = 512,
      lm = 1024,
      Im = 2048,
      Nm = 4096,
      sm = 16384,
      pm = 32768,
      Mm = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", dm.l, dm.i];

    function Km(mm) {
      if (!mm) return 0;
      const Hm = Mm.indexOf(mm);
      if (Hm <= 0) throw new Error(`"${mm}" is not a shader pack hook function`);
      return Hm
    }

    function Qm(mm) {
      if (0 === mm) return null;
      const Hm = Mm[mm];
      if (void 0 === Hm) throw new Error(`${mm} is not a shader pack hook function id`);
      return Hm
    }

    function qm(mm) {
      const Hm = dm.b.length;
      return {
        strict: mm >= Hm,
        program: dm.b[mm % Hm]
      }
    }

    function cm(mm) {
      return Number(mm.strict) * dm.b.length + dm.b.indexOf(mm.program)
    }

    function Xm(mm) {
      return "" === mm ? [] : mm.split(" ")
    }

    function tm(mm) {
      if (null === mm) return 0;
      if (mm === dm.l) return km;
      if (mm === dm.i) return Rm;
      throw new Error(`"${mm}" is not what bloxdSky calls`)
    }

    function jm(mm) {
      const Hm = {
        variantFlags: new Uint16Array(xm),
        hooks: new Uint8Array(xm * Am),
        moduleCodes: Array(xm).fill(""),
        reads: Array(2 * xm).fill("")
      };
      for (const Um of mm) {
        const mm = cm(Um.key),
          dm = (mm, Hm) => null === Um.hooks.surface || Um.reads.fragment.includes(mm) ? 0 : Hm;
        Hm.variantFlags[mm] = (Um.sceneDepth ? Dm : 0) | (Um.movesVertices ? Bm : 0) | (Um.sunShadow ? Pm : 0) | (Um.airShadow ? Lm : 0) | (Um.discards ? Fm : 0) | dm("localPosition", hm) | dm("enchantSpeed", bm) | dm("enchantTier", am) | tm(Um.sky) | (Um.noise ? lm : 0) | (Um.stars ? Im : 0) | (Um.fogsLast ? Nm : 0) | (Um.texel ? sm : 0) | (Um.skyCells ? pm : 0), Hm.hooks[mm * Am] = Km(Um.hooks.vertex), Hm.hooks[mm * Am + 1] = Km(Um.hooks.surface), Hm.hooks[mm * Am + 2] = Km(Um.hooks.light), Hm.moduleCodes[mm] = Um.moduleCode, Hm.reads[2 * mm] = Um.reads.vertex.join(" "), Hm.reads[2 * mm + 1] = Um.reads.fragment.join(" ")
      }
      if (mm.some((mm => void 0 !== mm.retryModuleCode))) {
        const Um = Array(xm).fill("");
        for (const Hm of mm) Um[cm(Hm.key)] = Hm.retryModuleCode ?? "";
        Hm.moduleCodes.push(...Um)
      }
      return Hm
    }

    function Zm(mm) {
      const {
        hooks: Hm,
        moduleCodes: Um,
        reads: hm
      } = mm;
      return Array.from(mm.variantFlags, ((mm, bm) => {
        const am = bm * Am,
          Mm = Um[xm + bm];
        return {
          key: qm(bm),
          hooks: {
            vertex: Qm(Hm[am]),
            surface: Qm(Hm[am + 1]),
            light: Qm(Hm[am + 2])
          },
          moduleCode: Um[bm],
          sceneDepth: 0 !== (mm & Dm),
          sunShadow: 0 !== (mm & Pm),
          airShadow: 0 !== (mm & Lm),
          movesVertices: 0 !== (mm & Bm),
          discards: 0 !== (mm & Fm),
          sky: 0 !== (mm & km) ? dm.l : 0 !== (mm & Rm) ? dm.i : null,
          noise: 0 !== (mm & lm),
          stars: 0 !== (mm & Im),
          fogsLast: 0 !== (mm & Nm),
          texel: 0 !== (mm & sm),
          skyCells: 0 !== (mm & pm),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Um[bm]),
          reads: {
            vertex: Xm(hm[2 * bm]),
            fragment: Xm(hm[2 * bm + 1])
          },
          ...Mm ? {
            retryModuleCode: Mm
          } : {}
        }
      }))
    }
  },
  42758: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => Lm,
      E: () => Bm,
      I: () => Pm,
      K: () => Dm,
      L: () => sm,
      N: () => lm,
      Q: () => Im,
      R: () => Nm,
      d: () => xm,
      h: () => dm,
      j: () => Rm,
      k: () => am,
      o: () => pm,
      r: () => Fm,
      v: () => hm,
      y: () => Am
    });
    const dm = 3,
      xm = 0,
      Am = 1,
      Dm = 2,
      Bm = {
        uniform: 3,
        Ea: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Pm = 10,
      Lm = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Fm = {
        texture: 14,
        sampler: 15
      },
      hm = 256,
      bm = "BloxdPackInputs",
      am = "bloxdPackInputs",
      km = [{
        name: "seconds",
        type: "f32",
        offset: 0
      }, {
        name: "lit",
        type: "u32",
        offset: 4
      }, {
        name: "renderOffset",
        type: "vec3i",
        offset: 16
      }, {
        name: "sunDirection",
        type: "vec3f",
        offset: 32
      }, {
        name: "eyePosition",
        type: "vec3f",
        offset: 48
      }, {
        name: "shadowDirection",
        type: "vec3f",
        offset: 64
      }],
      Rm = 80;

    function lm() {
      const mm = km.map((mm => {
          let {
            name: Hm,
            type: Um
          } = mm;
          return `    ${Hm}: ${Um},\n`
        })).join(""),
        Hm = `@group(${dm})`,
        Um = Fm;
      return `struct ${bm} {\n${mm}}\n${Hm} @binding(${xm}) var<uniform> ${am}: ${bm};\n${Hm} @binding(${Um.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Hm} @binding(${Um.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function Im() {
      const mm = new Uint8Array(hm * hm * 4);
      for (let Hm = 0; Hm < mm.length; Hm++) {
        let Um = Hm ^ Hm >>> 16;
        Um = Math.imul(Um, 2146121005), Um ^= Um >>> 15, Um = Math.imul(Um, 2221713035), mm[Hm] = (Um ^ Um >>> 16) >>> 24
      }
      return mm
    }

    function Nm(mm, Hm) {
      const Um = new DataView(mm, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Rm),
        [dm, xm, Am, Dm, Bm, Pm] = km;
      Um.setFloat32(dm.offset, Hm.seconds, !0), Um.setUint32(xm.offset, Hm.lit ? 1 : 0, !0);
      for (let Lm = 0; Lm < 3; Lm++) Um.setInt32(Am.offset + 4 * Lm, Hm.renderOffset[Lm], !0), Um.setFloat32(Dm.offset + 4 * Lm, Hm.sunDirection[Lm], !0), Um.setFloat32(Bm.offset + 4 * Lm, Hm.eyePosition[Lm], !0), Um.setFloat32(Pm.offset + 4 * Lm, Hm.shadowDirection[Lm], !0)
    }

    function sm(mm) {
      const Hm = new Uint32Array(Math.max(1, mm.length));
      return mm.forEach(((mm, Um) => {
        let {
          id: dm,
          rotation: xm
        } = mm;
        Hm[Um] = 65535 & dm | (3 & xm) << 16
      })), Hm
    }
    const pm = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  55276: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      SHADER_PACK_BUILT_IN_PRESETS: () => xm.d,
      SHADER_PACK_INPUTS_BINDING: () => Dm.d,
      SHADER_PACK_INPUTS_GROUP: () => Dm.h,
      SHADER_PACK_INPUTS_SIZE: () => Dm.j,
      SHADER_PACK_INPUTS_VAR: () => Dm.k,
      SHADER_PACK_MODES: () => Dm.o,
      SHADER_PACK_NOISE_BINDINGS: () => Dm.r,
      SHADER_PACK_NOISE_SIZE: () => Dm.v,
      SHADER_PACK_PROGRAMS: () => dm.b,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => Dm.y,
      SHADER_PACK_SKY_BINDINGS: () => Dm.A,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => Dm.E,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => Dm.I,
      SHADER_PACK_TEXTURES_BINDING: () => Dm.K,
      SKY_ACCESSOR: () => dm.f,
      SKY_DEFAULT_ACCESSOR: () => dm.i,
      SKY_HOOK: () => dm.l,
      builtInPresetId: () => xm.f,
      builtInPresetLevers: () => xm.g,
      builtInPresetRunsIn: () => xm.i,
      encodeTextureLayers: () => Dm.L,
      flattenVariants: () => Am.b,
      hasPlantlessTwin: () => xm.l,
      isBuiltInPreset: () => xm.o,
      isVariantOff: () => dm.p,
      packRunsIn: () => dm.t,
      pagePackRunsIn: () => xm.q,
      shaderPackInputsWgsl: () => Dm.N,
      shaderPackNoiseTexels: () => Dm.Q,
      shaderPackVariantKeys: () => dm.x,
      variantKeyId: () => dm.A,
      writeShaderPackInputs: () => Dm.R
    });
    var dm = Um(6449),
      xm = Um(6447),
      Am = Um(11086),
      Dm = Um(42758)
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);