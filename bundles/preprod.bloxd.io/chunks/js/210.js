export const id = 210;
export const ids = [210];
export const modules = {
  11246: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => IU,
      d: () => ZU,
      g: () => RU,
      h: () => lU
    });
    var EU = aU(6637);
    const cU = 8,
      XU = 3,
      dU = 1,
      HU = 2,
      sU = 4,
      hU = 8,
      DU = 16,
      vU = 32,
      AU = 64,
      nU = 128,
      MU = 256,
      KU = 512,
      VU = 1024,
      bU = 2048,
      CU = 4096,
      rU = 16384,
      TU = 32768,
      fU = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", EU.i, EU.g];

    function WU(UU) {
      if (!UU) return 0;
      const pU = fU.indexOf(UU);
      if (pU <= 0) throw new Error(`"${UU}" is not a shader pack hook function`);
      return pU
    }

    function qU(UU) {
      if (0 === UU) return null;
      const pU = fU[UU];
      if (void 0 === pU) throw new Error(`${UU} is not a shader pack hook function id`);
      return pU
    }

    function lU(UU) {
      const pU = EU.d.length;
      return {
        strict: UU >= pU,
        program: EU.d[UU % pU]
      }
    }

    function RU(UU) {
      return Number(UU.strict) * EU.d.length + EU.d.indexOf(UU.program)
    }

    function FU(UU) {
      return "" === UU ? [] : UU.split(" ")
    }

    function PU(UU) {
      if (null === UU) return 0;
      if (UU === EU.i) return MU;
      if (UU === EU.g) return KU;
      throw new Error(`"${UU}" is not what bloxdSky calls`)
    }

    function IU(UU) {
      const pU = {
        variantFlags: new Uint16Array(cU),
        hooks: new Uint8Array(cU * XU),
        moduleCodes: Array(cU).fill(""),
        reads: Array(2 * cU).fill("")
      };
      for (const aU of UU) {
        const UU = RU(aU.key),
          EU = (UU, pU) => null === aU.hooks.surface || aU.reads.fragment.includes(UU) ? 0 : pU;
        pU.variantFlags[UU] = (aU.sceneDepth ? dU : 0) | (aU.movesVertices ? HU : 0) | (aU.sunShadow ? sU : 0) | (aU.airShadow ? hU : 0) | (aU.discards ? DU : 0) | EU("localPosition", vU) | EU("enchantSpeed", AU) | EU("enchantTier", nU) | PU(aU.sky) | (aU.noise ? VU : 0) | (aU.stars ? bU : 0) | (aU.fogsLast ? CU : 0) | (aU.texel ? rU : 0) | (aU.skyCells ? TU : 0), pU.hooks[UU * XU] = WU(aU.hooks.vertex), pU.hooks[UU * XU + 1] = WU(aU.hooks.surface), pU.hooks[UU * XU + 2] = WU(aU.hooks.light), pU.moduleCodes[UU] = aU.moduleCode, pU.reads[2 * UU] = aU.reads.vertex.join(" "), pU.reads[2 * UU + 1] = aU.reads.fragment.join(" ")
      }
      if (UU.some((UU => void 0 !== UU.retryModuleCode))) {
        const aU = Array(cU).fill("");
        for (const pU of UU) aU[RU(pU.key)] = pU.retryModuleCode ?? "";
        pU.moduleCodes.push(...aU)
      }
      return pU
    }

    function ZU(UU) {
      const {
        hooks: pU,
        moduleCodes: aU,
        reads: vU
      } = UU;
      return Array.from(UU.variantFlags, ((UU, AU) => {
        const nU = AU * XU,
          fU = aU[cU + AU];
        return {
          key: lU(AU),
          hooks: {
            vertex: qU(pU[nU]),
            surface: qU(pU[nU + 1]),
            light: qU(pU[nU + 2])
          },
          moduleCode: aU[AU],
          sceneDepth: 0 !== (UU & dU),
          sunShadow: 0 !== (UU & sU),
          airShadow: 0 !== (UU & hU),
          movesVertices: 0 !== (UU & HU),
          discards: 0 !== (UU & DU),
          sky: 0 !== (UU & MU) ? EU.i : 0 !== (UU & KU) ? EU.g : null,
          noise: 0 !== (UU & VU),
          stars: 0 !== (UU & bU),
          fogsLast: 0 !== (UU & CU),
          texel: 0 !== (UU & rU),
          skyCells: 0 !== (UU & TU),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(aU[AU]),
          reads: {
            vertex: FU(vU[2 * AU]),
            fragment: FU(vU[2 * AU + 1])
          },
          ...fU ? {
            retryModuleCode: fU
          } : {}
        }
      }))
    }
  },
  42968: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => sU,
      F: () => dU,
      J: () => rU,
      M: () => VU,
      Q: () => bU,
      R: () => CU,
      e: () => cU,
      i: () => EU,
      j: () => KU,
      k: () => nU,
      n: () => TU,
      p: () => DU,
      q: () => vU,
      s: () => XU,
      w: () => hU,
      y: () => HU
    });
    const EU = 3,
      cU = 0,
      XU = 1,
      dU = 2,
      HU = {
        uniform: 3,
        cM: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      sU = 10,
      hU = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      DU = {
        texture: 14,
        sampler: 15
      },
      vU = 256,
      AU = "BloxdPackInputs",
      nU = "bloxdPackInputs",
      MU = [{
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
      KU = 80;

    function VU() {
      const UU = MU.map((UU => {
          let {
            name: pU,
            type: aU
          } = UU;
          return `    ${pU}: ${aU},\n`
        })).join(""),
        pU = `@group(${EU})`,
        aU = DU;
      return `struct ${AU} {\n${UU}}\n${pU} @binding(${cU}) var<uniform> ${nU}: ${AU};\n${pU} @binding(${aU.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${pU} @binding(${aU.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function bU() {
      const UU = new Uint8Array(vU * vU * 4);
      for (let pU = 0; pU < UU.length; pU++) {
        let aU = pU ^ pU >>> 16;
        aU = Math.imul(aU, 2146121005), aU ^= aU >>> 15, aU = Math.imul(aU, 2221713035), UU[pU] = (aU ^ aU >>> 16) >>> 24
      }
      return UU
    }

    function CU(UU, pU) {
      const aU = new DataView(UU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, KU),
        [EU, cU, XU, dU, HU, sU] = MU;
      aU.setFloat32(EU.offset, pU.seconds, !0), aU.setUint32(cU.offset, pU.lit ? 1 : 0, !0);
      for (let hU = 0; hU < 3; hU++) aU.setInt32(XU.offset + 4 * hU, pU.renderOffset[hU], !0), aU.setFloat32(dU.offset + 4 * hU, pU.sunDirection[hU], !0), aU.setFloat32(HU.offset + 4 * hU, pU.eyePosition[hU], !0), aU.setFloat32(sU.offset + 4 * hU, pU.shadowDirection[hU], !0)
    }

    function rU(UU) {
      const pU = new Uint32Array(Math.max(1, UU.length));
      return UU.forEach(((UU, aU) => {
        let {
          id: EU,
          rotation: cU
        } = UU;
        pU[aU] = 65535 & EU | (3 & cU) << 16
      })), pU
    }
    const TU = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  55611: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      SHADER_PACK_BUILT_IN_PRESETS: () => cU.d,
      SHADER_PACK_INPUTS_BINDING: () => dU.e,
      SHADER_PACK_INPUTS_GROUP: () => dU.i,
      SHADER_PACK_INPUTS_SIZE: () => dU.j,
      SHADER_PACK_INPUTS_VAR: () => dU.k,
      SHADER_PACK_MODES: () => dU.n,
      SHADER_PACK_NOISE_BINDINGS: () => dU.p,
      SHADER_PACK_NOISE_SIZE: () => dU.q,
      SHADER_PACK_PROGRAMS: () => EU.d,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => dU.s,
      SHADER_PACK_SKY_BINDINGS: () => dU.w,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => dU.y,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => dU.B,
      SHADER_PACK_TEXTURES_BINDING: () => dU.F,
      SKY_ACCESSOR: () => EU.e,
      SKY_DEFAULT_ACCESSOR: () => EU.g,
      SKY_HOOK: () => EU.i,
      builtInPresetId: () => cU.e,
      builtInPresetLevers: () => cU.i,
      builtInPresetRunsIn: () => cU.k,
      encodeTextureLayers: () => dU.J,
      flattenVariants: () => XU.b,
      hasPlantlessTwin: () => cU.m,
      isBuiltInPreset: () => cU.p,
      isVariantOff: () => EU.l,
      packRunsIn: () => EU.p,
      pagePackRunsIn: () => cU.s,
      shaderPackInputsWgsl: () => dU.M,
      shaderPackNoiseTexels: () => dU.Q,
      shaderPackVariantKeys: () => EU.r,
      variantKeyId: () => EU.t,
      writeShaderPackInputs: () => dU.R
    });
    var EU = aU(6637),
      cU = aU(6630),
      XU = aU(11246),
      dU = aU(42968)
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);