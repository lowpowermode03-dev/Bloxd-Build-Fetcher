export const id = 207;
export const ids = [207];
export const modules = {
  10866: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => LZ,
      d: () => eZ,
      e: () => AZ,
      g: () => bZ
    });
    var aZ = QZ(6282);
    const sZ = 8,
      GZ = 3,
      pZ = 1,
      yZ = 2,
      rZ = 4,
      NZ = 8,
      gZ = 16,
      IZ = 32,
      CZ = 64,
      KZ = 128,
      vZ = 256,
      uZ = 512,
      qZ = 1024,
      zZ = 2048,
      hZ = 16384,
      oZ = 32768,
      nZ = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", aZ.k, aZ.h];

    function JZ(ZZ) {
      if (!ZZ) return 0;
      const fZ = nZ.indexOf(ZZ);
      if (fZ <= 0) throw new Error(`"${ZZ}" is not a shader pack hook function`);
      return fZ
    }

    function cZ(ZZ) {
      if (0 === ZZ) return null;
      const fZ = nZ[ZZ];
      if (void 0 === fZ) throw new Error(`${ZZ} is not a shader pack hook function id`);
      return fZ
    }

    function bZ(ZZ) {
      const fZ = aZ.c.length;
      return {
        strict: ZZ >= fZ,
        program: aZ.c[ZZ % fZ]
      }
    }

    function AZ(ZZ) {
      return Number(ZZ.strict) * aZ.c.length + aZ.c.indexOf(ZZ.program)
    }

    function WZ(ZZ) {
      return "" === ZZ ? [] : ZZ.split(" ")
    }

    function SZ(ZZ) {
      if (null === ZZ) return 0;
      if (ZZ === aZ.k) return vZ;
      if (ZZ === aZ.h) return uZ;
      throw new Error(`"${ZZ}" is not what bloxdSky calls`)
    }

    function LZ(ZZ) {
      const fZ = {
        variantFlags: new Uint16Array(sZ),
        hooks: new Uint8Array(sZ * GZ),
        moduleCodes: Array(sZ).fill(""),
        reads: Array(2 * sZ).fill("")
      };
      for (const QZ of ZZ) {
        const ZZ = AZ(QZ.key),
          aZ = (ZZ, fZ) => null === QZ.hooks.surface || QZ.reads.fragment.includes(ZZ) ? 0 : fZ;
        fZ.variantFlags[ZZ] = (QZ.sceneDepth ? pZ : 0) | (QZ.movesVertices ? yZ : 0) | (QZ.sunShadow ? rZ : 0) | (QZ.airShadow ? NZ : 0) | (QZ.discards ? gZ : 0) | aZ("localPosition", IZ) | aZ("enchantSpeed", CZ) | aZ("enchantTier", KZ) | SZ(QZ.sky) | (QZ.noise ? qZ : 0) | (QZ.stars ? zZ : 0) | (QZ.texel ? hZ : 0) | (QZ.skyCells ? oZ : 0), fZ.hooks[ZZ * GZ] = JZ(QZ.hooks.vertex), fZ.hooks[ZZ * GZ + 1] = JZ(QZ.hooks.surface), fZ.hooks[ZZ * GZ + 2] = JZ(QZ.hooks.light), fZ.moduleCodes[ZZ] = QZ.moduleCode, fZ.reads[2 * ZZ] = QZ.reads.vertex.join(" "), fZ.reads[2 * ZZ + 1] = QZ.reads.fragment.join(" ")
      }
      if (ZZ.some((ZZ => void 0 !== ZZ.retryModuleCode))) {
        const QZ = Array(sZ).fill("");
        for (const fZ of ZZ) QZ[AZ(fZ.key)] = fZ.retryModuleCode ?? "";
        fZ.moduleCodes.push(...QZ)
      }
      return fZ
    }

    function eZ(ZZ) {
      const {
        hooks: fZ,
        moduleCodes: QZ,
        reads: IZ
      } = ZZ;
      return Array.from(ZZ.variantFlags, ((ZZ, CZ) => {
        const KZ = CZ * GZ,
          nZ = QZ[sZ + CZ];
        return {
          key: bZ(CZ),
          hooks: {
            vertex: cZ(fZ[KZ]),
            surface: cZ(fZ[KZ + 1]),
            light: cZ(fZ[KZ + 2])
          },
          moduleCode: QZ[CZ],
          sceneDepth: 0 !== (ZZ & pZ),
          sunShadow: 0 !== (ZZ & rZ),
          airShadow: 0 !== (ZZ & NZ),
          movesVertices: 0 !== (ZZ & yZ),
          discards: 0 !== (ZZ & gZ),
          sky: 0 !== (ZZ & vZ) ? aZ.k : 0 !== (ZZ & uZ) ? aZ.h : null,
          noise: 0 !== (ZZ & qZ),
          stars: 0 !== (ZZ & zZ),
          texel: 0 !== (ZZ & hZ),
          skyCells: 0 !== (ZZ & oZ),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(QZ[CZ]),
          reads: {
            vertex: WZ(IZ[2 * CZ]),
            fragment: WZ(IZ[2 * CZ + 1])
          },
          ...nZ ? {
            retryModuleCode: nZ
          } : {}
        }
      }))
    }
  },
  42480: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      C: () => pZ,
      G: () => oZ,
      J: () => qZ,
      K: () => zZ,
      O: () => hZ,
      c: () => sZ,
      d: () => aZ,
      e: () => uZ,
      h: () => KZ,
      k: () => nZ,
      l: () => gZ,
      n: () => IZ,
      q: () => GZ,
      s: () => NZ,
      w: () => yZ,
      z: () => rZ
    });
    const aZ = 3,
      sZ = 0,
      GZ = 1,
      pZ = 2,
      yZ = {
        uniform: 3,
        RK: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      rZ = 10,
      NZ = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      gZ = {
        texture: 14,
        sampler: 15
      },
      IZ = 256,
      CZ = "BloxdPackInputs",
      KZ = "bloxdPackInputs",
      vZ = [{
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
      uZ = 80;

    function qZ() {
      const ZZ = vZ.map((ZZ => {
          let {
            name: fZ,
            type: QZ
          } = ZZ;
          return `    ${fZ}: ${QZ},\n`
        })).join(""),
        fZ = `@group(${aZ})`,
        QZ = gZ;
      return `struct ${CZ} {\n${ZZ}}\n${fZ} @binding(${sZ}) var<uniform> ${KZ}: ${CZ};\n${fZ} @binding(${QZ.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${fZ} @binding(${QZ.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function zZ() {
      const ZZ = new Uint8Array(IZ * IZ * 4);
      for (let fZ = 0; fZ < ZZ.length; fZ++) {
        let QZ = fZ ^ fZ >>> 16;
        QZ = Math.imul(QZ, 2146121005), QZ ^= QZ >>> 15, QZ = Math.imul(QZ, 2221713035), ZZ[fZ] = (QZ ^ QZ >>> 16) >>> 24
      }
      return ZZ
    }

    function hZ(ZZ, fZ) {
      const QZ = new DataView(ZZ, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, uZ),
        [aZ, sZ, GZ, pZ, yZ, rZ] = vZ;
      QZ.setFloat32(aZ.offset, fZ.seconds, !0), QZ.setUint32(sZ.offset, fZ.lit ? 1 : 0, !0);
      for (let NZ = 0; NZ < 3; NZ++) QZ.setInt32(GZ.offset + 4 * NZ, fZ.renderOffset[NZ], !0), QZ.setFloat32(pZ.offset + 4 * NZ, fZ.sunDirection[NZ], !0), QZ.setFloat32(yZ.offset + 4 * NZ, fZ.eyePosition[NZ], !0), QZ.setFloat32(rZ.offset + 4 * NZ, fZ.shadowDirection[NZ], !0)
    }

    function oZ(ZZ) {
      const fZ = new Uint32Array(Math.max(1, ZZ.length));
      return ZZ.forEach(((ZZ, QZ) => {
        let {
          id: aZ,
          rotation: sZ
        } = ZZ;
        fZ[QZ] = 65535 & aZ | (3 & sZ) << 16
      })), fZ
    }
    const nZ = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  55014: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      SHADER_PACK_BUILT_IN_PRESETS: () => sZ.d,
      SHADER_PACK_INPUTS_BINDING: () => pZ.c,
      SHADER_PACK_INPUTS_GROUP: () => pZ.d,
      SHADER_PACK_INPUTS_SIZE: () => pZ.e,
      SHADER_PACK_INPUTS_VAR: () => pZ.h,
      SHADER_PACK_MODES: () => pZ.k,
      SHADER_PACK_NOISE_BINDINGS: () => pZ.l,
      SHADER_PACK_NOISE_SIZE: () => pZ.n,
      SHADER_PACK_PROGRAMS: () => aZ.c,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => pZ.q,
      SHADER_PACK_SKY_BINDINGS: () => pZ.s,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => pZ.w,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => pZ.z,
      SHADER_PACK_TEXTURES_BINDING: () => pZ.C,
      SKY_ACCESSOR: () => aZ.d,
      SKY_DEFAULT_ACCESSOR: () => aZ.h,
      SKY_HOOK: () => aZ.k,
      builtInPresetId: () => sZ.e,
      builtInPresetLevers: () => sZ.f,
      builtInPresetRunsIn: () => sZ.i,
      encodeTextureLayers: () => pZ.G,
      flattenVariants: () => GZ.c,
      hasPlantlessTwin: () => sZ.k,
      isBuiltInPreset: () => sZ.o,
      isVariantOff: () => aZ.l,
      packRunsIn: () => aZ.m,
      pagePackRunsIn: () => sZ.p,
      shaderPackInputsWgsl: () => pZ.J,
      shaderPackNoiseTexels: () => pZ.K,
      shaderPackVariantKeys: () => aZ.n,
      variantKeyId: () => aZ.o,
      writeShaderPackInputs: () => pZ.O
    });
    var aZ = QZ(6282),
      sZ = QZ(6280),
      GZ = QZ(10866),
      pZ = QZ(42480)
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);