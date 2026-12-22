export const id = 204;
export const ids = [204];
export const modules = {
  10376: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Tk,
      e: () => vk,
      h: () => Lk,
      k: () => Pk
    });
    var Qk = Gk(5892);
    const hk = 8,
      ck = 3,
      xk = 1,
      Hk = 2,
      Jk = 4,
      dk = 8,
      Zk = 16,
      jk = 32,
      Mk = 64,
      nk = 128,
      ek = 256,
      Xk = 512,
      Uk = 1024,
      gk = 2048,
      lk = 16384,
      pk = 32768,
      qk = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Qk.m, Qk.i];

    function Ck(kk) {
      if (!kk) return 0;
      const mk = qk.indexOf(kk);
      if (mk <= 0) throw new Error(`"${kk}" is not a shader pack hook function`);
      return mk
    }

    function Rk(kk) {
      if (0 === kk) return null;
      const mk = qk[kk];
      if (void 0 === mk) throw new Error(`${kk} is not a shader pack hook function id`);
      return mk
    }

    function Pk(kk) {
      const mk = Qk.c.length;
      return {
        strict: kk >= mk,
        program: Qk.c[kk % mk]
      }
    }

    function Lk(kk) {
      return Number(kk.strict) * Qk.c.length + Qk.c.indexOf(kk.program)
    }

    function ik(kk) {
      return "" === kk ? [] : kk.split(" ")
    }

    function Ik(kk) {
      if (null === kk) return 0;
      if (kk === Qk.m) return ek;
      if (kk === Qk.i) return Xk;
      throw new Error(`"${kk}" is not what bloxdSky calls`)
    }

    function Tk(kk) {
      const mk = {
        variantFlags: new Uint16Array(hk),
        hooks: new Uint8Array(hk * ck),
        moduleCodes: Array(hk).fill(""),
        reads: Array(2 * hk).fill("")
      };
      for (const Gk of kk) {
        const kk = Lk(Gk.key),
          Qk = (kk, mk) => null === Gk.hooks.surface || Gk.reads.fragment.includes(kk) ? 0 : mk;
        mk.variantFlags[kk] = (Gk.sceneDepth ? xk : 0) | (Gk.movesVertices ? Hk : 0) | (Gk.sunShadow ? Jk : 0) | (Gk.airShadow ? dk : 0) | (Gk.discards ? Zk : 0) | Qk("localPosition", jk) | Qk("enchantSpeed", Mk) | Qk("enchantTier", nk) | Ik(Gk.sky) | (Gk.noise ? Uk : 0) | (Gk.stars ? gk : 0) | (Gk.texel ? lk : 0) | (Gk.skyCells ? pk : 0), mk.hooks[kk * ck] = Ck(Gk.hooks.vertex), mk.hooks[kk * ck + 1] = Ck(Gk.hooks.surface), mk.hooks[kk * ck + 2] = Ck(Gk.hooks.light), mk.moduleCodes[kk] = Gk.moduleCode, mk.reads[2 * kk] = Gk.reads.vertex.join(" "), mk.reads[2 * kk + 1] = Gk.reads.fragment.join(" ")
      }
      if (kk.some((kk => void 0 !== kk.retryModuleCode))) {
        const Gk = Array(hk).fill("");
        for (const mk of kk) Gk[Lk(mk.key)] = mk.retryModuleCode ?? "";
        mk.moduleCodes.push(...Gk)
      }
      return mk
    }

    function vk(kk) {
      const {
        hooks: mk,
        moduleCodes: Gk,
        reads: jk
      } = kk;
      return Array.from(kk.variantFlags, ((kk, Mk) => {
        const nk = Mk * ck,
          qk = Gk[hk + Mk];
        return {
          key: Pk(Mk),
          hooks: {
            vertex: Rk(mk[nk]),
            surface: Rk(mk[nk + 1]),
            light: Rk(mk[nk + 2])
          },
          moduleCode: Gk[Mk],
          sceneDepth: 0 !== (kk & xk),
          sunShadow: 0 !== (kk & Jk),
          airShadow: 0 !== (kk & dk),
          movesVertices: 0 !== (kk & Hk),
          discards: 0 !== (kk & Zk),
          sky: 0 !== (kk & ek) ? Qk.m : 0 !== (kk & Xk) ? Qk.i : null,
          noise: 0 !== (kk & Uk),
          stars: 0 !== (kk & gk),
          texel: 0 !== (kk & lk),
          skyCells: 0 !== (kk & pk),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Gk[Mk]),
          reads: {
            vertex: ik(jk[2 * Mk]),
            fragment: ik(jk[2 * Mk + 1])
          },
          ...qk ? {
            retryModuleCode: qk
          } : {}
        }
      }))
    }
  },
  41824: (kk, mk, Gk) => {
    Gk.d(mk, {
      D: () => dk,
      E: () => Hk,
      F: () => Jk,
      J: () => xk,
      N: () => pk,
      O: () => Uk,
      P: () => gk,
      Q: () => lk,
      e: () => hk,
      h: () => Qk,
      k: () => Xk,
      o: () => nk,
      q: () => qk,
      s: () => Zk,
      w: () => jk,
      z: () => ck
    });
    const Qk = 3,
      hk = 0,
      ck = 1,
      xk = 2,
      Hk = {
        uniform: 3,
        Yn: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Jk = 10,
      dk = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Zk = {
        texture: 14,
        sampler: 15
      },
      jk = 256,
      Mk = "BloxdPackInputs",
      nk = "bloxdPackInputs",
      ek = [{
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
      Xk = 80;

    function Uk() {
      const kk = ek.map((kk => {
          let {
            name: mk,
            type: Gk
          } = kk;
          return `    ${mk}: ${Gk},\n`
        })).join(""),
        mk = `@group(${Qk})`,
        Gk = Zk;
      return `struct ${Mk} {\n${kk}}\n${mk} @binding(${hk}) var<uniform> ${nk}: ${Mk};\n${mk} @binding(${Gk.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${mk} @binding(${Gk.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function gk() {
      const kk = new Uint8Array(jk * jk * 4);
      for (let mk = 0; mk < kk.length; mk++) {
        let Gk = mk ^ mk >>> 16;
        Gk = Math.imul(Gk, 2146121005), Gk ^= Gk >>> 15, Gk = Math.imul(Gk, 2221713035), kk[mk] = (Gk ^ Gk >>> 16) >>> 24
      }
      return kk
    }

    function lk(kk, mk) {
      const Gk = new DataView(kk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Xk),
        [Qk, hk, ck, xk, Hk, Jk] = ek;
      Gk.setFloat32(Qk.offset, mk.seconds, !0), Gk.setUint32(hk.offset, mk.lit ? 1 : 0, !0);
      for (let dk = 0; dk < 3; dk++) Gk.setInt32(ck.offset + 4 * dk, mk.renderOffset[dk], !0), Gk.setFloat32(xk.offset + 4 * dk, mk.sunDirection[dk], !0), Gk.setFloat32(Hk.offset + 4 * dk, mk.eyePosition[dk], !0), Gk.setFloat32(Jk.offset + 4 * dk, mk.shadowDirection[dk], !0)
    }

    function pk(kk) {
      const mk = new Uint32Array(Math.max(1, kk.length));
      return kk.forEach(((kk, Gk) => {
        let {
          id: Qk,
          rotation: hk
        } = kk;
        mk[Gk] = 65535 & Qk | (3 & hk) << 16
      })), mk
    }
    const qk = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  54510: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      SHADER_PACK_BUILT_IN_PRESETS: () => hk.e,
      SHADER_PACK_INPUTS_BINDING: () => xk.e,
      SHADER_PACK_INPUTS_GROUP: () => xk.h,
      SHADER_PACK_INPUTS_SIZE: () => xk.k,
      SHADER_PACK_INPUTS_VAR: () => xk.o,
      SHADER_PACK_MODES: () => xk.q,
      SHADER_PACK_NOISE_BINDINGS: () => xk.s,
      SHADER_PACK_NOISE_SIZE: () => xk.w,
      SHADER_PACK_PROGRAMS: () => Qk.c,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => xk.z,
      SHADER_PACK_SKY_BINDINGS: () => xk.D,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => xk.E,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => xk.F,
      SHADER_PACK_TEXTURES_BINDING: () => xk.J,
      SKY_ACCESSOR: () => Qk.g,
      SKY_DEFAULT_ACCESSOR: () => Qk.i,
      SKY_HOOK: () => Qk.m,
      builtInPresetId: () => hk.f,
      builtInPresetLevers: () => hk.i,
      builtInPresetRunsIn: () => hk.j,
      encodeTextureLayers: () => xk.N,
      flattenVariants: () => ck.c,
      hasPlantlessTwin: () => hk.m,
      isBuiltInPreset: () => hk.n,
      isVariantOff: () => Qk.n,
      packRunsIn: () => Qk.o,
      pagePackRunsIn: () => hk.o,
      shaderPackInputsWgsl: () => xk.O,
      shaderPackNoiseTexels: () => xk.P,
      shaderPackVariantKeys: () => Qk.q,
      variantKeyId: () => Qk.u,
      writeShaderPackInputs: () => xk.Q
    });
    var Qk = Gk(5892),
      hk = Gk(5890),
      ck = Gk(10376),
      xk = Gk(41824)
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);