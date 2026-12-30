export const id = 209;
export const ids = [209];
export const modules = {
  11106: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => KD,
      g: () => HD,
      h: () => ND,
      k: () => PD
    });
    var cD = aD(6521);
    const mD = 8,
      kD = 3,
      TD = 1,
      vD = 2,
      nD = 4,
      sD = 8,
      ID = 16,
      uD = 32,
      yD = 64,
      SD = 128,
      CD = 256,
      FD = 512,
      jD = 1024,
      VD = 2048,
      eD = 4096,
      bD = 16384,
      WD = 32768,
      wD = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", cD.n, cD.j];

    function MD(DD) {
      if (!DD) return 0;
      const ED = wD.indexOf(DD);
      if (ED <= 0) throw new Error(`"${DD}" is not a shader pack hook function`);
      return ED
    }

    function AD(DD) {
      if (0 === DD) return null;
      const ED = wD[DD];
      if (void 0 === ED) throw new Error(`${DD} is not a shader pack hook function id`);
      return ED
    }

    function PD(DD) {
      const ED = cD.e.length;
      return {
        strict: DD >= ED,
        program: cD.e[DD % ED]
      }
    }

    function ND(DD) {
      return Number(DD.strict) * cD.e.length + cD.e.indexOf(DD.program)
    }

    function GD(DD) {
      return "" === DD ? [] : DD.split(" ")
    }

    function tD(DD) {
      if (null === DD) return 0;
      if (DD === cD.n) return CD;
      if (DD === cD.j) return FD;
      throw new Error(`"${DD}" is not what bloxdSky calls`)
    }

    function KD(DD) {
      const ED = {
        variantFlags: new Uint16Array(mD),
        hooks: new Uint8Array(mD * kD),
        moduleCodes: Array(mD).fill(""),
        reads: Array(2 * mD).fill("")
      };
      for (const aD of DD) {
        const DD = ND(aD.key),
          cD = (DD, ED) => null === aD.hooks.surface || aD.reads.fragment.includes(DD) ? 0 : ED;
        ED.variantFlags[DD] = (aD.sceneDepth ? TD : 0) | (aD.movesVertices ? vD : 0) | (aD.sunShadow ? nD : 0) | (aD.airShadow ? sD : 0) | (aD.discards ? ID : 0) | cD("localPosition", uD) | cD("enchantSpeed", yD) | cD("enchantTier", SD) | tD(aD.sky) | (aD.noise ? jD : 0) | (aD.stars ? VD : 0) | (aD.fogsLast ? eD : 0) | (aD.texel ? bD : 0) | (aD.skyCells ? WD : 0), ED.hooks[DD * kD] = MD(aD.hooks.vertex), ED.hooks[DD * kD + 1] = MD(aD.hooks.surface), ED.hooks[DD * kD + 2] = MD(aD.hooks.light), ED.moduleCodes[DD] = aD.moduleCode, ED.reads[2 * DD] = aD.reads.vertex.join(" "), ED.reads[2 * DD + 1] = aD.reads.fragment.join(" ")
      }
      if (DD.some((DD => void 0 !== DD.retryModuleCode))) {
        const aD = Array(mD).fill("");
        for (const ED of DD) aD[ND(ED.key)] = ED.retryModuleCode ?? "";
        ED.moduleCodes.push(...aD)
      }
      return ED
    }

    function HD(DD) {
      const {
        hooks: ED,
        moduleCodes: aD,
        reads: uD
      } = DD;
      return Array.from(DD.variantFlags, ((DD, yD) => {
        const SD = yD * kD,
          wD = aD[mD + yD];
        return {
          key: PD(yD),
          hooks: {
            vertex: AD(ED[SD]),
            surface: AD(ED[SD + 1]),
            light: AD(ED[SD + 2])
          },
          moduleCode: aD[yD],
          sceneDepth: 0 !== (DD & TD),
          sunShadow: 0 !== (DD & nD),
          airShadow: 0 !== (DD & sD),
          movesVertices: 0 !== (DD & vD),
          discards: 0 !== (DD & ID),
          sky: 0 !== (DD & CD) ? cD.n : 0 !== (DD & FD) ? cD.j : null,
          noise: 0 !== (DD & jD),
          stars: 0 !== (DD & VD),
          fogsLast: 0 !== (DD & eD),
          texel: 0 !== (DD & bD),
          skyCells: 0 !== (DD & WD),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(aD[yD]),
          reads: {
            vertex: GD(uD[2 * yD]),
            fragment: GD(uD[2 * yD + 1])
          },
          ...wD ? {
            retryModuleCode: wD
          } : {}
        }
      }))
    }
  },
  42724: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => vD,
      D: () => nD,
      H: () => TD,
      K: () => bD,
      L: () => jD,
      O: () => VD,
      R: () => eD,
      d: () => mD,
      g: () => cD,
      k: () => FD,
      o: () => SD,
      q: () => WD,
      s: () => ID,
      v: () => uD,
      x: () => kD,
      z: () => sD
    });
    const cD = 3,
      mD = 0,
      kD = 1,
      TD = 2,
      vD = {
        uniform: 3,
        FC: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      nD = 10,
      sD = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      ID = {
        texture: 14,
        sampler: 15
      },
      uD = 256,
      yD = "BloxdPackInputs",
      SD = "bloxdPackInputs",
      CD = [{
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
      FD = 80;

    function jD() {
      const DD = CD.map((DD => {
          let {
            name: ED,
            type: aD
          } = DD;
          return `    ${ED}: ${aD},\n`
        })).join(""),
        ED = `@group(${cD})`,
        aD = ID;
      return `struct ${yD} {\n${DD}}\n${ED} @binding(${mD}) var<uniform> ${SD}: ${yD};\n${ED} @binding(${aD.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${ED} @binding(${aD.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function VD() {
      const DD = new Uint8Array(uD * uD * 4);
      for (let ED = 0; ED < DD.length; ED++) {
        let aD = ED ^ ED >>> 16;
        aD = Math.imul(aD, 2146121005), aD ^= aD >>> 15, aD = Math.imul(aD, 2221713035), DD[ED] = (aD ^ aD >>> 16) >>> 24
      }
      return DD
    }

    function eD(DD, ED) {
      const aD = new DataView(DD, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, FD),
        [cD, mD, kD, TD, vD, nD] = CD;
      aD.setFloat32(cD.offset, ED.seconds, !0), aD.setUint32(mD.offset, ED.lit ? 1 : 0, !0);
      for (let sD = 0; sD < 3; sD++) aD.setInt32(kD.offset + 4 * sD, ED.renderOffset[sD], !0), aD.setFloat32(TD.offset + 4 * sD, ED.sunDirection[sD], !0), aD.setFloat32(vD.offset + 4 * sD, ED.eyePosition[sD], !0), aD.setFloat32(nD.offset + 4 * sD, ED.shadowDirection[sD], !0)
    }

    function bD(DD) {
      const ED = new Uint32Array(Math.max(1, DD.length));
      return DD.forEach(((DD, aD) => {
        let {
          id: cD,
          rotation: mD
        } = DD;
        ED[aD] = 65535 & cD | (3 & mD) << 16
      })), ED
    }
    const WD = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  55433: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      SHADER_PACK_BUILT_IN_PRESETS: () => mD.b,
      SHADER_PACK_INPUTS_BINDING: () => TD.d,
      SHADER_PACK_INPUTS_GROUP: () => TD.g,
      SHADER_PACK_INPUTS_SIZE: () => TD.k,
      SHADER_PACK_INPUTS_VAR: () => TD.o,
      SHADER_PACK_MODES: () => TD.q,
      SHADER_PACK_NOISE_BINDINGS: () => TD.s,
      SHADER_PACK_NOISE_SIZE: () => TD.v,
      SHADER_PACK_PROGRAMS: () => cD.e,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => TD.x,
      SHADER_PACK_SKY_BINDINGS: () => TD.z,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => TD.A,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => TD.D,
      SHADER_PACK_TEXTURES_BINDING: () => TD.H,
      SKY_ACCESSOR: () => cD.i,
      SKY_DEFAULT_ACCESSOR: () => cD.j,
      SKY_HOOK: () => cD.n,
      builtInPresetId: () => mD.d,
      builtInPresetLevers: () => mD.e,
      builtInPresetRunsIn: () => mD.f,
      encodeTextureLayers: () => TD.K,
      flattenVariants: () => kD.d,
      hasPlantlessTwin: () => mD.j,
      isBuiltInPreset: () => mD.l,
      isVariantOff: () => cD.o,
      packRunsIn: () => cD.q,
      pagePackRunsIn: () => mD.p,
      shaderPackInputsWgsl: () => TD.L,
      shaderPackNoiseTexels: () => TD.O,
      shaderPackVariantKeys: () => cD.u,
      variantKeyId: () => cD.x,
      writeShaderPackInputs: () => TD.R
    });
    var cD = aD(6521),
      mD = aD(6513),
      kD = aD(11106),
      TD = aD(42724)
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);