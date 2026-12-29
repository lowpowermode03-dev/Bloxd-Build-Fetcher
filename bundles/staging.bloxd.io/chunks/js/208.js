export const id = 208;
export const ids = [208];
export const modules = {
  10897: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => dh,
      f: () => Ih,
      h: () => Qh,
      j: () => Yh
    });
    var xh = Bh(6322);
    const Vh = 8,
      kh = 3,
      Oh = 1,
      vh = 2,
      Zh = 4,
      Rh = 8,
      nh = 16,
      oh = 32,
      Wh = 64,
      Th = 128,
      Hh = 256,
      th = 512,
      fh = 1024,
      Xh = 2048,
      Kh = 4096,
      mh = 16384,
      wh = 32768,
      lh = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", xh.k, xh.g];

    function Ch(hh) {
      if (!hh) return 0;
      const bh = lh.indexOf(hh);
      if (bh <= 0) throw new Error(`"${hh}" is not a shader pack hook function`);
      return bh
    }

    function ih(hh) {
      if (0 === hh) return null;
      const bh = lh[hh];
      if (void 0 === bh) throw new Error(`${hh} is not a shader pack hook function id`);
      return bh
    }

    function Yh(hh) {
      const bh = xh.d.length;
      return {
        strict: hh >= bh,
        program: xh.d[hh % bh]
      }
    }

    function Qh(hh) {
      return Number(hh.strict) * xh.d.length + xh.d.indexOf(hh.program)
    }

    function Lh(hh) {
      return "" === hh ? [] : hh.split(" ")
    }

    function ph(hh) {
      if (null === hh) return 0;
      if (hh === xh.k) return Hh;
      if (hh === xh.g) return th;
      throw new Error(`"${hh}" is not what bloxdSky calls`)
    }

    function dh(hh) {
      const bh = {
        variantFlags: new Uint16Array(Vh),
        hooks: new Uint8Array(Vh * kh),
        moduleCodes: Array(Vh).fill(""),
        reads: Array(2 * Vh).fill("")
      };
      for (const Bh of hh) {
        const hh = Qh(Bh.key),
          xh = (hh, bh) => null === Bh.hooks.surface || Bh.reads.fragment.includes(hh) ? 0 : bh;
        bh.variantFlags[hh] = (Bh.sceneDepth ? Oh : 0) | (Bh.movesVertices ? vh : 0) | (Bh.sunShadow ? Zh : 0) | (Bh.airShadow ? Rh : 0) | (Bh.discards ? nh : 0) | xh("localPosition", oh) | xh("enchantSpeed", Wh) | xh("enchantTier", Th) | ph(Bh.sky) | (Bh.noise ? fh : 0) | (Bh.stars ? Xh : 0) | (Bh.fogsLast ? Kh : 0) | (Bh.texel ? mh : 0) | (Bh.skyCells ? wh : 0), bh.hooks[hh * kh] = Ch(Bh.hooks.vertex), bh.hooks[hh * kh + 1] = Ch(Bh.hooks.surface), bh.hooks[hh * kh + 2] = Ch(Bh.hooks.light), bh.moduleCodes[hh] = Bh.moduleCode, bh.reads[2 * hh] = Bh.reads.vertex.join(" "), bh.reads[2 * hh + 1] = Bh.reads.fragment.join(" ")
      }
      if (hh.some((hh => void 0 !== hh.retryModuleCode))) {
        const Bh = Array(Vh).fill("");
        for (const bh of hh) Bh[Qh(bh.key)] = bh.retryModuleCode ?? "";
        bh.moduleCodes.push(...Bh)
      }
      return bh
    }

    function Ih(hh) {
      const {
        hooks: bh,
        moduleCodes: Bh,
        reads: oh
      } = hh;
      return Array.from(hh.variantFlags, ((hh, Wh) => {
        const Th = Wh * kh,
          lh = Bh[Vh + Wh];
        return {
          key: Yh(Wh),
          hooks: {
            vertex: ih(bh[Th]),
            surface: ih(bh[Th + 1]),
            light: ih(bh[Th + 2])
          },
          moduleCode: Bh[Wh],
          sceneDepth: 0 !== (hh & Oh),
          sunShadow: 0 !== (hh & Zh),
          airShadow: 0 !== (hh & Rh),
          movesVertices: 0 !== (hh & vh),
          discards: 0 !== (hh & nh),
          sky: 0 !== (hh & Hh) ? xh.k : 0 !== (hh & th) ? xh.g : null,
          noise: 0 !== (hh & fh),
          stars: 0 !== (hh & Xh),
          fogsLast: 0 !== (hh & Kh),
          texel: 0 !== (hh & mh),
          skyCells: 0 !== (hh & wh),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Bh[Wh]),
          reads: {
            vertex: Lh(oh[2 * Wh]),
            fragment: Lh(oh[2 * Wh + 1])
          },
          ...lh ? {
            retryModuleCode: lh
          } : {}
        }
      }))
    }
  },
  42427: (hh, bh, Bh) => {
    Bh.d(bh, {
      C: () => vh,
      D: () => Zh,
      H: () => Oh,
      J: () => mh,
      L: () => fh,
      M: () => Xh,
      P: () => Kh,
      e: () => Vh,
      g: () => xh,
      j: () => th,
      k: () => Th,
      n: () => wh,
      r: () => nh,
      s: () => oh,
      v: () => kh,
      z: () => Rh
    });
    const xh = 3,
      Vh = 0,
      kh = 1,
      Oh = 2,
      vh = {
        uniform: 3,
        WH: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Zh = 10,
      Rh = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      nh = {
        texture: 14,
        sampler: 15
      },
      oh = 256,
      Wh = "BloxdPackInputs",
      Th = "bloxdPackInputs",
      Hh = [{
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
      th = 80;

    function fh() {
      const hh = Hh.map((hh => {
          let {
            name: bh,
            type: Bh
          } = hh;
          return `    ${bh}: ${Bh},\n`
        })).join(""),
        bh = `@group(${xh})`,
        Bh = nh;
      return `struct ${Wh} {\n${hh}}\n${bh} @binding(${Vh}) var<uniform> ${Th}: ${Wh};\n${bh} @binding(${Bh.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${bh} @binding(${Bh.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function Xh() {
      const hh = new Uint8Array(oh * oh * 4);
      for (let bh = 0; bh < hh.length; bh++) {
        let Bh = bh ^ bh >>> 16;
        Bh = Math.imul(Bh, 2146121005), Bh ^= Bh >>> 15, Bh = Math.imul(Bh, 2221713035), hh[bh] = (Bh ^ Bh >>> 16) >>> 24
      }
      return hh
    }

    function Kh(hh, bh) {
      const Bh = new DataView(hh, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, th),
        [xh, Vh, kh, Oh, vh, Zh] = Hh;
      Bh.setFloat32(xh.offset, bh.seconds, !0), Bh.setUint32(Vh.offset, bh.lit ? 1 : 0, !0);
      for (let Rh = 0; Rh < 3; Rh++) Bh.setInt32(kh.offset + 4 * Rh, bh.renderOffset[Rh], !0), Bh.setFloat32(Oh.offset + 4 * Rh, bh.sunDirection[Rh], !0), Bh.setFloat32(vh.offset + 4 * Rh, bh.eyePosition[Rh], !0), Bh.setFloat32(Zh.offset + 4 * Rh, bh.shadowDirection[Rh], !0)
    }

    function mh(hh) {
      const bh = new Uint32Array(Math.max(1, hh.length));
      return hh.forEach(((hh, Bh) => {
        let {
          id: xh,
          rotation: Vh
        } = hh;
        bh[Bh] = 65535 & xh | (3 & Vh) << 16
      })), bh
    }
    const wh = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  55145: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      SHADER_PACK_BUILT_IN_PRESETS: () => Vh.c,
      SHADER_PACK_INPUTS_BINDING: () => Oh.e,
      SHADER_PACK_INPUTS_GROUP: () => Oh.g,
      SHADER_PACK_INPUTS_SIZE: () => Oh.j,
      SHADER_PACK_INPUTS_VAR: () => Oh.k,
      SHADER_PACK_MODES: () => Oh.n,
      SHADER_PACK_NOISE_BINDINGS: () => Oh.r,
      SHADER_PACK_NOISE_SIZE: () => Oh.s,
      SHADER_PACK_PROGRAMS: () => xh.d,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => Oh.v,
      SHADER_PACK_SKY_BINDINGS: () => Oh.z,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => Oh.C,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => Oh.D,
      SHADER_PACK_TEXTURES_BINDING: () => Oh.H,
      SKY_ACCESSOR: () => xh.e,
      SKY_DEFAULT_ACCESSOR: () => xh.g,
      SKY_HOOK: () => xh.k,
      builtInPresetId: () => Vh.f,
      builtInPresetLevers: () => Vh.h,
      builtInPresetRunsIn: () => Vh.i,
      encodeTextureLayers: () => Oh.J,
      flattenVariants: () => kh.e,
      hasPlantlessTwin: () => Vh.l,
      isBuiltInPreset: () => Vh.n,
      isVariantOff: () => xh.m,
      packRunsIn: () => xh.p,
      pagePackRunsIn: () => Vh.o,
      shaderPackInputsWgsl: () => Oh.L,
      shaderPackNoiseTexels: () => Oh.M,
      shaderPackVariantKeys: () => xh.s,
      variantKeyId: () => xh.u,
      writeShaderPackInputs: () => Oh.P
    });
    var xh = Bh(6322),
      Vh = Bh(6316),
      kh = Bh(10897),
      Oh = Bh(42427)
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);