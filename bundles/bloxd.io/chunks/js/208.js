export const id = 208;
export const ids = [208];
export const modules = {
  11221: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => bK,
      e: () => CK,
      h: () => HK,
      l: () => LK
    });
    var pK = iK(6489);
    const aK = 8,
      AK = 3,
      XK = 1,
      VK = 2,
      rK = 4,
      QK = 8,
      WK = 16,
      UK = 32,
      vK = 64,
      sK = 128,
      jK = 256,
      tK = 512,
      RK = 1024,
      cK = 2048,
      PK = 4096,
      uK = 16384,
      YK = 32768,
      qK = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", pK.i, pK.e];

    function gK(KK) {
      if (!KK) return 0;
      const wK = qK.indexOf(KK);
      if (wK <= 0) throw new Error(`"${KK}" is not a shader pack hook function`);
      return wK
    }

    function IK(KK) {
      if (0 === KK) return null;
      const wK = qK[KK];
      if (void 0 === wK) throw new Error(`${KK} is not a shader pack hook function id`);
      return wK
    }

    function LK(KK) {
      const wK = pK.b.length;
      return {
        strict: KK >= wK,
        program: pK.b[KK % wK]
      }
    }

    function HK(KK) {
      return Number(KK.strict) * pK.b.length + pK.b.indexOf(KK.program)
    }

    function hK(KK) {
      return "" === KK ? [] : KK.split(" ")
    }

    function NK(KK) {
      if (null === KK) return 0;
      if (KK === pK.i) return jK;
      if (KK === pK.e) return tK;
      throw new Error(`"${KK}" is not what bloxdSky calls`)
    }

    function bK(KK) {
      const wK = {
        variantFlags: new Uint16Array(aK),
        hooks: new Uint8Array(aK * AK),
        moduleCodes: Array(aK).fill(""),
        reads: Array(2 * aK).fill("")
      };
      for (const iK of KK) {
        const KK = HK(iK.key),
          pK = (KK, wK) => null === iK.hooks.surface || iK.reads.fragment.includes(KK) ? 0 : wK;
        wK.variantFlags[KK] = (iK.sceneDepth ? XK : 0) | (iK.movesVertices ? VK : 0) | (iK.sunShadow ? rK : 0) | (iK.airShadow ? QK : 0) | (iK.discards ? WK : 0) | pK("localPosition", UK) | pK("enchantSpeed", vK) | pK("enchantTier", sK) | NK(iK.sky) | (iK.noise ? RK : 0) | (iK.stars ? cK : 0) | (iK.fogsLast ? PK : 0) | (iK.texel ? uK : 0) | (iK.skyCells ? YK : 0), wK.hooks[KK * AK] = gK(iK.hooks.vertex), wK.hooks[KK * AK + 1] = gK(iK.hooks.surface), wK.hooks[KK * AK + 2] = gK(iK.hooks.light), wK.moduleCodes[KK] = iK.moduleCode, wK.reads[2 * KK] = iK.reads.vertex.join(" "), wK.reads[2 * KK + 1] = iK.reads.fragment.join(" ")
      }
      if (KK.some((KK => void 0 !== KK.retryModuleCode))) {
        const iK = Array(aK).fill("");
        for (const wK of KK) iK[HK(wK.key)] = wK.retryModuleCode ?? "";
        wK.moduleCodes.push(...iK)
      }
      return wK
    }

    function CK(KK) {
      const {
        hooks: wK,
        moduleCodes: iK,
        reads: UK
      } = KK;
      return Array.from(KK.variantFlags, ((KK, vK) => {
        const sK = vK * AK,
          qK = iK[aK + vK];
        return {
          key: LK(vK),
          hooks: {
            vertex: IK(wK[sK]),
            surface: IK(wK[sK + 1]),
            light: IK(wK[sK + 2])
          },
          moduleCode: iK[vK],
          sceneDepth: 0 !== (KK & XK),
          sunShadow: 0 !== (KK & rK),
          airShadow: 0 !== (KK & QK),
          movesVertices: 0 !== (KK & VK),
          discards: 0 !== (KK & WK),
          sky: 0 !== (KK & jK) ? pK.i : 0 !== (KK & tK) ? pK.e : null,
          noise: 0 !== (KK & RK),
          stars: 0 !== (KK & cK),
          fogsLast: 0 !== (KK & PK),
          texel: 0 !== (KK & uK),
          skyCells: 0 !== (KK & YK),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(iK[vK]),
          reads: {
            vertex: hK(UK[2 * vK]),
            fragment: hK(UK[2 * vK + 1])
          },
          ...qK ? {
            retryModuleCode: qK
          } : {}
        }
      }))
    }
  },
  42426: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => rK,
      B: () => XK,
      C: () => uK,
      D: () => RK,
      H: () => cK,
      K: () => PK,
      e: () => aK,
      g: () => pK,
      i: () => tK,
      m: () => sK,
      o: () => YK,
      s: () => WK,
      t: () => UK,
      u: () => AK,
      v: () => QK,
      w: () => VK
    });
    const pK = 3,
      aK = 0,
      AK = 1,
      XK = 2,
      VK = {
        uniform: 3,
        Gs: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      rK = 10,
      QK = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      WK = {
        texture: 14,
        sampler: 15
      },
      UK = 256,
      vK = "BloxdPackInputs",
      sK = "bloxdPackInputs",
      jK = [{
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
      tK = 80;

    function RK() {
      const KK = jK.map((KK => {
          let {
            name: wK,
            type: iK
          } = KK;
          return `    ${wK}: ${iK},\n`
        })).join(""),
        wK = `@group(${pK})`,
        iK = WK;
      return `struct ${vK} {\n${KK}}\n${wK} @binding(${aK}) var<uniform> ${sK}: ${vK};\n${wK} @binding(${iK.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${wK} @binding(${iK.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function cK() {
      const KK = new Uint8Array(UK * UK * 4);
      for (let wK = 0; wK < KK.length; wK++) {
        let iK = wK ^ wK >>> 16;
        iK = Math.imul(iK, 2146121005), iK ^= iK >>> 15, iK = Math.imul(iK, 2221713035), KK[wK] = (iK ^ iK >>> 16) >>> 24
      }
      return KK
    }

    function PK(KK, wK) {
      const iK = new DataView(KK, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, tK),
        [pK, aK, AK, XK, VK, rK] = jK;
      iK.setFloat32(pK.offset, wK.seconds, !0), iK.setUint32(aK.offset, wK.lit ? 1 : 0, !0);
      for (let QK = 0; QK < 3; QK++) iK.setInt32(AK.offset + 4 * QK, wK.renderOffset[QK], !0), iK.setFloat32(XK.offset + 4 * QK, wK.sunDirection[QK], !0), iK.setFloat32(VK.offset + 4 * QK, wK.eyePosition[QK], !0), iK.setFloat32(rK.offset + 4 * QK, wK.shadowDirection[QK], !0)
    }

    function uK(KK) {
      const wK = new Uint32Array(Math.max(1, KK.length));
      return KK.forEach(((KK, iK) => {
        let {
          id: pK,
          rotation: aK
        } = KK;
        wK[iK] = 65535 & pK | (3 & aK) << 16
      })), wK
    }
    const YK = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  55190: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      SHADER_PACK_BUILT_IN_PRESETS: () => aK.d,
      SHADER_PACK_INPUTS_BINDING: () => XK.e,
      SHADER_PACK_INPUTS_GROUP: () => XK.g,
      SHADER_PACK_INPUTS_SIZE: () => XK.i,
      SHADER_PACK_INPUTS_VAR: () => XK.m,
      SHADER_PACK_MODES: () => XK.o,
      SHADER_PACK_NOISE_BINDINGS: () => XK.s,
      SHADER_PACK_NOISE_SIZE: () => XK.t,
      SHADER_PACK_PROGRAMS: () => pK.b,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => XK.u,
      SHADER_PACK_SKY_BINDINGS: () => XK.v,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => XK.w,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => XK.A,
      SHADER_PACK_TEXTURES_BINDING: () => XK.B,
      SKY_ACCESSOR: () => pK.c,
      SKY_DEFAULT_ACCESSOR: () => pK.e,
      SKY_HOOK: () => pK.i,
      builtInPresetId: () => aK.e,
      builtInPresetLevers: () => aK.h,
      builtInPresetRunsIn: () => aK.i,
      encodeTextureLayers: () => XK.C,
      flattenVariants: () => AK.c,
      hasPlantlessTwin: () => aK.j,
      isBuiltInPreset: () => aK.n,
      isVariantOff: () => pK.j,
      packRunsIn: () => pK.l,
      pagePackRunsIn: () => aK.q,
      shaderPackInputsWgsl: () => XK.D,
      shaderPackNoiseTexels: () => XK.H,
      shaderPackVariantKeys: () => pK.n,
      variantKeyId: () => pK.o,
      writeShaderPackInputs: () => XK.K
    });
    var pK = iK(6489),
      aK = iK(6484),
      AK = iK(11221),
      XK = iK(42426)
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);