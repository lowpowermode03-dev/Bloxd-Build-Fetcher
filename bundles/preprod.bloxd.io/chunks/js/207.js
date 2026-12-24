export const id = 207;
export const ids = [207];
export const modules = {
  10636: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ki,
      e: () => ji,
      f: () => qi,
      h: () => Ti
    });
    var ei = Ui(6185);
    const Ri = 8,
      Wi = 3,
      mi = 1,
      li = 2,
      Gi = 4,
      Ii = 8,
      vi = 16,
      Si = 32,
      Pi = 64,
      Di = 128,
      Zi = 256,
      Xi = 512,
      Qi = 1024,
      zi = 2048,
      Yi = 16384,
      di = 32768,
      si = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", ei.o, ei.k];

    function Oi(ii) {
      if (!ii) return 0;
      const ui = si.indexOf(ii);
      if (ui <= 0) throw new Error(`"${ii}" is not a shader pack hook function`);
      return ui
    }

    function ti(ii) {
      if (0 === ii) return null;
      const ui = si[ii];
      if (void 0 === ui) throw new Error(`${ii} is not a shader pack hook function id`);
      return ui
    }

    function Ti(ii) {
      const ui = ei.e.length;
      return {
        strict: ii >= ui,
        program: ei.e[ii % ui]
      }
    }

    function qi(ii) {
      return Number(ii.strict) * ei.e.length + ei.e.indexOf(ii.program)
    }

    function gi(ii) {
      return "" === ii ? [] : ii.split(" ")
    }

    function ri(ii) {
      if (null === ii) return 0;
      if (ii === ei.o) return Zi;
      if (ii === ei.k) return Xi;
      throw new Error(`"${ii}" is not what bloxdSky calls`)
    }

    function ki(ii) {
      const ui = {
        variantFlags: new Uint16Array(Ri),
        hooks: new Uint8Array(Ri * Wi),
        moduleCodes: Array(Ri).fill(""),
        reads: Array(2 * Ri).fill("")
      };
      for (const Ui of ii) {
        const ii = qi(Ui.key),
          ei = (ii, ui) => null === Ui.hooks.surface || Ui.reads.fragment.includes(ii) ? 0 : ui;
        ui.variantFlags[ii] = (Ui.sceneDepth ? mi : 0) | (Ui.movesVertices ? li : 0) | (Ui.sunShadow ? Gi : 0) | (Ui.airShadow ? Ii : 0) | (Ui.discards ? vi : 0) | ei("localPosition", Si) | ei("enchantSpeed", Pi) | ei("enchantTier", Di) | ri(Ui.sky) | (Ui.noise ? Qi : 0) | (Ui.stars ? zi : 0) | (Ui.texel ? Yi : 0) | (Ui.skyCells ? di : 0), ui.hooks[ii * Wi] = Oi(Ui.hooks.vertex), ui.hooks[ii * Wi + 1] = Oi(Ui.hooks.surface), ui.hooks[ii * Wi + 2] = Oi(Ui.hooks.light), ui.moduleCodes[ii] = Ui.moduleCode, ui.reads[2 * ii] = Ui.reads.vertex.join(" "), ui.reads[2 * ii + 1] = Ui.reads.fragment.join(" ")
      }
      if (ii.some((ii => void 0 !== ii.retryModuleCode))) {
        const Ui = Array(Ri).fill("");
        for (const ui of ii) Ui[qi(ui.key)] = ui.retryModuleCode ?? "";
        ui.moduleCodes.push(...Ui)
      }
      return ui
    }

    function ji(ii) {
      const {
        hooks: ui,
        moduleCodes: Ui,
        reads: Si
      } = ii;
      return Array.from(ii.variantFlags, ((ii, Pi) => {
        const Di = Pi * Wi,
          si = Ui[Ri + Pi];
        return {
          key: Ti(Pi),
          hooks: {
            vertex: ti(ui[Di]),
            surface: ti(ui[Di + 1]),
            light: ti(ui[Di + 2])
          },
          moduleCode: Ui[Pi],
          sceneDepth: 0 !== (ii & mi),
          sunShadow: 0 !== (ii & Gi),
          airShadow: 0 !== (ii & Ii),
          movesVertices: 0 !== (ii & li),
          discards: 0 !== (ii & vi),
          sky: 0 !== (ii & Zi) ? ei.o : 0 !== (ii & Xi) ? ei.k : null,
          noise: 0 !== (ii & Qi),
          stars: 0 !== (ii & zi),
          texel: 0 !== (ii & Yi),
          skyCells: 0 !== (ii & di),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Ui[Pi]),
          reads: {
            vertex: gi(Si[2 * Pi]),
            fragment: gi(Si[2 * Pi + 1])
          },
          ...si ? {
            retryModuleCode: si
          } : {}
        }
      }))
    }
  },
  41954: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => li,
      E: () => Gi,
      F: () => mi,
      H: () => di,
      L: () => Qi,
      N: () => zi,
      Q: () => Yi,
      b: () => Ri,
      d: () => ei,
      e: () => Xi,
      h: () => Di,
      l: () => si,
      o: () => vi,
      s: () => Si,
      t: () => Wi,
      x: () => Ii
    });
    const ei = 3,
      Ri = 0,
      Wi = 1,
      mi = 2,
      li = {
        uniform: 3,
        XD: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Gi = 10,
      Ii = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      vi = {
        texture: 14,
        sampler: 15
      },
      Si = 256,
      Pi = "BloxdPackInputs",
      Di = "bloxdPackInputs",
      Zi = [{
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
      Xi = 80;

    function Qi() {
      const ii = Zi.map((ii => {
          let {
            name: ui,
            type: Ui
          } = ii;
          return `    ${ui}: ${Ui},\n`
        })).join(""),
        ui = `@group(${ei})`,
        Ui = vi;
      return `struct ${Pi} {\n${ii}}\n${ui} @binding(${Ri}) var<uniform> ${Di}: ${Pi};\n${ui} @binding(${Ui.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${ui} @binding(${Ui.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function zi() {
      const ii = new Uint8Array(Si * Si * 4);
      for (let ui = 0; ui < ii.length; ui++) {
        let Ui = ui ^ ui >>> 16;
        Ui = Math.imul(Ui, 2146121005), Ui ^= Ui >>> 15, Ui = Math.imul(Ui, 2221713035), ii[ui] = (Ui ^ Ui >>> 16) >>> 24
      }
      return ii
    }

    function Yi(ii, ui) {
      const Ui = new DataView(ii, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Xi),
        [ei, Ri, Wi, mi, li, Gi] = Zi;
      Ui.setFloat32(ei.offset, ui.seconds, !0), Ui.setUint32(Ri.offset, ui.lit ? 1 : 0, !0);
      for (let Ii = 0; Ii < 3; Ii++) Ui.setInt32(Wi.offset + 4 * Ii, ui.renderOffset[Ii], !0), Ui.setFloat32(mi.offset + 4 * Ii, ui.sunDirection[Ii], !0), Ui.setFloat32(li.offset + 4 * Ii, ui.eyePosition[Ii], !0), Ui.setFloat32(Gi.offset + 4 * Ii, ui.shadowDirection[Ii], !0)
    }

    function di(ii) {
      const ui = new Uint32Array(Math.max(1, ii.length));
      return ii.forEach(((ii, Ui) => {
        let {
          id: ei,
          rotation: Ri
        } = ii;
        ui[Ui] = 65535 & ei | (3 & Ri) << 16
      })), ui
    }
    const si = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  54656: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      SHADER_PACK_BUILT_IN_PRESETS: () => Ri.b,
      SHADER_PACK_INPUTS_BINDING: () => mi.b,
      SHADER_PACK_INPUTS_GROUP: () => mi.d,
      SHADER_PACK_INPUTS_SIZE: () => mi.e,
      SHADER_PACK_INPUTS_VAR: () => mi.h,
      SHADER_PACK_MODES: () => mi.l,
      SHADER_PACK_NOISE_BINDINGS: () => mi.o,
      SHADER_PACK_NOISE_SIZE: () => mi.s,
      SHADER_PACK_PROGRAMS: () => ei.e,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => mi.t,
      SHADER_PACK_SKY_BINDINGS: () => mi.x,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => mi.A,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => mi.E,
      SHADER_PACK_TEXTURES_BINDING: () => mi.F,
      SKY_ACCESSOR: () => ei.h,
      SKY_DEFAULT_ACCESSOR: () => ei.k,
      SKY_HOOK: () => ei.o,
      builtInPresetId: () => Ri.e,
      builtInPresetLevers: () => Ri.g,
      builtInPresetRunsIn: () => Ri.j,
      encodeTextureLayers: () => mi.H,
      flattenVariants: () => Wi.d,
      hasPlantlessTwin: () => Ri.m,
      isBuiltInPreset: () => Ri.q,
      isVariantOff: () => ei.q,
      packRunsIn: () => ei.u,
      pagePackRunsIn: () => Ri.r,
      shaderPackInputsWgsl: () => mi.L,
      shaderPackNoiseTexels: () => mi.N,
      shaderPackVariantKeys: () => ei.x,
      variantKeyId: () => ei.B,
      writeShaderPackInputs: () => mi.Q
    });
    var ei = Ui(6185),
      Ri = Ui(6183),
      Wi = Ui(10636),
      mi = Ui(41954)
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);