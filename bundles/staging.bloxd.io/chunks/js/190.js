export const id = 190;
export const ids = [190];
export const modules = {
  10112: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => QE,
      d: () => SE,
      h: () => hE,
      i: () => HE
    });
    var uE = XE(5755);
    const OE = 8,
      pE = 3,
      lE = 1,
      UE = 2,
      DE = 4,
      qE = 8,
      CE = 16,
      IE = 32,
      cE = 64,
      LE = 128,
      ME = 256,
      eE = 512,
      AE = 1024,
      PE = 2048,
      oE = 16384,
      JE = 32768,
      TE = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", uE.e, uE.d];

    function yE(EE) {
      if (!EE) return 0;
      const mE = TE.indexOf(EE);
      if (mE <= 0) throw new Error(`"${EE}" is not a shader pack hook function`);
      return mE
    }

    function bE(EE) {
      if (0 === EE) return null;
      const mE = TE[EE];
      if (void 0 === mE) throw new Error(`${EE} is not a shader pack hook function id`);
      return mE
    }

    function HE(EE) {
      const mE = uE.b.length;
      return {
        strict: EE >= mE,
        program: uE.b[EE % mE]
      }
    }

    function hE(EE) {
      return Number(EE.strict) * uE.b.length + uE.b.indexOf(EE.program)
    }

    function jE(EE) {
      return "" === EE ? [] : EE.split(" ")
    }

    function zE(EE) {
      if (null === EE) return 0;
      if (EE === uE.e) return ME;
      if (EE === uE.d) return eE;
      throw new Error(`"${EE}" is not what bloxdSky calls`)
    }

    function QE(EE) {
      const mE = {
        variantFlags: new Uint16Array(OE),
        hooks: new Uint8Array(OE * pE),
        moduleCodes: Array(OE).fill(""),
        reads: Array(2 * OE).fill("")
      };
      for (const XE of EE) {
        const EE = hE(XE.key),
          uE = (EE, mE) => null === XE.hooks.surface || XE.reads.fragment.includes(EE) ? 0 : mE;
        mE.variantFlags[EE] = (XE.sceneDepth ? lE : 0) | (XE.movesVertices ? UE : 0) | (XE.sunShadow ? DE : 0) | (XE.airShadow ? qE : 0) | (XE.discards ? CE : 0) | uE("localPosition", IE) | uE("enchantSpeed", cE) | uE("enchantTier", LE) | zE(XE.sky) | (XE.noise ? AE : 0) | (XE.stars ? PE : 0) | (XE.texel ? oE : 0) | (XE.skyCells ? JE : 0), mE.hooks[EE * pE] = yE(XE.hooks.vertex), mE.hooks[EE * pE + 1] = yE(XE.hooks.surface), mE.hooks[EE * pE + 2] = yE(XE.hooks.light), mE.moduleCodes[EE] = XE.moduleCode, mE.reads[2 * EE] = XE.reads.vertex.join(" "), mE.reads[2 * EE + 1] = XE.reads.fragment.join(" ")
      }
      if (EE.some((EE => void 0 !== EE.retryModuleCode))) {
        const XE = Array(OE).fill("");
        for (const mE of EE) XE[hE(mE.key)] = mE.retryModuleCode ?? "";
        mE.moduleCodes.push(...XE)
      }
      return mE
    }

    function SE(EE) {
      const {
        hooks: mE,
        moduleCodes: XE,
        reads: IE
      } = EE;
      return Array.from(EE.variantFlags, ((EE, cE) => {
        const LE = cE * pE,
          TE = XE[OE + cE];
        return {
          key: HE(cE),
          hooks: {
            vertex: bE(mE[LE]),
            surface: bE(mE[LE + 1]),
            light: bE(mE[LE + 2])
          },
          moduleCode: XE[cE],
          sceneDepth: 0 !== (EE & lE),
          sunShadow: 0 !== (EE & DE),
          airShadow: 0 !== (EE & qE),
          movesVertices: 0 !== (EE & UE),
          discards: 0 !== (EE & CE),
          sky: 0 !== (EE & ME) ? uE.e : 0 !== (EE & eE) ? uE.d : null,
          noise: 0 !== (EE & AE),
          stars: 0 !== (EE & PE),
          texel: 0 !== (EE & oE),
          skyCells: 0 !== (EE & JE),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(XE[cE]),
          reads: {
            vertex: jE(IE[2 * cE]),
            fragment: jE(IE[2 * cE + 1])
          },
          ...TE ? {
            retryModuleCode: TE
          } : {}
        }
      }))
    }
  },
  41448: (EE, mE, XE) => {
    XE.d(mE, {
      B: () => JE,
      C: () => AE,
      E: () => PE,
      H: () => oE,
      d: () => OE,
      e: () => uE,
      g: () => eE,
      i: () => LE,
      l: () => TE,
      p: () => CE,
      q: () => IE,
      t: () => pE,
      u: () => qE,
      v: () => UE,
      y: () => DE,
      z: () => lE
    });
    const uE = 3,
      OE = 0,
      pE = 1,
      lE = 2,
      UE = {
        uniform: 3,
        dc: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      DE = 10,
      qE = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      CE = {
        texture: 14,
        sampler: 15
      },
      IE = 256,
      cE = "BloxdPackInputs",
      LE = "bloxdPackInputs",
      ME = [{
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
      eE = 80;

    function AE() {
      const EE = ME.map((EE => {
          let {
            name: mE,
            type: XE
          } = EE;
          return `    ${mE}: ${XE},\n`
        })).join(""),
        mE = `@group(${uE})`,
        XE = CE;
      return `struct ${cE} {\n${EE}}\n${mE} @binding(${OE}) var<uniform> ${LE}: ${cE};\n${mE} @binding(${XE.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${mE} @binding(${XE.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function PE() {
      const EE = new Uint8Array(IE * IE * 4);
      for (let mE = 0; mE < EE.length; mE++) {
        let XE = mE ^ mE >>> 16;
        XE = Math.imul(XE, 2146121005), XE ^= XE >>> 15, XE = Math.imul(XE, 2221713035), EE[mE] = (XE ^ XE >>> 16) >>> 24
      }
      return EE
    }

    function oE(EE, mE) {
      const XE = new DataView(EE, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, eE),
        [uE, OE, pE, lE, UE, DE] = ME;
      XE.setFloat32(uE.offset, mE.seconds, !0), XE.setUint32(OE.offset, mE.lit ? 1 : 0, !0);
      for (let qE = 0; qE < 3; qE++) XE.setInt32(pE.offset + 4 * qE, mE.renderOffset[qE], !0), XE.setFloat32(lE.offset + 4 * qE, mE.sunDirection[qE], !0), XE.setFloat32(UE.offset + 4 * qE, mE.eyePosition[qE], !0), XE.setFloat32(DE.offset + 4 * qE, mE.shadowDirection[qE], !0)
    }

    function JE(EE) {
      const mE = new Uint32Array(Math.max(1, EE.length));
      return EE.forEach(((EE, XE) => {
        let {
          id: uE,
          rotation: OE
        } = EE;
        mE[XE] = 65535 & uE | (3 & OE) << 16
      })), mE
    }
    const TE = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  53932: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      SHADER_PACK_BUILT_IN_PRESETS: () => OE.c,
      SHADER_PACK_INPUTS_BINDING: () => lE.d,
      SHADER_PACK_INPUTS_GROUP: () => lE.e,
      SHADER_PACK_INPUTS_SIZE: () => lE.g,
      SHADER_PACK_INPUTS_VAR: () => lE.i,
      SHADER_PACK_MODES: () => lE.l,
      SHADER_PACK_NOISE_BINDINGS: () => lE.p,
      SHADER_PACK_NOISE_SIZE: () => lE.q,
      SHADER_PACK_PROGRAMS: () => uE.b,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => lE.t,
      SHADER_PACK_SKY_BINDINGS: () => lE.u,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => lE.v,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => lE.y,
      SHADER_PACK_TEXTURES_BINDING: () => lE.z,
      SKY_ACCESSOR: () => uE.c,
      SKY_DEFAULT_ACCESSOR: () => uE.d,
      SKY_HOOK: () => uE.e,
      builtInPresetId: () => OE.e,
      builtInPresetLevers: () => OE.i,
      builtInPresetRunsIn: () => OE.m,
      encodeTextureLayers: () => lE.B,
      flattenVariants: () => pE.c,
      hasPlantlessTwin: () => OE.p,
      isBuiltInPreset: () => OE.t,
      isVariantOff: () => uE.f,
      packRunsIn: () => uE.h,
      pagePackRunsIn: () => OE.w,
      shaderPackInputsWgsl: () => lE.C,
      shaderPackNoiseTexels: () => lE.E,
      shaderPackVariantKeys: () => uE.l,
      variantKeyId: () => uE.n,
      writeShaderPackInputs: () => lE.H
    });
    var uE = XE(5755),
      OE = XE(5752),
      pE = XE(10112),
      lE = XE(41448)
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);