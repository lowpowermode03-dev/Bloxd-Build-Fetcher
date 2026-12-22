export const id = 204;
export const ids = [204];
export const modules = {
  10129: (II, LI, eI) => {
    eI.d(LI, {
      b: () => WI,
      f: () => FI,
      i: () => mI,
      j: () => wI
    });
    var AI = eI(5735);
    const XI = 8,
      aI = 3,
      KI = 1,
      SI = 2,
      fI = 4,
      GI = 8,
      uI = 16,
      yI = 32,
      TI = 64,
      HI = 128,
      vI = 256,
      cI = 512,
      JI = 1024,
      BI = 2048,
      hI = 16384,
      pI = 32768,
      zI = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", AI.k, AI.g];

    function dI(II) {
      if (!II) return 0;
      const LI = zI.indexOf(II);
      if (LI <= 0) throw new Error(`"${II}" is not a shader pack hook function`);
      return LI
    }

    function CI(II) {
      if (0 === II) return null;
      const LI = zI[II];
      if (void 0 === LI) throw new Error(`${II} is not a shader pack hook function id`);
      return LI
    }

    function wI(II) {
      const LI = AI.d.length;
      return {
        strict: II >= LI,
        program: AI.d[II % LI]
      }
    }

    function mI(II) {
      return Number(II.strict) * AI.d.length + AI.d.indexOf(II.program)
    }

    function UI(II) {
      return "" === II ? [] : II.split(" ")
    }

    function sI(II) {
      if (null === II) return 0;
      if (II === AI.k) return vI;
      if (II === AI.g) return cI;
      throw new Error(`"${II}" is not what bloxdSky calls`)
    }

    function WI(II) {
      const LI = {
        variantFlags: new Uint16Array(XI),
        hooks: new Uint8Array(XI * aI),
        moduleCodes: Array(XI).fill(""),
        reads: Array(2 * XI).fill("")
      };
      for (const eI of II) {
        const II = mI(eI.key),
          AI = (II, LI) => null === eI.hooks.surface || eI.reads.fragment.includes(II) ? 0 : LI;
        LI.variantFlags[II] = (eI.sceneDepth ? KI : 0) | (eI.movesVertices ? SI : 0) | (eI.sunShadow ? fI : 0) | (eI.airShadow ? GI : 0) | (eI.discards ? uI : 0) | AI("localPosition", yI) | AI("enchantSpeed", TI) | AI("enchantTier", HI) | sI(eI.sky) | (eI.noise ? JI : 0) | (eI.stars ? BI : 0) | (eI.texel ? hI : 0) | (eI.skyCells ? pI : 0), LI.hooks[II * aI] = dI(eI.hooks.vertex), LI.hooks[II * aI + 1] = dI(eI.hooks.surface), LI.hooks[II * aI + 2] = dI(eI.hooks.light), LI.moduleCodes[II] = eI.moduleCode, LI.reads[2 * II] = eI.reads.vertex.join(" "), LI.reads[2 * II + 1] = eI.reads.fragment.join(" ")
      }
      if (II.some((II => void 0 !== II.retryModuleCode))) {
        const eI = Array(XI).fill("");
        for (const LI of II) eI[mI(LI.key)] = LI.retryModuleCode ?? "";
        LI.moduleCodes.push(...eI)
      }
      return LI
    }

    function FI(II) {
      const {
        hooks: LI,
        moduleCodes: eI,
        reads: yI
      } = II;
      return Array.from(II.variantFlags, ((II, TI) => {
        const HI = TI * aI,
          zI = eI[XI + TI];
        return {
          key: wI(TI),
          hooks: {
            vertex: CI(LI[HI]),
            surface: CI(LI[HI + 1]),
            light: CI(LI[HI + 2])
          },
          moduleCode: eI[TI],
          sceneDepth: 0 !== (II & KI),
          sunShadow: 0 !== (II & fI),
          airShadow: 0 !== (II & GI),
          movesVertices: 0 !== (II & SI),
          discards: 0 !== (II & uI),
          sky: 0 !== (II & vI) ? AI.k : 0 !== (II & cI) ? AI.g : null,
          noise: 0 !== (II & JI),
          stars: 0 !== (II & BI),
          texel: 0 !== (II & hI),
          skyCells: 0 !== (II & pI),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(eI[TI]),
          reads: {
            vertex: UI(yI[2 * TI]),
            fragment: UI(yI[2 * TI + 1])
          },
          ...zI ? {
            retryModuleCode: zI
          } : {}
        }
      }))
    }
  },
  41846: (II, LI, eI) => {
    eI.d(LI, {
      C: () => fI,
      E: () => KI,
      F: () => pI,
      I: () => JI,
      K: () => BI,
      N: () => hI,
      d: () => XI,
      g: () => AI,
      j: () => cI,
      m: () => HI,
      p: () => zI,
      r: () => uI,
      t: () => yI,
      v: () => aI,
      x: () => GI,
      z: () => SI
    });
    const AI = 3,
      XI = 0,
      aI = 1,
      KI = 2,
      SI = {
        uniform: 3,
        wH: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      fI = 10,
      GI = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      uI = {
        texture: 14,
        sampler: 15
      },
      yI = 256,
      TI = "BloxdPackInputs",
      HI = "bloxdPackInputs",
      vI = [{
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
      cI = 80;

    function JI() {
      const II = vI.map((II => {
          let {
            name: LI,
            type: eI
          } = II;
          return `    ${LI}: ${eI},\n`
        })).join(""),
        LI = `@group(${AI})`,
        eI = uI;
      return `struct ${TI} {\n${II}}\n${LI} @binding(${XI}) var<uniform> ${HI}: ${TI};\n${LI} @binding(${eI.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${LI} @binding(${eI.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function BI() {
      const II = new Uint8Array(yI * yI * 4);
      for (let LI = 0; LI < II.length; LI++) {
        let eI = LI ^ LI >>> 16;
        eI = Math.imul(eI, 2146121005), eI ^= eI >>> 15, eI = Math.imul(eI, 2221713035), II[LI] = (eI ^ eI >>> 16) >>> 24
      }
      return II
    }

    function hI(II, LI) {
      const eI = new DataView(II, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, cI),
        [AI, XI, aI, KI, SI, fI] = vI;
      eI.setFloat32(AI.offset, LI.seconds, !0), eI.setUint32(XI.offset, LI.lit ? 1 : 0, !0);
      for (let GI = 0; GI < 3; GI++) eI.setInt32(aI.offset + 4 * GI, LI.renderOffset[GI], !0), eI.setFloat32(KI.offset + 4 * GI, LI.sunDirection[GI], !0), eI.setFloat32(SI.offset + 4 * GI, LI.eyePosition[GI], !0), eI.setFloat32(fI.offset + 4 * GI, LI.shadowDirection[GI], !0)
    }

    function pI(II) {
      const LI = new Uint32Array(Math.max(1, II.length));
      return II.forEach(((II, eI) => {
        let {
          id: AI,
          rotation: XI
        } = II;
        LI[eI] = 65535 & AI | (3 & XI) << 16
      })), LI
    }
    const zI = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  54586: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      SHADER_PACK_BUILT_IN_PRESETS: () => XI.c,
      SHADER_PACK_INPUTS_BINDING: () => KI.d,
      SHADER_PACK_INPUTS_GROUP: () => KI.g,
      SHADER_PACK_INPUTS_SIZE: () => KI.j,
      SHADER_PACK_INPUTS_VAR: () => KI.m,
      SHADER_PACK_MODES: () => KI.p,
      SHADER_PACK_NOISE_BINDINGS: () => KI.r,
      SHADER_PACK_NOISE_SIZE: () => KI.t,
      SHADER_PACK_PROGRAMS: () => AI.d,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => KI.v,
      SHADER_PACK_SKY_BINDINGS: () => KI.x,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => KI.z,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => KI.C,
      SHADER_PACK_TEXTURES_BINDING: () => KI.E,
      SKY_ACCESSOR: () => AI.e,
      SKY_DEFAULT_ACCESSOR: () => AI.g,
      SKY_HOOK: () => AI.k,
      builtInPresetId: () => XI.g,
      builtInPresetLevers: () => XI.i,
      builtInPresetRunsIn: () => XI.m,
      encodeTextureLayers: () => KI.F,
      flattenVariants: () => aI.b,
      hasPlantlessTwin: () => XI.o,
      isBuiltInPreset: () => XI.q,
      isVariantOff: () => AI.o,
      packRunsIn: () => AI.p,
      pagePackRunsIn: () => XI.s,
      shaderPackInputsWgsl: () => KI.I,
      shaderPackNoiseTexels: () => KI.K,
      shaderPackVariantKeys: () => AI.t,
      variantKeyId: () => AI.w,
      writeShaderPackInputs: () => KI.N
    });
    var AI = eI(5735),
      XI = eI(5730),
      aI = eI(10129),
      KI = eI(41846)
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);