export const id = 205;
export const ids = [205];
export const modules = {
  10397: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => pV,
      g: () => aV,
      i: () => AV,
      l: () => qV
    });
    var kV = FV(5888);
    const iV = 8,
      lV = 3,
      fV = 1,
      KV = 2,
      yV = 4,
      IV = 8,
      dV = 16,
      XV = 32,
      MV = 64,
      LV = 128,
      jV = 256,
      RV = 512,
      eV = 1024,
      gV = 2048,
      YV = 16384,
      wV = 32768,
      oV = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", kV.l, kV.j];

    function OV(VV) {
      if (!VV) return 0;
      const GV = oV.indexOf(VV);
      if (GV <= 0) throw new Error(`"${VV}" is not a shader pack hook function`);
      return GV
    }

    function tV(VV) {
      if (0 === VV) return null;
      const GV = oV[VV];
      if (void 0 === GV) throw new Error(`${VV} is not a shader pack hook function id`);
      return GV
    }

    function qV(VV) {
      const GV = kV.d.length;
      return {
        strict: VV >= GV,
        program: kV.d[VV % GV]
      }
    }

    function AV(VV) {
      return Number(VV.strict) * kV.d.length + kV.d.indexOf(VV.program)
    }

    function TV(VV) {
      return "" === VV ? [] : VV.split(" ")
    }

    function cV(VV) {
      if (null === VV) return 0;
      if (VV === kV.l) return jV;
      if (VV === kV.j) return RV;
      throw new Error(`"${VV}" is not what bloxdSky calls`)
    }

    function pV(VV) {
      const GV = {
        variantFlags: new Uint16Array(iV),
        hooks: new Uint8Array(iV * lV),
        moduleCodes: Array(iV).fill(""),
        reads: Array(2 * iV).fill("")
      };
      for (const FV of VV) {
        const VV = AV(FV.key),
          kV = (VV, GV) => null === FV.hooks.surface || FV.reads.fragment.includes(VV) ? 0 : GV;
        GV.variantFlags[VV] = (FV.sceneDepth ? fV : 0) | (FV.movesVertices ? KV : 0) | (FV.sunShadow ? yV : 0) | (FV.airShadow ? IV : 0) | (FV.discards ? dV : 0) | kV("localPosition", XV) | kV("enchantSpeed", MV) | kV("enchantTier", LV) | cV(FV.sky) | (FV.noise ? eV : 0) | (FV.stars ? gV : 0) | (FV.texel ? YV : 0) | (FV.skyCells ? wV : 0), GV.hooks[VV * lV] = OV(FV.hooks.vertex), GV.hooks[VV * lV + 1] = OV(FV.hooks.surface), GV.hooks[VV * lV + 2] = OV(FV.hooks.light), GV.moduleCodes[VV] = FV.moduleCode, GV.reads[2 * VV] = FV.reads.vertex.join(" "), GV.reads[2 * VV + 1] = FV.reads.fragment.join(" ")
      }
      if (VV.some((VV => void 0 !== VV.retryModuleCode))) {
        const FV = Array(iV).fill("");
        for (const GV of VV) FV[AV(GV.key)] = GV.retryModuleCode ?? "";
        GV.moduleCodes.push(...FV)
      }
      return GV
    }

    function aV(VV) {
      const {
        hooks: GV,
        moduleCodes: FV,
        reads: XV
      } = VV;
      return Array.from(VV.variantFlags, ((VV, MV) => {
        const LV = MV * lV,
          oV = FV[iV + MV];
        return {
          key: qV(MV),
          hooks: {
            vertex: tV(GV[LV]),
            surface: tV(GV[LV + 1]),
            light: tV(GV[LV + 2])
          },
          moduleCode: FV[MV],
          sceneDepth: 0 !== (VV & fV),
          sunShadow: 0 !== (VV & yV),
          airShadow: 0 !== (VV & IV),
          movesVertices: 0 !== (VV & KV),
          discards: 0 !== (VV & dV),
          sky: 0 !== (VV & jV) ? kV.l : 0 !== (VV & RV) ? kV.j : null,
          noise: 0 !== (VV & eV),
          stars: 0 !== (VV & gV),
          texel: 0 !== (VV & YV),
          skyCells: 0 !== (VV & wV),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(FV[MV]),
          reads: {
            vertex: TV(XV[2 * MV]),
            fragment: TV(XV[2 * MV + 1])
          },
          ...oV ? {
            retryModuleCode: oV
          } : {}
        }
      }))
    }
  },
  41860: (VV, GV, FV) => {
    FV.d(GV, {
      C: () => IV,
      F: () => KV,
      G: () => yV,
      J: () => fV,
      M: () => wV,
      N: () => eV,
      Q: () => gV,
      U: () => YV,
      e: () => iV,
      h: () => kV,
      i: () => RV,
      m: () => LV,
      q: () => oV,
      u: () => dV,
      y: () => XV,
      z: () => lV
    });
    const kV = 3,
      iV = 0,
      lV = 1,
      fV = 2,
      KV = {
        uniform: 3,
        JL: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      yV = 10,
      IV = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      dV = {
        texture: 14,
        sampler: 15
      },
      XV = 256,
      MV = "BloxdPackInputs",
      LV = "bloxdPackInputs",
      jV = [{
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
      RV = 80;

    function eV() {
      const VV = jV.map((VV => {
          let {
            name: GV,
            type: FV
          } = VV;
          return `    ${GV}: ${FV},\n`
        })).join(""),
        GV = `@group(${kV})`,
        FV = dV;
      return `struct ${MV} {\n${VV}}\n${GV} @binding(${iV}) var<uniform> ${LV}: ${MV};\n${GV} @binding(${FV.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${GV} @binding(${FV.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function gV() {
      const VV = new Uint8Array(XV * XV * 4);
      for (let GV = 0; GV < VV.length; GV++) {
        let FV = GV ^ GV >>> 16;
        FV = Math.imul(FV, 2146121005), FV ^= FV >>> 15, FV = Math.imul(FV, 2221713035), VV[GV] = (FV ^ FV >>> 16) >>> 24
      }
      return VV
    }

    function YV(VV, GV) {
      const FV = new DataView(VV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, RV),
        [kV, iV, lV, fV, KV, yV] = jV;
      FV.setFloat32(kV.offset, GV.seconds, !0), FV.setUint32(iV.offset, GV.lit ? 1 : 0, !0);
      for (let IV = 0; IV < 3; IV++) FV.setInt32(lV.offset + 4 * IV, GV.renderOffset[IV], !0), FV.setFloat32(fV.offset + 4 * IV, GV.sunDirection[IV], !0), FV.setFloat32(KV.offset + 4 * IV, GV.eyePosition[IV], !0), FV.setFloat32(yV.offset + 4 * IV, GV.shadowDirection[IV], !0)
    }

    function wV(VV) {
      const GV = new Uint32Array(Math.max(1, VV.length));
      return VV.forEach(((VV, FV) => {
        let {
          id: kV,
          rotation: iV
        } = VV;
        GV[FV] = 65535 & kV | (3 & iV) << 16
      })), GV
    }
    const oV = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  54377: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      SHADER_PACK_BUILT_IN_PRESETS: () => iV.e,
      SHADER_PACK_INPUTS_BINDING: () => fV.e,
      SHADER_PACK_INPUTS_GROUP: () => fV.h,
      SHADER_PACK_INPUTS_SIZE: () => fV.i,
      SHADER_PACK_INPUTS_VAR: () => fV.m,
      SHADER_PACK_MODES: () => fV.q,
      SHADER_PACK_NOISE_BINDINGS: () => fV.u,
      SHADER_PACK_NOISE_SIZE: () => fV.y,
      SHADER_PACK_PROGRAMS: () => kV.d,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => fV.z,
      SHADER_PACK_SKY_BINDINGS: () => fV.C,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => fV.F,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => fV.G,
      SHADER_PACK_TEXTURES_BINDING: () => fV.J,
      SKY_ACCESSOR: () => kV.g,
      SKY_DEFAULT_ACCESSOR: () => kV.j,
      SKY_HOOK: () => kV.l,
      builtInPresetId: () => iV.f,
      builtInPresetLevers: () => iV.g,
      builtInPresetRunsIn: () => iV.h,
      encodeTextureLayers: () => fV.M,
      flattenVariants: () => lV.d,
      hasPlantlessTwin: () => iV.j,
      isBuiltInPreset: () => iV.m,
      isVariantOff: () => kV.p,
      packRunsIn: () => kV.s,
      pagePackRunsIn: () => iV.q,
      shaderPackInputsWgsl: () => fV.N,
      shaderPackNoiseTexels: () => fV.Q,
      shaderPackVariantKeys: () => kV.t,
      variantKeyId: () => kV.v,
      writeShaderPackInputs: () => fV.U
    });
    var kV = FV(5888),
      iV = FV(5880),
      lV = FV(10397),
      fV = FV(41860)
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);