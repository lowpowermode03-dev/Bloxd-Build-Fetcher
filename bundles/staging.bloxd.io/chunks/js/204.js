export const id = 204;
export const ids = [204];
export const modules = {
  10318: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => tF,
      f: () => XF,
      j: () => qF,
      m: () => RF
    });
    var EF = yF(5871);
    const VF = 8,
      UF = 3,
      ZF = 1,
      pF = 2,
      uF = 4,
      HF = 8,
      NF = 16,
      rF = 32,
      AF = 64,
      CF = 128,
      JF = 256,
      GF = 512,
      eF = 1024,
      bF = 2048,
      vF = 16384,
      QF = 32768,
      MF = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", EF.n, EF.k];

    function wF(FF) {
      if (!FF) return 0;
      const LF = MF.indexOf(FF);
      if (LF <= 0) throw new Error(`"${FF}" is not a shader pack hook function`);
      return LF
    }

    function aF(FF) {
      if (0 === FF) return null;
      const LF = MF[FF];
      if (void 0 === LF) throw new Error(`${FF} is not a shader pack hook function id`);
      return LF
    }

    function RF(FF) {
      const LF = EF.d.length;
      return {
        strict: FF >= LF,
        program: EF.d[FF % LF]
      }
    }

    function qF(FF) {
      return Number(FF.strict) * EF.d.length + EF.d.indexOf(FF.program)
    }

    function gF(FF) {
      return "" === FF ? [] : FF.split(" ")
    }

    function fF(FF) {
      if (null === FF) return 0;
      if (FF === EF.n) return JF;
      if (FF === EF.k) return GF;
      throw new Error(`"${FF}" is not what bloxdSky calls`)
    }

    function tF(FF) {
      const LF = {
        variantFlags: new Uint16Array(VF),
        hooks: new Uint8Array(VF * UF),
        moduleCodes: Array(VF).fill(""),
        reads: Array(2 * VF).fill("")
      };
      for (const yF of FF) {
        const FF = qF(yF.key),
          EF = (FF, LF) => null === yF.hooks.surface || yF.reads.fragment.includes(FF) ? 0 : LF;
        LF.variantFlags[FF] = (yF.sceneDepth ? ZF : 0) | (yF.movesVertices ? pF : 0) | (yF.sunShadow ? uF : 0) | (yF.airShadow ? HF : 0) | (yF.discards ? NF : 0) | EF("localPosition", rF) | EF("enchantSpeed", AF) | EF("enchantTier", CF) | fF(yF.sky) | (yF.noise ? eF : 0) | (yF.stars ? bF : 0) | (yF.texel ? vF : 0) | (yF.skyCells ? QF : 0), LF.hooks[FF * UF] = wF(yF.hooks.vertex), LF.hooks[FF * UF + 1] = wF(yF.hooks.surface), LF.hooks[FF * UF + 2] = wF(yF.hooks.light), LF.moduleCodes[FF] = yF.moduleCode, LF.reads[2 * FF] = yF.reads.vertex.join(" "), LF.reads[2 * FF + 1] = yF.reads.fragment.join(" ")
      }
      if (FF.some((FF => void 0 !== FF.retryModuleCode))) {
        const yF = Array(VF).fill("");
        for (const LF of FF) yF[qF(LF.key)] = LF.retryModuleCode ?? "";
        LF.moduleCodes.push(...yF)
      }
      return LF
    }

    function XF(FF) {
      const {
        hooks: LF,
        moduleCodes: yF,
        reads: rF
      } = FF;
      return Array.from(FF.variantFlags, ((FF, AF) => {
        const CF = AF * UF,
          MF = yF[VF + AF];
        return {
          key: RF(AF),
          hooks: {
            vertex: aF(LF[CF]),
            surface: aF(LF[CF + 1]),
            light: aF(LF[CF + 2])
          },
          moduleCode: yF[AF],
          sceneDepth: 0 !== (FF & ZF),
          sunShadow: 0 !== (FF & uF),
          airShadow: 0 !== (FF & HF),
          movesVertices: 0 !== (FF & pF),
          discards: 0 !== (FF & NF),
          sky: 0 !== (FF & JF) ? EF.n : 0 !== (FF & GF) ? EF.k : null,
          noise: 0 !== (FF & eF),
          stars: 0 !== (FF & bF),
          texel: 0 !== (FF & vF),
          skyCells: 0 !== (FF & QF),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(yF[AF]),
          reads: {
            vertex: gF(rF[2 * AF]),
            fragment: gF(rF[2 * AF + 1])
          },
          ...MF ? {
            retryModuleCode: MF
          } : {}
        }
      }))
    }
  },
  41952: (FF, LF, yF) => {
    yF.d(LF, {
      C: () => HF,
      F: () => pF,
      I: () => uF,
      L: () => ZF,
      P: () => QF,
      T: () => eF,
      U: () => bF,
      W: () => vF,
      c: () => VF,
      g: () => EF,
      j: () => GF,
      m: () => CF,
      p: () => MF,
      r: () => NF,
      v: () => rF,
      y: () => UF
    });
    const EF = 3,
      VF = 0,
      UF = 1,
      ZF = 2,
      pF = {
        uniform: 3,
        aC: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      uF = 10,
      HF = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      NF = {
        texture: 14,
        sampler: 15
      },
      rF = 256,
      AF = "BloxdPackInputs",
      CF = "bloxdPackInputs",
      JF = [{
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
      GF = 80;

    function eF() {
      const FF = JF.map((FF => {
          let {
            name: LF,
            type: yF
          } = FF;
          return `    ${LF}: ${yF},\n`
        })).join(""),
        LF = `@group(${EF})`,
        yF = NF;
      return `struct ${AF} {\n${FF}}\n${LF} @binding(${VF}) var<uniform> ${CF}: ${AF};\n${LF} @binding(${yF.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${LF} @binding(${yF.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function bF() {
      const FF = new Uint8Array(rF * rF * 4);
      for (let LF = 0; LF < FF.length; LF++) {
        let yF = LF ^ LF >>> 16;
        yF = Math.imul(yF, 2146121005), yF ^= yF >>> 15, yF = Math.imul(yF, 2221713035), FF[LF] = (yF ^ yF >>> 16) >>> 24
      }
      return FF
    }

    function vF(FF, LF) {
      const yF = new DataView(FF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, GF),
        [EF, VF, UF, ZF, pF, uF] = JF;
      yF.setFloat32(EF.offset, LF.seconds, !0), yF.setUint32(VF.offset, LF.lit ? 1 : 0, !0);
      for (let HF = 0; HF < 3; HF++) yF.setInt32(UF.offset + 4 * HF, LF.renderOffset[HF], !0), yF.setFloat32(ZF.offset + 4 * HF, LF.sunDirection[HF], !0), yF.setFloat32(pF.offset + 4 * HF, LF.eyePosition[HF], !0), yF.setFloat32(uF.offset + 4 * HF, LF.shadowDirection[HF], !0)
    }

    function QF(FF) {
      const LF = new Uint32Array(Math.max(1, FF.length));
      return FF.forEach(((FF, yF) => {
        let {
          id: EF,
          rotation: VF
        } = FF;
        LF[yF] = 65535 & EF | (3 & VF) << 16
      })), LF
    }
    const MF = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  54525: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      SHADER_PACK_BUILT_IN_PRESETS: () => VF.d,
      SHADER_PACK_INPUTS_BINDING: () => ZF.c,
      SHADER_PACK_INPUTS_GROUP: () => ZF.g,
      SHADER_PACK_INPUTS_SIZE: () => ZF.j,
      SHADER_PACK_INPUTS_VAR: () => ZF.m,
      SHADER_PACK_MODES: () => ZF.p,
      SHADER_PACK_NOISE_BINDINGS: () => ZF.r,
      SHADER_PACK_NOISE_SIZE: () => ZF.v,
      SHADER_PACK_PROGRAMS: () => EF.d,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => ZF.y,
      SHADER_PACK_SKY_BINDINGS: () => ZF.C,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => ZF.F,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => ZF.I,
      SHADER_PACK_TEXTURES_BINDING: () => ZF.L,
      SKY_ACCESSOR: () => EF.h,
      SKY_DEFAULT_ACCESSOR: () => EF.k,
      SKY_HOOK: () => EF.n,
      builtInPresetId: () => VF.f,
      builtInPresetLevers: () => VF.i,
      builtInPresetRunsIn: () => VF.j,
      encodeTextureLayers: () => ZF.P,
      flattenVariants: () => UF.c,
      hasPlantlessTwin: () => VF.l,
      isBuiltInPreset: () => VF.m,
      isVariantOff: () => EF.o,
      packRunsIn: () => EF.q,
      pagePackRunsIn: () => VF.p,
      shaderPackInputsWgsl: () => ZF.T,
      shaderPackNoiseTexels: () => ZF.U,
      shaderPackVariantKeys: () => EF.r,
      variantKeyId: () => EF.s,
      writeShaderPackInputs: () => ZF.W
    });
    var EF = yF(5871),
      VF = yF(5866),
      UF = yF(10318),
      ZF = yF(41952)
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);