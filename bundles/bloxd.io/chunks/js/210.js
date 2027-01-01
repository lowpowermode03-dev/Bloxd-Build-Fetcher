export const id = 210;
export const ids = [210];
export const modules = {
  11369: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => bC,
      g: () => xC,
      j: () => HC,
      m: () => aC
    });
    var IC = zC(6638);
    const wC = 8,
      cC = 3,
      gC = 1,
      yC = 2,
      kC = 4,
      GC = 8,
      vC = 16,
      pC = 32,
      nC = 64,
      MC = 128,
      NC = 256,
      iC = 512,
      tC = 1024,
      JC = 2048,
      fC = 4096,
      UC = 16384,
      SC = 32768,
      PC = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", IC.l, IC.j];

    function WC(CC) {
      if (!CC) return 0;
      const FC = PC.indexOf(CC);
      if (FC <= 0) throw new Error(`"${CC}" is not a shader pack hook function`);
      return FC
    }

    function VC(CC) {
      if (0 === CC) return null;
      const FC = PC[CC];
      if (void 0 === FC) throw new Error(`${CC} is not a shader pack hook function id`);
      return FC
    }

    function aC(CC) {
      const FC = IC.b.length;
      return {
        strict: CC >= FC,
        program: IC.b[CC % FC]
      }
    }

    function HC(CC) {
      return Number(CC.strict) * IC.b.length + IC.b.indexOf(CC.program)
    }

    function RC(CC) {
      return "" === CC ? [] : CC.split(" ")
    }

    function OC(CC) {
      if (null === CC) return 0;
      if (CC === IC.l) return NC;
      if (CC === IC.j) return iC;
      throw new Error(`"${CC}" is not what bloxdSky calls`)
    }

    function bC(CC) {
      const FC = {
        variantFlags: new Uint16Array(wC),
        hooks: new Uint8Array(wC * cC),
        moduleCodes: Array(wC).fill(""),
        reads: Array(2 * wC).fill("")
      };
      for (const zC of CC) {
        const CC = HC(zC.key),
          IC = (CC, FC) => null === zC.hooks.surface || zC.reads.fragment.includes(CC) ? 0 : FC;
        FC.variantFlags[CC] = (zC.sceneDepth ? gC : 0) | (zC.movesVertices ? yC : 0) | (zC.sunShadow ? kC : 0) | (zC.airShadow ? GC : 0) | (zC.discards ? vC : 0) | IC("localPosition", pC) | IC("enchantSpeed", nC) | IC("enchantTier", MC) | OC(zC.sky) | (zC.noise ? tC : 0) | (zC.stars ? JC : 0) | (zC.fogsLast ? fC : 0) | (zC.texel ? UC : 0) | (zC.skyCells ? SC : 0), FC.hooks[CC * cC] = WC(zC.hooks.vertex), FC.hooks[CC * cC + 1] = WC(zC.hooks.surface), FC.hooks[CC * cC + 2] = WC(zC.hooks.light), FC.moduleCodes[CC] = zC.moduleCode, FC.reads[2 * CC] = zC.reads.vertex.join(" "), FC.reads[2 * CC + 1] = zC.reads.fragment.join(" ")
      }
      if (CC.some((CC => void 0 !== CC.retryModuleCode))) {
        const zC = Array(wC).fill("");
        for (const FC of CC) zC[HC(FC.key)] = FC.retryModuleCode ?? "";
        FC.moduleCodes.push(...zC)
      }
      return FC
    }

    function xC(CC) {
      const {
        hooks: FC,
        moduleCodes: zC,
        reads: pC
      } = CC;
      return Array.from(CC.variantFlags, ((CC, nC) => {
        const MC = nC * cC,
          PC = zC[wC + nC];
        return {
          key: aC(nC),
          hooks: {
            vertex: VC(FC[MC]),
            surface: VC(FC[MC + 1]),
            light: VC(FC[MC + 2])
          },
          moduleCode: zC[nC],
          sceneDepth: 0 !== (CC & gC),
          sunShadow: 0 !== (CC & kC),
          airShadow: 0 !== (CC & GC),
          movesVertices: 0 !== (CC & yC),
          discards: 0 !== (CC & vC),
          sky: 0 !== (CC & NC) ? IC.l : 0 !== (CC & iC) ? IC.j : null,
          noise: 0 !== (CC & tC),
          stars: 0 !== (CC & JC),
          fogsLast: 0 !== (CC & fC),
          texel: 0 !== (CC & UC),
          skyCells: 0 !== (CC & SC),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(zC[nC]),
          reads: {
            vertex: RC(pC[2 * nC]),
            fragment: RC(pC[2 * nC + 1])
          },
          ...PC ? {
            retryModuleCode: PC
          } : {}
        }
      }))
    }
  },
  42701: (CC, FC, zC) => {
    zC.d(FC, {
      B: () => GC,
      F: () => yC,
      I: () => kC,
      L: () => gC,
      P: () => UC,
      R: () => tC,
      U: () => JC,
      X: () => fC,
      d: () => wC,
      h: () => IC,
      k: () => iC,
      m: () => MC,
      q: () => SC,
      s: () => vC,
      v: () => pC,
      z: () => cC
    });
    const IC = 3,
      wC = 0,
      cC = 1,
      gC = 2,
      yC = {
        uniform: 3,
        fN: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      kC = 10,
      GC = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      vC = {
        texture: 14,
        sampler: 15
      },
      pC = 256,
      nC = "BloxdPackInputs",
      MC = "bloxdPackInputs",
      NC = [{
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
      iC = 80;

    function tC() {
      const CC = NC.map((CC => {
          let {
            name: FC,
            type: zC
          } = CC;
          return `    ${FC}: ${zC},\n`
        })).join(""),
        FC = `@group(${IC})`,
        zC = vC;
      return `struct ${nC} {\n${CC}}\n${FC} @binding(${wC}) var<uniform> ${MC}: ${nC};\n${FC} @binding(${zC.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${FC} @binding(${zC.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function JC() {
      const CC = new Uint8Array(pC * pC * 4);
      for (let FC = 0; FC < CC.length; FC++) {
        let zC = FC ^ FC >>> 16;
        zC = Math.imul(zC, 2146121005), zC ^= zC >>> 15, zC = Math.imul(zC, 2221713035), CC[FC] = (zC ^ zC >>> 16) >>> 24
      }
      return CC
    }

    function fC(CC, FC) {
      const zC = new DataView(CC, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, iC),
        [IC, wC, cC, gC, yC, kC] = NC;
      zC.setFloat32(IC.offset, FC.seconds, !0), zC.setUint32(wC.offset, FC.lit ? 1 : 0, !0);
      for (let GC = 0; GC < 3; GC++) zC.setInt32(cC.offset + 4 * GC, FC.renderOffset[GC], !0), zC.setFloat32(gC.offset + 4 * GC, FC.sunDirection[GC], !0), zC.setFloat32(yC.offset + 4 * GC, FC.eyePosition[GC], !0), zC.setFloat32(kC.offset + 4 * GC, FC.shadowDirection[GC], !0)
    }

    function UC(CC) {
      const FC = new Uint32Array(Math.max(1, CC.length));
      return CC.forEach(((CC, zC) => {
        let {
          id: IC,
          rotation: wC
        } = CC;
        FC[zC] = 65535 & IC | (3 & wC) << 16
      })), FC
    }
    const SC = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  55256: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      SHADER_PACK_BUILT_IN_PRESETS: () => wC.c,
      SHADER_PACK_INPUTS_BINDING: () => gC.d,
      SHADER_PACK_INPUTS_GROUP: () => gC.h,
      SHADER_PACK_INPUTS_SIZE: () => gC.k,
      SHADER_PACK_INPUTS_VAR: () => gC.m,
      SHADER_PACK_MODES: () => gC.q,
      SHADER_PACK_NOISE_BINDINGS: () => gC.s,
      SHADER_PACK_NOISE_SIZE: () => gC.v,
      SHADER_PACK_PROGRAMS: () => IC.b,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => gC.z,
      SHADER_PACK_SKY_BINDINGS: () => gC.B,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => gC.F,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => gC.I,
      SHADER_PACK_TEXTURES_BINDING: () => gC.L,
      SKY_ACCESSOR: () => IC.f,
      SKY_DEFAULT_ACCESSOR: () => IC.j,
      SKY_HOOK: () => IC.l,
      builtInPresetId: () => wC.d,
      builtInPresetLevers: () => wC.f,
      builtInPresetRunsIn: () => wC.g,
      encodeTextureLayers: () => gC.P,
      flattenVariants: () => cC.c,
      hasPlantlessTwin: () => wC.i,
      isBuiltInPreset: () => wC.m,
      isVariantOff: () => IC.m,
      packRunsIn: () => IC.p,
      pagePackRunsIn: () => wC.n,
      shaderPackInputsWgsl: () => gC.R,
      shaderPackNoiseTexels: () => gC.U,
      shaderPackVariantKeys: () => IC.q,
      variantKeyId: () => IC.r,
      writeShaderPackInputs: () => gC.X
    });
    var IC = zC(6638),
      wC = zC(6634),
      cC = zC(11369),
      gC = zC(42701)
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);