export const id = 209;
export const ids = [209];
export const modules = {
  11078: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => dm,
      f: () => sm,
      i: () => Sm,
      j: () => om
    });
    var am = Qm(6538);
    const Xm = 8,
      Om = 3,
      nm = 1,
      gm = 2,
      Ym = 4,
      cm = 8,
      Km = 16,
      ym = 32,
      em = 64,
      Fm = 128,
      bm = 256,
      Vm = 512,
      Dm = 1024,
      um = 2048,
      Pm = 4096,
      tm = 16384,
      Jm = 32768,
      Am = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", am.i, am.h];

    function Zm(mm) {
      if (!mm) return 0;
      const xm = Am.indexOf(mm);
      if (xm <= 0) throw new Error(`"${mm}" is not a shader pack hook function`);
      return xm
    }

    function km(mm) {
      if (0 === mm) return null;
      const xm = Am[mm];
      if (void 0 === xm) throw new Error(`${mm} is not a shader pack hook function id`);
      return xm
    }

    function om(mm) {
      const xm = am.d.length;
      return {
        strict: mm >= xm,
        program: am.d[mm % xm]
      }
    }

    function Sm(mm) {
      return Number(mm.strict) * am.d.length + am.d.indexOf(mm.program)
    }

    function Tm(mm) {
      return "" === mm ? [] : mm.split(" ")
    }

    function rm(mm) {
      if (null === mm) return 0;
      if (mm === am.i) return bm;
      if (mm === am.h) return Vm;
      throw new Error(`"${mm}" is not what bloxdSky calls`)
    }

    function dm(mm) {
      const xm = {
        variantFlags: new Uint16Array(Xm),
        hooks: new Uint8Array(Xm * Om),
        moduleCodes: Array(Xm).fill(""),
        reads: Array(2 * Xm).fill("")
      };
      for (const Qm of mm) {
        const mm = Sm(Qm.key),
          am = (mm, xm) => null === Qm.hooks.surface || Qm.reads.fragment.includes(mm) ? 0 : xm;
        xm.variantFlags[mm] = (Qm.sceneDepth ? nm : 0) | (Qm.movesVertices ? gm : 0) | (Qm.sunShadow ? Ym : 0) | (Qm.airShadow ? cm : 0) | (Qm.discards ? Km : 0) | am("localPosition", ym) | am("enchantSpeed", em) | am("enchantTier", Fm) | rm(Qm.sky) | (Qm.noise ? Dm : 0) | (Qm.stars ? um : 0) | (Qm.fogsLast ? Pm : 0) | (Qm.texel ? tm : 0) | (Qm.skyCells ? Jm : 0), xm.hooks[mm * Om] = Zm(Qm.hooks.vertex), xm.hooks[mm * Om + 1] = Zm(Qm.hooks.surface), xm.hooks[mm * Om + 2] = Zm(Qm.hooks.light), xm.moduleCodes[mm] = Qm.moduleCode, xm.reads[2 * mm] = Qm.reads.vertex.join(" "), xm.reads[2 * mm + 1] = Qm.reads.fragment.join(" ")
      }
      if (mm.some((mm => void 0 !== mm.retryModuleCode))) {
        const Qm = Array(Xm).fill("");
        for (const xm of mm) Qm[Sm(xm.key)] = xm.retryModuleCode ?? "";
        xm.moduleCodes.push(...Qm)
      }
      return xm
    }

    function sm(mm) {
      const {
        hooks: xm,
        moduleCodes: Qm,
        reads: ym
      } = mm;
      return Array.from(mm.variantFlags, ((mm, em) => {
        const Fm = em * Om,
          Am = Qm[Xm + em];
        return {
          key: om(em),
          hooks: {
            vertex: km(xm[Fm]),
            surface: km(xm[Fm + 1]),
            light: km(xm[Fm + 2])
          },
          moduleCode: Qm[em],
          sceneDepth: 0 !== (mm & nm),
          sunShadow: 0 !== (mm & Ym),
          airShadow: 0 !== (mm & cm),
          movesVertices: 0 !== (mm & gm),
          discards: 0 !== (mm & Km),
          sky: 0 !== (mm & bm) ? am.i : 0 !== (mm & Vm) ? am.h : null,
          noise: 0 !== (mm & Dm),
          stars: 0 !== (mm & um),
          fogsLast: 0 !== (mm & Pm),
          texel: 0 !== (mm & tm),
          skyCells: 0 !== (mm & Jm),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Qm[em]),
          reads: {
            vertex: Tm(ym[2 * em]),
            fragment: Tm(ym[2 * em + 1])
          },
          ...Am ? {
            retryModuleCode: Am
          } : {}
        }
      }))
    }
  },
  42342: (mm, xm, Qm) => {
    Qm.d(xm, {
      A: () => Ym,
      B: () => nm,
      D: () => tm,
      H: () => Dm,
      I: () => um,
      L: () => Pm,
      e: () => Xm,
      i: () => am,
      m: () => Vm,
      n: () => Fm,
      o: () => Jm,
      r: () => Km,
      s: () => ym,
      u: () => Om,
      v: () => cm,
      x: () => gm
    });
    const am = 3,
      Xm = 0,
      Om = 1,
      nm = 2,
      gm = {
        uniform: 3,
        xF: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Ym = 10,
      cm = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Km = {
        texture: 14,
        sampler: 15
      },
      ym = 256,
      em = "BloxdPackInputs",
      Fm = "bloxdPackInputs",
      bm = [{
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
      Vm = 80;

    function Dm() {
      const mm = bm.map((mm => {
          let {
            name: xm,
            type: Qm
          } = mm;
          return `    ${xm}: ${Qm},\n`
        })).join(""),
        xm = `@group(${am})`,
        Qm = Km;
      return `struct ${em} {\n${mm}}\n${xm} @binding(${Xm}) var<uniform> ${Fm}: ${em};\n${xm} @binding(${Qm.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${xm} @binding(${Qm.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function um() {
      const mm = new Uint8Array(ym * ym * 4);
      for (let xm = 0; xm < mm.length; xm++) {
        let Qm = xm ^ xm >>> 16;
        Qm = Math.imul(Qm, 2146121005), Qm ^= Qm >>> 15, Qm = Math.imul(Qm, 2221713035), mm[xm] = (Qm ^ Qm >>> 16) >>> 24
      }
      return mm
    }

    function Pm(mm, xm) {
      const Qm = new DataView(mm, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Vm),
        [am, Xm, Om, nm, gm, Ym] = bm;
      Qm.setFloat32(am.offset, xm.seconds, !0), Qm.setUint32(Xm.offset, xm.lit ? 1 : 0, !0);
      for (let cm = 0; cm < 3; cm++) Qm.setInt32(Om.offset + 4 * cm, xm.renderOffset[cm], !0), Qm.setFloat32(nm.offset + 4 * cm, xm.sunDirection[cm], !0), Qm.setFloat32(gm.offset + 4 * cm, xm.eyePosition[cm], !0), Qm.setFloat32(Ym.offset + 4 * cm, xm.shadowDirection[cm], !0)
    }

    function tm(mm) {
      const xm = new Uint32Array(Math.max(1, mm.length));
      return mm.forEach(((mm, Qm) => {
        let {
          id: am,
          rotation: Xm
        } = mm;
        xm[Qm] = 65535 & am | (3 & Xm) << 16
      })), xm
    }
    const Jm = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  54987: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      SHADER_PACK_BUILT_IN_PRESETS: () => Xm.d,
      SHADER_PACK_INPUTS_BINDING: () => nm.e,
      SHADER_PACK_INPUTS_GROUP: () => nm.i,
      SHADER_PACK_INPUTS_SIZE: () => nm.m,
      SHADER_PACK_INPUTS_VAR: () => nm.n,
      SHADER_PACK_MODES: () => nm.o,
      SHADER_PACK_NOISE_BINDINGS: () => nm.r,
      SHADER_PACK_NOISE_SIZE: () => nm.s,
      SHADER_PACK_PROGRAMS: () => am.d,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => nm.u,
      SHADER_PACK_SKY_BINDINGS: () => nm.v,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => nm.x,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => nm.A,
      SHADER_PACK_TEXTURES_BINDING: () => nm.B,
      SKY_ACCESSOR: () => am.e,
      SKY_DEFAULT_ACCESSOR: () => am.h,
      SKY_HOOK: () => am.i,
      builtInPresetId: () => Xm.h,
      builtInPresetLevers: () => Xm.i,
      builtInPresetRunsIn: () => Xm.j,
      encodeTextureLayers: () => nm.D,
      flattenVariants: () => Om.b,
      hasPlantlessTwin: () => Xm.n,
      isBuiltInPreset: () => Xm.r,
      isVariantOff: () => am.l,
      packRunsIn: () => am.p,
      pagePackRunsIn: () => Xm.v,
      shaderPackInputsWgsl: () => nm.H,
      shaderPackNoiseTexels: () => nm.I,
      shaderPackVariantKeys: () => am.r,
      variantKeyId: () => am.v,
      writeShaderPackInputs: () => nm.L
    });
    var am = Qm(6538),
      Xm = Qm(6531),
      Om = Qm(11078),
      nm = Qm(42342)
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);